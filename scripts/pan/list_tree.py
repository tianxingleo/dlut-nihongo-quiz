"""递归列出网盘课程文件树，保存为清单文件。

用法：
  python -I scripts/pan/list_tree.py                     # 全量大二 50 门课程
  python -I scripts/pan/list_tree.py --only 数据结构     # 只列名称包含关键字的课程
  python -I scripts/pan/list_tree.py --max-depth 3        # 限制递归深度（默认 6）
  python -I scripts/pan/list_tree.py --base-path /00课程资料/01大一基础必修课程 \\
      --json data/raw/pan/file-tree-01.json --md data/raw/pan/file-tree-01.md --only 线性代数

产物（默认）：
  data/raw/pan/file-tree.json      # 完整树（含每文件 id、大小、是否目录）
  data/raw/pan/file-tree.md        # 人读版摘要（每门课程文件数与体积）
"""

from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path
from datetime import datetime, timezone

sys.path.insert(0, str(Path(__file__).resolve().parent))
from client import BASE_PATH, REPO_ROOT, ROOT_ID, list_folder, load_token

OUT_DIR = REPO_ROOT / "data" / "raw" / "pan"
TREE_JSON = OUT_DIR / "file-tree.json"
TREE_MD = OUT_DIR / "file-tree.md"


def walk(root_id: str, path: str, token: str, depth: int, max_depth: int, stats: dict):
    if depth > max_depth:
        return {"path": path, "truncated": True, "children": []}
    entries = list_folder(root_id, path, token)
    if isinstance(entries, dict):
        # 接口偶发返回 {"code":..,"message":..}，直接抛给上层重试逻辑已处理，这里兜底
        raise RuntimeError(f"列目录返回异常：{path} -> {entries}")
    node_children = []
    for ent in entries:
        is_dir = bool(ent.get("is_dir"))
        size = (ent.get("size") or {}).get("bytes", 0) if not is_dir else 0
        item = {
            "name": ent.get("name"),
            "path": ent.get("path"),
            "id": ent.get("id"),
            "is_dir": is_dir,
            "size": size,
            "md5": ent.get("md5", ""),
            "modified": ((ent.get("modified_at") or {}).get("display_value", "")),
        }
        stats["files" if not is_dir else "dirs"] += 1
        stats["bytes"] += size
        if is_dir:
            time.sleep(0.15)  # 轻微限速，避免触发网盘限流
            try:
                item.update(walk(root_id, ent["path"], token, depth + 1, max_depth, stats))
            except (Exception, SystemExit) as exc:  # noqa: BLE001 - 单目录失败不中断全量
                item["error"] = str(exc)[:300]
                stats["errors"] += 1
                print(f"  ! 子目录失败：{ent['path']} {exc}", flush=True)
        node_children.append(item)
    return {"path": path, "children": node_children}


def summarize_course(node: dict) -> tuple[int, int, int]:
    files = dirs = total = 0
    stack = [node]
    while stack:
        cur = stack.pop()
        for ch in cur.get("children", []):
            if ch.get("is_dir"):
                dirs += 1
                stack.append(ch)
            else:
                files += 1
                total += ch.get("size", 0) or 0
    return files, dirs, total


def fmt_size(n: int) -> str:
    for unit in ("B", "KB", "MB", "GB"):
        if n < 1024 or unit == "GB":
            return f"{n / (1024 if unit != 'B' else 1):.1f}{unit}" if unit != "B" else f"{n}B"
        n /= 1024
    return f"{n}B"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="", help="只处理名称包含该关键字的课程（逗号分隔多选）")
    ap.add_argument("--max-depth", type=int, default=6)
    ap.add_argument("--base-path", default=BASE_PATH, help="网盘课程目录（默认大二）")
    ap.add_argument("--json", default="", help="输出树文件（默认 data/raw/pan/file-tree.json）")
    ap.add_argument("--md", default="", help="输出摘要文件（默认 data/raw/pan/file-tree.md）")
    ap.add_argument("--title", default="", help="摘要标题（默认按目录名生成）")
    args = ap.parse_args()

    token = load_token()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    tree_json = Path(args.json) if args.json else TREE_JSON
    tree_md = Path(args.md) if args.md else TREE_MD
    if args.json and not tree_json.is_absolute():
        tree_json = REPO_ROOT / tree_json
    if args.md and not tree_md.is_absolute():
        tree_md = REPO_ROOT / tree_md
    base_path = args.base_path

    print(f"列出根目录：{base_path}", flush=True)
    courses = list_folder(ROOT_ID, base_path, token)
    if args.only:
        keys = [k.strip() for k in args.only.split(",") if k.strip()]
        courses = [c for c in courses if any(k in (c.get("name") or "") for k in keys)]
    print(f"共 {len(courses)} 门课程待遍历", flush=True)

    stats = {"files": 0, "dirs": 0, "bytes": 0, "errors": 0}
    tree = {"root": base_path, "root_id": ROOT_ID, "courses": []}
    started = time.time()
    for idx, course in enumerate(courses, 1):
        name = course.get("name")
        path = course.get("path")
        print(f"[{idx}/{len(courses)}] {name}", flush=True)
        course_stats = {"files": 0, "dirs": 0, "bytes": 0, "errors": 0}
        try:
            node = walk(ROOT_ID, path, token, 1, args.max_depth, course_stats)
        except (Exception, SystemExit):  # noqa: BLE001 - 502 等单课失败记账后继续
            node = {"path": path, "error": "列目录多次失败（网盘 502/超时）", "children": []}
            course_stats["errors"] += 1
        for key in stats:
            stats[key] += course_stats[key]
        files, dirs, total = summarize_course(node)
        tree["courses"].append({
            "name": name, "path": path, "id": course.get("id"),
            "files": files, "dirs": dirs, "bytes": total, **node,
        })

    tree["stats"] = stats
    tree["generated_at"] = datetime.now(timezone.utc).astimezone().isoformat()
    tree_json.write_text(json.dumps(tree, ensure_ascii=False, indent=1), encoding="utf-8")

    title = args.title or f"{base_path.rsplit('/', 1)[-1]}网盘文件树"
    lines = [
        f"# {title}",
        "",
        f"- 生成时间：{tree['generated_at']}",
        f"- 课程数：{len(tree['courses'])}",
        f"- 文件数：{stats['files']}，目录数：{stats['dirs']}，总体积：{fmt_size(int(stats['bytes']))}，失败：{stats['errors']}",
        f"- 用时：{time.time() - started:.1f} 秒",
        "",
        "| 课程 | 文件数 | 目录数 | 体积 |",
        "| --- | ---: | ---: | ---: |",
    ]
    for course in sorted(tree["courses"], key=lambda c: c["name"]):
        lines.append(f"| {course['name']} | {course['files']} | {course['dirs']} | {fmt_size(course['bytes'])} |")
    lines += ["", "完整树见 `file-tree.json`。"]
    tree_md.write_text("\n".join(lines) + "\n", encoding="utf-8")

    print(f"完成：{tree_json}", flush=True)
    print(f"摘要：{tree_md}", flush=True)


if __name__ == "__main__":
    main()
