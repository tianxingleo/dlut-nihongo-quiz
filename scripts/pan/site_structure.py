"""站点课程结构（培养阶段 → 课程 → 题库/笔记）的源码读写工具。

`pdf-ocr/6_publish.py` 管的是「一份试卷一个分类」的平铺结构；这里在它的基础上补上
**阶段维度**的结构化读写：

  - 入口（= 一门课程）带 `stage`（培养阶段）与 `notes`（笔记页），解析/渲染能原样往返；
  - 课程树的顶层分组是培养阶段，课程节点 key = 入口 key；挂叶子时按分组**自身的缩进**
    找 children 的闭合，嵌套在阶段下的课程分组不会再把叶子挂到上一层去；
  - 叶子已经在树的任何位置都不重复挂。

复用 6_publish.py 里与结构无关的部分（读写源码、位置计算、5 处注册点的补丁函数），
**不改动那个文件**。阶段 key 与 src/config/stages.ts 保持一致。
"""

from __future__ import annotations

import importlib.util
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]

_spec = importlib.util.spec_from_file_location("pub", REPO_ROOT / "pdf-ocr" / "6_publish.py")
pub = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(pub)

ENTRIES_RELATIVE = pub.ENTRIES_RELATIVE
ENTRIES_MARKER = pub.ENTRIES_MARKER
read_source = pub.read_source
write_source = pub.write_source
insertion_index = pub.insertion_index
_describe_position = pub._describe_position

# 培养阶段（课程树顶层分组 = 首页分区），与 src/config/stages.ts 保持一致：顺序即显示顺序。
# 值为 (站上显示名, 图标字, 对应的云盘目录名)
STAGES = {
    "general": ("公共基础通识", "通", "00公共基础通识课程"),
    "freshman": ("大一基础必修", "一", "01大一基础必修课程"),
    "sophomore": ("大二基础必修", "二", "02大二基础必修课程"),
    "junior": ("大三基础必修", "三", "03大三基础必修课程"),
}

TREE_RELATIVE = "src/config/courseTree.ts"
# 与结构无关的 5 处注册点（联合类型、分类条目、测试 key 清单、元数据清单、审计清单）
# 直接复用 6_publish.py；courseTree 走下面支持嵌套分组的 patch_course_tree。
PATCHERS = [pair for pair in pub.PATCHERS if pair[0] != TREE_RELATIVE]


def _fail(message: str, code: int = 1):
    pub.c.fail(message, code)


