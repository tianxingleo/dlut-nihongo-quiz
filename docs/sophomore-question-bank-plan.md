# 大二基础必修题库 · 编排设计

> 来源：大工云盘 NAOSI 群组 `/00课程资料/02大二基础必修课程` + 8 个本地合集包（见 §8）
> 网盘现状（2026-12-04 拉取）：49 门课程、4768 个文件、12.1GB
> 网盘旧存储故障：精选 867 个题目文件中 157 个可下载（460MB），710 个报 500（用户确认：被拦的不做）
> 本地 8 包约 500MB 已解包到 `data/downloads/local-zips/`，映射见 `data/raw/pan/local-mapping.json`
> 课程映射总表：`data/raw/pan/course-mapping.json`（42 门：40 大二 + Java激活 + 人工智能基础），网盘树：`data/raw/pan/file-tree.json`

## 1. 设计目标

- 40 门课程各自独立成库，互不干扰，不与现有 7 门课程杂堆在一起
- 一门课程 = 一个分类 = 一个运行时文件 = 一个数据目录
- 一份试卷/作业 = 一个题单（组），组内按原卷顺序
- 下载原文件不入库，只入库清单与转换后的题库源

## 2. 目录编排

```
data/
  raw/
    pan/                                   # 网盘同步层（本批新加）
      file-tree.json                       # 网盘完整树（清单，入库）
      file-tree.md                         # 人读摘要（入库）
      quiz-candidates.json                 # 题目候选清单（入库）
      course-mapping.json                  # 课程映射总表（入库，唯一对照表）
    sophomore/                             # 大二题库源（本批新加）
      <课程键>/                            # 如 sophomore-ds-ruanguo
        sources-manifest.json              # 该课下载原文件清单（入库）
        papers/                            # 每份试卷的题库源 md（入库）
          exam-2023.md
          exam-2022.md
          hw-2024.md
        <课程键>.md                        # 可选：合并版源（入库）
  downloads/                               # 网盘原文件落盘（不入库，已忽略）
    sophomore/<课程键>/...                 # 保持网盘相对路径
public/
  banks/sophomore/                         # 大二运行时题库（入库）
    <课程键>-question-bank.json            # 一课一文件
pdf-ocr/work/                              # OCR 中间产物（不入库，已忽略）
  <课程键>-<试卷>/...                      # 沿用现有流水线目录
scripts/pan/                               # 网盘同步工具（入库）
  client.py / list_tree.py / download.py
```

课程键规则：`sophomore-` + 课程英文缩写 +（软国/软后缀），只用小写字母、数字、连字符，
与分类键同名，与路由、文件名一一对应，见映射总表。

## 3. 数据结构

### 3.1 分类（一课一分类）

`src/types/question.ts` 的 `Category` 新增 40 个 `sophomore-*` 键。
`src/config/categories.ts` 每课一条：

```ts
{
  key: 'sophomore-ds-ruanguo',
  short: '数据结构与算法（软国）',
  long: '大二 · 数据结构与算法（软国）',
  desc: '2020/2022/2023 真题 + 上机作业',
  icon: '数',
  bankFile: 'banks/sophomore/sophomore-ds-ruanguo-question-bank.json',
  groupViewTitle: '选择题单',
  groupViewHint: '按试卷与作业分组；主观题请先独立作答再对照解析。',
}
```

### 3.2 题单（一卷一组）

组标识 = 试卷目录名规范化，如 `exam-2023`、`exam-2021`、`hw-2024`、`exercise-2021`。
组标题 = 人读名，如 `2023 年真题`、`2024 上机作业`。
题目标识 = `<课程键>-<组>-q001`，如 `sophomore-ds-ruanguo-exam-2023-q001`。

### 3.3 题型

- 选择/多选/判断/填空：沿用现有字段
- 计算/证明/简答：用填空承载题干 + `selfAssessment: true`，先作答后自评
  （微积分题库已有此用法，直接复用，不新增题型）

## 4. 页面编排

### 4.1 首页入口（一卡三组）

`src/config/entries.ts` 新增一个入口，不占满首页：

```ts
{
  key: 'sophomore',
  name: '大二基础必修',
  icon: '二',
  papers: [ /* 40 个课程键，按优先级与方向排序 */ ],
  groups: [
    { key: 'software', name: '软件核心', papers: [/* 22 门 */] },
    { key: 'physics',  name: '物理电子', papers: [/* 12 门 */] },
    { key: 'general',  name: '语言思政', papers: [/* 6 门 */] },
  ],
}
```

首页只多一张卡；点进后先选方向，再选课程，再选题单，共三层。

### 4.2 侧边课程树（与入口同构）

`src/config/courseTree.ts` 新增：

```
大二基础必修（二）
├─ 软件核心
│  ├─ 数据结构与算法（软国）
│  ├─ 操作系统（软国）
│  └─ …
├─ 物理电子
│  └─ …
└─ 语言思政
   └─ …
```

### 4.3 去重与合并

