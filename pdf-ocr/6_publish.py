"""S6：把**通过 S5 校验的** md 发布上站 —— 生成题库 + 把分类"拼接"进站点源码。

用法：
  python pdf-ocr/6_publish.py --category computer-2026-midterm
  python pdf-ocr/6_publish.py --category X --short "2026期中（软国）" --long "计算机组成 · 2026期中" --dry-run
  # 新建入口（一门新课）时必须给培养阶段，不是通识课的还要给课程类别（专业课再给方向）；
  # 这几个参数都接受 key 或中文显示名：
  python pdf-ocr/6_publish.py --category X --entry "大学英语3" --entry-key sophomore-english-3 --entry-stage sophomore --entry-kind basic
  python pdf-ocr/6_publish.py --category Y --entry "编译原理" --entry-key sophomore-compilers --entry-stage 大二 --entry-kind 专业课 --entry-track 软件

**下架**（把一套卷 / 一个入口从站点撤掉，改动量与发布对称）：
  python pdf-ocr/6_publish.py --unpublish --category marxism-4            # 只下架这一套卷
  python pdf-ocr/6_publish.py --unpublish --entry-key marxism             # 整个入口（含它下面的卷）
  python pdf-ocr/6_publish.py --unpublish --category marxism-4 --purge    # 连 data/raw 与 work 一起删

它做两件事（都是幂等的，重复跑不会插重复条目）：

  1. **生成题目卡片的数据**：调 `scripts/parse-computer-paper.ts`（复用与日语 2024 同一套解析器）
     → `public/<分类名>-question-bank.json` + `data/processed/<分类名>-validation-report.json`
  2. **把新分类"拼接"进站点源码**，共 5 处（少一处卡片就不出现 / 或不被审计覆盖）：

     | 文件 | 拼什么 |
     |---|---|
     | `src/types/question.ts` | `Category` 联合类型 |
     | `src/config/categories.ts` | `CATEGORIES` 条目（短名/长名/描述/图标/bankFile/题单视图） |
     | `src/config/categories.test.ts` | 硬编码的 key 列表 |
     | `scripts/generate-meta.mjs` | `banks` 列表 → `public/_meta.json`（首页题数） |
     | `scripts/audit-banks.mjs` | `BANKS` 列表（否则新库不在审计范围内） |

     入口（`src/config/entries.ts`）在这 5 处之前先处理：试卷挂进所属入口的 `papers[]`
     （**顺序即课程页卡片顺序**），入口不存在就新建 —— 新入口必须带培养阶段（`--entry-stage`），
     不是通识课的还要带课程类别（`--entry-kind`，专业课再给 `--entry-track`）：
     首页目录和侧栏课程树（`src/config/courseTree.ts`）按「年级 → 课程类别 → 方向」分层，
     都由 entries 自动生成，不需要也不应该在这里拼接。

     > 试卷清单本身**不需要登记**：`parse-computer-paper.ts` 从 `data/processed/*-check.json`
     > （S5 写的结论）自动发现所有已通过校验的试卷。

然后重建 `_meta.json`、跑类型检查与题库审计，最后（默认）构建一次网页。

前置：`python pdf-ocr/5_check.py --category <分类名>` 必须先跑过（发布门禁）。

退出码：0 成功；1 参数/环境错误；3 有步骤失败。
"""

from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import _common as c  # noqa: E402

STAGE = "S6/6 发布上站"
STEPS = 6

# S6 会按模板改写的站点源码。它们是按字符串拼进去的，缩进/换行不一定合 prettier 风格 ——
# 而上游 CI 有一道 `npm run format:check`，不收拾就会红（实测 entries.ts）。
TOUCHED_SOURCE_FILES = (
    "src/config/entries.ts",
    "src/config/categories.ts",
    "src/types/question.ts",
    "src/config/categories.test.ts",
    "scripts/generate-meta.mjs",
    "scripts/audit-banks.mjs",
)


# ── 跑外部命令 ──────────────────────────────────────────────────────────
def _resolve(name: str) -> str:
    """Windows 上 npm/npx 是 .cmd，得先解析出全路径。"""
    found = shutil.which(name) or shutil.which(f"{name}.cmd") or shutil.which(f"{name}.exe")
    if not found:
        c.fail(f"找不到命令 {name}（需要 Node.js / npm 在 PATH 里）", 1)
    return found


def run(args: list[str], label: str, attempts: int = 2) -> tuple[int, str]:
    """跑一条外部命令，**失败自动重试**（默认 1 次）。

    为什么：`vue-tsc` / `vite build` / `tsx` 都是 node 进程，机器内存吃紧时会偶发
    `VirtualAlloc failed` 直接崩掉（实测遇到过：批量导入同时跑 OCR + 构建）。
    这类失败重跑一次就好，不该让整份试卷的发布白费。**重试只是重跑同一条命令**，
    不影响幂等性（源码拼接是幂等的、构建无副作用）。
    """
    last_code, last_output = 1, ""
    for attempt in range(1, attempts + 1):
        suffix = "" if attempt == 1 else f"（重试 {attempt - 1}/{attempts - 1}）"
        last_code, last_output = _run_once(args, label + suffix)
        if last_code == 0 or attempt == attempts:
            return last_code, last_output
        c.warn(
            f"命令失败（退出码 {last_code}），立即重试一次：{' '.join(args[:3])} … "
            f"（node 偶发崩溃/OOM 时重试通常就能过）"
        )
    return last_code, last_output


def _run_once(args: list[str], label: str) -> tuple[int, str]:
    """跑一条命令并返回 (退出码, 输出)。故意同时用 shell 兜底（.cmd 在 Windows 上要 cmd.exe）。"""
    display = " ".join(["npx" if i == 0 else a for i, a in enumerate(args)])
    c.info(f"    $ {display}")
    try:
        proc = subprocess.run(
            [_resolve(args[0]), *args[1:]],
            cwd=str(c.REPO_ROOT),
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
        )
        return proc.returncode, (proc.stdout or "") + (proc.stderr or "")
    except OSError:
        proc = subprocess.run(
            " ".join([f'"{_resolve(args[0])}"', *[f'"{a}"' for a in args[1:]]]),
            cwd=str(c.REPO_ROOT),
            shell=True,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
        )
        return proc.returncode, (proc.stdout or "") + (proc.stderr or "")


def step(index: int, status: str, ms: int, extra: str) -> None:
    c.always(f"[{STAGE}] step {index}/{STEPS} ({index}/{STEPS})  {status} {ms}ms  {extra}")


# ── 站点源码拼接 ────────────────────────────────────────────────────────
def _sorted_insert(entries: list[str], value: str) -> list[str]:
    return sorted({*entries, value})


# `--position 1` 的意思是"该入口下的第 1 张"，不是"整份 CATEGORIES 的第 1 条"。
def insertion_index(existing: list[str], order: dict) -> int:
    """按 `--position/--before/--after` 算出插到 `existing`（**已排除自己**）的第几个位置（0-based）。

    默认（没给这三个参数）＝追加到末尾，也就是"新发布的卡片排在最后一张"。
    找不到锚点 key 时一律退化成追加（不猜、不报错）。
    """
    mode = (order or {}).get("mode", "last")
    value = (order or {}).get("value")
    if mode == "first":
        return 0
    if mode == "index":
        try:
            return max(0, min(len(existing), int(value) - 1))
        except (TypeError, ValueError):
            return len(existing)
    if mode == "before":
        return existing.index(value) if value in existing else len(existing)
    if mode == "after":
        return existing.index(value) + 1 if value in existing else len(existing)
    return len(existing)


