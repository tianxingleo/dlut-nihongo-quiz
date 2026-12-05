"""S6 发布器的入口/位置逻辑离线验收（不联网、0 token、不改真文件）。

跑法：`python pdf-ocr/tests/test_publish.py`

覆盖：
  * 解析/渲染往返逐字一致（含 `stage` 与 `notes`）；折行规则与 prettier 一致，
    并对真实的 `src/config/entries.ts` 做只读的逐字复原检查
  * 手工展开写法（短数组逐行写）同样可解析
  * 入口已存在 → 把试卷加进去（不新建），并把入口现有的培养阶段带回给调用方
  * 入口不存在 → 新建入口再挂试卷（必须带培养阶段，排在同阶段最后一个入口之后）
  * 新建入口不带阶段 → 退出码 1；中文入口名推不出 key → 退出码 1
  * 位置参数：`--position N` / `--before` / `--after` / `--last`
  * 语义幂等：对 prettier 风格文本（papers 折成单行）重挂已有的卷 → 原文本返回
  * 一份试卷只能属于一个入口（会从别的入口摘掉）
  * 下架：摘卷 / 摘入口；没有题库但还有笔记页的入口保留
"""

import importlib.util
import pathlib
import sys

TOOL = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(TOOL))

spec = importlib.util.spec_from_file_location("pub6", TOOL / "6_publish.py")
pub = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pub)

SAMPLE = """\
/** 文件头注释 */

import type { Category } from '../types/question'

export const ENTRIES: EntryMeta[] = [
  // ── 大一基础必修（云盘 01大一基础必修课程）
  {
    key: 'japanese1',
    name: '综合日语1（软国）',
    icon: '日',
    stage: 'freshman',
    papers: ['japanese1-midterm', 'japanese1-final'],
    groups: [{ key: 'words', name: '单词', papers: ['japanese1-midterm', 'japanese1-final'] }],
  },
  {
    key: 'japanese2-exams',
    name: '综合日语2（软国）',
    icon: '日',
    stage: 'freshman',
    papers: ['japanese2', 'jp1-mid24'],
    notes: [
      {
        label: '核心语法整理',
        route: '/grammar-notes',
        icon: '文',
        requireUnlock: true,
      },
    ],
  },
  // ── 大二基础必修（云盘 02大二基础必修课程）
  {
    key: 'computer-organization',
    name: '计算机组成与结构（软国）',
    icon: '组',
    stage: 'sophomore',
    papers: ['computer-2021-final', 'computer-2024-final', 'computer-c-exam'],
  },
  {
    key: 'marxism',
    name: '马克思主义基本原理',
    icon: '马',
    desc: '机考真题',
    stage: 'sophomore',
    papers: ['marxism-1'],
  },
]

export function findEntry() {}
"""

# 同样内容的「手工展开」写法（短数组被逐行写）：解析必须同样认得，语义幂等要按解析结果比
EXPANDED = SAMPLE.replace(
    "    papers: ['japanese2', 'jp1-mid24'],\n",
    "    papers: [\n      'japanese2',\n      'jp1-mid24',\n    ],\n",
)
# 放不下一行的数组要逐行写（与 prettier 一致）
LONG_PAPERS = [
    "computer-2021-final",
    "computer-2024-final",
    "computer-c-exam",
    "computer-midterms",
    "computer-2026-midterm",
]
LONG_ENTRY = {
    "key": "computer-long",
    "name": "计算机组成与结构（软国）",
    "icon": "组",
    "desc": "",
    "stage": "sophomore",
    "papers": LONG_PAPERS,
    "groups": [],
    "notes": [],
}
LONG_BLOCK = (
    "  {\n"
    "    key: 'computer-long',\n"
    "    name: '计算机组成与结构（软国）',\n"
    "    icon: '组',\n"
    "    stage: 'sophomore',\n"
    "    papers: [\n" + "".join(f"      '{paper}',\n" for paper in LONG_PAPERS) + "    ],\n"
    "  },"
)


