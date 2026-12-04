"""课程结构读写工具（scripts/pan/site_structure.py）的离线验收（不联网、不碰真文件）。

跑法：`python -I scripts/pan/tests/test_site_structure.py`

覆盖：
  * 入口已存在 → 把题库加进去（不新建）
  * 入口不存在 → 新建入口再挂题库（必须给培养阶段，排在同阶段末尾）
  * 中文入口名推不出 key / 新建不给阶段 → 报错退出（不猜）
  * 位置参数：first / after / last / 锚点不存在
  * 幂等：同样的输入不产生改动；一份题库只能属于一个入口
  * 入口里的 `stage` 与 `notes` 能原样往返；prettier 的紧凑写法同样可解析
  * 课程树三级结构（阶段分组 → 课程节点 → 题库叶子）：
      - 指定分组时按分组自身的缩进挂叶子（嵌套分组不再挂到上一层）
      - 叶子已在树里就不重复挂；标题变了只刷新 label
      - 没指定分组时挂到入口所在的阶段：并进课程分组 / 单片叶子升成分组 / 首次上站直接成叶子
      - 阶段分组缺失时按顺序补建
  * 下架：摘卷 / 摘入口 / 删叶子（空分组级联删）
"""

import importlib.util
import pathlib
import sys

PAN = pathlib.Path(__file__).resolve().parents[1]
REPO = PAN.parents[1]
sys.path.insert(0, str(PAN))
sys.path.insert(0, str(REPO / "pdf-ocr"))

spec = importlib.util.spec_from_file_location("site_structure", PAN / "site_structure.py")
st = importlib.util.module_from_spec(spec)
spec.loader.exec_module(st)
pub = st.pub  # 6_publish.py 里与结构无关的通用补丁

COURSE = "计算机组成与结构（软国）"

SAMPLE = """\
/** 文件头注释 */

import type { Category } from '../types/question'

export const ENTRIES: EntryMeta[] = [
  // ── 大二基础必修（云盘 02大二基础必修课程）
  {
    key: 'computer-organization',
    name: '计算机组成与结构（软国）',
    icon: '组',
    stage: 'sophomore',
    papers: [
      'computer-2021-final',
      'computer-2024-final',
      'computer-c-exam',
    ],
  },
  {
    key: 'marxism',
    name: '马克思基本原理',
    icon: '马',
    desc: '机考真题',
    stage: 'sophomore',
    papers: [
      'marxism-1',
    ],
    groups: [
      { key: 'exam', name: '试卷', papers: ['marxism-1'] },
    ],
  },
  // ── 大一基础必修（云盘 01大一基础必修课程）
  {
    key: 'japanese2-exams',
    name: '综合日语2（软国）',
    icon: '日',
    stage: 'freshman',
    papers: [
      'japanese2',
      'jp1-mid24',
    ],
    notes: [
      {
        label: '核心语法整理',
        route: '/grammar-notes',
        icon: '文',
        requireUnlock: true,
      },
    ],
  },
]

export function findEntry() {}
"""


def meta_for(entry_key: str, entry_name: str, stage: str = "sophomore", **kw) -> dict:
    return {
        "short": "2026期中（软国）",
        "long": "2026期中（软国）",
        "entryKey": entry_key,
        "entryName": entry_name,
        "entryIcon": "组",
        "entryDesc": "",
        "entryStage": stage,
        **kw,
    }


def entry_of(text: str, entry_key: str) -> dict:
    for entry in st.parse_entries(text)[1]:
        if entry["key"] == entry_key:
            return entry
    return {}


def papers_of(text: str, entry_key: str) -> list[str]:
    return entry_of(text, entry_key).get("papers", [])


def rebuilt(text: str) -> str:
    head, entries, tail = st.parse_entries(text)
    return head + st.render_entries(entries) + tail