# ── 入口（src/config/entries.ts）────────────────────────────────────────
def parse_entries(text: str) -> tuple[str, list[dict], str]:
    """把 `src/config/entries.ts` 拆成 (前文, 入口列表, 后文)。

    这个文件是**我们生成的**（格式固定），所以直接解析结构比正则手术稳。
    人类在数组里加的注释会在重写时丢掉 —— 注释请写在文件头的文档串里。
    每个入口 = 一门课程：`stage` 是所属培养阶段，`notes` 是挂在课程下的笔记页，
    两者都要原样往返（丢了会让课程从首页分区里掉出去）。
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
        papers_block = re.search(r"papers: \[(.*?)\]", chunk, re.S)
        if not key:
            continue
        groups: list[dict] = []
        # 收在第一个 `],` 上（它可能就是入口块的最后一行，后面没有换行）：
        # 分组对象都是单行（`papers: [...] },`），不会提前撞上
        groups_block = re.search(r"groups: \[(.*?)\],(?:\n|$)", chunk, re.S)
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
                "papers": re.findall(r"'([^']+)'", papers_block.group(1)) if papers_block else [],
                "groups": groups,
                "notes": notes,
            }
        )
    return text[:start], entries, text[end:]


def render_entries(entries: list[dict]) -> str:
    """渲染 ENTRIES 数组的**内部文本**：以 `\\n` 开头、结尾**不带**换行。

    这样 `head`（到 `[` 为止）+ 本函数结果 + `tail`（从 `\\n]` 开始）拼起来才刚好，
    不会多出空行（实测：边界差一个换行会直接让解析器数出 0 个入口）。
    """
    blocks: list[str] = []
    last_stage = None
    for entry in entries:
        # 每个阶段的第一门课前留一行分节注释：文件按阶段成段，人读起来和首页分区对得上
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
        lines.append("    papers: [")
        lines.extend(f"      '{paper}'," for paper in entry["papers"])
        lines.append("    ],")
        if entry.get("groups"):
            lines.append("    groups: [")
            for group in entry["groups"]:
                papers = ", ".join(f"'{p}'" for p in group["papers"])
                lines.append(f"      {{ key: '{group['key']}', name: '{group['name']}', papers: [{papers}] }},")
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


def patch_entries(text: str, key: str, meta: dict, order: dict) -> tuple[str, str]:
    """把一份题库挂进目标入口的 `papers[]`（**顺序即课程页的卡片顺序**）。

    - 入口已存在 → 只加题库；不存在 → 先新建入口再挂（新入口必须给 `meta['entryStage']`）。
    - 一份题库只能属于一个入口：会先从其它入口的 `papers` 里摘掉它。
    - 已经在目标入口里时，位置参数会把它**移动**到新位置（默认追加到最后）。
    """
    head, entries, tail = parse_entries(text)
    target_key = meta["entryKey"]
    target_before = next((e for e in entries if e["key"] == target_key), None)
    present_here = target_before is not None and key in target_before["papers"]
    for entry in entries:
        entry["papers"] = [p for p in entry["papers"] if p != key]

    target = target_before
    created = target is None
    if created:
        stage = str(meta.get("entryStage") or "").strip()
        if stage not in STAGES:
            _fail(
                f"新建入口「{target_key}」必须指定培养阶段（{'/'.join(STAGES)}）"
                f"（收到的是「{stage or '未指定'}」）",
                1,
            )
        target = {
            "key": target_key,
            "name": meta["entryName"],
            "icon": meta.get("entryIcon") or "组",
            "desc": meta.get("entryDesc") or "",
            "stage": stage,
            "papers": [],
            "groups": [],
            "notes": [],
        }
        # 新入口排在同阶段最后一个入口之后：文件里按阶段成段，首页与侧栏的顺序才一致
        same_stage = [i for i, e in enumerate(entries) if e.get("stage") == stage]
        entries.insert(same_stage[-1] + 1 if same_stage else len(entries), target)

    assert target is not None
    siblings = list(target["papers"])
    index = insertion_index(siblings, order)
    target["papers"].insert(index, key)
    result = head + render_entries(entries) + tail
    if result == text:
        return text, f"已在第 {index + 1} 张（无改动）"
    if created:
        detail = f"新建入口「{target['name']}」（/{target_key}，阶段 {target['stage']}）并把试卷挂到第 {index + 1} 张"
    elif present_here:
        detail = f"入口「{target['name']}」：试卷移动到{_describe_position(siblings, index)}"
    else:
        detail = f"入口「{target['name']}」：试卷插入到{_describe_position(siblings, index)}"
    return result, detail


def remove_entries(text: str, category: str | None, entry_key: str | None) -> tuple[str, str]:
    """`src/config/entries.ts`：摘掉一套卷；某个入口被摘空（没有题库也没有笔记）就整个删掉。

    `entry_key` 给了就整个入口下架（它下面的试卷一起摘）。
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


# ── 课程树（src/config/courseTree.ts）───────────────────────────────────
def _quote(value: object) -> str:
    return str(value).replace("\\", "\\\\").replace("'", "\\'")


def _leaf_block(key: str, label: str, indent: int, category: str = "") -> str:
    """课程树里的题库叶子。`indent` 是叶子自身的缩进：顶层分组下 6 个空格，嵌套分组下 10 个。"""
    pad = " " * indent
    return (
        f"{pad}{{\n"
        f"{pad}  type: 'leaf',\n"
        f"{pad}  key: '{key}',\n"
        f"{pad}  label: '{label}',\n"
        f"{pad}  category: '{category or key}',\n"
        f"{pad}}},\n"
    )


