"""S6 发布器的入口/位置逻辑离线验收（不联网、0 token、不改真文件）。

跑法：`python pdf-ocr/tests/test_publish.py`

覆盖：
  * 解析/渲染往返逐字一致（含 `stage` / `kind` / `track` 与 `notes`）；折行规则与 prettier 一致，
    并对真实的 `src/config/entries.ts` 做只读的逐字复原检查
  * 手工展开写法（短数组逐行写）同样可解析
  * 入口已存在 → 把试卷加进去（不新建），并把入口现有的培养阶段、课程类别带回给调用方
  * 入口不存在 → 新建入口再挂试卷（必须带培养阶段；不是通识课还必须带类别、专业课带方向，
    排在同阶段同类别最后一个入口之后）
  * 新建入口不带阶段 / 不带类别 → 退出码 1；中文入口名推不出 key → 退出码 1
  * 位置参数：`--position N` / `--before` / `--after` / `--last`；`keep` 让已在入口里的卷留在原位
  * 语义幂等：对 prettier 风格文本（papers 折成单行）重挂已有的卷 → 原文本返回
  * 一份试卷只能属于一个入口（会从别的入口摘掉）
  * 分组对象写成多行 → 报错停下（不悄悄把分组读成空、重写时丢掉）
  * 下架：摘卷 / 摘入口；没有题库但还有笔记页的入口保留
  * 课程注册脚本（`scripts/pan/register-course.py`）：年级、类别与方向从课程映射表读出来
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
  // ── 大一（云盘 01大一基础必修课程）
  {
    key: 'japanese1',
    name: '综合日语1（软国）',
    icon: '日',
    stage: 'freshman',
    kind: 'language',
    papers: ['japanese1-midterm', 'japanese1-final'],
    groups: [{ key: 'words', name: '单词', papers: ['japanese1-midterm', 'japanese1-final'] }],
  },
  {
    key: 'japanese2-exams',
    name: '综合日语2（软国）',
    icon: '日',
    stage: 'freshman',
    kind: 'language',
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
  // ── 大二（云盘 02大二基础必修课程）
  {
    key: 'computer-organization',
    name: '计算机组成与结构（软国）',
    icon: '组',
    stage: 'sophomore',
    kind: 'major',
    track: 'hardware',
    papers: ['computer-2021-final', 'computer-2024-final', 'computer-c-exam'],
  },
  {
    key: 'marxism',
    name: '马克思主义基本原理',
    icon: '马',
    desc: '机考真题',
    stage: 'sophomore',
    kind: 'ideology',
    papers: ['marxism-1'],
  },
  // ── 选修与通识课（云盘 00公共基础通识课程）
  {
    key: 'party',
    name: '中共党史',
    icon: '党',
    stage: 'general',
    papers: ['party'],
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
    "kind": "major",
    "track": "hardware",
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
    "    kind: 'major',\n"
    "    track: 'hardware',\n"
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
assert len(entries) == 5, entries
assert entries[0]["stage"] == "freshman" and entries[0]["notes"] == [], entries[0]
assert entries[0]["kind"] == "language" and entries[0]["track"] == "", entries[0]
assert entries[0]["groups"] == [
    {"key": "words", "name": "单词", "papers": ["japanese1-midterm", "japanese1-final"]}
], entries[0]
assert entries[1]["stage"] == "freshman" and entries[1]["notes"] == [
    {"label": "核心语法整理", "route": "/grammar-notes", "icon": "文", "requireUnlock": True}
], entries[1]
assert (entries[2]["stage"], entries[2]["kind"], entries[2]["track"]) == ("sophomore", "major", "hardware"), entries[2]
assert (entries[3]["stage"], entries[3]["kind"], entries[3]["desc"]) == ("sophomore", "ideology", "机考真题"), entries[3]
# 通识课：阶段是 general，没有类别
assert (entries[4]["stage"], entries[4]["kind"], entries[4]["track"]) == ("general", "", ""), entries[4]
assert rebuilt(SAMPLE) == SAMPLE, "parse → render 必须逐字复原"
# 手工展开的写法（短数组逐行写）同样要能解析出一样的结构
assert EXPANDED != SAMPLE and entries_of(EXPANDED) == entries, entries_of(EXPANDED)
# 放不下一行的数组逐行写；全角字符按 2 列算（prettier 的口径）；阶段第一门课前有分节注释
assert pub.render_entries([LONG_ENTRY]) == "\n  // ── 大二（云盘 02大二基础必修课程）\n" + LONG_BLOCK, (
    pub.render_entries([LONG_ENTRY])
)
assert pub._text_width("微积分a") == 7, pub._text_width("微积分a")
assert pub._fits("x" * 100) and not pub._fits("x" * 101)
print("[1] parse_entries / render_entries 往返逐字一致（含 stage / kind / track / notes / groups；折行与 prettier 一致）")

# ①b 真实的课程清单：同样要逐字复原，否则脚本每跑一次都会把文件改一遍再被 prettier 改回去
REAL = TOOL.parent / "src" / "config" / "entries.ts"
if REAL.exists():
    real_text, _ = pub.read_source(REAL)
    assert rebuilt(real_text) == real_text, "真实的 src/config/entries.ts 没能逐字复原：渲染规则与 prettier 不一致"
    real_entries = entries_of(real_text)
    assert real_entries and all(entry["stage"] in pub.STAGES for entry in real_entries), [
        entry["key"] for entry in real_entries if entry["stage"] not in pub.STAGES
    ]
    # 与 src/config/entries.test.ts 同一条约束：通识以外的课都带类别，只有专业课带方向
    for entry in real_entries:
        is_general = entry["stage"] == pub.UNCATEGORIZED_STAGE
        assert (entry["kind"] == "") == is_general, entry
        assert (entry["track"] != "") == (entry["kind"] == "major"), entry
    print(f"[1b] 真实 entries.ts：{len(real_entries)} 个入口逐字复原，全部带培养阶段与课程类别")

# ② 入口已存在 → 直接加进去，不新建；并把入口现有的阶段、类别带回给调用方
text = SAMPLE
probe: dict = {}
key, name, icon, desc, created = pub.resolve_entry(
    text, "computer-2026-midterm", probe, "计算机组成与结构（软国）", None
)
assert (key, name, created) == ("computer-organization", "计算机组成与结构（软国）", False), (key, name, created)
assert (probe.get("entryStage"), probe.get("entryKind"), probe.get("entryTrack")) == (
    "sophomore", "major", "hardware"
), probe
updated, detail = pub.patch_entries(text, "computer-2026-midterm", meta_for(key, name), {"mode": "last"})
assert papers_of(updated, key)[-1] == "computer-2026-midterm", papers_of(updated, key)
assert "插入到" in detail and entry_of(updated, key)["stage"] == "sophomore", detail
print("[2] 入口存在 → 追加试卷，resolve_entry 带回现有阶段与类别：", detail)

# ③ 入口不存在 → 新建（带阶段与类别，插到同阶段同类别最后一个入口之后；两个阶段各验证一次）
updated2, detail2 = pub.patch_entries(
    text, "english-2026", meta_for("english-cet4", "英语四级", entry_stage="freshman", entryKind="basic"), {"mode": "last"}
)
assert "新建入口" in detail2 and "大一" in detail2 and "基础课" in detail2, detail2
assert keys_of(updated2) == [
    "japanese1",
    "japanese2-exams",
    "english-cet4",
    "computer-organization",
    "marxism",
    "party",
], keys_of(updated2)
assert papers_of(updated2, "english-cet4") == ["english-2026"], papers_of(updated2, "english-cet4")
assert (entry_of(updated2, "english-cet4")["kind"], entry_of(updated2, "english-cet4")["track"]) == ("basic", "")
updated3, detail3 = pub.patch_entries(
    text, "solid-2026", meta_for("sophomore-solid", "固体物理", entryIcon="固", entryKind="基础课"), {"mode": "last"}
)
assert keys_of(updated3) == [
    "japanese1",
    "japanese2-exams",
    "computer-organization",
    "marxism",
    "sophomore-solid",
    "party",
], keys_of(updated3)
assert entry_of(updated3, "sophomore-solid")["stage"] == "sophomore"
# 阶段里已经有同类别的课：排在它们最后一个之后（专业课再按方向分）
another_ideology, _ = pub.patch_entries(
    text, "sophomore-mao", meta_for("sophomore-mao", "毛概", entryKind="思政课"), {"mode": "last"}
)
assert keys_of(another_ideology)[-3:] == ["marxism", "sophomore-mao", "party"], keys_of(another_ideology)
another_hardware, _ = pub.patch_entries(
    text, "sophomore-analog", meta_for("sophomore-analog", "模电", entryKind="major", entryTrack="硬件"), {"mode": "last"}
)
assert keys_of(another_hardware)[2:5] == ["computer-organization", "sophomore-analog", "marxism"], keys_of(another_hardware)
# 这个阶段还没有任何入口（如现在的大三）：排到下一个阶段第一个入口之前，不会掉到通识课段后面
first_junior, detail_junior = pub.patch_entries(
    text,
    "compilers-2026",
    meta_for("junior-compilers", "编译原理", entry_stage="大三", entryKind="major", entryTrack="software"),
    {"mode": "last"},
)
assert keys_of(first_junior) == [
    "japanese1",
    "japanese2-exams",
    "computer-organization",
    "marxism",
    "junior-compilers",
    "party",
], keys_of(first_junior)
assert "大三 · 专业课 · 软件" in detail_junior, detail_junior
# 通识课不需要类别，排在最后一段
general_new, _ = pub.patch_entries(
    text, "english-cet6", meta_for("english-cet6", "英语六级", entry_stage="选修与通识课"), {"mode": "last"}
)
assert keys_of(general_new)[-2:] == ["party", "english-cet6"] and entry_of(general_new, "english-cet6")["kind"] == ""
print("[3] 新建入口（带阶段与类别、插到同阶段同类别最后一个入口之后）：", detail2, "／", detail3)

# ③b 新建入口不给阶段 → 必须报错（阶段是必填，不能悄悄造出一个首页没地方放的入口）
try:
    pub.patch_entries(text, "english-2026", meta_for("english-cet4", "英语四级", entry_stage="", entryKind="basic"), {"mode": "last"})
except SystemExit as exc:
    assert exc.code == 1, exc.code
else:  # pragma: no cover
    raise SystemExit("新建入口没给阶段时应该报错")
print("[3b] 新建入口没给阶段 → 退出码 1")

# ③c 阶段、类别、方向都可以写中文显示名；normalize_* 与 patch_entries 认的是同一套，旧的阶段名也还认
assert pub.normalize_stage("大二") == "sophomore" == pub.normalize_stage("大二基础必修")
assert (pub.normalize_kind("专业课"), pub.normalize_kind("basic"), pub.normalize_kind("")) == ("major", "basic", "")
assert (pub.normalize_track("软件"), pub.normalize_track(None)) == ("software", "")
assert pub.entry_place({"stage": "sophomore", "kind": "major", "track": "software"}) == "大二 · 专业课 · 软件"
by_name, detail_name = pub.patch_entries(
    text, "jp-2026", meta_for("jp-2026", "日语（软国）", entry_stage="大二基础必修", entryKind=pub.normalize_kind("语言课")), {"mode": "last"}
)
assert (entry_of(by_name, "jp-2026")["stage"], entry_of(by_name, "jp-2026")["kind"]) == ("sophomore", "language"), detail_name
assert "大二 · 语言课" in detail_name, detail_name
for bad, normalize in (("大五", pub.normalize_stage), ("玄学", pub.normalize_kind), ("文科", pub.normalize_track)):
    try:
        normalize(bad)
    except SystemExit as exc:
        assert exc.code == 1, exc.code
    else:  # pragma: no cover
        raise SystemExit(f"无效的名称「{bad}」应该报错")
print("[3c] 阶段 / 类别 / 方向写中文显示名同样认得（旧阶段名也认）；无效名称 → 退出码 1")

# ③d 新建入口的类别不全 → 必须报错：首页目录和侧栏按类别分组，漏填的课没地方放
incomplete = [
    ("大二缺类别", meta_for("x-1", "某门课", entryKind="")),
    ("专业课缺方向", meta_for("x-2", "某门课", entryKind="major", entryTrack="")),
    ("非专业课带方向", meta_for("x-3", "某门课", entryKind="basic", entryTrack="software")),
]
for label, meta in incomplete:
    try:
        pub.patch_entries(text, meta["entryKey"], meta, {"mode": "last"})
    except SystemExit as exc:
        assert exc.code == 1, exc.code
    else:  # pragma: no cover
        raise SystemExit(f"{label}时应该报错")
print("[3d] 新建入口缺类别 / 专业课缺方向 / 非专业课带方向 → 退出码 1")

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
moved, _ = pub.patch_entries(
    updated, "computer-2026-midterm", meta_for("english-cet4", "英语四级", entry_stage="freshman", entryKind="basic"), {"mode": "last"}
)
assert "computer-2026-midterm" not in papers_of(moved, "computer-organization"), papers_of(moved, "computer-organization")
assert papers_of(moved, "english-cet4") == ["computer-2026-midterm"]
print("[7] 跨入口移动：旧入口已摘掉")

# ⑨ keep（register-course.py 用它）：已经在入口里的卷留在原位，新卷才追加到最后
#    一门课并了软国版和通用版之后卷有先后，重建题库后重跑注册不该把排在前面的那张挪到最后
MERGED = SAMPLE.replace(
    "    papers: ['computer-2021-final', 'computer-2024-final', 'computer-c-exam'],",
    "    papers: ['sophomore-arch', 'computer-2021-final', 'computer-2024-final', 'computer-c-exam'],",
)
kept, detail_kept = pub.patch_entries(
    MERGED, "sophomore-arch", meta_for("computer-organization", "计算机组成与结构（软国）"), {"mode": "keep"}
)
assert kept == MERGED and "无改动" in detail_kept, detail_kept
# 对照：默认的 last 会把它挪到最后
reordered, _ = pub.patch_entries(
    MERGED, "sophomore-arch", meta_for("computer-organization", "计算机组成与结构（软国）"), {"mode": "last"}
)
assert papers_of(reordered, "computer-organization")[-1] == "sophomore-arch"
# 还不在入口里的卷：keep 与 last 一样追加到最后
appended, _ = pub.patch_entries(
    SAMPLE, "computer-2026-midterm", meta_for("computer-organization", "计算机组成与结构（软国）"), {"mode": "keep"}
)
assert papers_of(appended, "computer-organization")[-1] == "computer-2026-midterm"
print("[9] keep：已在入口里的卷留在原位，新卷追加到最后 →", detail_kept)

# ⑩ 分组对象写成多行 → 报错停下（回归：换个格式化工具把 groups 折成多行后，
#    旧版会把分组读成空，下一次发布重写文件时这一组就没了）
MULTILINE_GROUPS = SAMPLE.replace(
    "    groups: [{ key: 'words', name: '单词', papers: ['japanese1-midterm', 'japanese1-final'] }],\n",
    "    groups: [\n      {\n        key: 'words',\n        name: '单词',\n        papers: ['japanese1-midterm', 'japanese1-final'],\n      },\n    ],\n",
)
assert MULTILINE_GROUPS != SAMPLE
try:
    pub.parse_entries(MULTILINE_GROUPS)
except SystemExit as exc:
    assert exc.code == 1, exc.code
else:  # pragma: no cover
    raise SystemExit("分组对象写成多行时应该报错，而不是悄悄读成空")
print("[10] 分组对象写成多行 → 退出码 1（不悄悄丢分组）")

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
assert keys_of(removed4) == ["japanese1", "japanese2-exams", "marxism", "party"], keys_of(removed4)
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

# ── [11] 课程注册脚本：年级 / 类别 / 方向从映射表读出来 ─────────────────────────
reg_spec = importlib.util.spec_from_file_location(
    "register_course", TOOL.parent / "scripts" / "pan" / "register-course.py"
)
reg = importlib.util.module_from_spec(reg_spec)
reg_spec.loader.exec_module(reg)


def course_meta(**fields) -> dict:
    """映射表里的一条课程（没有校验报告：只看入口与题库卡的元数据，不读写真文件）。"""
    return reg.build_meta(
        {
            "category": "sophomore-linear",
            "name": "线性代数",
            "bank": "public/banks/sophomore/sophomore-linear-question-bank.json",
            "direction": "software",
            **fields,
        }
    )


# 映射里没写 entry_stage：direction == "junior" 的归大三，其余归大二
meta_default = course_meta()
assert (meta_default["entryKey"], meta_default["entryStage"], meta_default["long"]) == (
    "sophomore-linear",
    "sophomore",
    "大二 · 线性代数",
), meta_default
meta_junior = course_meta(direction="junior")
assert (meta_junior["entryStage"], meta_junior["long"]) == ("junior", "线性代数"), meta_junior
# 写了就听映射的（中文显示名也认）；写了 entry 就并进那门已有的课
meta_explicit = course_meta(
    entry="sophomore-xyz", entry_stage="大一", entry_kind="基础课", entry_track="硬件"
)
assert (meta_explicit["entryStage"], meta_explicit["entryKind"], meta_explicit["entryTrack"]) == (
    "freshman",
    "basic",
    "hardware",
), meta_explicit
assert (meta_explicit["entryKey"], meta_explicit["long"]) == ("sophomore-xyz", "线性代数"), meta_explicit
# 映射里没写类别：原样是空，交给 patch_entries 在新建入口时报错（见 [3d]）
assert (meta_default["entryKind"], meta_default["entryTrack"]) == ("", ""), meta_default
print("[11] 课程注册脚本：年级 / 类别 / 方向从映射表读出来（中文显示名也认），并进已有入口时入口 key 跟着走")

print("\n全部通过：12 组断言")