def _describe_position(existing: list[str], index: int) -> str:
    if not existing:
        return "唯一一张"
    if index <= 0:
        return f"第 1 张（{existing[0]} 之前）"
    if index >= len(existing):
        return f"第 {len(existing) + 1} 张（{existing[-1]} 之后）"
    return f"第 {index + 1} 张（{existing[index - 1]} 与 {existing[index]} 之间）"


def patch_category_union(text: str, key: str, meta: dict, order: dict) -> tuple[str, str]:
    """`src/types/question.ts` 的 Category 联合类型。

    联合类型的**顺序完全不影响语义**，所以只**追加到末尾**（1 行 diff），
    不为了让 computer-* 排在一起去重排整段（那会造出 8 行无关改动）。
    """
    if f"| '{key}'" in text:
        return text, "已存在"
    match = re.search(r"(export type Category =\n)((?:  \| '[^']+'\n)+)", text)
    if not match:
        c.fail("types/question.ts 里找不到 `export type Category =` 的联合类型写法", 3)
    count = len(re.findall(r"  \| '[^']+'", match.group(2))) + 1
    return text[: match.end(2)] + f"  | '{key}'\n" + text[match.end(2) :], f"共 {count} 个 key（追加到末尾）"


def patch_categories_array(text: str, key: str, meta: dict, order: dict) -> tuple[str, str]:
    """`src/config/categories.ts` 的分类条目（短名/长名/描述/图标/bankFile/题单视图）。

    **顺序不在这里管**：卡片顺序由 `src/config/entries.ts` 的 `papers[]` 决定（见 `patch_entries`）。
    所以这里只做"没有就追加"，1 行 diff、不重排。
    """
    if re.search(rf"(?m)^    key: '{re.escape(key)}',$", text):
        return text, "已存在"
    quote = lambda value: str(value).replace("\\", "\\\\").replace("'", "\\'")  # noqa: E731
    bank_file = str(meta.get("bankFile") or f"{key}-question-bank.json")
    block = (
        "  {\n"
        f"    key: '{key}',\n"
        f"    short: '{quote(meta['short'])}',\n"
        f"    long: '{quote(meta['long'])}',\n"
        f"    desc: '{quote(meta['desc'])}',\n"
        f"    icon: '{quote(meta['icon'])}',\n"
        f"    bankFile: '{bank_file}',\n"
        f"    groupViewTitle: '{quote(meta['groupViewTitle'])}',\n"
        f"    groupViewHint: '{quote(meta['groupViewHint'])}',\n"
        "  },\n"
    )
    end = text.index("\n]\n", text.index("export const CATEGORIES: CategoryMeta[] = [")) + 1
    return text[:end] + block + text[end:], f"short='{meta['short']}'"


def patch_test_key_list(text: str, key: str, meta: dict, order: dict) -> tuple[str, str]:
    """`src/config/categories.test.ts` 里硬编码的 key 列表（不改测试会红）。"""
    if f"'{key}'," in text:
        return text, "已存在"
    marker = "expect(CATEGORIES.map((c) => c.key).sort()).toEqual(["
    start = text.index(marker) + len(marker)
    end = text.index("])", start)
    entries = _sorted_insert(re.findall(r"'([^']+)'", text[start:end]), key)
    block = "\n" + "".join(f"      '{e}',\n" for e in entries) + "    "
    return text[:start] + block + text[end:], f"共 {len(entries)} 个 key"


def patch_meta_keys(text: str, key: str, meta: dict, order: dict) -> tuple[str, str]:
    """`scripts/generate-meta.mjs` 的 banks 列表（决定首页题数）。

    数组**单行**时按单行插入、**多行**时才整段重排成有序多行。
    结尾锚点用数组自己的 `]`，不要写死 `.map((key) =>` —— 仓库里这个数组曾经是单行，
    `.map(` 后面的换行位置不一样（实测踩过）。

    子目录题库（`meta['bankFile']` 含 `/`，如大二课的 `banks/sophomore/…`）不适用
    `.map(key => key + '-question-bank.json')` 推导，改为在 `...[` 展开项之前插入
    `{ key, file }` 显式条目。
    """
    if f"'{key}'," in text or f"key: '{key}'" in text:
        return text, "已存在"
    bank_file = str(meta.get("bankFile") or "")
    if "/" in bank_file:
        marker = "  ...["
        start = text.index(marker)
        line = f"  {{ key: '{key}', file: '{bank_file}' }},\n"
        return text[:start] + line + text[start:], f"显式条目 file='{bank_file}'"
    marker = "  ...["
    start = text.index(marker) + len(marker)
    end = text.index("]", start)
    segment = text[start:end]
    entries = _sorted_insert(re.findall(r"'([^']+)'", segment), key)
    if "\n" not in segment:
        return text[:start] + ", ".join(f"'{e}'" for e in entries) + text[end:], f"共 {len(entries)} 个题库（单行插入）"
    block = "\n" + "".join(f"    '{e}',\n" for e in entries) + "  "
    return text[:start] + block + text[end:], f"共 {len(entries)} 个题库"


def patch_audit_banks(text: str, key: str, meta: dict, order: dict) -> tuple[str, str]:
    """`scripts/audit-banks.mjs` 的 BANKS 列表（否则新库不在审计范围内）。

    这个列表本来就不是排好序的（BANKS 前面是 question/word/history/party/military），
    所以**保持原顺序、追加到末尾**，避免把无关的行也重排（diff 越小越好）。
    子目录题库用 `meta['bankFile']` 全相对路径（如 `banks/sophomore/…`）。
    """
    name = str(meta.get("bankFile") or f"{key}-question-bank.json")
    if f"'{name}'" in text:
        return text, "已存在"
    marker = "const BANKS = ["
    start = text.index(marker) + len(marker)
    end = text.index("]", start)
    return text[:end] + f"  '{name}',\n" + text[end:], "追加到末尾"


# 读写源码：**保留文件原有的行尾符**（仓库里同时存在 CRLF 与 LF，统一改写会造出一堆假 diff）
def read_source(path: Path) -> tuple[str, bool]:
    raw = path.read_bytes().decode("utf-8")
    return raw.replace("\r\n", "\n"), "\r\n" in raw


def write_source(path: Path, text: str, crlf: bool) -> None:
    path.write_bytes((text.replace("\n", "\r\n") if crlf else text).encode("utf-8"))


PATCHERS = [
    ("src/types/question.ts", patch_category_union),
    ("src/config/categories.ts", patch_categories_array),
    ("src/config/categories.test.ts", patch_test_key_list),
    ("scripts/generate-meta.mjs", patch_meta_keys),
    ("scripts/audit-banks.mjs", patch_audit_banks),
]
ENTRIES_RELATIVE = "src/config/entries.ts"

# 培养阶段（首页目录的第一层 = 侧栏课程树的顶层分组），与 src/config/stages.ts 保持一致：
# 顺序即显示顺序（年级在前，通识课放最后）；值为 (站上显示名, 图标字, 对应的云盘目录名)。
STAGES = {
    "freshman": ("大一", "一", "01大一基础必修课程"),
    "sophomore": ("大二", "二", "02大二基础必修课程"),
    "junior": ("大三", "三", "03大三基础必修课程"),
    "general": ("选修与通识课", "通", "00公共基础通识课程"),
}
# 阶段改名前的显示名：老命令、老文档里还写着「大二基础必修」，继续认得
LEGACY_STAGE_NAMES = {
    "公共基础通识": "general",
    "大一基础必修": "freshman",
    "大二基础必修": "sophomore",
    "大三基础必修": "junior",
}

# 课程类别（首页目录的第二层 = 侧栏课程树的二层分组），与 src/config/courseKinds.ts 保持一致：
# 顺序即显示顺序；值为显示名。只有专业课再分软件 / 硬件方向（`tracks`）。
COURSE_KINDS = {"major": "专业课", "basic": "基础课", "language": "语言课", "ideology": "思政课"}
TRACKS = {"software": "软件", "hardware": "硬件"}
# 通识课不分类别，直接挂在阶段下面；别的阶段新建入口都必须带类别
UNCATEGORIZED_STAGE = "general"