def _leaf_re(indent: int) -> re.Pattern:
    """匹配某一缩进上的多行叶子，捕获它的 key。"""
    pad, inner = " " * indent, " " * (indent + 2)
    return re.compile(rf"(?m)^{pad}\{{\n{inner}type: 'leaf',\n{inner}key: '([^']+)',")


def _leaf_remove_re(key: str, indent: int) -> re.Pattern:
    pad, inner = " " * indent, " " * (indent + 2)
    return re.compile(
        rf"(?m)^{pad}\{{\n{inner}type: 'leaf',\n{inner}key: '{re.escape(key)}',\n(?:.*\n)*?{pad}\}},\n"
    )


def _leaf_in_tree(text: str, key: str) -> bool:
    """这个题库的叶子是否已经在课程树里（任意层级；多行、单行写法都认）。"""
    k = re.escape(key)
    return bool(
        re.search(rf"(?m)^ *\{{\n *type: 'leaf',\n *key: '{k}',", text)
        or re.search(rf"(?m)^ *\{{ type: 'leaf', key: '{k}',", text)
    )


def _group_block(key: str, label: str, icon: str, indent: int, children_text: str) -> str:
    """课程树里的分组对象。`children_text` 是逐行写好的子节点（末尾带换行），空串 = 空分组。"""
    pad = " " * indent
    block = (
        f"{pad}{{\n"
        f"{pad}  type: 'group',\n"
        f"{pad}  key: '{key}',\n"
        f"{pad}  label: '{label}',\n"
    )
    if icon:
        block += f"{pad}  icon: '{icon}',\n"
    block += f"{pad}  children: [\n{children_text}{pad}  ],\n{pad}}},\n"
    return block


def _group_children_span(text: str, group_key: str) -> tuple[int, int, int]:
    """某个分组的 (children 内容起点, children 闭合位置, 分组自身缩进)。

    缩进取自分组 `key:` 所在行：顶层分组 4 个空格，嵌在它下面的课程分组 8 个；
    `children` 的闭合行与 `key:` 行同缩进。以前写死找 `\\n    ],`，嵌套分组里的叶子
    会被挂到上一层分组去（大二三个方向分组全空、24 片叶子堆在外层，就是这么来的）。
    """
    at = text.index(f"key: '{group_key}',")
    line_start = text.rfind("\n", 0, at) + 1
    lead = text[line_start:at]
    start = text.index("children: [", at) + len("children: [")
    if lead.strip() == "":
        closing = text.find("\n" + lead + "],", start)
        if closing >= 0:
            return start, closing, len(lead)
    # 单行写法的分组（`{ type: 'group', … }`）退回旧规则
    return start, text.index("\n    ],", start), 4


def insert_stage_group(text: str, stage: str) -> str:
    """顶层缺这个阶段分组时，按 STAGES 的顺序补一个空分组；已有则原样返回。"""
    if f"\n    key: '{stage}'," in text:
        return text
    name, icon, _ = STAGES.get(stage) or (stage, "书", "")
    block = _group_block(stage, name, icon, 2, "")
    order = list(STAGES)
    for later in order[order.index(stage) + 1 :] if stage in order else []:
        at = text.find(f"\n    key: '{later}',")  # 顶层分组的 key 行缩进 4 个空格
        if at >= 0:
            obj = text.rfind("\n  {\n", 0, at) + 1
            return text[:obj] + block + text[obj:]
    anchor = text.index("export const COURSE_TREE")
    end = text.index("\n]", anchor) + 1
    return text[:end] + block + text[end:]


