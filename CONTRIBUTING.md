# 贡献指南

感谢你对 DLUT 多学科复习题库（dlut-nihongo-quiz）的兴趣！本文档介绍如何参与贡献。

## 🐛 报告 Bug / 提建议

请通过 [GitHub Issues](https://github.com/tianxingleo/dlut-nihongo-quiz/issues/new/choose) 提交。

提交前请：

1. 搜索现有 Issue，避免重复
2. 使用对应的模板（Bug Report 或 Feature Request）
3. 提供尽可能详细的信息（环境、复现步骤、截图）

## 📝 添加 / 修改题目

从 PDF、照片或 Word 新增试卷时，按 [题库入库规范](docs/question-bank-ingestion-standard.md) 逐卷读取、校对并按课程入库。

修改已有题库时，先在 [题库维护流程](docs/question-bank.md) 确认题库的编辑入口。自动生成的题库应修改 `data/raw/` 内的 Markdown 或结构化源，再运行对应的解析命令。综合日语 3 的单词题库直接维护运行时 JSON。

1. 编辑题源，运行对应的 `npm run parse:*` 命令。
2. 核对脚本生成的题库和校验报告。
3. 运行 `npm run generate:meta` 更新题目计数。
4. 运行 `npm run audit:banks` 检查题库结构、题目 ID 和重复题。
5. 将对应题源、题库产物和校验报告一同提交，使用 `content:` 前缀。

修改应用代码时，可以从 [项目结构](docs/project-structure.md) 找到对应功能目录。

## 💻 开发流程

```bash
# 1. Fork & clone
git clone https://github.com/<your-name>/dlut-nihongo-quiz.git
cd dlut-nihongo-quiz

# 2. 安装依赖（需 Node.js 18+，CI 使用 Node 24）
npm install

# 3. 启动 dev server
npm run dev

# 4. 改代码、加题目...

# 5. 本地全套验证（提交前都跑一遍）
npm run test           # 单元测试（vitest）
npm run audit:banks    # 题库 schema + 内部去重检查
npm run format:check   # Prettier 风格检查
npm run build          # 类型检查 + 生产构建

# 6. 提交（参考下方 Commit 规范）
git add ...
git commit -m "..."

# 7. Push 并发起 PR
git push origin my-feature-branch
```

## 🎨 代码风格

- TypeScript + Vue 3 `<script setup>`
- 2 空格缩进、单引号、无分号、行宽 100、`trailingComma: 'all'`
- 文件末尾保留空行

`.editorconfig` + `.prettierrc.json` 已配置。提交前跑 `npm run format` 自动格式化；CI 会用 `format:check` 守护风格。

**坑提醒**：Vue template 里的 `@click="..."` 如果含多条语句，请抽成 `<script setup>` 里的方法 —— Prettier 会把多语句 attribute 拆成多行，Vue 编译器解析不了。

## 📤 Commit 规范

参考 [Conventional Commits](https://www.conventionalcommits.org/zh-hans/)：

| 前缀        | 用途                                                           |
| ----------- | -------------------------------------------------------------- |
| `feat:`     | 新功能（`feat: add fill-in-blank mode`）                       |
| `fix:`      | Bug 修复（`fix: wrong analysis chart on empty history`）       |
| `docs:`     | 文档（`docs: update README screenshots`）                      |
| `refactor:` | 重构                                                           |
| `chore:`    | 杂项                                                           |
| `content:`  | 题库内容变更（`content: add grammar questions for lesson 30`） |

## 🚦 PR 流程

1. 从 `main` 拉新分支
2. 改完跑一遍 `npm run test && npm run audit:banks && npm run format:check && npm run build` 确保四道关都过
3. 填写 PR 模板
4. 等待 CI 通过 + review

## 📜 行为准则

参与本项目即代表你同意遵守 [Code of Conduct](CODE_OF_CONDUCT.md)。请在交流中保持友善和尊重。