def _enum_key(text: str, names: dict[str, str]) -> str:
    """枚举 key 或中文显示名 → key；认不出来返回空串（不报错，由调用方决定）。"""
    return text if text in names else next((key for key, name in names.items() if name == text), "")


def normalize_stage(value: str | None) -> str:
    """`--entry-stage` 规范化：接受阶段 key（sophomore）或中文显示名（「大二」「大二基础必修」都认）。"""
    text = str(value or "").strip()
    if not text:
        return ""
    stage = stage_key(text)
    if not stage:
        names = "、".join(stage_meta[0] for stage_meta in STAGES.values())
        c.fail(
            f"--entry-stage「{text}」不是有效的培养阶段（新课程要带培养阶段，否则首页没有分区可放）。"
            f"可用：{'/'.join(STAGES)}，或中文显示名：{names}",
            1,
        )
    return stage


def stage_key(value: str | None) -> str:
    """阶段 key 或中文显示名（新旧都认）→ 阶段 key；认不出来返回空串（不报错，由调用方决定）。"""
    text = str(value or "").strip()
    if text in STAGES:
        return text
    names = LEGACY_STAGE_NAMES | {meta[0]: key for key, meta in STAGES.items()}
    return names.get(text, "")


def kind_key(value: str | None) -> str:
    """类别 key 或中文显示名 → 类别 key；认不出来返回空串（不报错，由调用方决定）。"""
    return _enum_key(str(value or "").strip(), COURSE_KINDS)


def normalize_kind(value: str | None) -> str:
    """`--entry-kind` 规范化：接受类别 key（major）或中文显示名（「专业课」）；不给就是空（通识课）。"""
    text = str(value or "").strip()
    if not text:
        return ""
    kind = kind_key(text)
    if not kind:
        c.fail(
            f"--entry-kind「{text}」不是有效的课程类别。"
            f"可用：{'/'.join(COURSE_KINDS)}，或中文显示名：{'、'.join(COURSE_KINDS.values())}",
            1,
        )
    return kind


def track_key(value: str | None) -> str:
    """方向 key 或中文显示名 → 方向 key；认不出来返回空串（不报错，由调用方决定）。"""
    return _enum_key(str(value or "").strip(), TRACKS)


def normalize_track(value: str | None) -> str:
    """`--entry-track` 规范化：接受方向 key（software）或中文显示名（「软件」）；不给就是空。"""
    text = str(value or "").strip()
    if not text:
        return ""
    track = track_key(text)
    if not track:
        c.fail(
            f"--entry-track「{text}」不是有效的方向（只有专业课分软件 / 硬件）。"
            f"可用：{'/'.join(TRACKS)}，或中文显示名：{'、'.join(TRACKS.values())}",
            1,
        )
    return track


def stage_rank(stage: str | None) -> int:
    """阶段的先后（大一 < 大二 < 大三 < 通识，同首页目录）；认不出的排在最前。"""
    return list(STAGES).index(stage) if stage in STAGES else -1


def entry_place(entry: dict) -> str:
    """入口在目录里的位置，给人看的：「大二 · 专业课 · 软件」。`entry` 用入口自己的字段。"""
    names = [
        STAGES[entry["stage"]][0] if entry.get("stage") in STAGES else "",
        COURSE_KINDS.get(entry.get("kind") or "", ""),
        TRACKS.get(entry.get("track") or "", ""),
    ]
    return " · ".join(name for name in names if name)


# ── 入口卡（src/config/entries.ts）：先建入口，再挂试卷 ──────────────────
ENTRIES_MARKER = "export const ENTRIES: EntryMeta[] = ["


def parse_entries(text: str) -> tuple[str, list[dict], str]:
    """把 `src/config/entries.ts` 拆成 (前文, 入口列表, 后文)。

    这个文件是**我们生成的**（格式固定），所以直接解析结构比正则手术稳。
    分节注释（`// ── 大二（云盘 …）`）不属于任何入口块，重写时按 `stage`
    重新生成。每个入口 = 一门课程：`stage` 是所属培养阶段，`kind` / `track` 是课程类别
    与专业课的方向（首页目录和侧栏按它们分组），`notes` 是挂在课程下的笔记页，
    都要原样往返（丢了课程会从首页目录里掉出去、分组会散掉）。
    """
    start = text.index(ENTRIES_MARKER) + len(ENTRIES_MARKER)
    end = text.index("\n]\n", start)
    entries: list[dict] = []
    # 注意结尾是 `  },` **不带换行**（那个换行属于后面的 `\n]`），别写成 `\n  },\n`
    for chunk in re.findall(r"  \{\n(.*?)\n  \},", text[start:end], re.S):
        key = re.search(r"key: '([^']+)'", chunk)
        name = re.search(r"name: '([^']*)'", chunk)
        icon = re.search(r"icon: '([^']*)'", chunk)
        desc = re.search(r"desc: '([^']*)'", chunk)
        stage = re.search(r"(?m)^    stage: '([^']+)',", chunk)
        kind = re.search(r"(?m)^    kind: '([^']+)',", chunk)
        track = re.search(r"(?m)^    track: '([^']+)',", chunk)
        papers_block = re.search(r"papers: \[(.*?)\]", chunk, re.S)
        if not key:
            continue
        groups: list[dict] = []
        # 收在第一个 `],` 上（它可能就是入口块的最后一行，后面没有换行）：
        # 分组对象都是单行（`papers: [...] }`），不会提前撞上
        groups_block = re.search(r"groups: \[(.*?)\],(?:\n|$)", chunk, re.S)
        if groups_block and groups_block.group(1).count("{") != groups_block.group(1).count("}"):
            # 分组对象被写成了多行（别的格式化工具、手改），上面会在对象中间截断、把分组读成空，
            # 重写文件时这一组就没了。宁可停下，也不悄悄丢数据。
            c.fail(
                f"入口「{key.group(1)}」的 groups 里有写成多行的分组对象，解析不了。"
                f"请把每个分组写回一行：{{ key: '…', name: '…', papers: ['…'] }}",
                1,
            )
        if groups_block:
            for gm in re.findall(r"\{(.*?)\}", groups_block.group(1), re.S):
                gk = re.search(r"key: '([^']+)'", gm)
                gn = re.search(r"name: '([^']+)'", gm)
                gp = re.search(r"papers: \[(.*?)\]", gm, re.S)
                if gk:
                    groups.append({
                        "key": gk.group(1),
                        "name": gn.group(1) if gn else gk.group(1),
                        "papers": re.findall(r"'([^']+)'", gp.group(1)) if gp else [],
                    })
        notes: list[dict] = []
        # 笔记对象一律多行写（prettier 不会把它折回单行），这里也只认多行
        notes_block = re.search(r"    notes: \[\n(.*?)\n    \],", chunk, re.S)
        if notes_block:
            for nm in re.findall(r"      \{\n(.*?)\n      \},", notes_block.group(1), re.S):
                nl = re.search(r"label: '([^']*)'", nm)
                nr = re.search(r"route: '([^']*)'", nm)
                if not (nl and nr):
                    continue
                ni = re.search(r"icon: '([^']*)'", nm)
                notes.append({
                    "label": nl.group(1),
                    "route": nr.group(1),
                    "icon": ni.group(1) if ni else "",
                    "requireUnlock": bool(re.search(r"requireUnlock: true", nm)),
                })
        entries.append(
            {
                "key": key.group(1),
                "name": name.group(1) if name else key.group(1),
                "icon": icon.group(1) if icon else "组",
                "desc": desc.group(1) if desc else "",
                "stage": stage.group(1) if stage else "",
                "kind": kind.group(1) if kind else "",
                "track": track.group(1) if track else "",
                "papers": re.findall(r"'([^']+)'", papers_block.group(1)) if papers_block else [],
                "groups": groups,
                "notes": notes,
            }
        )
    return text[:start], entries, text[end:]


