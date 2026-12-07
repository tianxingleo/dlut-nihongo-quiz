# DLUT 多学科复习题库

[![CI](https://github.com/tianxingleo/dlut-nihongo-quiz/actions/workflows/ci.yml/badge.svg)](https://github.com/tianxingleo/dlut-nihongo-quiz/actions/workflows/ci.yml)
[![Deploy](https://github.com/tianxingleo/dlut-nihongo-quiz/actions/workflows/deploy.yml/badge.svg)](https://github.com/tianxingleo/dlut-nihongo-quiz/actions/workflows/deploy.yml)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Made with Vue](https://img.shields.io/badge/made%20with-Vue%203-42b883.svg)](https://vuejs.org/)

大连理工大学本科生期末复习用的 Web App，课程按大工云盘目录整理，现有 77 门课程、118 个题库、26,000+ 道题，另有 5 篇课程笔记。最早是「大家的日语」第 26-36 课复习题库，后扩展到多学科。

## 特性

- 77 门课程，共 26,636 题：大一 22 门 / 大二 23 门 / 大三 8 门 / 选修与通识课 24 门，首页按「年级 → 课程类别」最多两层选课（专业课的方向在课程卡上以角标展示），逐门课与云盘目录的对照见 [课程分类与分级总表](docs/course-classification.md)
- 多题型：单选、多选、判断、填空、词汇互选
- 每题都带详细解析 + 错选项注释，知道为什么错
- 刷题模式：随机出题、顺序刷、按课次/章节、错题重做、弱点专练
- 键盘快捷键：A–Z 或数字键选题，Enter 提交/下一题，N 下一题，P 上一题，E 看解析，B 收藏——手不离键盘
- 错题本：自动收集，按复习调度算法提醒重做
- 统计分析：按学科 / 课次 / 标签统计正确率，可视化学习进度
- 离线优先：IndexedDB 存储，关闭浏览器再打开进度还在
- 移动端友好：响应式布局，手机刷题体验流畅
- MD 驱动：题库源是 Markdown / 结构化 JSON，parser 自动生成应用 JSON，PR 就能加题

## 课程范围

首页目录与侧栏是同一套结构：年级 → 课程类别 → 课程 → 题库 / 笔记（通识课不分类别）：

| 年级         |   课程 |    题库 |       题数 | 内容                                                                                                                                                                         |
| ------------ | -----: | ------: | ---------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 大一         |     22 |      35 |     12,214 | 数字电路（软国）、模数电、微积分1/2、大学物理1、线代、离散1、电路理论、复变、AI概论、智能硬件、普化、热学、IC导论、C程序、综日1/2（软国）、大英1/2、听说（笔记）、军理、史纲 |
| 大二         |     23 |      51 |      9,026 | 操作系统、计算机网络、数据库系统、数据结构与算法、计算机组成与结构、模电数电、半导体与微电子工艺、离散数学、概率统计、大学物理A2、综合日语3（软国）、思政课                  |
| 大三         |      8 |       8 |      1,075 | 人工智能基础、软件工程、编译原理、高级统计方法、协议栈分析、IC封装、半导体器件物理、习思想概论                                                                               |
| 选修与通识课 |     24 |      24 |      4,321 | 党史、创造性思维、影视鉴赏、经济学、爱因斯坦宇宙、流行音乐、艺术哲学、软件测试、模集/数集/功率器件、人工智能、计算智能、高数构、分布式、凌水 9 门                            |
| **合计**     | **77** | **118** | **26,636** | —                                                                                                                                                                            |

逐门课的题库构成、云盘目录和补录进度见 [课程分类与分级总表](docs/course-classification.md)。

综合日语2 包含四个子库：单词（w26–w36）、学习通 99 题（g01–g10）、2021 年真题 79 题（g11）、2024 年真题 99 题（g21–g28）。

综合日语3 的「学习通下半学期作业」收录第44–50课助词填空、復習K、復習L 和 総復習，共 160 题。保留原作业题号。第44–46课和復習K的答案已对照学习通核对，其余采用整理版参考答案。运行 `npm run parse:japanese3-homework` 可重新生成题库。

计算机组成与结构（软国）的 5 份试卷共 240 题，参考答案由 StepFun `step-3.7-flash` 生成并经复核，非官方答案。

马克思主义基本原理共 510 题（机考真题 345 题 + 6 份试卷），来源是 PDF 试卷扫描件：
由 [`pdf-ocr/`](pdf-ocr/README.md) 工具做「双路 OCR → 比对提取 → 答案贴回 → 契约校验」后上站，
这批已有试卷的处理方式见 [旧版 PDF 导入工具](docs/pdf-ocr-import-guide.md)。答案与解析为 OCR + AI 校对产物，**非官方答案**，
带 `⚠ 待核对` 的题在站上仍会显示（并标出来源）。

## 在线使用

**https://tianxingleo.top/dlut-nihongo-quiz/**

无需安装。首页首次打开约加载应用外壳加 3.3 MB 索引，各课题库按需懒加载，之后离线可用。

## 截图

| 首页                                                           | 刷题                                                           |
| -------------------------------------------------------------- | -------------------------------------------------------------- |
| <img src="docs/screenshots/home.png" width="600" alt="首页" /> | <img src="docs/screenshots/quiz.png" width="600" alt="刷题" /> |

| 错题本                                                            | 分析                                                               |
| ----------------------------------------------------------------- | ------------------------------------------------------------------ |
| <img src="docs/screenshots/wrong.png" width="600" alt="错题本" /> | <img src="docs/screenshots/analysis.png" width="600" alt="分析" /> |

## 快速开始

推荐 Node.js 24（与 CI 一致；Vite 8 要求 Node.js 20.19+ 或 22.12+）。

```bash
git clone https://github.com/tianxingleo/dlut-nihongo-quiz.git
cd dlut-nihongo-quiz
npm ci
npm run dev          # http://localhost:5173/
```

常用脚本：

| 命令                       | 作用                                                          |
| -------------------------- | ------------------------------------------------------------- |
| `npm run dev`              | 启动开发服务器                                                |
| `npm run build`            | 生产构建（`base=/dlut-nihongo-quiz/`，含 `vue-tsc` 类型检查） |
| `npm run preview`          | 本地预览生产构建                                              |
| `npm run test`             | Vitest 测试 + 计算机题库回归检查                              |
| `npm run parse:all`        | 一次性跑全部 parser                                           |
| `npm run merge:japanese2`  | 合并已生成的语法、单词 JSON 为综合日语2题库                   |
| `npm run parse:history`    | 历史 md → JSON                                                |
| `npm run parse:party`      | 党史 md → JSON                                                |
| `npm run parse:military`   | 军事 md → JSON                                                |
| `npm run parse:creativity` | 创造性思维 md → JSON（含审计报告）                            |
| `npm run parse:computer`   | 从结构化源文件生成计算机组成题库                              |
| `npm run test:computer`    | 检查计算机题库答案、来源覆盖与已知勘误                        |
| `npm run generate:meta`    | 更新各分类题数统计                                            |
| `npm run audit:banks`      | 题库 schema + 内部去重检查                                    |
| `npm run format`           | Prettier 自动格式化                                           |

> 脚本生成的题库源保留在 `data/raw/`。修改源文件后运行对应 parser，再运行 `npm run generate:meta`、`npm run audit:banks` 和 `npm test`；不要直接修改生成的 `public/*-question-bank.json`。综合日语3单词题库直接维护 `public/japanese3-question-bank.json`，修改后运行元数据生成、审计和测试。

## 深入文档

| 文档                                                     | 内容                                                       |
| -------------------------------------------------------- | ---------------------------------------------------------- |
| [项目结构](docs/project-structure.md)                    | 完整目录树、数据流、各模块职责                             |
| [题库维护](docs/question-bank.md)                        | 加题改题流程、Markdown 格式、多选/判断题写法、新增学科步骤 |
| [题库入库规范](docs/question-bank-ingestion-standard.md) | PDF、照片和 Word 的选型、转写、课程注册与上线验收          |
| [部署](docs/deployment.md)                               | GitHub Pages + Actions、自定义域名、本地预览生产构建       |
| [贡献指南](CONTRIBUTING.md)                              | Fork/PR 流程、代码风格、Commit 规范                        |

## 贡献

欢迎提 Issue 报 bug、建议功能或加题。

- 报 bug / 建议功能：[开 Issue](https://github.com/tianxingleo/dlut-nihongo-quiz/issues/new/choose)
- 加题 / 改代码：fork → 改 → 提 PR（详见 [CONTRIBUTING.md](CONTRIBUTING.md)）

## 版权与免责声明

- **代码**：[Apache License 2.0](LICENSE)。
- **题目内容**：题目来源于《大家的日语》（スリーエーネットワーク出版）、大连理工大学课堂复习资料、公开题库等，**版权归原著作权人所有**。本项目仅出于**学习交流与个人复习目的**使用（fair use），不用于任何商业用途。
- **侵权处理**：若原著作权人认为本项目侵犯其权益，请通过 [Issues](https://github.com/tianxingleo/dlut-nihongo-quiz/issues) 联系仓库所有者，确认后将在 48 小时内删除相关内容。
- **学术诚信**：本项目用于**期末复习**，不鼓励、不协助任何形式的考试作弊。

## 致谢

- 大连理工大学国际信息与软件学院、马克思主义学院、军事教研室的教学老师们
- 《大家的日语》教材编写组
- 所有为本项目贡献过题目与代码的同学

---

## English Summary

A Vue 3 + Vite + TypeScript + Dexie single-page quiz app built for final-exam review at Dalian University of Technology (DLUT). Originally a Japanese-review tool for lessons 26–36 of《大家的日语》(Minna no Nihongo), it now spans **77 courses, 118 question banks and 26,636 questions**:

- Freshman year (22 courses, 35 banks, 12,214 questions): digital circuits, calculus, physics, linear algebra, discrete math, C programming, Japanese, English and more
- Sophomore year (23 courses, 51 banks, 9,026 questions): operating systems, networks, databases, data structures, computer architecture, analog/digital electronics, probability and more
- Junior year (8 courses, 8 banks, 1,075 questions): AI basics, software engineering, compilers, IC packaging, semiconductor devices and more
- Electives and general education (24 courses, 24 banks, 4,321 questions): party history, creative thinking, economics, cosmology, music, philosophy and more

Answers and explanations for the computer-organization papers were generated with StepFun step-3.7-flash and reviewed, not official answer keys.

**Features:** single/multi/judgement/fill-in-the-blank question types, per-question explanations with wrong-option annotations, wrong-answer book with spaced-repetition scheduling, statistics by subject/lesson/tag, offline-first via IndexedDB, mobile-friendly responsive UI.

**Live:** https://tianxingleo.top/dlut-nihongo-quiz/

**Run locally:** `git clone`, `npm ci`, `npm run dev` (Node.js 24).

**Question bank:** For generated banks, Markdown and structured JSON under `data/raw/` are the sources of truth; `npm run parse:*` scripts generate the runtime JSON. Do not edit those generated files by hand. The Japanese 3 vocabulary bank is maintained directly in `public/japanese3-question-bank.json`; its Markdown is a source archive.

**License:** Apache-2.0 for code. Question content is copyrighted by the original publishers and used here for educational review only.

**Contributions:** Issues and PRs welcome — see [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`docs/question-bank.md`](docs/question-bank.md).
