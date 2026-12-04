"""列出网盘任意目录的大纲（只列目录与直接文件数），用来对照课程分类结构。

用法：
  python -I scripts/pan/outline.py                              # /00课程资料，3 层
  python -I scripts/pan/outline.py --path "/" --depth 2         # 群组根目录
  python -I scripts/pan/outline.py --path "/00课程资料/02大二基础必修课程" --depth 2

产物：
  data/raw/pan/outline.md    人读大纲（入库）
"""

from __future__ import annotations

import argparse
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from client import REPO_ROOT, ROOT_ID, list_folder, load_token

OUT_MD = REPO_ROOT / "data" / "raw" / "pan" / "outline.md"


def count_descendants(root_id: str, path: str, token: str, budget: list[int]) -> tuple[int, int]:
    """数一个目录下的文件总数与子目录总数（budget[0] 为剩余请求额度，用完就停）。"""
    files = dirs = 0
    try:
        entries = list_folder(root_id, path, token)
    except SystemExit as exc:  # api_post 重试用尽后抛 SystemExit
        return -1, -1
    budget[0] -= 1
    for ent in entries:
        if ent.get("is_dir"):
            dirs += 1
            if budget[0] <= 0:
                continue
            time.sleep(0.12)
            sub_files, sub_dirs = count_descendants(root_id, ent["path"], token, budget)
            if sub_files < 0:
                return -1, -1
            files += sub_files
            dirs += sub_dirs
        else:
            files += 1
    return files, dirs


def walk(root_id: str, path: str, token: str, depth: int, max_depth: int, budget: list[int], lines: list[str]):
    entries = list_folder(root_id, path, token)
    budget[0] -= 1
    folders = [e for e in entries if e.get("is_dir")]
    loose = [e for e in entries if not e.get("is_dir")]
    if loose and depth > 0:
        names = "、".join(str(e.get("name")) for e in loose[:6])
        more = f" 等{len(loose)}个" if len(loose) > 6 else ""
        lines.append(f"{'  ' * (depth + 1)}- （散文件 {len(loose)} 个：{names}{more}）")
    for ent in folders:
        name = str(ent.get("name"))
        total_files = total_dirs = None
        # 最深一层不再往下列目录，但给出规模，便于判断这门课有多少东西
        if depth + 1 >= max_depth:
            if budget[0] > 0:
                time.sleep(0.12)
                total_files, total_dirs = count_descendants(root_id, ent["path"], token, budget)
        lines.append(f"{'  ' * (depth + 1)}- {name}")
        if total_files is not None:
            mark = "" if budget[0] > 0 else "（额度用尽，未数完）"
            lines.append(f"{'  ' * (depth + 1)}  - 共 {total_files} 个文件、{total_dirs} 个子目录{mark}")
        if depth + 1 < max_depth:
            time.sleep(0.12)
            walk(root_id, ent["path"], token, depth + 1, max_depth, budget, lines)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default="/00课程资料")
    ap.add_argument("--depth", type=int, default=3)
    ap.add_argument("--budget", type=int, default=400, help="最多发出的列目录请求数")
    ap.add_argument("--out", default="", help="输出文件（默认 data/raw/pan/outline.md）")
    args = ap.parse_args()

    token = load_token()
    budget = [args.budget]
    lines = [f"# 网盘目录大纲：{args.path}", "", f"- 层数：{args.depth}；请求额度：{args.budget}", ""]
    walk(ROOT_ID, args.path, token, 0, args.depth, budget, lines)
    text = "\n".join(lines) + "\n"
    out_md = Path(args.out) if args.out else OUT_MD
    out_md.parent.mkdir(parents=True, exist_ok=True)
    out_md.write_text(text, encoding="utf-8")
    sys.stdout.reconfigure(encoding="utf-8")
    print(text)
    print(f"剩余请求额度：{budget[0]}；已写入 {out_md}")


if __name__ == "__main__":
    main()