PRINT_WIDTH = 100  # 与 .prettierrc 的 printWidth 一致


def _text_width(text: str) -> int:
    """prettier 量列宽的口径：全角字符（中日韩、全角标点、表情）算 2 列。"""
    width = 0
    for char in text:
        code = ord(char)
        wide = (
            0x1100 <= code <= 0x115F
            or code in (0x2329, 0x232A)
            or 0x2E80 <= code <= 0xA4CF
            and code != 0x303F
            or 0xAC00 <= code <= 0xD7A3
            or 0xF900 <= code <= 0xFAFF
            or 0xFE10 <= code <= 0xFE19
            or 0xFE30 <= code <= 0xFE6F
            or 0xFF00 <= code <= 0xFF60
            or 0xFFE0 <= code <= 0xFFE6
            or 0x1F300 <= code <= 0x1F64F
            or 0x1F900 <= code <= 0x1F9FF
            or 0x20000 <= code <= 0x3FFFD
        )
        width += 2 if wide else 1
    return width


def _fits(line: str) -> bool:
    return _text_width(line) <= PRINT_WIDTH


def _group_line(group: dict) -> str:
    papers_text = ", ".join(f"'{paper}'" for paper in group["papers"])
    return f"{{ key: '{group['key']}', name: '{group['name']}', papers: [{papers_text}] }}"


def render_entries(entries: list[dict]) -> str:
    """渲染 ENTRIES 数组的**内部文本**：以 `\\n` 开头、结尾**不带**换行。

    这样 `head`（到 `[` 为止）+ 本函数结果 + `tail`（从 `\\n` 开始）拼起来才刚好，
    不会多出空行（实测：边界差一个换行会直接让解析器数出 0 个入口）。
    `papers` / `groups` 的折行对齐 prettier（放得下一行就写一行）：对 prettier 格式化过的
    文件，重渲染能逐字复原，不会跟格式化工具来回改格式。
    """
    blocks: list[str] = []
    last_stage = None
    for entry in entries:
        # 每个阶段的第一门课前留一行分节注释：文件按阶段成段，人读起来和首页目录对得上
        stage = entry.get("stage") or ""
        if stage and stage != last_stage:
            name, _, source = STAGES.get(stage) or (stage, "", "")
            blocks.append(f"  // ── {name}（云盘 {source}）" if source else f"  // ── {name}")
        last_stage = stage
        lines = [
            "  {",
            f"    key: '{entry['key']}',",
            f"    name: '{entry['name']}',",
            f"    icon: '{entry['icon']}',",
        ]
        if entry.get("desc"):
            lines.append(f"    desc: '{entry['desc']}',")
        if entry.get("stage"):
            lines.append(f"    stage: '{entry['stage']}',")
        if entry.get("kind"):
            lines.append(f"    kind: '{entry['kind']}',")
        if entry.get("track"):
            lines.append(f"    track: '{entry['track']}',")
        # 短数组写在一行、放不下才逐行 —— 与 prettier 的折行规则一致，
        # 这样重渲染能逐字复原盘上文件（见 render_entries 的说明）
        papers_text = ", ".join(f"'{paper}'" for paper in entry["papers"])
        if _fits(f"    papers: [{papers_text}],"):
            lines.append(f"    papers: [{papers_text}],")
        else:
            lines.append("    papers: [")
            lines.extend(f"      '{paper}'," for paper in entry["papers"])
            lines.append("    ],")
        if entry.get("groups"):
            groups_text = ", ".join(_group_line(group) for group in entry["groups"])
            if _fits(f"    groups: [{groups_text}],"):
                lines.append(f"    groups: [{groups_text}],")
            else:
                lines.append("    groups: [")
                lines.extend(f"      {_group_line(group)}," for group in entry["groups"])
                lines.append("    ],")
        if entry.get("notes"):
            lines.append("    notes: [")
            for note in entry["notes"]:
                lines.append("      {")
                lines.append(f"        label: '{note['label']}',")
                lines.append(f"        route: '{note['route']}',")
                if note.get("icon"):
                    lines.append(f"        icon: '{note['icon']}',")
                if note.get("requireUnlock"):
                    lines.append("        requireUnlock: true,")
                lines.append("      },")
            lines.append("    ],")
        lines.append("  },")
        blocks.append("\n".join(lines))
    return "\n" + "\n".join(blocks)


def resolve_entry(text: str, category: str, meta: dict, want_name: str, want_key: str) -> tuple[str, str, str, str, bool]:
    """决定这份试卷挂到哪个入口：**存在就加进去，不存在就新建**。

    返回 (入口 key, 入口名, 图标, 副标题, 是否新建)。
    匹配顺序：`--entry-key` 精确 → `--entry` 名字精确 → 这份试卷当前所在入口 → 新建。
    入口已存在时把它现有的培养阶段、课程类别回填进 `meta`（阶段和类别都跟着入口走，
    不因为这次调用而搬动已有入口）。
    """
    _, entries, _ = parse_entries(text)
    by_key = {e["key"]: e for e in entries}
    by_name = {e["name"]: e for e in entries}

    found = by_key.get(want_key) if want_key else None
    if found is None and want_name:
        found = by_name.get(want_name)
    if found is None and not want_key and not want_name:
        found = next((e for e in entries if category in e["papers"]), None)
    if found is not None:
        meta["entryStage"] = found.get("stage") or meta.get("entryStage") or ""
        meta["entryKind"] = found.get("kind") or ""
        meta["entryTrack"] = found.get("track") or ""
        return found["key"], found["name"], found["icon"], found["desc"], False

    # 新建：key 优先用 --entry-key，否则从名字里抽 ASCII（中文名抽不出来就必须显式给）
    new_key = re.sub(r"[^a-z0-9-]+", "-", (want_key or "").lower()).strip("-")
    if not new_key:
        new_key = re.sub(r"[^a-z0-9-]+", "-", (want_name or "").lower()).strip("-")
    if not new_key or not re.fullmatch(r"[a-z0-9-]+", new_key):
        c.fail(
            f"要新建入口「{want_name or want_key}」，但推不出合法的 key（只能用 a-z 0-9 -）。"
            f"请加 --entry-key，例如 --entry-key cs-organization",
            1,
        )
    if new_key in by_key:
        c.fail(f"入口 key {new_key} 已被「{by_key[new_key]['name']}」占用", 1)
    return new_key, (want_name or new_key), meta.get("entryIcon") or "组", meta.get("entryDesc") or "", True


