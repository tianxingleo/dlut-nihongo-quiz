"""补探：只探测某棵树里尚未有结论的新候选，并合并进探测结论文件。

用法：
  python -I scripts/pan/probe_delta.py --tree data/raw/pan/file-tree-01-full.json \\
      --status data/raw/pan/download-status-01-full.json
"""

from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from client import REPO_ROOT, load_token
from download import collect, load_overrides
from probe import probe_one


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--tree", required=True)
    ap.add_argument("--status", required=True)
    args = ap.parse_args()

    tree = json.loads((REPO_ROOT / args.tree).read_text(encoding="utf-8"))
    status_path = REPO_ROOT / args.status
    status = json.loads(status_path.read_text(encoding="utf-8"))
    known = {f["id"] for f in status["downloadable"] + status["blocked"]}
    overrides = load_overrides()
    token = load_token()

    fresh: list[dict] = []
    for course in tree["courses"]:
        picked, _ = collect(course, overrides)
        fresh += [f for f in picked if f["id"] not in known]
    print(f"待补探 {len(fresh)} 个", flush=True)
    ok = 0
    for f in sorted(fresh, key=lambda x: x["path"]):
        good, note = probe_one(f["id"], token)
        (status["downloadable"] if good else status["blocked"]).append({**f, "probe": note})
        ok += good
        time.sleep(0.15)
    status_path.write_text(json.dumps(status, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"补探完成：可下 {ok}/{len(fresh)}，已合并进 {args.status}", flush=True)


if __name__ == "__main__":
    main()
