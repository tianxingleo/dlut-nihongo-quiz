"""课程注册：把一门已合并的课程挂进站点 —— **一门课一个入口，挂在所在培养阶段**。

与 pdf-ocr/6_publish.py 的区别：6_publish 管“一份试卷一个分类”（平铺 public/），
这里管“一门课程一个分类”（运行时在 public/banks/sophomore/ 等子目录）。

站点结构是：**年级 → 课程类别 → 软件 / 硬件 → 课程（入口）→ 题库**。
本脚本不再维护方向分组，也不再重建课程树（courseTree.ts 由 entries.ts 自动生成）：

  * 入口 key 默认 = 分类 key；映射里写了 `"entry"` 就并进那门已有的课
    （如 sophomore-arch-ruanguo → computer-organization）。
  * 培养阶段：映射里写了 `"entry_stage"`（freshman / sophomore / junior / general）就听它的，
    没写时 `direction == "junior"` 的归大三（junior），其余归大二（sophomore）。
  * 课程类别：映射里用 `"entry_kind"`（major / basic / language / ideology）登记，
    专业课再给 `"entry_track"`（software / hardware）。入口已存在时这两项都用不上
    （阶段与类别跟着入口走），新建入口时必须有，否则 `npm test` 和首页目录都会拦住。
  * 题库卡标题取映射里的 `"bankTitle"`，没有就用课程名。
  * 重跑已注册的课程只刷新题库卡，不动试卷在课程里的先后（同一门课里软国版排在前面）。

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
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]

MAPPING_JSON = REPO_ROOT / "data" / "raw" / "pan" / "course-mapping.json"

spec = importlib.util.spec_from_file_location("pub", REPO_ROOT / "pdf-ocr" / "6_publish.py")
pub = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pub)


def load_mapping() -> dict:
    return json.loads(MAPPING_JSON.read_text(encoding="utf-8"))


def build_meta(course: dict) -> dict:
    """从映射条目算出注册元数据：入口（带培养阶段）与题库卡一起给。"""
    key = course["category"]
    report_path = REPO_ROOT / "data" / "processed" / f"{key}-validation-report.json"
    report = json.loads(report_path.read_text(encoding="utf-8")) if report_path.exists() else {}
    n_papers = len(report.get("papers", []))
    n_q = report.get("questions", 0)
    n_review = report.get("needsReview", 0)
    desc = f"{n_papers} 套题 · {n_q} 题" + (f" · 待复核 {n_review}" if n_review else "") + " · 按卷选题单"
    is_junior = course.get("direction") == "junior"
    name = course["name"]
    # 培养阶段：映射里写了 entry_stage 就听它的（大一、通识的课），没写时按 direction 推
    stage = pub.normalize_stage(course.get("entry_stage")) or (
        "junior" if is_junior else "sophomore"
    )
    return {
        # 题库卡：映射里给了 bankTitle（如「历年真题与习题集」这类合集）就用它，否则用课程名
        "short": course.get("bankTitle") or name,
        "long": f"{pub.STAGES[stage][0]} · {name}" if stage == "sophomore" else name,
        "desc": desc,
        "icon": course.get("icon", "书"),
        "bankFile": course["bank"].replace("public/", ""),
        "groupViewTitle": "选择题单",
        "groupViewHint": "按试卷与作业分组；主观题请先独立作答，再对照解析自评。",
        # 入口：一门课一个入口，挂在所在培养阶段下；映射里写了 entry 就并进那门已有的课
        "entryKey": course.get("entry") or key,
        "entryName": course.get("entryName") or name,
        "entryIcon": course.get("icon", "书"),
        "entryStage": stage,
        # 课程类别与方向：入口已存在时用不上，新建入口时必须有（见 src/config/courseKinds.ts）
        "entryKind": pub.normalize_kind(course.get("entry_kind")),
        "entryTrack": pub.normalize_track(course.get("entry_track")),
    }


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
    # 试卷已经在课程里就留在原位（并了软国版和通用版的课，卷有先后）；新卷追加到最后
    order: dict = {"mode": "keep"}
    changed: list[str] = []

    # ① 入口（entries.ts）：存在就把这张题库卡挂进去，不存在就新建入口（带培养阶段与课程类别）
    entries_rel = pub.ENTRIES_RELATIVE
    entries_path = REPO_ROOT / entries_rel
    original, crlf = pub.read_source(entries_path)
    updated, detail = pub.patch_entries(original, key, meta, order)
    if updated != original:
        changed.append(f"{entries_rel}（{detail}）")
        if not dry_run:
            pub.write_source(entries_path, updated, crlf)

    # ② 其余 5 处通用注册点（复用 6_publish 的补丁函数）
    for rel, patcher in pub.PATCHERS:
        path = REPO_ROOT / rel
        original, crlf = pub.read_source(path)
        updated, detail = patcher(original, key, meta, order)
        if updated != original:
            changed.append(f"{rel}（{detail}）")
            if not dry_run:
                pub.write_source(path, updated, crlf)

    # ③ 已注册课程：刷新副标题（重建后题数/待复核数可能变化）
    cat_rel = "src/config/categories.ts"
    cat_path = REPO_ROOT / cat_rel
    original, crlf = pub.read_source(cat_path)
    updated, changed_desc = refresh_category_desc(original, key, meta["desc"])
    if changed_desc:
        changed.append(f"{cat_rel}（副标题刷新为「{meta['desc']}」）")
        if not dry_run:
            pub.write_source(cat_path, updated, crlf)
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
            "src/types/question.ts", "src/config/categories.ts",
            "src/config/entries.ts", "src/config/categories.test.ts",
            "scripts/generate-meta.mjs", "scripts/audit-banks.mjs",
        ]
        subprocess.run("npx prettier --write " + " ".join(touched), cwd=REPO_ROOT, shell=True, check=False)


if __name__ == "__main__":
    main()