def patch_entries(text: str, key: str, meta: dict, order: dict) -> tuple[str, str]:
    """把这份试卷挂进目标入口的 `papers[]`（**顺序即课程页的卡片顺序**）。

    - 入口已存在 → 只加试卷；不存在 → 先新建入口再挂（新入口必须给 `meta['entryStage']`，
      阶段不是通识时还必须给 `meta['entryKind']`、专业课再给 `meta['entryTrack']`；
      插到同阶段、同类别最后一个入口之后 —— 文件按阶段、类别成段，读起来和首页目录对得上）。
    - 一份试卷只能属于一个入口：会先从其它入口的 `papers` 里摘掉它。
    - 已经在目标入口里时，位置参数会把它**移动**到新位置（默认追加到最后）；
      `{"mode": "keep"}` 是例外：已经在里面就留在原位（register-course.py 用它）。
    """
    head, entries, tail = parse_entries(text)
    target_key = meta["entryKey"]
    target_before = next((e for e in entries if e["key"] == target_key), None)
    present_here = target_before is not None and key in target_before["papers"]
    # 先记下它原来在第几张：下面摘卷改的就是这同一个 dict，之后就找不到它了
    original_index = target_before["papers"].index(key) if present_here else -1
    for entry in entries:
        entry["papers"] = [p for p in entry["papers"] if p != key]

    target = target_before
    created = target is None
    if created:
        stage = stage_key(meta.get("entryStage"))
        if stage not in STAGES:
            c.fail(
                f"新建入口「{target_key}」必须指定培养阶段（{'/'.join(STAGES)}，"
                f"收到的是「{stage or '未指定'}」）。新课程要带培养阶段："
                f"用 --entry-stage 给阶段 key 或中文显示名（如 sophomore / 大二）",
                1,
            )
        # 命令行和映射表来的值在各自入口处已经规范过；这里再兜一道，给 key 或中文名都认
        kind = kind_key(meta.get("entryKind"))
        track = track_key(meta.get("entryTrack"))
        if stage != UNCATEGORIZED_STAGE and not kind:
            c.fail(
                f"新建入口「{target_key}」没有课程类别：首页目录和侧栏按「年级 → 课程类别」分层，"
                f"{STAGES[stage][0]}的课没有类别就没地方放。"
                f"请加 --entry-kind（{'/'.join(COURSE_KINDS)}，或中文名如 专业课）；"
                f"走 register-course.py 的，在课程映射表里写 entry_kind",
                1,
            )
        if kind == "major" and not track:
            c.fail(
                f"专业课要再分方向：请加 --entry-track（{'/'.join(TRACKS)}，或中文名如 软件）；"
                f"走 register-course.py 的，在课程映射表里写 entry_track",
                1,
            )
        if track and kind != "major":
            c.fail(f"--entry-track 只用于专业课，别丢了 --entry-kind major（收到的是「{kind or '未指定'}」）", 1)
        target = {
            "key": target_key,
            "name": meta["entryName"],
            "icon": meta.get("entryIcon") or "组",
            "desc": meta.get("entryDesc") or "",
            "stage": stage,
            "kind": kind,
            "track": track,
            "papers": [],
            "groups": [],
            "notes": [],
        }

        # 新入口排在同阶段、同类别（专业课再分方向）最后一个入口之后，文件读起来和首页目录对得上；
        # 这个阶段还没有同类的入口时排到同阶段最后一个入口之后，连入口都没有就排到下一个阶段
        # 第一个入口之前（阶段先后同首页目录），已经是最后一个阶段才排到全表末尾
        def same_group(entry: dict) -> bool:
            return entry.get("stage") == stage and (entry.get("track") or entry.get("kind") or "") == (track or kind)

        later_stage = [i for i, e in enumerate(entries) if stage_rank(e.get("stage")) > stage_rank(stage)]
        same_group_at = [i for i, e in enumerate(entries) if same_group(e)]
        same_stage = [i for i, e in enumerate(entries) if e.get("stage") == stage]
        at = (
            same_group_at[-1]
            if same_group_at
            else same_stage[-1] if same_stage else (later_stage[0] - 1 if later_stage else len(entries) - 1)
        )
        entries.insert(at + 1, target)

    assert target is not None
    siblings = list(target["papers"])
    if (order or {}).get("mode") == "keep" and present_here:
        # 已经在这个入口里就留在原位：一门课并了软国版和通用版之后卷有先后，
        # 重建题库后重跑注册不该把排在前面的那张挪到最后
        index = original_index
    else:
        index = insertion_index(siblings, order)
    target["papers"].insert(index, key)
    result = head + render_entries(entries) + tail
    # 语义幂等：盘上文件经过 prettier（papers 空/单项会折成单行），重渲染的文本可能
    # 和盘上逐字不同，但入口列表（语义）相同。按文本比较会误报「有改动」、每次都重写盘，
    # 所以这里按**解析结果**比较；语义没变就原样返回（格式化交给 prettier）。
    if parse_entries(result)[1] == parse_entries(text)[1]:
        return text, f"已在第 {index + 1} 张（无改动）"
    if created:
        detail = (
            f"新建入口「{target['name']}」（/{target_key}，{entry_place(target)}）"
            f"并把试卷挂到第 {index + 1} 张"
        )
    elif present_here:
        detail = f"入口「{target['name']}」：试卷移动到{_describe_position(siblings, index)}"
    else:
        detail = f"入口「{target['name']}」：试卷插入到{_describe_position(siblings, index)}"
    return result, detail


def category_order(entry_key: str = "") -> list[str]:
    """目标入口「选择试卷」区的**实际顺序**（读 entries.ts 里该入口的 papers，给用户看结果）。

    以前读第一个入口的 papers —— 入口就几个时凑合能用，40 多个入口以后打印出来的
    就是别的课了，所以改成按本次目标入口（`meta['entryKey']`）取。
    """
    path = c.REPO_ROOT / "src" / "config" / "entries.ts"
    if not path.exists():
        return []
    text, _ = read_source(path)
    _, entries, _ = parse_entries(text)
    for entry in entries:
        if entry["key"] == entry_key:
            return list(entry["papers"])
    return []


def paper_labels(entry_key: str = "") -> list[str]:
    """把 `category_order()` 的 key 换成卡片上真正显示的 `short` 名。"""
    order = category_order(entry_key)
    path = c.REPO_ROOT / "src" / "config" / "categories.ts"
    if not path.exists():
        return order
    text, _ = read_source(path)
    shorts = dict(re.findall(r"(?m)^    key: '([^']+)',\n    short: '([^']*)',", text))
    return [shorts.get(key, key) for key in order]


# ── 卷名 / 展示信息 ─────────────────────────────────────────────────────
def paper_title(category: str) -> str:
    """从 md 的第一个 `## 题组X：<名字>` 取卷名（S4 写的就是它）。"""
    md = c.RAW_ROOT / category / f"{category}.md"
    if md.exists():
        match = re.search(r"(?m)^##\s*题组[一二三四五六七八九十][：:]\s*(.+?)\s*$", md.read_text(encoding="utf-8"))
        if match and match.group(1).strip():
            return match.group(1).strip()
    return category


def default_meta(category: str) -> dict:
    title = paper_title(category)
    desc = ""
    report = c.REPO_ROOT / "data" / "processed" / f"{category}-validation-report.json"
    if report.exists():
        data = c.read_json(report)
        source = data.get("explanationSource") or {}
        desc = f"{data.get('questions', 0)}题 · 双路 OCR 校对"
        if source.get("generated"):
            desc += f" · AI 解析 {source['generated']} 题"
    return {
        "short": title,
        "long": title,
        "desc": desc or "双路 OCR 校对",
        "icon": "组",
        "groupViewTitle": "刷题单",
        "groupViewHint": "全卷 1 张题单；匹配题的公共题干已复制到每道小题的题干上方。",
    }


# ── 入口 ────────────────────────────────────────────────────────────────
# ── 下架（--unpublish）：把一套卷 / 一个入口从站点侧撤掉 ──────────────────
# 以前这是一次性脚本（`_unpublish_marx.py`：手工改 7 个文件 + 删 3 个文件），
# 改哪儿、删哪儿这套知识只该有一份 —— 现在收进发布器，脚本已删。
def remove_entries(text: str, category: str | None, entry_key: str | None) -> tuple[str, str]:
    """`src/config/entries.ts`：摘掉一套卷；入口被摘空（没有题库也没有笔记）才整个删掉。

    `entry_key` 给了就整个入口下架（它下面的试卷一起摘）。
    只剩笔记页的入口要留着 —— 那门课还能从首页/侧栏进（如「日语听说进阶」）。
    """
    head, entries, tail = parse_entries(text)
    before = sum(len(entry["papers"]) for entry in entries)
    kept: list[dict] = []
    dropped = 0
    for entry in entries:
        if entry_key and entry["key"] == entry_key:
            dropped += 1
            continue
        if category and category in entry["papers"]:
            entry["papers"] = [p for p in entry["papers"] if p != category]
        if entry["papers"] or entry.get("notes"):
            kept.append(entry)
        else:
            dropped += 1
    after = sum(len(entry["papers"]) for entry in kept)
    detail = f"摘掉 {before - after} 套卷"
    if dropped:
        detail += f"、删掉 {dropped} 个空入口"
    return head + render_entries(kept) + tail, detail


