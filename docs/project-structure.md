# 项目结构

这是一个使用 Vue、Vite 和 TypeScript 的离线题库应用。本地启动见 [README](../README.md)，提交前的验证流程见 [贡献指南](../CONTRIBUTING.md)。

```text
.
├── .github/                  # 持续集成、部署、议题与合并请求模板
├── src/
│   ├── main.ts、App.vue      # 应用入口与根组件
│   ├── router/               # 路由及页面映射
│   ├── pages/                # 路由页面，负责组织界面和调用功能模块
│   ├── components/           # 按用处分组的 Vue 组件
│   ├── features/
│   │   ├── question-bank/    # 题库加载、索引、搜索与统计
│   │   ├── quiz/             # 判分、会话恢复、试卷导出
│   │   ├── review/           # 复习调度
│   │   └── ai/               # AI 请求与流式响应
│   ├── composables/          # 共享的 Vue 组合式逻辑
│   ├── stores/               # 跨页面共享的响应式状态
│   ├── db/                   # Dexie 数据库、迁移及备份导入导出
│   ├── config/               # 题库分类、年级与课程类别、课程清单、课程树与练习范围
│   ├── content/              # 随应用打包的 Markdown 笔记
│   ├── types/                # 跨模块共享的类型
│   └── utils/                # 文本、Markdown 等通用处理
├── data/
│   ├── raw/                  # 题库来源、结构化源文件和参考资料
│   └── processed/            # 解析报告与校验结果
├── public/                   # 浏览器读取的题库、静态资源与离线脚本
├── scripts/
│   ├── build/                # 构建题目索引和离线缓存版本工具
│   ├── dev/                  # 页面截图和 AI 接口连通性检查
│   ├── lib/                  # 题库脚本共用的解析逻辑
│   ├── pan/                  # 云盘课程资料转换
│   └── parse-*               # 由 npm run parse:* 调用的解析入口
├── pdf-ocr/                  # PDF 渲染、识别、校验与题库发布
├── e2e/                      # 浏览器端到端测试
└── docs/                     # 维护手册、部署文档与截图
```

## 题库如何进入应用

1. 题源和参考资料保存在 `data/raw/`。需要从 PDF 导入时，先按 [题库入库规范](question-bank-ingestion-standard.md) 逐卷转写、合并和注册。
2. 解析命令将运行时 JSON 写入 `public/` 或 `public/banks/`，校验报告通常写入 `data/processed/`。各题库的编辑入口见 [题库维护流程](question-bank.md)。
3. Vite 读取已注册的题库，生成题目目录、搜索索引和解析索引。浏览器按需加载题库，题目保留在内存中，由服务工作线程（Service Worker）缓存离线资源。
4. 答题记录、掌握度、设置和未完成会话通过 Dexie 存入浏览器的 IndexedDB。

## 修改代码从哪里开始

| 任务                             | 入口                                                       |
| -------------------------------- | ---------------------------------------------------------- |
| 调整课程归属、导航和练习范围     | `src/config/`（课程的年级、类别与顺序改 `entries.ts`，首页目录与课程树自动生成） |
| 修改题库加载、题目查询或搜索     | `src/features/question-bank/`                              |
| 修改答案规则、恢复练习或导出试卷 | `src/features/quiz/`                                       |
| 修改错题与复习安排               | `src/features/review/reviewScheduler.ts`                   |
| 修改表结构、迁移或进度备份       | `src/db/database.ts`                                       |

页面从负责该功能的文件导入。单元测试与对应实现放在同一目录，覆盖多个页面的浏览器测试放在 `e2e/`。