def meta_for(entry_key: str, entry_name: str, entry_stage: str = "sophomore", **kw) -> dict:
    return {
        "short": "2026期中（软国）",
        "long": "2026期中（软国）",
        "entryKey": entry_key,
        "entryName": entry_name,
        "entryIcon": "组",
        "entryDesc": "",
        "entryStage": entry_stage,
        **kw,
    }


def entries_of(text: str) -> list[dict]:
    return pub.parse_entries(text)[1]


def entry_of(text: str, entry_key: str) -> dict:
    for entry in entries_of(text):
        if entry["key"] == entry_key:
            return entry
    return {}


def papers_of(text: str, entry_key: str) -> list[str]:
    return entry_of(text, entry_key).get("papers", [])


def keys_of(text: str) -> list[str]:
    return [entry["key"] for entry in entries_of(text)]


def rebuilt(text: str) -> str:
    head, entries, tail = pub.parse_entries(text)
    return head + pub.render_entries(entries) + tail


# ① 解析：结构等价，而且**逐字复原**（文件是我们渲染的格式，往返不该产生任何 diff）
_, entries, _ = pub.parse_entries(SAMPLE)
assert len(entries) == 4, entries
assert entries[0]["stage"] == "freshman" and entries[0]["notes"] == [], entries[0]
assert entries[0]["groups"] == [
    {"key": "words", "name": "单词", "papers": ["japanese1-midterm", "japanese1-final"]}
], entries[0]
assert entries[1]["stage"] == "freshman" and entries[1]["notes"] == [
    {"label": "核心语法整理", "route": "/grammar-notes", "icon": "文", "requireUnlock": True}
], entries[1]
assert entries[2]["stage"] == "sophomore" and entries[3]["desc"] == "机考真题", (entries[2], entries[3])
assert rebuilt(SAMPLE) == SAMPLE, "parse → render 必须逐字复原"
# 手工展开的写法（短数组逐行写）同样要能解析出一样的结构
assert EXPANDED != SAMPLE and entries_of(EXPANDED) == entries, entries_of(EXPANDED)
# 放不下一行的数组逐行写；全角字符按 2 列算（prettier 的口径）；阶段第一门课前有分节注释
assert pub.render_entries([LONG_ENTRY]) == "\n  // ── 大二基础必修（云盘 02大二基础必修课程）\n" + LONG_BLOCK, (
    pub.render_entries([LONG_ENTRY])
)
assert pub._text_width("微积分a") == 7, pub._text_width("微积分a")
assert pub._fits("x" * 100) and not pub._fits("x" * 101)
print("[1] parse_entries / render_entries 往返逐字一致（含 stage / notes / groups；折行与 prettier 一致）")

# ①b 真实的课程清单：同样要逐字复原，否则脚本每跑一次都会把文件改一遍再被 prettier 改回去
REAL = TOOL.parent / "src" / "config" / "entries.ts"
if REAL.exists():
    real_text, _ = pub.read_source(REAL)
    assert rebuilt(real_text) == real_text, "真实的 src/config/entries.ts 没能逐字复原：渲染规则与 prettier 不一致"
    real_entries = entries_of(real_text)
    assert real_entries and all(entry["stage"] in pub.STAGES for entry in real_entries), [
        entry["key"] for entry in real_entries if entry["stage"] not in pub.STAGES
    ]
    print(f"[1b] 真实 entries.ts：{len(real_entries)} 个入口逐字复原，全部带培养阶段")

# ② 入口已存在 → 直接加进去，不新建；并把入口现有的阶段带回给调用方
text = SAMPLE
probe: dict = {}
key, name, icon, desc, created = pub.resolve_entry(
    text, "computer-2026-midterm", probe, "计算机组成与结构（软国）", None
)
assert (key, name, created) == ("computer-organization", "计算机组成与结构（软国）", False), (key, name, created)
assert probe.get("entryStage") == "sophomore", probe
updated, detail = pub.patch_entries(text, "computer-2026-midterm", meta_for(key, name), {"mode": "last"})
assert papers_of(updated, key)[-1] == "computer-2026-midterm", papers_of(updated, key)
assert "插入到" in detail and entry_of(updated, key)["stage"] == "sophomore", detail
print("[2] 入口存在 → 追加试卷，resolve_entry 带回现有阶段：", detail)