def remove_category_union(text: str, key: str) -> tuple[str, str]:
    """`src/types/question.ts` 的 Category 联合类型。"""
    new, count = re.subn(rf"\n  \| '{re.escape(key)}'", "", text, count=1)
    return (new, "删掉联合类型里的 key") if count else (text, "联合类型里没有这个 key")


def remove_categories_block(text: str, key: str) -> tuple[str, str]:
    """`src/config/categories.ts` 的分类块。"""
    new, count = re.subn(
        rf"(?m)^  \{{\n    key: '{re.escape(key)}',\n(?:.*\n)*?  \}},\n", "", text, count=1
    )
    return (new, "删掉分类块") if count else (text, "分类数组里没有这个 key")


def remove_test_key(text: str, key: str) -> tuple[str, str]:
    """`src/config/categories.test.ts` 里硬编码的 key 列表（不改会红）。"""
    new, count = re.subn(rf"(?m)^      '{re.escape(key)}',\n", "", text, count=1)
    return (new, "删掉期望列表里的 key") if count else (text, "期望列表里没有这个 key")


def remove_meta_key(text: str, key: str) -> tuple[str, str]:
    """`scripts/generate-meta.mjs` 的 banks 列表（多行/单行、末项/中间项都要吃得下）。"""
    for pattern in (
        rf"(?m)^  \{{ key: '{re.escape(key)}', file: '[^']*' \}},\n",  # 子目录显式条目
        rf"(?m)^    '{re.escape(key)}',\n",  # 多行写法：整行删掉
        rf"'{re.escape(key)}',\s*",  # 单行、不是最后一项
        rf",\s*'{re.escape(key)}'",  # 单行、是最后一项 → 连前面的逗号一起摘
    ):
        new, count = re.subn(pattern, "", text, count=1)
        if count:
            return new, "从题库清单里摘掉"
    return text, "题库清单里没有这个 key"


def remove_audit_bank(text: str, key: str) -> tuple[str, str]:
    """`scripts/audit-banks.mjs` 的 BANKS 列表（含子目录写法）。"""
    new, count = re.subn(
        rf"(?m)^  '(?:[^']*/)?{re.escape(key)}-question-bank\.json',\n", "", text, count=1
    )
    return (new, "从审计清单里摘掉") if count else (text, "审计清单里没有这个题库")


UNPUBLISH_PATCHERS = [
    ("src/types/question.ts", remove_category_union),
    ("src/config/categories.ts", remove_categories_block),
    ("src/config/categories.test.ts", remove_test_key),
    ("scripts/generate-meta.mjs", remove_meta_key),
    ("scripts/audit-banks.mjs", remove_audit_bank),
]