# ① 解析：结构等价，而且**逐字复原**（文件是我们渲染的格式，往返不该产生任何 diff）
_, entries, _ = st.parse_entries(SAMPLE)
assert len(entries) == 3, entries
assert entries[0]["papers"] == ["computer-2021-final", "computer-2024-final", "computer-c-exam"]
assert entries[0]["stage"] == "sophomore" and entries[0]["notes"] == []
assert entries[1]["desc"] == "机考真题" and entries[1]["groups"] == [
    {"key": "exam", "name": "试卷", "papers": ["marxism-1"]}
], entries[1]
assert entries[2]["stage"] == "freshman" and entries[2]["notes"] == [
    {"label": "核心语法整理", "route": "/grammar-notes", "icon": "文", "requireUnlock": True}
], entries[2]
assert rebuilt(SAMPLE) == SAMPLE, "parse → render 必须逐字复原"
# 真实文件经过 prettier 会把短数组折成一行，解析必须同样认得
COMPACT = SAMPLE.replace(
    "    papers: [\n      'marxism-1',\n    ],\n    groups: [\n      { key: 'exam', name: '试卷', papers: ['marxism-1'] },\n    ],\n",
    "    papers: ['marxism-1'],\n    groups: [{ key: 'exam', name: '试卷', papers: ['marxism-1'] }],\n",
).replace("    papers: [\n      'japanese2',\n      'jp1-mid24',\n    ],\n", "    papers: ['japanese2', 'jp1-mid24'],\n")
assert COMPACT != SAMPLE and st.parse_entries(COMPACT)[1] == entries, st.parse_entries(COMPACT)[1]
print("[1] parse_entries / render_entries 往返逐字一致（含 stage / notes / groups；紧凑写法同样可解析）")

# ② 入口已存在 → 直接加进去，不新建
text = SAMPLE
updated, detail = st.patch_entries(text, "computer-2026-midterm", meta_for("computer-organization", COURSE), {"mode": "last"})
assert papers_of(updated, "computer-organization")[-1] == "computer-2026-midterm", papers_of(updated, "computer-organization")
assert "插入到" in detail and entry_of(updated, "computer-organization")["stage"] == "sophomore", detail
print("[2] 入口存在 → 追加题库：", detail)

# ③ 入口不存在 → 新建（带阶段，排在同阶段最后一个入口之后）
updated2, detail2 = st.patch_entries(
    text, "english-2026", meta_for("english-cet4", "英语四级", stage="freshman"), {"mode": "last"}
)
assert "新建入口" in detail2 and "freshman" in detail2, detail2
assert [e["key"] for e in st.parse_entries(updated2)[1]] == [
    "computer-organization",
    "marxism",
    "japanese2-exams",
    "english-cet4",
], [e["key"] for e in st.parse_entries(updated2)[1]]
assert papers_of(updated2, "english-cet4") == ["english-2026"] and entry_of(updated2, "english-cet4")["stage"] == "freshman"
assert papers_of(updated2, "computer-organization") == [
    "computer-2021-final",
    "computer-2024-final",
    "computer-c-exam",
], papers_of(updated2, "computer-organization")
print("[3] 入口不存在 → 新建入口（带阶段、排在同阶段末尾）：", detail2)

# ③b 新建入口不给阶段 → 必须报错（阶段是必填，不能悄悄造出一个首页没地方放的入口）
try:
    st.patch_entries(text, "english-2026", meta_for("english-cet4", "英语四级", stage=""), {"mode": "last"})
except SystemExit as exc:
    assert exc.code == 1, exc.code
else:  # pragma: no cover
    raise SystemExit("新建入口没给阶段时应该报错")
print("[3b] 新建入口没给阶段 → 退出码 1")

# ⑤ 位置：第一张 / 某张之后 / 最后一张 / 锚点不存在
first, _ = st.patch_entries(text, "computer-2026-midterm", meta_for("computer-organization", COURSE), {"mode": "first"})
assert papers_of(first, "computer-organization")[0] == "computer-2026-midterm"
after, _ = st.patch_entries(text, "computer-2026-midterm", meta_for("computer-organization", COURSE), {"mode": "after", "value": "computer-2024-final"})
assert papers_of(after, "computer-organization") == [
    "computer-2021-final",
    "computer-2024-final",
    "computer-2026-midterm",
    "computer-c-exam",
], papers_of(after, "computer-organization")
last, _ = st.patch_entries(text, "computer-2026-midterm", meta_for("computer-organization", COURSE), {"mode": "last", "explicit": True})
assert papers_of(last, "computer-organization")[-1] == "computer-2026-midterm"
nope, _ = st.patch_entries(text, "computer-2026-midterm", meta_for("computer-organization", COURSE), {"mode": "before", "value": "不存在"})
assert papers_of(nope, "computer-organization")[-1] == "computer-2026-midterm"
print("[5] 位置：first / after / last / 锚点不存在 都正确")

