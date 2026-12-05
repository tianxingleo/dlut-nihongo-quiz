"""按精选规则下载题目原文件（不含课件/教材/视频/代码）。

用法：
  python -I scripts/pan/download.py --dry-run                    # 全课程试算（不下载）
  python -I scripts/pan/download.py --course 数据结构 --dry-run  # 单课试算
  python -I scripts/pan/download.py --course 数据结构与算法（软国）
  python -I scripts/pan/download.py --all                        # 全量下载（约 2GB，按课断点续传）
  python -I scripts/pan/download.py --tree data/raw/pan/file-tree-01.json \\
      --dest data/downloads/freshman --raw data/raw/freshman --course 线性代数 --dry-run

产物：
  data/downloads/sophomore/<网盘课程名>/...   # 原文件（不入库，已忽略）
  data/raw/sophomore/<课程键>/sources-manifest.json  # 清单（入库）
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from client import REPO_ROOT, ROOT_ID, download_file, load_token

TREE_JSON = REPO_ROOT / "data" / "raw" / "pan" / "file-tree.json"
MAPPING_JSON = REPO_ROOT / "data" / "raw" / "pan" / "course-mapping.json"
STATUS_JSON = REPO_ROOT / "data" / "raw" / "pan" / "download-status.json"
OVERRIDES_JSON = REPO_ROOT / "data" / "raw" / "pan" / "download-overrides.json"
DOWNLOAD_ROOT = REPO_ROOT / "data" / "downloads" / "sophomore"

# 路径命中任一即视为题目（目录名或文件名）
INCLUDE_RE = re.compile(
    r"exam|真题|试卷|学习通|test_|测试|测验|检测|exercise|练习|习题|作业|hw|上机|模拟|期中|期末"
    r"|往年|自测|mock|quiz|试题|演習|期中期末题|期末突击|作业及答案|习题集|课后"
    r"|答案补全|单词测试答案|学习通答案|answer_2018|anser_2018|回忆版|答案详解"
    r"|题库|刷题",
    re.IGNORECASE,
)
# 路径命中任一即排除（优先级高于纳入；答案类文件除外，见下方）
EXCLUDE_RE = re.compile(
    r"ppt|ebook|教材|讲义|lecture|slide|video_|课件|课程心得|发表要求"
    r"|工艺实践|实验报告|课程文件|复习笔记|公式总结|题库说明",
    re.IGNORECASE,
)
# 文件名命中任一即排除
EXCLUDE_FILE_RE = re.compile(r"^Thumbs\.db$|^~\$|^\.~?\$|^\.DS_Store$", re.IGNORECASE)
# 允许下载的后缀（zip 下载后需手工解包复查；xlsx/xls/csv 用 openpyxl 转写）
ALLOWED_EXTS = {".pdf", ".doc", ".docx", ".md", ".txt", ".jpg", ".jpeg", ".png", ".webp", ".bmp", ".tiff", ".tif", ".zip", ".xlsx", ".xls", ".csv"}
# 文件名命中任一即保留，不受课件/教材目录排除影响（如 ppt 目录下的真题、期末试卷）
ANSWER_FILE_RE = re.compile(
    r"习题解答|习题答案|课后习题答案|课后题答案|作业.*答案|答案.*详解"
    r"|真题|原题|试卷|试题|考题|回忆版|样卷|模拟题|模拟卷|模拟考试"
    r"|期中|期末考试|题库|刷题|习题|练习题"
    r"|作业\.(pdf|docx?|md|txt|xlsx?|csv)$",
    re.IGNORECASE,
)


def load_overrides() -> dict:
    if OVERRIDES_JSON.exists():
        return json.loads(OVERRIDES_JSON.read_text(encoding="utf-8"))
    return {"include": {}, "exclude": {}}


def wanted(course: str, path: str, name: str, overrides: dict) -> tuple[bool, str]:
    for pat in overrides.get("exclude", {}).get(course, []):
        if pat in path:
            return False, f"单课排除:{pat}"
    for pat in overrides.get("include", {}).get(course, []):
        if pat in path:
            return True, f"单课纳入:{pat}"
    if EXCLUDE_FILE_RE.search(name):
        return False, "临时/系统文件"
    ext = Path(name).suffix.lower()
    if ext not in ALLOWED_EXTS:
        return False, f"后缀{ext or '无'}不在题目格式内"
    if ANSWER_FILE_RE.search(name):
        return True, "答案类文件保留"
    if EXCLUDE_RE.search(path):
        return False, "课件/教材/视频目录"
    if INCLUDE_RE.search(path):
        return True, "命中题目关键词"
    return False, "未命中题目关键词"


def course_key_of(name: str, mapping: dict, tree: str = "") -> str | None:
    cands = [c for c in mapping.get("courses", []) if c["name"] == name]
    if len(cands) > 1 and tree:
        # 同名课程（如凌水与开发区的编译原理）：优先用标注了来源树的条目
        scoped = [c for c in cands if c.get("tree") and Path(tree).name == c["tree"]]
        if scoped:
            return scoped[0]["category"]
        unscoped = [c for c in cands if not c.get("tree")]
        if unscoped:
            return unscoped[0]["category"]
    for course in mapping.get("courses", []):
        if course["name"] == name:
            return course["category"]
    return None


def collect(course_node: dict, overrides: dict) -> tuple[list, list]:
    name = course_node["name"]
    picked, skipped = [], []
    stack = [course_node]
    while stack:
        node = stack.pop()
        for child in node.get("children", []):
            if child.get("is_dir"):
                stack.append(child)
            else:
                ok, reason = wanted(name, child["path"], child["name"], overrides)
                (picked if ok else skipped).append({**child, "reason": reason})
    return picked, skipped


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--course", default="", help="只处理网盘名包含该关键字的课程")
    ap.add_argument("--all", action="store_true", help="全量下载（默认只试算）")
    ap.add_argument("--dry-run", action="store_true", help="只列清单不下载")
    ap.add_argument("--tree", default="", help="文件树（默认 data/raw/pan/file-tree.json）")
    ap.add_argument("--status", default="", help="探测结论（默认 data/raw/pan/download-status.json）")
    ap.add_argument("--dest", default="", help="下载根目录（默认 data/downloads/sophomore）")
    ap.add_argument("--raw", default="", help="清单根目录（默认 data/raw/sophomore）")
    args = ap.parse_args()

    tree_json = Path(args.tree) if args.tree else TREE_JSON
    status_json = Path(args.status) if args.status else STATUS_JSON
    if args.tree and not tree_json.is_absolute():
        tree_json = REPO_ROOT / tree_json
    if args.status and not status_json.is_absolute():
        status_json = REPO_ROOT / status_json
    download_root = (REPO_ROOT / args.dest) if args.dest else DOWNLOAD_ROOT
    raw_root = (REPO_ROOT / args.raw) if args.raw else None
    tree = json.loads(tree_json.read_text(encoding="utf-8"))
    mapping = json.loads(MAPPING_JSON.read_text(encoding="utf-8"))
    overrides = load_overrides()
    blocked_ids: set[str] = set()
    if status_json.exists():
        try:
            status = json.loads(status_json.read_text(encoding="utf-8"))
            blocked_ids = {f["id"] for f in status.get("blocked", [])}
            print(f"已载入探测结论：{len(blocked_ids)} 个被拦文件将跳过", flush=True)
        except (json.JSONDecodeError, KeyError):
            pass

    courses = tree["courses"]
    if args.course:
        keys = [k.strip() for k in args.course.split(",") if k.strip()]
        courses = [c for c in courses if any(k in c["name"] for k in keys)]
        if not courses:
            raise SystemExit(f"没有匹配 --course={args.course} 的课程")
    print(f"待处理 {len(courses)} 门课程", flush=True)

    total_files = total_bytes = 0
    for course in sorted(courses, key=lambda c: c["name"]):
        name = course["name"]
        key = course_key_of(name, mapping, str(tree_json))
        picked, skipped = collect(course, overrides)
        size = sum(f["size"] for f in picked)
        total_files += len(picked)
        total_bytes += size
        print(f"\n【{name}】→ {key or '（暂缓课，无课程键）'}", flush=True)
        print(f"  纳入 {len(picked)} 个（{size / 1024 / 1024:.1f}MB），跳过 {len(skipped)} 个", flush=True)
        for f in sorted(picked, key=lambda x: x["path"])[:40]:
            rel = f["path"].split(f"/{name}/", 1)[1] if f"/{name}/" in f["path"] else f["path"]
            print(f"    + {rel} ({f['size'] / 1024:.0f}KB) [{f['reason']}]", flush=True)
        if len(picked) > 40:
            print(f"    …还有 {len(picked) - 40} 个", flush=True)
        if args.dry_run or not args.all and not args.course:
            continue
        if not key:
            print("  暂缓课，跳过下载", flush=True)
            continue
        token = load_token()
        dest_root = download_root / name
        ok_count = fail_count = skip_count = blocked_count = 0
        manifest = []
        for f in sorted(picked, key=lambda x: x["path"]):
            rel = f["path"].split(f"/{name}/", 1)[1] if f"/{name}/" in f["path"] else Path(f["path"]).name
            dest = dest_root / rel
            entry = {"path": f["path"], "name": f["name"], "id": f["id"], "size": f["size"], "local": str(dest.relative_to(REPO_ROOT))}
            if f["id"] in blocked_ids:
                entry["status"] = "blocked-skipped"
                blocked_count += 1
                manifest.append(entry)
                continue
            if dest.exists() and dest.stat().st_size == f["size"]:
                skip_count += 1
                entry["status"] = "exists"
                manifest.append(entry)
                continue
            try:
                download_file(ROOT_ID, f["id"], token, dest)
                ok_count += 1
                entry["status"] = "downloaded"
            except Exception as exc:  # noqa: BLE001 - 单文件失败记账后继续
                fail_count += 1
                entry["status"] = f"failed: {exc}"[:200]
                print(f"    ! 下载失败 {rel}：{exc}", flush=True)
            manifest.append(entry)
            time.sleep(0.1)
        # 清单落盘：显式给了 --raw 就听它的（如毛中特根目录包进 staging 待合并），
        # 否则跟映射的 data_dir 走（ai-basics 这类 data_dir 与下载分区不一致的课）
        if raw_root is not None:
            out_dir = raw_root / key
        else:
            entry = next(c for c in mapping["courses"] if c["category"] == key)
            out_dir = REPO_ROOT / entry["data_dir"]
        out_dir.mkdir(parents=True, exist_ok=True)
        (out_dir / "sources-manifest.json").write_text(
            json.dumps({"course": name, "key": key, "files": manifest}, ensure_ascii=False, indent=1),
            encoding="utf-8",
        )
        print(f"  下载完成：新增 {ok_count}，已存在 {skip_count}，被拦跳过 {blocked_count}，失败 {fail_count}", flush=True)

    print(f"\n合计纳入 {total_files} 个文件，{total_bytes / 1024 / 1024 / 1024:.2f}GB", flush=True)
    if args.dry_run or not (args.all or args.course):
        print("试算模式，未下载。加 --course <课名> 下载单课，或 --all 全量下载。", flush=True)


if __name__ == "__main__":
    main()