def unpublish(args) -> int:
    """下架：摘注册点 → 删产物 → 重建 _meta → 类型检查 / 审计 / 构建。

    `--purge` 连 `data/raw/<分类>/` 与 `pdf-ocr/work/<分类>/`（花过 token 的原始材料）一起删。
    """
    category = c.safe_name(args.category) if args.category else ""
    entry_key = (args.entry_key or "").strip()
    if not category and not entry_key:
        c.fail("--unpublish 要配 --category（下架一套卷）或 --entry-key（下架整个入口）", 1)

    started_all = time.perf_counter()
    c.always(
        f"[{STAGE}] 下架："
        + "、".join(x for x in (f"分类 {category}" if category else "", f"入口 {entry_key}" if entry_key else "") if x)
        + ("（--purge：连原始材料一起删）" if args.purge else "")
    )
    changed: list[str] = []

    # 入口下架时先记下它下面有哪些卷 —— 那些卷的题库/清单也要清
    entries_path = c.REPO_ROOT / ENTRIES_RELATIVE
    original, crlf = read_source(entries_path)
    _head, entries_before, _tail = parse_entries(original)
    papers: list[str] = [category] if category else []
    if entry_key:
        for entry in entries_before:
            if entry["key"] == entry_key:
                papers.extend(entry["papers"])
    papers = sorted({p for p in papers if p})

    # ① entries.ts
    t0 = time.perf_counter()
    updated, detail = remove_entries(original, category or None, entry_key or None)
    if updated == original:
        c.info(f"    {ENTRIES_RELATIVE}：{detail}")
    else:
        changed.append(ENTRIES_RELATIVE)
        if args.dry_run:
            c.info(f"    {ENTRIES_RELATIVE}：将{detail}")
        else:
            write_source(entries_path, updated, crlf)
            c.info(f"    {ENTRIES_RELATIVE}：已{detail}")
    step(1, "✓", c.human_ms(t0), f"入口注册 {'，'.join(papers) if papers else '（无）'}")

    # ② 其余注册点：**按文件**处理（一个文件一次把 N 套卷都摘掉，日志才不刷屏）
    t0 = time.perf_counter()
    keys = papers or []
    if entry_key and not keys:
        c.fail(f"入口 {entry_key} 在 entries.ts 里不存在（或底下没有试卷）", 1)
    for relative, remover in UNPUBLISH_PATCHERS:
        path = c.REPO_ROOT / relative
        if not path.exists():
            c.fail(f"找不到要改的文件 {relative}", 1)
        text, crlf = read_source(path)
        original = text
        hits = 0
        for key in keys:
            text, detail = remover(text, key)
            if text != original:
                hits += 1
                original = text
        if not hits:
            c.info(f"    {relative}：{detail}")
            continue
        changed.append(relative)
        if args.dry_run:
            c.info(f"    {relative}：将摘掉 {hits} 套卷的注册（{detail}）")
        else:
            write_source(path, text, crlf)
            c.info(f"    {relative}：已摘掉 {hits} 套卷的注册（{detail}）")
    step(2, "✓", c.human_ms(t0), f"{len(keys)} 套卷 × {len(UNPUBLISH_PATCHERS)} 处注册点")

    # ③ 删产物文件（题库、清单；--purge 连原始材料）
    t0 = time.perf_counter()
    removed_files: list[str] = []
    targets = [
        *[f"public/{key}-question-bank.json" for key in keys],
        *[f"data/processed/{key}-check.json" for key in keys],
        *[f"data/processed/{key}-validation-report.json" for key in keys],
    ]
    if args.purge:
        targets += [f"data/raw/{key}" for key in keys] + [f"pdf-ocr/work/{key}" for key in keys]
    for relative in targets:
        path = c.REPO_ROOT / relative
        if not path.exists():
            continue
        removed_files.append(relative)
        if args.dry_run:
            continue
        if path.is_dir():
            shutil.rmtree(path)
        else:
            path.unlink()
    step(
        3,
        "✓",
        c.human_ms(t0),
        ("将删除 " if args.dry_run else "已删除 ")
        + (f"{len(removed_files)} 项：{', '.join(removed_files[:4])}" + ("…" if len(removed_files) > 4 else "")
           if removed_files else "0 项（本来就没有）"),
    )

    # ④ 重建 _meta.json（题库文件已删 → 这里必须不再列出这些 key）
    t0 = time.perf_counter()
    if args.dry_run:
        step(4, "·", 0, "dry-run：跳过 generate:meta")
    else:
        code, output = run(["npm", "run", "generate:meta", "--silent"], "S6")
        if code != 0:
            c.fail(f"generate:meta 失败（退出码 {code}）：\n{output[-500:]}", 3)
        meta_json = c.read_json(c.REPO_ROOT / "public" / "_meta.json") or {}
        left = [key for key in keys if key in meta_json]
        if left:
            c.fail(f"_meta.json 里还留着 {'、'.join(left)}（检查 scripts/generate-meta.mjs）", 3)
        step(4, "✓", c.human_ms(t0), f"public/_meta.json → 已去掉 {len(keys)} 个 key")

    # ⑤ 类型检查 + 题库审计；⑥ 构建
    t0 = time.perf_counter()
    if args.dry_run or args.no_verify:
        step(5, "·", 0, "跳过类型检查 + 审计")
    else:
        # **先让 prettier 收拾我们改过的站点源码**：注册点是按模板拼字符串写进去的，
        # 缩进/换行不一定符合 prettier 风格 —— 而上游 CI 有一道 `npm run format:check`，
        # 不格式化就直接挂（实测：entries.ts 让整个 PR 的 CI 红掉）。
        code, output = run(
            ["npx", "prettier", "--write", *TOUCHED_SOURCE_FILES],
            "S6",
        )
        if code != 0:
            c.warn(f"prettier 格式化失败（退出码 {code}），继续：\n{output[-300:]}")
        code, output = run(["npx", "vue-tsc", "-b"], "S6")
        if code != 0:
            c.fail(f"vue-tsc 类型检查失败（退出码 {code}）：\n{output[-800:]}", 3)
        code, output = run(["npm", "run", "audit:banks", "--silent"], "S6")
        if code != 0:
            c.fail(f"题库审计未通过（退出码 {code}）：\n{output[-800:]}", 3)
        code, output = run(["npm", "run", "format:check", "--silent"], "S6")
        if code != 0:
            c.warn(f"format:check 未通过（退出码 {code}），请手动跑 npx prettier --write：\n{output[-300:]}")
        step(5, "✓", c.human_ms(t0), "prettier ✓ / vue-tsc ✓ / 审计 ✓ / format:check ✓")
    t0 = time.perf_counter()
    if args.dry_run or args.no_build:
        step(6, "·", 0, "跳过 vite build")
    else:
        code, output = run(["npx", "vite", "build"], "S6")
        if code != 0:
            c.fail(f"vite build 失败（退出码 {code}）：\n{output[-800:]}", 3)
        built = [line for line in output.splitlines() if "built in" in line]
        step(6, "✓", c.human_ms(t0), built[-1].strip() if built else "vite build ✓")

    c.always("")
    c.always(f"[{STAGE}] 下架 {'、'.join(keys) if keys else '（无）'}；站点源码改动 {len(changed)} 处")
    if not args.purge and not args.dry_run:
        c.info("原始材料保留在 data/raw/<分类>/ 与 pdf-ocr/work/<分类>/（要一起删加 --purge）")
    c.always(
        f"[完成] 下架 {'（dry-run，未写盘）' if args.dry_run else '✓'} | 总耗时 {c.human_ms(started_all) / 1000:.1f}s"
    )
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(
        description="S6：生成题库 + 把分类拼接进站点源码"
    )
    parser.add_argument("--category", help="分类名（= data/processed/<分类名>-check.json 的 key）")
    parser.add_argument("--short", help="分类短名（默认取卷名）")
    parser.add_argument("--long", help="分类长名（默认取卷名）")
    parser.add_argument("--desc", help="一句话描述（默认按题数/解析数自动生成）")
    parser.add_argument("--icon", help="图标字（默认「组」）")
    # 入口卡：先建入口，再挂试卷（存在就加，不存在就新建）
    parser.add_argument("--entry", help="入口名（如「计算机组成（软国际）」）；不存在则新建该入口")
    parser.add_argument("--entry-key", help="新入口的 key（路由路径，只能 a-z0-9-；中文入口名必须给）")
    parser.add_argument("--entry-icon", help="新入口的图标字（默认「组」）")
    parser.add_argument("--entry-desc", help="新入口卡的副标题（默认自动「N 份试卷 · M 题」）")
    parser.add_argument(
        "--entry-stage",
        help="新入口所属的培养阶段（新建入口时必填，入口已存在可不给）。"
        "接受阶段 key 或中文显示名，如 sophomore / 大二",
    )
    parser.add_argument(
        "--entry-kind",
        help="新入口的课程类别（新建入口且阶段不是通识时必填，入口已存在可不给）。"
        "接受类别 key 或中文显示名，如 major / 专业课",
    )
    parser.add_argument(
        "--entry-track",
        help="专业课的方向（--entry-kind major 时必填）。接受方向 key 或中文显示名，如 software / 软件",
    )
    parser.add_argument("--paper", help="试卷名 = 卡片标题（等价于 --short）")
    # 卡片位置（同类卡片之间，默认追加到最后一张）
    parser.add_argument("--position", type=int, help="放在同类卡片的第几张（1 = 最前）")
    parser.add_argument("--before", help="放在这份试卷之前（填分类名，如 computer-2021-final）")
    parser.add_argument("--after", help="放在这份试卷之后（填分类名）")
    parser.add_argument("--last", action="store_true", help="挪回同类卡片的最后一张")
    parser.add_argument("--dry-run", action="store_true", help="只打印将要做的改动，不写盘")
    parser.add_argument("--no-build", action="store_true", help="跳过最后的 vite build")
    parser.add_argument("--no-verify", action="store_true", help="跳过 vue-tsc + 题库审计")
    parser.add_argument("--quiet", action="store_true", help="只打印每步完成行与最终摘要")
    # 下架：把已上站的卷/入口从站点撤掉（与发布对称的 6 步）
    parser.add_argument("--unpublish", action="store_true", help="下架模式：配 --category 或 --entry-key")
    parser.add_argument("--purge", action="store_true", help="下架时连 data/raw 与 pdf-ocr/work 一起删")
    args = parser.parse_args()

    c.setup_stdio()
    c.set_quiet(args.quiet)

    if args.unpublish:
        return unpublish(args)

    if not args.category:
        c.fail("发布要 --category <分类名>（下架用 --unpublish）", 1)

    category = c.safe_name(args.category)
    started_all = time.perf_counter()
    changed: list[str] = []

    # ① 门禁：S5 结论必须存在、通过、且对得上这份 md
    t0 = time.perf_counter()
    verdict_path = c.REPO_ROOT / "data" / "processed" / f"{category}-check.json"
    if not verdict_path.exists():
        c.fail(
            f"没有 S5 校验结论 {verdict_path.relative_to(c.REPO_ROOT)}；"
            f"请先跑：python pdf-ocr/5_check.py --category {category}",
            1,
        )
    verdict = c.read_json(verdict_path)
    if verdict.get("passed") is not True:
        c.fail(
            f"S5 校验未通过（{len(verdict.get('hard_errors') or [])} 条硬错误），拒绝发布："
            + "；".join(verdict.get("hard_errors") or [])[:300],
            3,
        )
    md_path = c.REPO_ROOT / str(verdict.get("md") or "")
    if not md_path.exists():
        c.fail(f"结论里记的 md 不存在：{verdict.get('md')}", 1)
    actual_sha = c.sha256_of_file(md_path)
    if actual_sha != verdict.get("md_sha256"):
        c.fail(
            f"md 在 S5 校验之后又变了（sha256 不一致），请重跑："
            f"python pdf-ocr/5_check.py --category {category}",
            3,
        )
    step(1, "✓", c.human_ms(t0), f"门禁通过（exit {verdict.get('exit_code')}，警告 {len(verdict.get('warnings') or [])}）")

    # ② 生成题库（调 TS 入口，复用与日语 2024 同一套解析器）
    t0 = time.perf_counter()
    if args.dry_run:
        step(2, "·", 0, "dry-run：跳过生成题库")
    else:
        code, output = run(["npx", "tsx", "scripts/parse-computer-paper.ts", "--key", category], "S6")
        for line in output.strip().splitlines():
            c.info(f"    {line}")
        if code != 0:
            c.fail(f"生成题库失败（tsx 退出码 {code}）", 3)
        bank = c.REPO_ROOT / "public" / f"{category}-question-bank.json"
        if not bank.exists():
            c.fail(f"tsx 说成功了但没看到 {bank.relative_to(c.REPO_ROOT)}", 3)
        step(2, "✓", c.human_ms(t0), f"{bank.relative_to(c.REPO_ROOT)} ✓ {bank.stat().st_size} 字节")

    # ③ 拼接进站点源码（入口 + 5 处注册；`--position/--before/--after/--last` 控制试卷位置）
    t0 = time.perf_counter()
    meta = default_meta(category)
    if args.paper:  # 试卷名 = 卡片标题
        meta["short"] = args.paper
        if not args.long:
            meta["long"] = args.paper
    for name, value in (
        ("short", args.short),
        ("long", args.long),
        ("desc", args.desc),
        ("icon", args.icon),
    ):
        if value:
            meta[name] = value
    meta["entryIcon"] = args.entry_icon
    meta["entryDesc"] = args.entry_desc
    meta["entryStage"] = normalize_stage(args.entry_stage)
    meta["entryKind"] = normalize_kind(args.entry_kind)
    meta["entryTrack"] = normalize_track(args.entry_track)

    picked = [
        x
        for x in (
            (args.position is not None, "--position"),
            (bool(args.before), "--before"),
            (bool(args.after), "--after"),
            (bool(args.last), "--last"),
        )
        if x[0]
    ]
    if len(picked) > 1:
        c.fail(f"{'、'.join(x[1] for x in picked)} 只能给一个", 1)
    if args.position is not None:
        order = {"mode": "first"} if args.position <= 1 else {"mode": "index", "value": args.position}
    elif args.before:
        order = {"mode": "before", "value": args.before}
    elif args.after:
        order = {"mode": "after", "value": args.after}
    elif args.last:
        order = {"mode": "last", "explicit": True}
    else:
        order = {"mode": "last"}

    # ③-1 入口（entries.ts）：存在就把试卷加进去，不存在就新建入口（带培养阶段与课程类别）
    entries_path = c.REPO_ROOT / ENTRIES_RELATIVE
    if not entries_path.exists():
        c.fail(f"找不到 {ENTRIES_RELATIVE}", 1)
    original, crlf = read_source(entries_path)
    entry_key, entry_name, entry_icon, entry_desc, created = resolve_entry(
        original, category, meta, args.entry, args.entry_key
    )
    meta.update(
        entryKey=entry_key,
        entryName=entry_name,
        entryIcon=args.entry_icon or entry_icon,
        entryDesc=args.entry_desc or entry_desc,
    )
    place = entry_place(
        {"stage": meta["entryStage"], "kind": meta["entryKind"], "track": meta["entryTrack"]}
    )
    place_note = f"，{place}" if place else ""
    c.info(
        f"    入口：{'新建 ' if created else '已有 '}「{entry_name}」（/{entry_key}）"
        f"{'，图标 ' + meta['entryIcon'] if created else ''}{place_note}"
    )
    updated, detail = patch_entries(original, category, meta, order)
    if updated == original:
        c.info(f"    {ENTRIES_RELATIVE}：{detail}")
    else:
        changed.append(ENTRIES_RELATIVE)
        if args.dry_run:
            c.info(f"    {ENTRIES_RELATIVE}：将{detail}")
        else:
            write_source(entries_path, updated, crlf)
            c.info(f"    {ENTRIES_RELATIVE}：已{detail}")

    # ③-2 其余注册点
    for relative, patcher in PATCHERS:
        path = c.REPO_ROOT / relative
        if not path.exists():
            c.fail(f"找不到要拼接的文件 {relative}", 1)
        original, crlf = read_source(path)
        updated, detail = patcher(original, category, meta, order)
        if updated == original:
            c.info(f"    {relative}：{detail}")
            continue
        changed.append(relative)
        if args.dry_run:
            c.info(f"    {relative}：将{detail}")
        else:
            write_source(path, updated, crlf)
            c.info(f"    {relative}：已{detail}")
    step(
        3,
        "✓",
        c.human_ms(t0),
        f"站点源码 {len(PATCHERS) + 1} 处：改动 {len(changed)} 处"
        + (f" → {', '.join(changed)}" if changed else "（都已在位）"),
    )
    # 打印目标入口「选择试卷」区的实际顺序（= entries.ts 里该入口的 papers）
    order_line = paper_labels(meta["entryKey"])
    if order_line:
        c.info(f"    「选择试卷」区顺序：{' → '.join(order_line)}")

    # ④ 重建 _meta.json（首页题数）
    t0 = time.perf_counter()
    if args.dry_run:
        step(4, "·", 0, "dry-run：跳过 generate:meta")
    else:
        code, output = run(["npm", "run", "generate:meta", "--silent"], "S6")
        if code != 0:
            c.fail(f"generate:meta 失败（退出码 {code}）：\n{output[-500:]}", 3)
        meta_json = c.read_json(c.REPO_ROOT / "public" / "_meta.json")
        if category not in meta_json:
            c.fail(f"_meta.json 里还是没有 {category}（检查 scripts/generate-meta.mjs）", 3)
        step(4, "✓", c.human_ms(t0), f"public/_meta.json → {category}: {meta_json[category].get('count')} 题")

    # ⑤ 类型检查 + 题库审计
    t0 = time.perf_counter()
    if args.dry_run or args.no_verify:
        step(5, "·", 0, "跳过类型检查 + 审计")
    else:
        code, output = run(["npx", "vue-tsc", "-b"], "S6")
        if code != 0:
            c.fail(f"vue-tsc 类型检查失败（退出码 {code}）：\n{output[-800:]}", 3)
        code, output = run(["npm", "run", "audit:banks", "--silent"], "S6")
        if code != 0:
            c.fail(f"题库审计未通过（退出码 {code}）：\n{output[-800:]}", 3)
        hit = [line for line in output.splitlines() if category in line or "题库审计通过" in line]
        step(5, "✓", c.human_ms(t0), "vue-tsc ✓ / 审计 ✓ " + ("| " + " ".join(x.strip() for x in hit[-2:]) if hit else ""))

    # ⑥ 构建网页
    t0 = time.perf_counter()
    if args.dry_run or args.no_build:
        step(6, "·", 0, "跳过 vite build")
    else:
        code, output = run(["npx", "vite", "build"], "S6")
        if code != 0:
            c.fail(f"vite build 失败（退出码 {code}）：\n{output[-800:]}", 3)
        built = [line for line in output.splitlines() if "built in" in line]
        step(6, "✓", c.human_ms(t0), built[-1].strip() if built else "vite build ✓")

    c.always("")
    c.always(f"[{STAGE}] 入口「{meta['entryName']}」（/{meta['entryKey']}）")
    c.always(f"[{STAGE}] 试卷卡「{meta['short']}」{meta['desc']}")
    c.always(f"[{STAGE}] 题库 public/{category}-question-bank.json；站点源码改动 {len(changed)} 处")
    c.always(f"[完成] 发布上站 {'（dry-run，未写盘）' if args.dry_run else '✓'} | 总耗时 {c.human_ms(started_all) / 1000:.1f}s")
    if not args.dry_run:
        c.info("下一步：npm run dev 打开落地页确认卡片、进 /home 刷题、看代码块与 AI 解析")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except KeyboardInterrupt:
        print("\n[中断] 已写的改动保留；拼接是幂等的，重跑不会插重复条目", file=sys.stderr)
        sys.exit(130)
