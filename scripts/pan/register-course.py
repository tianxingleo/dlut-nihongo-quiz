"""大二课程注册：把一门已合并的课程挂进站点 7 处注册点。

与 pdf-ocr/6_publish.py 的区别：6_publish 管“一份试卷一个分类”（平铺 public/），
这里管“一门课程一个分类”（运行时在 public/banks/sophomore/，入口带方向分组）。

用法：
  python scripts/pan/register-course.py --course sophomore-network-ruanguo --dry-run
  python scripts/pan/register-course.py --course sophomore-network-ruanguo
  python scripts/pan/register-course.py --all   # 注册所有已有运行时题库的课程

前置：先跑 npx tsx scripts/pan/build-course.ts --course <键> 生成运行时 JSON。
跑完后统一执行：npm run generate:meta && npm run audit:banks && npm test
"""

from __future__ import annotations

import argparse
import importlib.util
import json
import re
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]

MAPPING_JSON = REPO_ROOT / "data" / "raw" / "pan" / "course-mapping.json"

spec = importlib.util.spec_from_file_location("pub", REPO_ROOT / "pdf-ocr" / "6_publish.py")
pub = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pub)

DIRECTIONS = [("software", "软件核心"), ("physics", "物理电子"), ("general", "语言思政")]

PRIORITY_ORDER = {"P0": 0, "P1": 1, "P2": 2, "P3": 3, "P4": 4, "P5": 5}


def course_order_key(course: dict, index: int) -> tuple:
    return (PRIORITY_ORDER.get(course.get("priority", "P9"), 9), index)


def load_mapping() -> dict:
    return json.loads(MAPPING_JSON.read_text(encoding="utf-8"))


def build_meta(course: dict) -> dict:
    key = course["category"]
    report_path = REPO_ROOT / "data" / "processed" / f"{key}-validation-report.json"
    report = json.loads(report_path.read_text(encoding="utf-8")) if report_path.exists() else {}
    n_papers = len(report.get("papers", []))
    n_q = report.get("questions", 0)
    n_review = report.get("needsReview", 0)
    desc = f"{n_papers} 套题 · {n_q} 题" + (f" · 待复核 {n_review}" if n_review else "") + " · 按卷选题单"
    is_junior = course.get("direction") == "junior"
    return {
        "short": course["name"],
        "long": course["name"] if is_junior else f"大二 · {course['name']}",
        "desc": desc,
        "icon": course.get("icon", "书"),
        "bankFile": course["bank"].replace("public/", ""),
        "groupViewTitle": "选择题单",
        "groupViewHint": "按试卷与作业分组；主观题请先独立作答，再对照解析自评。",
        "entryName": "大二基础必修",
        "entryIcon": "二",
    }


def update_entries(text: str, mapping: dict, registered: set[str]) -> tuple[str, str]:
    """维护 sophomore 入口：papers 全序 + 三个方向分组。幂等。"""
    head, entries, tail = pub.parse_entries(text)
    courses = mapping["courses"]
    order = {c["category"]: course_order_key(c, i) for i, c in enumerate(courses)}
    soph = [c for c in courses if c["category"] in registered and c.get("direction") != "junior"]
    soph.sort(key=lambda c: order[c["category"]])
    papers = [c["category"] for c in soph]
    groups = [
        {"key": d, "name": n, "papers": [c["category"] for c in soph if c.get("direction") == d]}
        for d, n in DIRECTIONS
    ]
    groups = [g for g in groups if g["papers"]]
    target = next((e for e in entries if e["key"] == "sophomore"), None)
    if target is None:
        entries.append({"key": "sophomore", "name": "大二基础必修", "icon": "二", "desc": "", "papers": papers, "groups": groups})
        detail = f"新建入口 sophomore（{len(papers)} 门）"
    else:
        target["papers"] = papers
        target["groups"] = groups
        detail = f"入口 sophomore 更新为 {len(papers)} 门"
    return head + pub.render_entries(entries) + tail, detail


def esc(value: str) -> str:
    return str(value).replace("\\", "\\\\").replace("'", "\\'")


def remove_top_group(text: str, group_key: str) -> str:
    """删掉顶层分组整块（大括号配对，不依赖缩进格式）。"""
    start = text.find(f"key: '{group_key}',")
    if start < 0:
        return text
    block_start = text.rfind("  {", 0, start)
    if block_start < 0:
        return text
    depth = 0
    i = block_start
    while i < len(text):
        if text[i] == "{":
            depth += 1
        elif text[i] == "}":
            depth -= 1
            if depth == 0:
                end = text.find("\n", i) + 1
                return text[:block_start] + text[end:]
        i += 1
    return text


def render_leaf(key: str, label: str, indent: int) -> str:
    pad = " " * indent
    return (
        f"{pad}{{\n"
        f"{pad}  type: 'leaf',\n"
        f"{pad}  key: '{key}',\n"
        f"{pad}  label: '{esc(label)}',\n"
        f"{pad}  category: '{key}',\n"
        f"{pad}}},\n"
    )


