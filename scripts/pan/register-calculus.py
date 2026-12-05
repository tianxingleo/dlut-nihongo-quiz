"""微积分 1/2 网盘补充：把解析器新产出的 6 个题库注册进站点。

复用 pdf-ocr/6_publish.py 的补丁函数（与 register-course.py 同一套 6 处注册点），
只是元数据手写（本地管线课不在 course-mapping.json 里）。

用法：python scripts/pan/register-calculus.py [--dry-run]
"""

from __future__ import annotations

import argparse
import importlib.util
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO_ROOT / "pdf-ocr"))

spec = importlib.util.spec_from_file_location("pub", REPO_ROOT / "pdf-ocr" / "6_publish.py")
pub = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pub)

HINT_PAPER = "按年份与原卷顺序整理；证明题请先独立作答，再对照解析。"
HINT_SOURCE = "按来源顺序整理；计算题请先独立作答，再对照解析。"

# (分类键, 短名, 长名, 描述, 题单提示, 目标入口)
NEW_BANKS = [
    (
        "calculus1-final",
        "2020–2025 年期末合集",
        "微积分1 · 2020–2025 年期末合集",
        "按原卷核对 · 含计算与证明题",
        HINT_PAPER,
        "math",
    ),
    (
        "calculus1-midterm-supp",
        "期中差异补遗",
        "微积分1 · 期中差异补遗",
        "2019 工数差异 3 题 · 按原卷核对",
        HINT_PAPER,
        "math",
    ),
    (
        "calculus2-midterm",
        "历年期中",
        "微积分2 · 历年期中",
        "按原卷核对 · 含计算与证明题",
        HINT_PAPER,
        "calculus2",
    ),
    (
        "calculus2-final",
        "历年期末",
        "微积分2 · 历年期末",
        "按原卷核对 · 含计算与证明题",
        HINT_PAPER,
        "calculus2",
    ),
    (
        "calculus2-exercise",
        "习题课精选",
        "微积分2 · 习题课精选",
        "习题课讲义精选 · 含计算题",
        HINT_SOURCE,
        "calculus2",
    ),
    (
        "calculus2-mooc",
        "慕课单元测验",
        "微积分2 · 慕课单元测验",
        "慕课单元测验精选 · 含计算题",
        HINT_SOURCE,
        "calculus2",
    ),
]

ENTRY_DESC = {
    "math": "2010–2017 期中合集 · 2018/2019/2024/2025 期中 · 2020–2025 期末",
    "calculus2": "2024 春过程考 2 套 · 期中/期末/习题/慕课 · 第 1–18 课核心笔记",
}


def build_meta(key: str, short: str, long: str, desc: str, hint: str, entry: str) -> dict:
    return {
        "short": short,
        "long": long,
        "desc": desc,
        "icon": "微" if entry == "math" else "积",
        "bankFile": f"{key}-question-bank.json",
        "groupViewTitle": "选择题单",
        "groupViewHint": hint,
        "entryKey": entry,
        "entryName": "",
        "entryIcon": "",
        "entryStage": "freshman",
        "entryKind": "",
        "entryTrack": "",
    }


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    order: dict = {"mode": "keep"}
    for key, short, long, desc, hint, entry in NEW_BANKS:
        meta = build_meta(key, short, long, desc, hint, entry)
        changed: list[str] = []
        entries_rel = pub.ENTRIES_RELATIVE
        entries_path = REPO_ROOT / entries_rel
        original, crlf = pub.read_source(entries_path)
        updated, detail = pub.patch_entries(original, key, meta, order)
        if updated != original:
            changed.append(f"{entries_rel}（{detail}）")
            if not args.dry_run:
                pub.write_source(entries_path, updated, crlf)
        for rel, patcher in pub.PATCHERS:
            path = REPO_ROOT / rel
            original, crlf = pub.read_source(path)
            updated, detail = patcher(original, key, meta, order)
            if updated != original:
                changed.append(f"{rel}（{detail}）")
                if not args.dry_run:
                    pub.write_source(path, updated, crlf)
        print(f"{key}: " + ("；".join(changed) if changed else "无变化"))
    if not args.dry_run:
        # 入口副标题同步新题单
        entries_path = REPO_ROOT / pub.ENTRIES_RELATIVE
        original, crlf = pub.read_source(entries_path)
        updated = original
        for entry_key, desc in ENTRY_DESC.items():
            import re

            pattern = re.compile(
                rf"(    key: '{re.escape(entry_key)}',\n    name: '[^\n]*',\n    icon: '[^\n]*',\n    desc: ')[^']*(',)",
            )
            updated = pattern.sub(rf"\g<1>{desc}\g<2>", updated, count=1)
        if updated != original:
            pub.write_source(entries_path, updated, crlf)
            print(f"{pub.ENTRIES_RELATIVE}（入口副标题同步）")
        touched = [
            "src/types/question.ts",
            "src/config/categories.ts",
            "src/config/entries.ts",
            "src/config/categories.test.ts",
            "scripts/generate-meta.mjs",
            "scripts/audit-banks.mjs",
        ]
        subprocess.run(
            "npx prettier --write " + " ".join(touched), cwd=REPO_ROOT, shell=True, check=False
        )


if __name__ == "__main__":
    main()