# ⑥ 幂等：把同一份题库再挂一次（已在最后一张）→ 不改动
same, detail_same = st.patch_entries(last, "computer-2026-midterm", meta_for("computer-organization", COURSE), {"mode": "last"})
assert same == last and "无改动" in detail_same, detail_same
print("[6] 幂等：同位置重挂 →", detail_same)

# ⑦ 一份题库只能属于一个入口：挂到新入口时要从旧入口摘掉
moved, _ = st.patch_entries(updated, "computer-2026-midterm", meta_for("english-cet4", "英语四级", stage="freshman"), {"mode": "last"})
assert "computer-2026-midterm" not in papers_of(moved, "computer-organization"), papers_of(moved, "computer-organization")
assert papers_of(moved, "english-cet4") == ["computer-2026-midterm"]
print("[7] 跨入口移动：旧入口已摘掉")

# ⑧ 课程树：阶段分组 → 课程节点 → 题库叶子（样例树：4 个分组、4 片叶子）
TREE = """\
import type { TreeNode } from '../types/question'

export const COURSE_TREE: TreeNode[] = [
  {
    type: 'group',
    key: 'freshman',
    label: '大一基础必修',
    icon: '一',
    children: [
      {
        type: 'leaf',
        key: 'history',
        label: '中国近现代史纲要',
        category: 'history',
      },
      {
        type: 'group',
        key: 'japanese2-exams',
        label: '综合日语2（软国）',
        icon: '日',
        children: [
          {
            type: 'leaf',
            key: 'jp2-word',
            label: '单词',
            category: 'japanese2',
            subBank: 'word',
          },
        ],
      },
    ],
  },
  {
    type: 'group',
    key: 'sophomore',
    label: '大二基础必修',
    icon: '二',
    children: [
      {
        type: 'group',
        key: 'computer-organization',
        label: '计算机组成与结构（软国）',
        icon: '组',
        children: [
          {
            type: 'leaf',
            key: 'computer-2021-final',
            label: '2021期末',
            category: 'computer-2021-final',
          },
        ],
      },
      {
        type: 'leaf',
        key: 'marxism-1',
        label: '马原试卷1',
        category: 'marxism-1',
      },
    ],
  },
]
"""

# 8a 指定分组（computer-* 默认挂计组）：叶子要落在**嵌套的课程分组**里，不能跑到阶段分组下去
tree2, detail_t = st.patch_course_tree(
    TREE, "computer-2026-midterm", meta_for("computer-organization", COURSE), {"mode": "last"}
)
assert tree2.count("type: 'group'") == 4, tree2                    # 没有新建分组（样例树本身 4 个）
assert "\n            key: 'computer-2026-midterm'," in tree2, tree2   # 12 个空格 = 课程分组的叶子
assert "\n          key: 'computer-2026-midterm'," not in tree2, tree2  # 10 个空格 = 阶段分组的叶子（不该出现）
_seg = tree2[tree2.index("key: 'computer-organization'") :]
_seg = _seg[: _seg.index("\n        ],")]
assert "computer-2021-final" in _seg and "computer-2026-midterm" in _seg, tree2
assert tree2.count("type: 'leaf'") == 5, tree2                     # 样例树本身 4 片，加 1 片
same_tree, detail_same_tree = st.patch_course_tree(
    tree2, "computer-2026-midterm", meta_for("computer-organization", COURSE), {"mode": "last"}
)
assert same_tree == tree2 and "位置不变" in detail_same_tree, detail_same_tree
print("[8a] 嵌套分组：叶子落在课程分组里（不再挂到上一层）：", detail_t)

# 8b 叶子已在别的分组里 → 换个目标分组再挂也不重复
dup, detail_dup = st.patch_course_tree(
    tree2, "computer-2026-midterm", meta_for("computer-organization", COURSE, courseGroup="sophomore"), {"mode": "last"}
)
assert dup == tree2 and "其他分组" in detail_dup, detail_dup
print("[8b] 防重复：叶子已在课程分组里 → ", detail_dup)