# ③ 入口不存在 → 新建（带阶段，插到同阶段最后一个入口之后；样例里两个阶段各验证一次）
updated2, detail2 = pub.patch_entries(
    text, "english-2026", meta_for("english-cet4", "英语四级", entry_stage="freshman"), {"mode": "last"}
)
assert "新建入口" in detail2 and "freshman" in detail2, detail2
assert keys_of(updated2) == [
    "japanese1",
    "japanese2-exams",
    "english-cet4",
    "computer-organization",
    "marxism",
], keys_of(updated2)
assert papers_of(updated2, "english-cet4") == ["english-2026"], papers_of(updated2, "english-cet4")
updated3, detail3 = pub.patch_entries(
    text, "solid-2026", meta_for("sophomore-solid", "固体物理", entryIcon="固"), {"mode": "last"}
)
assert keys_of(updated3) == [
    "japanese1",
    "japanese2-exams",
    "computer-organization",
    "marxism",
    "sophomore-solid",
], keys_of(updated3)
assert entry_of(updated3, "sophomore-solid")["stage"] == "sophomore"
print("[3] 新建入口（带阶段、插到同阶段最后一个入口之后）：", detail2, "／", detail3)

# ③b 新建入口不给阶段 → 必须报错（阶段是必填，不能悄悄造出一个首页没地方放的入口）
try:
    pub.patch_entries(text, "english-2026", meta_for("english-cet4", "英语四级", entry_stage=""), {"mode": "last"})
except SystemExit as exc:
    assert exc.code == 1, exc.code
else:  # pragma: no cover
    raise SystemExit("新建入口没给阶段时应该报错")
print("[3b] 新建入口没给阶段 → 退出码 1")

# ③c 阶段可以写中文显示名；normalize_stage 与 patch_entries 认的是同一套
assert pub.normalize_stage("大二基础必修") == "sophomore" and pub.normalize_stage("freshman") == "freshman"
by_name, detail_name = pub.patch_entries(
    text, "jp-2026", meta_for("jp-2026", "日语（软国）", entry_stage="大二基础必修"), {"mode": "last"}
)
assert entry_of(by_name, "jp-2026")["stage"] == "sophomore", detail_name
try:
    pub.normalize_stage("大五")
except SystemExit as exc:
    assert exc.code == 1, exc.code
else:  # pragma: no cover
    raise SystemExit("无效的阶段名应该报错")
print("[3c] 阶段写中文显示名同样认得；无效阶段名 → 退出码 1")

# ④ 中文入口名推不出 key → 必须报错（不猜、不静默）
try:
    pub.resolve_entry(text, "english-2026", {}, "英语四级", None)
except SystemExit as exc:
    assert exc.code == 1, exc.code
else:  # pragma: no cover
    raise SystemExit("中文入口名没给 --entry-key 时应该报错")
print("[4] 中文入口名没给 --entry-key → 退出码 1")

# ⑤ 位置：第一张 / 某张之后 / 最后一张 / 锚点不存在
first, _ = pub.patch_entries(text, "computer-2026-midterm", meta_for("computer-organization", "计算机组成与结构（软国）"), {"mode": "first"})
assert papers_of(first, "computer-organization")[0] == "computer-2026-midterm"
after, _ = pub.patch_entries(text, "computer-2026-midterm", meta_for("computer-organization", "计算机组成与结构（软国）"), {"mode": "after", "value": "computer-2024-final"})
assert papers_of(after, "computer-organization") == [
    "computer-2021-final",
    "computer-2024-final",
    "computer-2026-midterm",
    "computer-c-exam",
], papers_of(after, "computer-organization")
last, _ = pub.patch_entries(text, "computer-2026-midterm", meta_for("computer-organization", "计算机组成与结构（软国）"), {"mode": "last", "explicit": True})
assert papers_of(last, "computer-organization")[-1] == "computer-2026-midterm"
nope, _ = pub.patch_entries(text, "computer-2026-midterm", meta_for("computer-organization", "计算机组成与结构（软国）"), {"mode": "before", "value": "不存在"})
assert papers_of(nope, "computer-organization")[-1] == "computer-2026-midterm"
print("[5] 位置：first / after / last / 锚点不存在 都正确")

