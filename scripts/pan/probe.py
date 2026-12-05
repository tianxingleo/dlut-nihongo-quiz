"""探测每个题目候选文件是否真能下载（小流量试读）。

背景：网盘旧存储部分对象损坏，下载接口返回 500，且与上传日期无严格对应，
只能逐个试读。试读只取前 10 字节，867 个文件约 5 分钟。

用法：
  python -I scripts/pan/probe.py                       # 探测全部精选文件
  python -I scripts/pan/probe.py --course 操作系统     # 只探某课
  python -I scripts/pan/probe.py --tree data/raw/pan/file-tree-01.json \\
      --status data/raw/pan/download-status-01.json --course 线性代数

产物：data/raw/pan/download-status.json（downloadable / blocked / errors）
"""

from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

sys.path.insert(0, str(Path(__file__).resolve().parent))
from client import BASE_URL, REPO_ROOT, ROOT_ID, load_token
from download import collect, load_overrides

TREE_JSON = REPO_ROOT / "data" / "raw" / "pan" / "file-tree.json"
STATUS_JSON = REPO_ROOT / "data" / "raw" / "pan" / "download-status.json"


def probe_one(file_id: str, token: str, timeout: int = 20) -> tuple[bool, str]:
    url = f"{BASE_URL}/v1/roots/{quote(ROOT_ID)}/files/{quote(file_id)}?token={quote(token)}&bytes=10"
    try:
        req = Request(url, method="GET", headers={"User-Agent": "Mozilla/5.0"})
        with urlopen(req, timeout=timeout) as resp:
            body = resp.read()
            if resp.status == 200 and body:
                return True, f"ok:{len(body)}B"
            return False, f"status={resp.status}"
    except HTTPError as exc:
        return False, f"HTTP{exc.code}"
    except (URLError, TimeoutError) as exc:
        return False, f"net:{exc}"[:80]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--course", default="")
    ap.add_argument("--tree", default="", help="文件树（默认 data/raw/pan/file-tree.json）")
    ap.add_argument("--status", default="", help="输出探测结论（默认 data/raw/pan/download-status.json）")
    args = ap.parse_args()

    tree_json = Path(args.tree) if args.tree else TREE_JSON
    status_json = Path(args.status) if args.status else STATUS_JSON
    if args.tree and not tree_json.is_absolute():
        tree_json = REPO_ROOT / tree_json
    if args.status and not status_json.is_absolute():
        status_json = REPO_ROOT / status_json
    tree = json.loads(tree_json.read_text(encoding="utf-8"))
    overrides = load_overrides()
    token = load_token()

    courses = tree["courses"]
    if args.course:
        keys = [k.strip() for k in args.course.split(",") if k.strip()]
        courses = [c for c in courses if any(k in c["name"] for k in keys)]
    print(f"待探测 {len(courses)} 门课程", flush=True)

    downloadable, blocked = [], []
    for course in sorted(courses, key=lambda c: c["name"]):
        picked, _ = collect(course, overrides)
        ok_count = 0
        for f in sorted(picked, key=lambda x: x["path"]):
            good, note = probe_one(f["id"], token)
            (downloadable if good else blocked).append({**f, "probe": note})
            ok_count += good
            time.sleep(0.15)
        print(f"  {course['name']}：可下 {ok_count}/{len(picked)}", flush=True)

    status_json.write_text(
        json.dumps({"downloadable": downloadable, "blocked": blocked}, ensure_ascii=False, indent=1),
        encoding="utf-8",
    )
    ok_bytes = sum(f["size"] for f in downloadable)
    bad_bytes = sum(f["size"] for f in blocked)
    print(f"\n可下载 {len(downloadable)} 个（{ok_bytes / 1024 / 1024:.0f}MB）", flush=True)
    print(f"被拦 {len(blocked)} 个（{bad_bytes / 1024 / 1024:.0f}MB）", flush=True)
    print(f"已保存 {status_json}", flush=True)


if __name__ == "__main__":
    main()