# 8c 名字变了 → 只刷新 label，位置/类别不动（嵌套分组同样适用）
stale = tree2.replace("label: '2021期末',", "label: '2021期末(1)',")
assert "2021期末(1)" in stale, stale
meta_2021 = meta_for("computer-organization", COURSE, short="2021期末", long="2021期末")
renamed, detail_renamed = st.patch_course_tree(stale, "computer-2021-final", meta_2021, {"mode": "last"})
assert "label: '2021期末'," in renamed and "2021期末(1)" not in renamed, renamed
assert "标题刷新" in detail_renamed, detail_renamed
same_again, detail_again = st.patch_course_tree(renamed, "computer-2021-final", meta_2021, {"mode": "last"})
assert same_again == renamed and "位置不变" in detail_again, detail_again
print("[8c] 嵌套分组：标题刷新 / 位置不变")

# 8d 没指定分组：挂到入口所在的阶段 → 入口已是课程分组 → 并进去
tree3, detail_8d = st.patch_course_tree(
    TREE,
    "jp1-mid24",
    meta_for("japanese2-exams", "综合日语2（软国）", stage="freshman", short="2024年期中", long="2024年期中"),
    {"mode": "last"},
)
assert tree3.count("type: 'group'") == 4, tree3
_seg = tree3[tree3.index("key: 'japanese2-exams'") :]
_seg = _seg[: _seg.index("\n        ],")]
assert "jp1-mid24" in _seg and "jp2-word" in _seg, tree3
print("[8d] 自动分组：入口已是课程分组 → 并进去：", detail_8d)

# 8e 入口原来只有一片叶子（课程节点 = 叶子）→ 第二份题库来了，叶子升成分组
tree4, detail_8e = st.patch_course_tree(
    TREE, "marxism-2", meta_for("marxism-1", "马原", short="马原试卷2", long="马原试卷2"), {"mode": "last"}
)
assert "由单片叶子升成分组" in detail_8e, detail_8e
_at = tree4.index("key: 'marxism-1',")
_seg = tree4[tree4.rfind("{", 0, _at) :]
_seg = _seg[: _seg.index("\n    ],")]        # 到阶段分组的 children 闭合为止
assert _seg.index("type: 'group'") < _seg.index("key: 'marxism-1',") < _seg.index("label: '马原',"), tree4
assert _seg.index("key: 'marxism-1',") < _seg.index("key: 'marxism-2',"), tree4  # 旧叶子在前、新叶子在后
assert _seg.count("type: 'leaf'") == 2 and _seg.count("type: 'group'") == 1, tree4
assert tree4.count("type: 'leaf'") == 5 and tree4.count("type: 'group'") == 5, tree4
print("[8e] 自动分组：单片叶子升成课程分组：", detail_8e)

# 8f 这门课第一次上站 → 直接作为阶段下的一片叶子（叶子 key = 入口 key），排在阶段末尾
tree5, detail_8f = st.patch_course_tree(
    TREE,
    "sophomore-solid",
    meta_for("sophomore-solid", "固体物理", short="固体物理", long="固体物理", entryIcon="固"),
    {"mode": "last"},
)
assert "挂到阶段「大二基础必修」" in detail_8f, detail_8f
assert "\n        key: 'sophomore-solid'," in tree5, tree5  # 阶段分组的叶子（属性 8 个空格）
assert tree5.index("key: 'marxism-1',") < tree5.index("key: 'sophomore-solid',") < tree5.rindex("\n    ],"), tree5
assert "category: 'sophomore-solid'," in tree5 and tree5.count("type: 'leaf'") == 5, tree5
print("[8f] 自动分组：首次上站 → 阶段下的叶子：", detail_8f)