- 计算机组成与结构（软国）/计算机组织与结构：与现有 `computer-*` 5 卷比对去重
- 马克思基本原理：与现有 `marxism-*` 7 卷比对去重
- 日语（软国）：与现有 `japanese*` 比对去重
- 去重口径：题干归一化后完全相同即视为同一题，保留先入库版本，
  新版本只在 `sourceNotes` 留一条来源说明，不重复入库

## 5. 转换流水线（一课五步，子代理人工转写）

> 无识别接口钥匙，经用户确认不走 pdf-ocr 双路流水线，改用子代理按
> `docs/sophomore-conversion-guide.md` 人工转写；校验与解析仍复用离线工具。

```
网盘原文件（data/downloads/sophomore/）+ 本地合集（data/downloads/local-zips/）
  → 子代理转写 papers/*.md + papers.json        # 一课一代理，见转写规范
  → python pdf-ocr/5_check.py --md …            # 离线契约校验（0/2 通过）
  → npx tsx scripts/pan/build-course.ts         # 多卷合并为一课一库（组=卷）
  → python scripts/pan/register-course.py       # 注册 7 处（入口/课程树/审计/元数据）
```

- Word（doc/docx）：docx 技能或 antiword 提取文字后转写，不进 OCR
- Markdown 笔记类（如离散数学 2026）不做题库，视情况做笔记页
- 课件（ppt）、教材（ebook）、视频、代码、实验报告正文不做题库
- 网盘与本地重复内容只收录一次，`sources` 两处都列
- 每课发布后跑：`npm run generate:meta && npm run audit:banks && npm test`

已落地的支撑改造：`6_publish.py` 支持子目录 `bankFile` 与入口分组往返保留；
新增 `scripts/pan/build-course.ts`（合并）与 `scripts/pan/register-course.py`（注册）。

## 6. 分批计划

| 批次 | 课程 | 说明 |
| --- | --- | --- |
| P0 试点 | 计算机网络/软件工程/数学物理方法（软国） | 均为网盘完整可下载的小课程（5/4/9 个文件），三路并行转写中 |
| P1 软国核心 | 操作系统/数据库/离散/概率/数值/计组（软国） | 网盘部分可下 + 本地软国合集补全 |
| P2 软件通用 | Java（J2EE本地）/操作系统/数据库/数据结构/概率（本地概统）/离散2（本地）/数学基础（本地具体数学）/计组/计网/物理软国（本地） | 体量大，逐课验收 |
| P3 语言思政 | 英语3/英语4/英语软国（本地）/日语软国（本地）/毛中特 | 听力口语类看格式再定；日语需与现有库去重 |
| P4 物理电子 | 大物A2（本地）/模电（本地数模电）/数电（本地）/半导体/固体/热统/微电子/集成电路 | 集成电路只 1 个可下文件 |
| P5 大三 | 人工智能基础（本地） | 非大二课，首页单独成卡，不进大二入口 |
| 本轮跳过 | 数据结构软国/物理软/信安/计组实验/马原/FPGA/单片机/数理方程/量子 + 8 门暂缓 | 网盘全被拦且无本地补充 |

顺序即优先级：P0 → P1 → P2 → P3 → P4 → P5。每课结束留校验记录（题数、组数、待复核数）。

## 8. 本地合集包（data/downloads/local-zips/）

| 合集包 | 内容 | 补给课程 |
| --- | --- | --- |
| 概统期末合集（8） | 2013–2016答案、2025回忆版、2026试题、2012–2024考试题 | 概率论与数理统计 |
| 离散数学1期末合集（6） | 2015–2025试卷与答案 | 离散数学2 |
| J2EE合集（71） | 19手拍真题、21复习题/大纲（代码与笔记不收） | Java高级编程与应用（网盘为空，激活） |
| 数模电合集（9） | 模电2015–2022卷、数模电卷与答案 | 模拟电路、数字电路与系统 |
| 高级人工智能合集（4） | 2022真题、慕课测试答案 | 人工智能基础（P5） |
| 大物A2合集（3） | 23/24卷、平时作业答案、08–21期末 | 大学物理A2 |
| 具体数学合集（3） | 2026主观题、2022回忆版、2021计数 | 计算机数学基础 |
| 软国大二课合集（294） | ISE/9门：物理/OS/数值/数据库/日语/概率/离散/英语/计组 | 对应9门软国课 |

细映射见 `data/raw/pan/local-mapping.json`。

## 7. 已有产物

- `scripts/pan/client.py`：网盘接口（列目录/下载）
- `scripts/pan/list_tree.py`：全量文件树拉取
- `scripts/pan/download.py`：精选下载（跳过被拦）
- `scripts/pan/probe.py`：逐文件试读探测
- `scripts/pan/build-course.ts`：多卷合并为一课一库
- `scripts/pan/register-course.py`：课程注册 7 处
- `data/raw/pan/file-tree.json`：49 门完整树
- `data/raw/pan/quiz-candidates.json`：题目候选初筛
- `data/raw/pan/download-status.json`：157 可下 / 710 被拦逐文件结论
- `data/raw/pan/course-mapping.json`：42 门课程映射总表（含同步状态）
- `data/raw/pan/local-mapping.json`：本地合集到课程的映射
- `docs/sophomore-conversion-guide.md`：子代理转写规范
