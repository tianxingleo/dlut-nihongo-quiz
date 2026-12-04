"""应用 2022/2024 期末卷的人工校对修复。

用法: python3 scripts/fix-jp3-2022-2024/apply.py
功能:
  1. 把 fixes-*.json 的逐题修复应用到 public/jp-3-*-question-bank.json
  2. 按原卷大题重分 groupId/groupTitle/numberInGroup
  3. 从新 JSON 重新生成 data/raw 对应 md（保留未入库题原文）
  4. 校验: 题数/id/答案与选项对应
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
FIXDIR = ROOT / "scripts" / "fix-jp3-2022-2024"

# 最终分组: (起始题号, 结束题号, groupTitle, 卷面原标题+分值备注md用)
GROUPS_2022 = [
    (1, 30, "一、汉字读音", "一、______の言葉の読み方として最もよいものを、A・B・C・D から一つ選びなさい。（0.5×30=15）"),
    (46, 55, "四、助词填空", "四、（　）に入れるのに最もよいものを、A・B・C・Dから一つ選びなさい。（1×10=10）"),
    (56, 80, "五、语法选择", "五、次の文の（　）に入れるのに最もよいものを、A・B・C・Dから一つ選びなさい。（1×25=25）"),
    (86, 90, "七、完形填空", "七、次の文章を読んで、□の中に入れる最もよいものを、A・B・C・Dから一つ選びなさい。（2×5=10）"),
    (91, 91, "阅读（一）婆媳对话", "阅读（一）：和子给婆婆送苹果（卷面原标题缺失）"),
    (92, 92, "阅读（二）文化祭邮件", "阅读（二）：刘约玛丽去国民文化祭（卷面原标题缺失）"),
    (93, 93, "阅读·玩具医院", "阅读：おもちゃ病院（卷面原标题缺失）"),
    (94, 95, "阅读·感冒", "阅读：风邪·选词填空①（卷面原标题缺失；95题缺答案未入库）"),
    (96, 97, "阅读·会场指南", "阅读：会场指南·信息检索（卷面原标题缺失）"),
    (98, 100, "阅读·独自旅行", "阅读：独自旅行（卷面原标题缺失）"),
]
GROUPS_2024 = [
    (1, 4, "阅读·赏花", "阅读：赏花短文（卷面原标题缺失）"),
    (5, 15, "语法选择", "语法选择（卷面原标题缺失）"),
    (16, 16, "阅读·借书致歉信", "阅读：借书致歉信（卷面原标题缺失）"),
    (17, 21, "七、语序重排", "七、次の文の★に入れる最もよいものを、A・B・C・Dから一つ選びなさい。（2×5=10）"),
    (22, 31, "一、汉字书写", "一、____の言葉を漢字で書く時、最もよいものを、A・B・C・Dから一つ選びなさい。（0.5×10=5）"),
    (32, 61, "二、汉字读音", "二、____の言葉の読み方として最もよいものを、一つ選びなさい。（0.5×30=15）"),
    (62, 76, "三、语法选择", "三、次の文の（　）に入れるのに最もよいものを、A・B・C・Dから一つ選びなさい。（1×30=30）"),
    (77, 81, "四、词汇选择", "四、（　）に入れるのに最もよいものを、A・B・C・Dから一つ選びなさい。（1×5=5）"),
    (82, 84, "五、助词填空", "五、（　）に入れるのに最もよいものを、A・B・C・Dから一つ選びなさい。（分值原样 1×5=6，疑误）"),
    (85, 89, "完形填空·船旅", "（大题序号缺失，疑为六）読んで、□の中に入れる最もよいものを、A・B・C・Dから一つ選びなさい。（2×5=10）"),
]

CN_NUM = "一二三四五六七八九十"


def load_fixes(prefix):
    merged = {}
    for f in sorted(FIXDIR.glob(f"fixes-{prefix}-*.json")):
        d = json.load(open(f, encoding="utf-8"))
        merged.update(d.get("fixes", {}))
    return merged


def apply_bank(year, groups):
    prefix = f"jp-3-{year}"
    jf = ROOT / "public" / f"{prefix}-question-bank.json"
    qs = json.load(open(jf, encoding="utf-8"))
    fixes = load_fixes(year)
    print(f"=== {prefix}: 题库{len(qs)}题, 修复{len(fixes)}题 ===")

    by_id = {q["id"]: q for q in qs}
    missing = [qid for qid in fixes if qid not in by_id]
    assert not missing, f"修复涉及不存在的题: {missing}"

    n_answer_changed = 0
    for qid, fix in fixes.items():
        q = by_id[qid]
        for k, v in fix.items():
            if k == "note":
                continue
            if k == "reviewNotes" and v is None:
                q.pop("reviewNotes", None)
                continue
            if k == "answerKey" and v != q.get("answerKey"):
                n_answer_changed += 1
                print(f"  答案改动 {qid}: {q.get('answerKey')} -> {v}")
            q[k] = v

    # 手工修正: 第五路笔误(简体时间)
    q040 = by_id.get("jp-3-2024-q040")
    if q040 is not None and "时间" in q040.get("stem", ""):
        q040["stem"] = q040["stem"].replace("时间", "時間")
        print("  已修正 q040 简体时间→時間")

    # 重分题组
    def group_of(num):
        for i, (s, e, title, _full) in enumerate(groups):
            if s <= num <= e:
                return i, title
        raise ValueError(f"题号{num}不在任何分组")

    counters = {}
    for q in qs:
        num = int(re.search(r"q(\d+)", q["id"]).group(1))
        gi, title = group_of(num)
        counters[gi] = counters.get(gi, 0) + 1
        q["groupId"] = f"{prefix}-g{gi + 1:02d}"
        q["groupTitle"] = title
        q["numberInGroup"] = counters[gi]
        q["source"]["group"] = title

    # 校验
    assert len(qs) == len({q["id"] for q in qs}), "id重复!"
    for q in qs:
        keys = {o["key"] for o in q["options"]}
        assert q["answerKey"] in keys, f"{q['id']}答案{ q['answerKey']}不在选项中!"
        assert len(q["options"]) >= 2, f"{q['id']}选项不足2个"
        assert q["explanation"] and "⚙ 解析由 AI 生成" not in q["explanation"], f"{q['id']}仍有AI标记"
        assert "🤖 答案由 AI 推得" not in q["explanation"], f"{q['id']}仍有AI答案标记"
    print(f"  答案改动共{n_answer_changed}题, 校验通过")

    with open(jf, "w", encoding="utf-8") as fh:
        json.dump(qs, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    print(f"  已写回 {jf}")
    return qs


def regen_md(year, groups, qs):
    """从新JSON重新生成md; 未入库题保留原文。"""
    prefix = f"jp-3-{year}"
    mdfile = ROOT / "data" / "raw" / prefix / f"{prefix}.md"
    text = open(mdfile, encoding="utf-8").read()
    # 文件头(第一个##之前)
    header = text.split("## 题组")[0].rstrip() + "\n"
    # 未入库题原文
    in_ids = {int(re.search(r"q(\d+)", q["id"]).group(1)) for q in qs}
    parts = re.split(r"(?=^### 第\d+题)", text, flags=re.M)
    kept = {}
    for p in parts:
        m = re.match(r"### 第(\d+)题", p)
        if m and int(m.group(1)) not in in_ids:
            kept[int(m.group(1))] = p.rstrip() + "\n"
    if kept:
        print(f"  保留未入库题原文: {sorted(kept)}")

    by_num = {}
    for q in qs:
        by_num[int(re.search(r"q(\d+)", q["id"]).group(1))] = q

    out = [header]
    for gi, (s, e, title, full) in enumerate(groups):
        out.append(f"\n## 题组{CN_NUM[gi]}：{title}\n")
        out.append(f"\n> 卷面：{full}\n")
        for num in range(s, e + 1):
            if num in kept:
                out.append("\n" + kept[num])
                continue
            q = by_num.get(num)
            if q is None:
                continue  # 原卷缺失且md也没有(如2022的31-45)
            out.append(f"\n### 第{num}题\n\n#### 题目\n\n{q['stem']}\n")
            if q.get("translation"):
                out.append(f"\n题目翻译：{q['translation']}\n")
            out.append("\n")
            for o in q["options"]:
                out.append(f"{o['key']}. {o['text']}\n")
            for r in q.get("reviewNotes") or []:
                out.append(f"> ⚠ 待核对：{r}\n")
            ans = f"**正确答案：{q['answerKey']} {q.get('answerText', '')}**".rstrip()
            out.append(f"\n#### 答案与解析\n\n{ans}\n\n{q['explanation']}\n")
    with open(mdfile, "w", encoding="utf-8") as fh:
        fh.write("".join(out).replace("\n\n\n", "\n\n"))
    print(f"  已重新生成 {mdfile}")


def main():
    qs22 = apply_bank("2022", GROUPS_2022)
    qs24 = apply_bank("2024", GROUPS_2024)
    regen_md("2022", GROUPS_2022, qs22)
    regen_md("2024", GROUPS_2024, qs24)
    print("全部完成")


if __name__ == "__main__":
    sys.exit(main())