# ⑥ 语义幂等：对手工展开写法（短数组逐行写，重渲染会折回一行）重挂已在原位的卷 → **原文本**返回
#    （文本不同但入口列表语义相同，不许误报「有改动」、不许改别人手工排的版）
same, detail_same = pub.patch_entries(
    EXPANDED, "jp1-mid24", meta_for("japanese2-exams", "综合日语2（软国）"), {"mode": "last"}
)
assert same == EXPANDED, "语义没变时必须原样返回（不跟 prettier 打格式拉锯）"
assert "无改动" in detail_same, detail_same
print("[6] 语义幂等（手工展开的文本原样返回）→", detail_same)

# ⑦ 一份试卷只能属于一个入口：挂到新入口时要从旧入口摘掉
moved, _ = pub.patch_entries(updated, "computer-2026-midterm", meta_for("english-cet4", "英语四级", entry_stage="freshman"), {"mode": "last"})
assert "computer-2026-midterm" not in papers_of(moved, "computer-organization"), papers_of(moved, "computer-organization")
assert papers_of(moved, "english-cet4") == ["computer-2026-midterm"]
print("[7] 跨入口移动：旧入口已摘掉")

# ⑧ 下架：摘卷 / 摘入口；只剩笔记页的入口保留 + 其余注册点都摘得掉
# 8a) 摘一套卷，入口留着
removed1, _ = pub.remove_entries(SAMPLE, "computer-c-exam", None)
assert papers_of(removed1, "computer-organization") == [
    "computer-2021-final",
    "computer-2024-final",
], papers_of(removed1, "computer-organization")
# 8b) 题库摘光但还有笔记页 → 入口**保留**（那门课还能从首页/侧栏进）
kept1, _ = pub.remove_entries(SAMPLE, "japanese2", None)
kept2, _ = pub.remove_entries(kept1, "jp1-mid24", None)
left = entry_of(kept2, "japanese2-exams")
assert left["papers"] == [] and left["notes"], left
assert left["notes"][0]["route"] == "/grammar-notes", left
# 8c) 摘到啥都没有（没题库也没笔记）→ 整个入口块删掉
t = kept2
for cat in ("computer-2021-final", "computer-2024-final", "computer-c-exam"):
    t, _ = pub.remove_entries(t, cat, None)
assert "computer-organization" not in keys_of(t), keys_of(t)
# 8d) 按入口 key 整个下架
removed4, detail_r4 = pub.remove_entries(SAMPLE, None, "computer-organization")
assert keys_of(removed4) == ["japanese1", "japanese2-exams", "marxism"], keys_of(removed4)
assert detail_r4 == "摘掉 3 套卷、删掉 1 个空入口", detail_r4
# 8e) 其余 4 处注册点
CAT = """\
export const CATEGORIES: CategoryMeta[] = [
  {
    key: 'marxism-1',
    short: '马原试卷1',
  },
  {
    key: 'marxism-4',
    short: '马原试卷4',
  },
]
"""
cat_after, _ = pub.remove_categories_block(CAT, "marxism-4")
assert "marxism-4" not in cat_after and "marxism-1" in cat_after, cat_after
assert pub.remove_category_union("  | 'marxism-1'\n  | 'marxism-4'\n", "marxism-4")[0] == "  | 'marxism-1'\n"
assert pub.remove_test_key("      'marxism-1',\n      'marxism-4',\n", "marxism-4")[0] == "      'marxism-1',\n"
meta_after, _ = pub.remove_meta_key("  ...['marxism-1', 'marxism-4'].map(\n", "marxism-4")
assert "marxism-4" not in meta_after and "marxism-1" in meta_after, meta_after
audit_after, _ = pub.remove_audit_bank(
    "const BANKS = [\n  'marxism-1-question-bank.json',\n  'marxism-4-question-bank.json',\n]\n",
    "marxism-4",
)
assert audit_after.count("question-bank") == 1, audit_after
print("[8] 下架：摘卷/摘入口（只剩笔记页的入口保留）+ 其它 4 处注册点都摘得掉")

print("\n全部通过：11 组断言")