def patch_course_tree(text: str, key: str, meta: dict, order: dict) -> tuple[str, str]:
    """`src/config/courseTree.ts`：把题库作为叶子挂进课程树（侧栏入口）。

    课程树是三级：**阶段分组 → 课程节点 → 题库叶子**，与首页入口同构
    （阶段见 `src/config/stages.ts`；课程节点的 key = 入口 key）。

    分组的选用规则：
      1. `meta['courseGroup']` 指定 → 挂进那个已有分组（不存在就报错并列出可用分组）；
      2. 分类名以 `computer-` 开头 → 挂进「计算机组成与结构（软国）」（老行为不变）；
      3. 其它 → 挂到**入口所在的阶段**下（`meta['entryStage']`）：
         入口已有多份题库 → 并进它的课程分组；入口原来只有一片叶子 → 把叶子升成分组；
         入口第一次出现 → 直接作为阶段下的一片叶子。

    叶子已经在树的任何位置都不会重复挂：多题库课程的题库挂在课程分组里，
    不在阶段分组的直接子级里，只查目标分组会误判成「没有」而挂出第二个同名叶子。
    位置规则与 CATEGORIES 一致，**保证侧栏顺序和课程页顺序相同**。
    """
    label = _quote(meta["short"])
    group_key = str(meta.get("courseGroup") or "").strip()
    if not group_key:
        group_key = "computer-organization" if key.startswith("computer-") else ""

    if not group_key:
        entry_key = str(meta.get("entryKey") or "").strip()
        if not (entry_key and str(meta.get("entryStage") or "").strip()):
            _fail(
                "课程树的顶层分组是培养阶段，不能自动新建顶层分组："
                "请用 courseGroup 指定分组，或用 entryStage 指定入口所属阶段"
                f"（{'/'.join(STAGES)}）",
                1,
            )
        return _patch_course_node(text, key, label, entry_key, meta, order)

    if f"key: '{group_key}'," not in text:
        available = re.findall(r"(?m)^ *key: '([^']+)',$", text)
        _fail(
            f"指定的分组 `{group_key}` 在 {TREE_RELATIVE} 里不存在。\n"
            f"        现有分组：{'、'.join(available) if available else '（无）'}\n"
            f"        多题库课程在映射里用 treeGroup 指到它的课程分组，其余挂到入口所在的培养阶段下",
            1,
        )

    children_start, children_end, indent = _group_children_span(text, group_key)
    leaf = _leaf_block(key, label, indent + 2)
    spans = [(m.start(), m.group(1)) for m in _leaf_re(indent + 2).finditer(text, children_start, children_end)]
    exists = any(k == key for _, k in spans)
    explicit = (order or {}).get("mode", "last") != "last" or bool((order or {}).get("explicit"))

    if not exists and not explicit and _leaf_in_tree(text, key):
        return text, "已在课程树的其他分组里（位置不变）"

    if text[children_start] == "]":  # `children: []` 单行空分组
        return (
            text[:children_start] + "\n" + leaf + " " * indent + text[children_start:],
            "插入为该分组的第一片叶子",
        )

    if exists and not explicit:
        # 叶子已在（位置不动），但**标题可能变了**（如文件名带过下载后缀 `(1)`，后来改干净了）。
        # 这里只刷新 label 那一行（类别/位置一概不动，避免把手工写过的叶子改坏）。
        pad, inner = " " * (indent + 2), " " * (indent + 4)
        current = re.search(
            rf"(?m)^{pad}\{{\n{inner}type: 'leaf',\n{inner}key: '{re.escape(key)}',\n"
            rf"{inner}label: '([^']*)',$",
            text[children_start:children_end],
        )
        if current and current.group(1) != label:
            start = children_start + current.start(1)
            return (
                text[:start] + label + text[start + len(current.group(1)) :],
                f"标题刷新为「{meta['short']}」（位置不变）",
            )
        return text, "已存在（位置不变）"

    before = text
    if exists:
        text = _leaf_remove_re(key, indent + 2).sub("", text, count=1)
        children_start, children_end, indent = _group_children_span(text, group_key)

    spans = [(m.start(), m.group(1)) for m in _leaf_re(indent + 2).finditer(text, children_start, children_end)]
    siblings = [k for _, k in spans]
    index = insertion_index(siblings, order)
    offset = spans[index][0] if index < len(spans) else children_end + 1
    result = text[:offset] + leaf + text[offset:]
    if result == before:
        return before, f"已在该位置（{_describe_position(siblings, index)}）"
    detail = f"{'移动' if exists else '插入'}到{_describe_position(siblings, index)}"
    return result, detail


