"""给本地管线课程（军理/史纲/微积分/综日1）下载网盘补充文件。

这些课在 course-mapping.json 里没有条目（题库由本地 md 解析器生成），
走 download.py 会被当成暂缓课跳过，所以按探测结论里 downloadable 的文件直下。

用法：
  python -I scripts/pan/download_supplements.py --status data/raw/pan/download-status-01-full.json \\
      --course 中国近现代史纲要 --dest data/downloads/supplements/history

产物：<dest>/… 原文件 + <dest>/sources-manifest.json（转写代理的输入清单）。
"""

from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from client import REPO_ROOT, ROOT_ID, download_file, load_token


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--status", required=True)
    ap.add_argument("--course", required=True, help="网盘课程名（逗号分隔多选，子串匹配）")
    ap.add_argument("--dest", required=True)
    args = ap.parse_args()

    status = json.loads((REPO_ROOT / args.status).read_text(encoding="utf-8"))
    keys = [k.strip() for k in args.course.split(",") if k.strip()]
    dest_root = REPO_ROOT / args.dest
    token = load_token()
    manifest = []
    ok = skip = fail = 0
    for f in sorted(status.get("downloadable", []), key=lambda x: x["path"]):
        course = f["path"].rsplit("/", 1)[0]
        # 取网盘课程名：路径中分区目录之后的第一段
        parts = f["path"].split("/")
        name = parts[3] if len(parts) > 3 else ""
        if not any(k in name for k in keys):
            continue
        rel = f["path"].split(f"/{name}/", 1)[1]
        dest = dest_root / rel
        entry = {"path": f["path"], "name": f["name"], "id": f["id"], "size": f["size"],
                 "local": str(dest.relative_to(REPO_ROOT))}
        if dest.exists() and dest.stat().st_size == f["size"]:
            entry["status"] = "exists"
            skip += 1
        else:
            try:
                download_file(ROOT_ID, f["id"], token, dest)
                entry["status"] = "downloaded"
                ok += 1
            except Exception as exc:  # noqa: BLE001
                entry["status"] = f"failed: {exc}"[:200]
                fail += 1
                print(f"  ! {rel}：{exc}", flush=True)
        manifest.append(entry)
        time.sleep(0.05)
    (dest_root / "sources-manifest.json").write_text(
        json.dumps({"files": manifest}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{args.course}：新增 {ok}，已存在 {skip}，失败 {fail} → {args.dest}", flush=True)


if __name__ == "__main__":
    main()