def reconcile_tree(text: str, mapping: dict, registered: set[str]) -> tuple[str, str]:
    """按映射表重建 sophomore / junior-major 两块课程树（幂等）。

    不复用 patch_course_tree：它按固定 4 空格锚定 children 结尾，
    嵌套分组会被挂错层（实测全部叶子落到 sophomore 直属）。
    """
    order = {c["category"]: course_order_key(c, i) for i, c in enumerate(mapping["courses"])}
    soph = sorted(
        (c for c in mapping["courses"] if c["category"] in registered and c.get("direction") != "junior"),
        key=lambda c: order[c["category"]],
    )
    junior = sorted(
        (c for c in mapping["courses"] if c["category"] in registered and c.get("direction") == "junior"),
        key=lambda c: order[c["category"]],
    )
    blocks = ""
    if soph:
        subs = ""
        for d, name in DIRECTIONS:
            leaves = "".join(render_leaf(c["category"], c["name"], 10) for c in soph if c.get("direction") == d)
            children = f"children: [\n{leaves}        ]," if leaves else "children: [],"
            subs += (
                "      {\n"
                "        type: 'group',\n"
                f"        key: 'sophomore-{d}',\n"
                f"        label: '{name}',\n"
                f"        {children}\n"
                "      },\n"
            )
        blocks += (
            "  {\n"
            "    type: 'group',\n"
            "    key: 'sophomore',\n"
            "    label: '大二基础必修',\n"
            "    icon: '二',\n"
            "    children: [\n"
            f"{subs}"
            "    ],\n"
            "  },\n"
        )
    if junior:
        leaves = "".join(render_leaf(c["category"], c["name"], 6) for c in junior)
        blocks += (
            "  {\n"
            "    type: 'group',\n"
            "    key: 'junior-major',\n"
            "    label: '大三专业课',\n"
            "    icon: '三',\n"
            "    children: [\n"
            f"{leaves}"
            "    ],\n"
            "  },\n"
        )
    cleaned = remove_top_group(remove_top_group(text, "sophomore"), "junior-major")
    anchor = cleaned.index("export const COURSE_TREE")
    end = cleaned.index("\n]", anchor) + 1
    rebuilt = cleaned[:end] + blocks + cleaned[end:]
    return rebuilt, f"sophomore {len(soph)} 门 + junior {len(junior)} 门"


def refresh_category_desc(text: str, key: str, desc: str) -> tuple[str, bool]:
    """已注册课程重建后刷新卡片副标题（题数/待复核数会变）。"""
    pattern = re.compile(
        rf"(    key: '{re.escape(key)}',\n(?:.*\n)*?    desc: ')[^']*(',)",
    )
    updated, count = pattern.subn(rf"\g<1>{desc}\g<2>", text, count=1)
    return updated, count > 0 and updated != text


def register_one(key: str, mapping: dict, dry_run: bool) -> list[str]:
    course = next((c for c in mapping["courses"] if c["category"] == key), None)
    if course is None:
        raise SystemExit(f"映射表里没有课程 {key}")
    bank = REPO_ROOT / course["bank"]
    if not bank.exists():
        raise SystemExit(f"运行时题库不存在，先跑：npx tsx scripts/pan/build-course.ts --course {key}")
    meta = build_meta(course)
    order: dict = {"mode": "last"}
    changed: list[str] = []

    # courseTree：按映射表整体重建 sophomore / junior 两块（幂等，不逐叶手术）
    tree_rel = "src/config/courseTree.ts"
    tree_path = REPO_ROOT / tree_rel
    original, crlf = pub.read_source(tree_path)
    registered_all = {c["category"] for c in mapping["courses"] if (REPO_ROOT / c["bank"]).exists()}
    rebuilt, detail = reconcile_tree(original, mapping, registered_all)
    if rebuilt != original:
        changed.append(f"{tree_rel}（{detail}）")
        if not dry_run:
            pub.write_source(tree_path, rebuilt, crlf)

    # 其余 5 处通用注册（复用 6_publish 的补丁函数）
    for rel, patcher in pub.PATCHERS:
        if rel == tree_rel:
            continue
        path = REPO_ROOT / rel
        original, crlf = pub.read_source(path)
        updated, detail = patcher(original, key, meta, order)
        if updated != original:
            changed.append(f"{rel}（{detail}）")
            if not dry_run:
                pub.write_source(path, updated, crlf)

    # 已注册课程：刷新副标题（重建后题数/待复核数可能变化）
    cat_path = REPO_ROOT / "src" / "config" / "categories.ts"
    original, crlf = pub.read_source(cat_path)
    updated, changed_desc = refresh_category_desc(original, key, meta["desc"])
    if changed_desc:
        changed.append(f"src/config/categories.ts（副标题刷新为“{meta['desc']}”）")
        if not dry_run:
            pub.write_source(cat_path, updated, crlf)

    # 入口（sophomore 分组入口；junior 不建入口，首页单独成卡）
    if course.get("direction") != "junior":
        entries_path = REPO_ROOT / "src" / "config" / "entries.ts"
        original, crlf = pub.read_source(entries_path)
        registered = {c["category"] for c in mapping["courses"] if (REPO_ROOT / c["bank"]).exists()}
        updated, detail = update_entries(original, mapping, registered)
        if updated != original:
            changed.append(f"src/config/entries.ts（{detail}）")
            if not dry_run:
                pub.write_source(entries_path, updated, crlf)
    return changed


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--course", default="")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    mapping = load_mapping()
    if args.all:
        keys = [c["category"] for c in mapping["courses"] if (REPO_ROOT / c["bank"]).exists()]
    elif args.course:
        keys = [args.course]
    else:
        raise SystemExit("请指定 --course <课程键> 或 --all")
    if not keys:
        print("没有已合并的课程可注册")
        return
    for key in keys:
        changed = register_one(key, mapping, args.dry_run)
        print(f"{key}: " + ("；".join(changed) if changed else "无变化") + ("（试跑）" if args.dry_run else ""))
    if not args.dry_run and keys:
        touched = [
            "src/types/question.ts", "src/config/categories.ts", "src/config/courseTree.ts",
            "src/config/entries.ts", "src/config/categories.test.ts",
            "scripts/generate-meta.mjs", "scripts/audit-banks.mjs",
        ]
        subprocess.run("npx prettier --write " + " ".join(touched), cwd=REPO_ROOT, shell=True, check=False)


if __name__ == "__main__":
    main()
