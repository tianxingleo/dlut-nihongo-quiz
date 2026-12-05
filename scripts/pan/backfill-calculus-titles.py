"""给微积分新源卷回填分组标题与分组编号（一次性迁移）。

背景：parse-calculus-midterms.mjs 原来写死 `某年期中` 标题、`分类-年份` 分组。
新入库的 22 卷里有期末/习题/慕课（不能再叫期中），且同年多卷（不能再并进同一组）。
本脚本按首题编号定位每卷，回填 groupTitle/groupId；老卷不动。

用法：python -I scripts/pan/backfill-calculus-titles.py
"""

from __future__ import annotations

import json
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
SRC = REPO_ROOT / "data" / "raw" / "calculus-midterms" / "reviewed-papers.json"

# 首题编号 → (分组标题, 分组编号)
TITLES = {
    "calculus2-midterm-2025-q001": ("2025年期中", "calculus2-midterm-2025"),
    "calculus1-final-2020-q001": ("2020年期末（开发区卷）", "calculus1-final-2020"),
    "calculus1-final-2020b-q001": ("2020年期末（2020级）", "calculus1-final-2020b"),
    "calculus1-final-2020c-q001": ("2020年期末（工数差异）", "calculus1-final-2020c"),
    "calculus1-final-2021-q001": ("2021年期末（2021级）", "calculus1-final-2021"),
    "calculus1-final-2021b-q001": ("2021年期末（工数差异）", "calculus1-final-2021b"),
    "calculus1-final-2022-q001": ("2022年期末（2022级）", "calculus1-final-2022"),
    "calculus1-final-2022b-q001": ("2022年期末（缓补考）", "calculus1-final-2022b"),
    "calculus1-final-2022c-q001": ("2022年期末（工数差异）", "calculus1-final-2022c"),
    "calculus1-final-2023-q001": ("2023年期末（2023级）", "calculus1-final-2023"),
    "calculus1-final-2023b-q001": ("2023年期末（工数差异）", "calculus1-final-2023b"),
    "calculus1-final-2024-q001": ("2024年期末（2024级）", "calculus1-final-2024"),
    "calculus1-final-2025-q001": ("2025年期末（2025级）", "calculus1-final-2025"),
    "calculus1-midterm-supp-2019-q001": ("2019年期中（工数差异）", "calculus1-midterm-supp-2019"),
    "calculus2-midterm-2018-q001": ("2018年期中（微积分）", "calculus2-midterm-2018"),
    "calculus2-midterm-2018b-q001": ("2018年期中（工数差异）", "calculus2-midterm-2018b"),
    "calculus2-midterm-2018c-q001": ("2018年期中（高数差异）", "calculus2-midterm-2018c"),
    "calculus2-midterm-2024-q001": ("2024年期中", "calculus2-midterm-2024"),
    "calculus2-final-2015-q001": ("2015年期末（工数下）", "calculus2-final-2015"),
    "calculus2-final-2024-q001": ("2024年期末", "calculus2-final-2024"),
    "calculus2-exercise-2025-q001": ("习题课精选", "calculus2-exercise-2025"),
    "calculus2-mooc-2025-q001": ("慕课单元测验", "calculus2-mooc-2025"),
}


def main() -> None:
    papers = json.loads(SRC.read_text(encoding="utf-8"))
    assert isinstance(papers, list) and len(papers) == 34, f"卷数不对：{len(papers)}"
    done = 0
    for paper in papers:
        first = paper["questions"][0]["id"]
        if first not in TITLES:
            assert "groupTitle" not in paper, f"老卷被改过：{first}"
            continue
        title, gid = TITLES[first]
        paper["groupTitle"] = title
        paper["groupId"] = gid
        done += 1
    assert done == 22, f"只命中 {done} 卷"
    SRC.write_text(json.dumps(papers, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"回填 {done} 卷")


if __name__ == "__main__":
    main()