def _patch_course_node(
    text: str, key: str, label: str, entry_key: str, meta: dict, order: dict
) -> tuple[str, str]:
    """没指定分组：挂到「入口所在的阶段分组 → 入口的课程节点」下（与首页入口同构）。"""
    stage = str(meta.get("entryStage") or "").strip()
    had_stage = f"\n    key: '{stage}'," in text
    text = insert_stage_group(text, stage)
    stage_name = STAGES.get(stage, (stage, "", ""))[0]
    created_note = "" if had_stage else f"（新建阶段分组「{stage_name}」）"
    entry_name = str(meta.get("entryName") or entry_key)

    if _leaf_in_tree(text, key):
        return text, "已存在（位置不变）"

    children_start, children_end, indent = _group_children_span(text, stage)
    at = text.find(f"key: '{entry_key}',", children_start, children_end)
    if at < 0:
        # 这门课第一次上站：一片叶子就是课程节点（叶子 key = 入口 key）
        spans = [(m.start(), m.group(1)) for m in _leaf_re(indent + 2).finditer(text, children_start, children_end)]
        siblings = [k for _, k in spans]
        index = insertion_index(siblings, order)
        offset = spans[index][0] if index < len(spans) else children_end + 1
        result = text[:offset] + _leaf_block(entry_key, label, indent + 2, key) + text[offset:]
        return result, f"挂到阶段「{stage_name}」下（课程节点 {entry_key}）{created_note}"

    kind_at = text.rfind("type: '", children_start, at) + len("type: '")
    kind = text[kind_at : text.index("'", kind_at)]
    if kind == "group":
        result, detail = patch_course_tree(text, key, {**meta, "courseGroup": entry_key}, order)
        return result, detail + created_note

    # 原来只有一片叶子 → 升成课程分组：旧叶子在前，新叶子在后
    open_at = text.rfind("\n", 0, text.rfind("{", 0, at)) + 1
    close = "\n" + " " * (indent + 2) + "},\n"
    close_at = text.index(close, at) + len(close)
    old_leaf = text[open_at:close_at]
    block = _group_block(
        entry_key,
        _quote(entry_name),
        str(meta.get("entryIcon") or ""),
        indent + 2,
        old_leaf + _leaf_block(key, label, indent + 4),
    )
    return (
        text[:open_at] + block + text[close_at:],
        f"课程节点「{entry_name}」由单片叶子升成分组，新叶子挂在最后{created_note}",
    )


def remove_course_tree_leaf(text: str, key: str) -> tuple[str, str]:
    """`src/config/courseTree.ts`：删掉这个题库的叶子（任意层级）；分组空了连分组一起删。

    空分组要**级联**清理：课程分组空了删掉后，阶段分组可能也跟着空了，
    只清一层会在侧栏留下一个点开什么都没有的阶段。
    """
    leaf_re = re.compile(
        rf"(?m)^ *\{{\n *type: 'leaf',\n *key: '{re.escape(key)}',\n(?:.*\n)*? *\}},\n"
    )
    match = leaf_re.search(text)
    if not match:
        return text, "课程树里没有这份卷（可能本来就没上过站）"
    removed = text[: match.start()] + text[match.end() :]
    # 空分组：type/label/icon 之后直接是空的 children。同缩进的下一个对象是边界，不能跨过去
    group_re = re.compile(
        r"(?m)^( *)\{\n\1  type: 'group',\n(?:(?!\1\{\n).*\n)*?\1  children: \[\n\1  \],\n\1\},\n"
    )
    pruned = 0
    while True:
        empty = group_re.search(removed)
        if not empty:
            break
        removed = removed[: empty.start()] + removed[empty.end() :]
        pruned += 1
    if pruned:
        return removed, f"删掉叶子（{pruned} 个分组已空 → 连分组一起删）"
    return removed, "删掉叶子"