# 8g 阶段分组缺失 → 按 general / freshman / sophomore / junior 的顺序补建
tree6, detail_8g = st.patch_course_tree(
    TREE,
    "ai-basics",
    meta_for("ai-basics", "人工智能基础", stage="junior", short="2022真题", long="2022真题", entryIcon="智"),
    {"mode": "last"},
)
assert "新建阶段分组「大三基础必修」" in detail_8g, detail_8g
assert tree6.index("key: 'sophomore',") < tree6.index("key: 'junior',"), tree6
assert "label: '大三基础必修'" in tree6 and "icon: '三'" in tree6, tree6
tree7, _ = st.patch_course_tree(
    tree6,
    "military",
    meta_for("military", "军事理论", stage="general", short="军事理论", long="军事理论", entryIcon="军"),
    {"mode": "last"},
)
assert tree7.index("key: 'general',") < tree7.index("key: 'freshman',"), tree7
assert tree7.count("type: 'group'") == 6, tree7
print("[8g] 阶段分组缺失 → 按顺序补建")

# 8h 既没指定分组、也没有入口阶段 / 分组不存在 → 报错，不再悄悄新建顶层分组
for bad_meta in ({"short": "x", "long": "x"}, meta_for("w", "w", courseGroup="no-such-group")):
    try:
        st.patch_course_tree(TREE, "whatever", bad_meta, {"mode": "last"})
    except SystemExit as exc:
        assert exc.code == 1, exc.code
    else:  # pragma: no cover
        raise SystemExit("分组不存在 / 缺阶段时应该报错")
print("[8h] 分组不存在 / 缺阶段 → 退出码 1")

# ⑨ 下架：摘卷 / 摘入口 / 删叶子（空分组级联删）+ 其余注册点
removed1, _ = st.remove_entries(SAMPLE, "computer-c-exam", None)
assert papers_of(removed1, "computer-organization") == [
    "computer-2021-final",
    "computer-2024-final",
], papers_of(removed1, "computer-organization")
removed2, _ = st.remove_entries(removed1, "computer-2021-final", None)
removed3, _ = st.remove_entries(removed2, "computer-2024-final", None)
assert [e["key"] for e in st.parse_entries(removed3)[1]] == ["marxism", "japanese2-exams"], st.parse_entries(removed3)[1]
assert "computer-organization" not in removed3, removed3
kept_notes, _ = st.remove_entries(SAMPLE, "japanese2", None)      # 题库摘光但还有笔记 → 入口留着
kept_notes, _ = st.remove_entries(kept_notes, "jp1-mid24", None)
left = entry_of(kept_notes, "japanese2-exams")
assert left["papers"] == [] and left["notes"] and left["notes"][0]["route"] == "/grammar-notes", left
removed4, detail_r4 = st.remove_entries(SAMPLE, None, "computer-organization")
assert [e["key"] for e in st.parse_entries(removed4)[1]] == ["marxism", "japanese2-exams"], st.parse_entries(removed4)[1]
assert detail_r4 == "摘掉 3 套卷、删掉 1 个空入口", detail_r4

t_one, detail_t1 = st.remove_course_tree_leaf(TREE, "marxism-1")
assert "marxism-1" not in t_one and "key: 'sophomore'," in t_one, t_one
assert "computer-organization" in t_one and "连分组一起删" not in detail_t1, detail_t1
t_nested, detail_t2 = st.remove_course_tree_leaf(tree2, "computer-2026-midterm")
assert "'computer-2026-midterm'" not in t_nested and "computer-organization" in t_nested, t_nested
assert "连分组一起删" not in detail_t2, detail_t2
t_nested2, detail_t3 = st.remove_course_tree_leaf(t_nested, "computer-2021-final")
assert "computer-organization" not in t_nested2 and "key: 'sophomore'," in t_nested2, t_nested2
assert "连分组一起删" in detail_t3, detail_t3
t_stage, _ = st.remove_course_tree_leaf(t_one, "history")
t_stage, detail_t4 = st.remove_course_tree_leaf(t_stage, "jp2-word")   # 课程分组空 → 阶段分组也空 → 级联删
assert "key: 'freshman'," not in t_stage and "key: 'sophomore'," in t_stage, t_stage
assert "2 个分组已空" in detail_t4, detail_t4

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
print("[9] 下架：摘卷/摘入口/删叶子（空分组级联删）+ 其它 4 处注册点都摘得掉")

print("\n全部通过：入口 6 组 + 课程树 8 组 + 下架 1 组断言")
