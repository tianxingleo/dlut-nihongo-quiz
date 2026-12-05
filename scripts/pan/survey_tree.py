"""用下载精选规则盘点文件树：每门课有多少题目文件、已入库多少、还剩多少。

用法：
  python -I scripts/pan/survey_tree.py --tree data/raw/pan/file-tree.json
  python -I scripts/pan/survey_tree.py --tree data/raw/pan/file-tree-01-full.json --status data/raw/pan/download-status-01.json

已入库口径：data/raw/*/*/sources-manifest.json 里 status 为 downloaded/exists 的网盘路径。
被拦口径：--status 指定的探测结论里 blocked 的文件 id。
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from client import REPO_ROOT
from download import INCLUDE_RE, collect, load_overrides

RAW_ROOT = REPO_ROOT / "data" / "raw"


def load_done() -> set[str]:
    done: set[str] = set()
    for manifest in sorted(RAW_ROOT.glob("*/*/sources-manifest.json")):
        try:
            data = json.loads(manifest.read_text(encoding="utf-8"))
        except (json.JSONDecodeError, OSError):
            continue
        for f in data.get("files", []):
            if f.get("status") in ("downloaded", "exists"):
                done.add(f.get("path", ""))
    return done


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--tree", required=True, help="文件树 JSON")
    ap.add_argument("--status", default="", help="探测结论 JSON（可选）")
    ap.add_argument("--show-files", type=int, default=25, help="每门课最多列出的待办文件数")
    args = ap.parse_args()

    tree = json.loads((REPO_ROOT / args.tree).read_text(encoding="utf-8"))
    overrides = load_overrides()
    done = load_done()
    blocked: set[str] = set()
    if args.status:
        status_path = REPO_ROOT / args.status
        if status_path.exists():
            status = json.loads(status_path.read_text(encoding="utf-8"))
            blocked = {f["id"] for f in status.get("blocked", [])}

    total = {"picked": 0, "done": 0, "blocked": 0, "todo": 0, "missed_ext": 0}
    rows: list[dict] = []
    for course in sorted(tree.get("courses", []), key=lambda c: c["name"]):
        name = course["name"]
        picked, skipped = collect(course, overrides)
        todo, done_here, blocked_here = [], 0, 0
        for f in picked:
            total["picked"] += 1
            if f["path"] in done:
                done_here += 1
                total["done"] += 1
            elif f["id"] in blocked:
                blocked_here += 1
                total["blocked"] += 1
            else:
                todo.append(f)
                total["todo"] += 1
        # 漏网：文件名像题目、但因后缀/目录被跳过的
        missed = [
            f
            for f in skipped
            if INCLUDE_RE.search(f["name"])
            and f["reason"] not in ("临时/系统文件",)
            and not f["reason"].startswith("单课排除")
        ]
        total["missed_ext"] += len(missed)
        rows.append(
            {"name": name, "files": course.get("files", 0), "picked": len(picked),
             "done": done_here, "blocked": blocked_here, "todo": len(todo),
             "missed": len(missed), "todo_files": todo, "missed_files": missed}
        )

    print(f"# 盘点：{args.tree}")
    print(f"合计：纳入 {total['picked']}，已入库 {total['done']}，被拦 {total['blocked']}，"
          f"待办 {total['todo']}，漏网(后缀/目录) {total['missed_ext']}\n")
    print("| 课程 | 网盘文件 | 纳入 | 已入库 | 被拦 | 待办 | 漏网 |")
    print("| --- | ---: | ---: | ---: | ---: | ---: | ---: |")
    for r in rows:
        print(f"| {r['name']} | {r['files']} | {r['picked']} | {r['done']} | "
              f"{r['blocked']} | {r['todo']} | {r['missed']} |")
    print()
    for r in rows:
        if not r["todo"] and not r["missed"]:
            continue
        print(f"## {r['name']}（待办 {r['todo']}，漏网 {r['missed']}）")
        for f in sorted(r["todo_files"], key=lambda x: x["path"])[: args.show_files]:
            rel = f["path"].split(f"/{r['name']}/", 1)
            rel = rel[1] if len(rel) > 1 else f["path"]
            print(f"  + {rel} ({f['size'] / 1024:.0f}KB) [{f['reason']}]")
        if len(r["todo_files"]) > args.show_files:
            print(f"  …还有 {len(r['todo_files']) - args.show_files} 个待办")
        for f in sorted(r["missed_files"], key=lambda x: x["path"])[:60]:
            rel = f["path"].split(f"/{r['name']}/", 1)
            rel = rel[1] if len(rel) > 1 else f["path"]
            print(f"  ? {rel} [{f['reason']}]")
        if len(r["missed_files"]) > 60:
            print(f"  …还有 {len(r['missed_files']) - 60} 个漏网")
        print()


if __name__ == "__main__":
    main()
