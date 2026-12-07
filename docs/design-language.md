# 设计语言规范 · Design Language

> 墨彩 (Sumi-sai) — Japanese Ink on Paper
> 版本: v2.2 · 最后更新: 2026-12-07

---

## 一、设计哲学

**一句话**: 墨色为主，朱红点睛。像一本精心排印的日本教科书，不是花哨的网页应用。

核心原则：

| 原则           | 含义                                                             |
| -------------- | ---------------------------------------------------------------- |
| **墨色为主**   | 全站以墨黑/暖白/灰色构建，色彩克制；数字默认墨色，不借朱红撑场面 |
| **朱红点睛**   | 朱红只承担三种职责：主操作、当前位置、选中态（见第二章）         |
| **直边直角**   | 默认直角；正圆只给头像与圆点（`--radius-full`），别无例外        |
| **1px 细线**   | 分隔用 1px 实线；阴影只给浮层（`--shadow-float`），别无例外      |
| **无表情图标** | 界面图标一律用 `UiIcon` 线性图标，不用字符符号和表情             |
| **字体即层次** | 衬线体 = 标题/数字，黑体 = 正文，等宽 = 代号                     |

---

## 二、色彩令牌

### 浅色模式

```
--bg:           #fafaf5   暖白纸色（页面背景）
--bg-card:      #ffffff   纯白（卡片/表格背景）
--bg-hover:     #f4f3ed   微暖灰（hover 态）
--text-primary: #1a1a18   墨黑（主文字、统计数字）
--text-secondary: #6b6b66  中灰（辅助文字）
--text-muted:   #696962   浅灰（不重要文字）
--border:       #e2e0da   淡墨线（装饰分隔）
--border-strong: #8f8d88  深描边（控件边框，保证 3:1）
--accent:       #a3382b   朱红（主强调色，见下述三职责）
--accent-hover: #8a2e22   深朱红（hover 态）
--text-on-accent: #fafaf5 朱红底上的字（浅色下近白）
--overlay:      rgb(0 0 0 / 40%)  全站遮罩（主题无关）
--text-on-image: #fafaf5  图片/头像上的字（主题无关）
--correct:      #2d6a4f   墨绿（答对）
--wrong:        #c44536   朱红（答错；只在对错语义处用，不借作强调）
--warning:      #b8860b   赭色（警告/待巩固）
```

### 暗色模式（`[data-theme='dark']`）

```
--accent:       #d4836e   柔和朱红（暗色下提亮）
--accent-hover: #c0705d
--text-on-accent: #1a1a18 朱红底上的字（暗色下用墨字，保证对比度）
--bg:           #1a1a18   墨纸
--bg-card:      #242421   墨纸卡片
--bg-hover:     #2e2e2a
--text-primary: #e8e7e3
--text-secondary: #a0a09a
--text-muted:   #7e7e78
--border:       #3a3a34
--border-strong: #6e6e68
--correct:      #5aaf82   暗色下提亮
--wrong:        #e07060   暗色下提亮
--warning:      #d4a020   暗色下提亮
```

### 朱红三职责（重要）

朱红（`--accent`）只做三件事，多一件都是滥用：

1. **主操作**：每页最多一个主按钮（`.btn-accent`）；危险操作走 `.btn-outline.danger`，不用实心朱红铺底。
2. **当前位置**：导航高亮、工作台徽标、题号格当前题、目录当前项、大纲当前节、考试计时。
3. **选中态**：选项选中边框、标签选中底、题号批注、链接与悬停反馈。

明确不用的地方：统计数字（墨色）、收藏态（中性描边+墨字）、热力图（朱红透明度梯度是数据编码，不是强调）、装饰色、大面积背景、图标填充、次要按钮。

结算页正确率分区着色：≥70% 墨绿、≥40% 赭色、<40% 朱红（`.good/.warn/.bad`）。

---

## 三、字体系统

### 字体栈

```
--font-display: 'Noto Serif SC', 'Songti SC', 'SimSun', 'Source Han Serif SC', serif;
--font-body:    'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif;
--font-body-system: 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif;
--font-mono:    'JetBrains Mono', 'SF Mono', 'Cascadia Code', 'Consolas', monospace;
```

远端字体决策：思源黑体/宋体经谷歌字体引入（`display=swap`），离线或被墙时回退到本地宋体/黑体/系统字体，排版不乱。题面（`QuestionCardBase`）刻意用纯系统栈 `--font-body-system`：生僻字在切题时才触发远端字体下载，用系统字体可避免字形闪换。

### 字号令牌（十级）

全站 `font-size` 只许用这十个令牌。例外：根字号 `16px`（相对单位基准）、印品样式与注音的相对单位（`em`）、等宽代号的相对缩放。

```
--text-xs:    11px   提示、徽标、树形 caret
--text-sm:    12px   说明文字、小按钮
--text-base:  13px   辅助文字、标签、题号
--text-md:    14px   按钮文字、次级正文
--text-lg:    16px   全局默认正文、卡片标题
--text-xl:    18px   题干、弹窗标题
--text-2xl:   22px   页面主标题
--text-stat:  28px   统计卡片数值（衬线、墨色）
--text-hero:  clamp(26px, 5vw, 40px)  落地页大标题
--text-giant: clamp(56px, 12vw, 80px) 完成页正确率
```

字体的层次分工：标题与数字用衬线（`font-display`），正文用黑体（`font-body`），题号与选项键用等宽（`font-mono`）。

---

## 四、几何规则

### 圆角

- 默认直角：`var(--radius-none)`（= 0）。
- 正圆：`var(--radius-full)`（= 50%），只给头像与圆点。
- 不许出现其他圆角值；历史遗留的 `2px` 小点已收敛为直角。

### 边框

- 卡片、按钮、选项、输入框: `1px solid var(--border)`
- 控件（输入框/下拉框）描边用 `var(--border-strong)`，保证 3:1 对比度
- 表格表头底线: `2px solid var(--border)`
- 选项选中/正确/错误: `border-left: 3px solid` + 对应颜色
- 语义描边用 `color-mix` 由令牌调制，不手写 `rgba` 字面量

### 阴影与渐变

- 全站只有一种阴影 `var(--shadow-float)`，只给浮层（弹窗、菜单、工具条）。
- 不用渐变铺底；热力图用朱红透明度色阶（数据编码）；朱红聚焦环只出现在键盘焦点处。

---

## 五、组件模式

### 按钮

```css
/* 主操作（每页最多 1 个） */
.btn-accent {
  background: var(--accent);
  color: var(--text-on-accent);
  border-color: var(--accent);
}

/* 次要操作（默认） */
.btn-outline {
  background: transparent;
  color: var(--text-primary);
  border: 1px solid var(--border);
}
.btn-outline:hover {
  border-color: var(--accent);
  color: var(--accent);
}

/* 危险操作 */
.btn-outline.danger {
  color: var(--wrong);
  border-color: color-mix(...);
}

/* 小按钮 */
.btn-sm {
  padding: 5px 12px;
  font-size: var(--text-sm);
}
```

- 标准 padding: `10px 22px`；小号 padding: `5px 12px`
- hover 只过渡具名属性（颜色/边框），禁用 `transition: all`
- disabled: `opacity: .35; cursor: not-allowed`
- 命中区：可点击目标不小于 44px 高（文字链除外）

### 共享组件（`style.css` + `components/ui/`）

新代码直接复用，不另起样式：

| 组件                                                 | 用途                                                   |
| ---------------------------------------------------- | ------------------------------------------------------ |
| `.ui-tabs`                                           | 标签页/筛选签（统计、错题本、收藏页共用）              |
| `.ui-empty` / `.ui-empty-hint` / `.ui-empty-compact` | 空状态（整页/提示/卡片内）                             |
| `.ui-card` / `.ui-card-header`                       | 卡片容器与卡头（标题衬线 16px + 灰色提示）             |
| `UiModal`                                            | 弹窗容器：遮罩点击关、Esc 关、焦点陷阱、归还焦点       |
| `useOverlay`                                         | 非弹窗浮层（抽屉、AI 面板）：滚动锁、Esc、焦点管理     |
| `UiIcon`                                             | 全站唯一图标来源（见第八章）                           |
| 全局表单基线                                         | 输入框/下拉框/多行框统一高度 `--control-height` 与描边 |

### 统计卡片（`StatCard`）

- 1px 边框，卡片背景
- 数值用衬线 `--text-stat`，**墨色**（朱红只给当前值极少例外，本站一律墨色）
- 标签用黑体 `--text-base`，`--text-secondary`
- 非交互卡片不做悬停上浮

### 题目卡片

- 1px 边框，无圆角，padding: 28px，纯系统字体（见第三章）
- 题号用 `font-mono`，朱红色
- 题干 `--text-xl`，选项 `--text-lg`
- 选项用左边框 3px 变化表示状态:
  - 默认: transparent border
  - hover/选中: var(--accent) border
  - 正确: var(--correct) border + 浅绿底
  - 错误: var(--wrong) border + 浅红底
  - 遗漏(多选): var(--warning) dashed border

### 表格

- 无圆角，`border-collapse: collapse`
- 表头底线 2px，行底线 1px
- 数值颜色: 绿(>=70%) / 黄(>=40%) / 红(<40%)；未做题的格子显示灰色"—"，不用红色 0%

### 标签徽章（`TagBadge`）

- 选中态：朱红底 + `--text-on-accent` 字（暗色下墨字，保证对比度）
- 未选中：中性底 + 次要字

---

## 六、布局规范

- 版心令牌 `--container: 1100px`：顶栏、工作台、各页共用（落地中，各页窄内容逐步收敛）
- 页面主 padding: `32px 24px`
- 移动端 padding: `20px 16px`
- 区块间距 (section): `32px`
- 卡片 padding: `16px 20px`（480px 下收紧为 16px）
- 间距只用 `--space-1..16`（4px 刻度）；新代码不许手写 `margin/padding` 像素值
- 需大面积留白，不可挤压内容

### 响应式断点

全站只用三档，不许自创数值：

```css
@media (max-width: 960px) {
  /* 平板及以下：双栏变单栏、目录折叠 */
}
@media (max-width: 640px) {
  /* 手机：导航缩小、操作吸底、表格横滚 */
}
@media (max-width: 480px) {
  /* 小手机：内边距与字号再收一档 */
}
```

### 层级令牌

弹层一律走 `--z-modal`，不自定数字。全表：`base 1 / raised 10 / dropdown 20 / float 50 / bar 90 / nav 100 / drawer 200 / search 1000 / popover 9000 / texture-edge 9998 / texture 9999 / modal 10000 / toast 11000 / skip 12000`。

---

## 七、交互规范

### 过渡

- 颜色/边框变化只过渡具名属性，禁用 `transition: all`
- 只动 `opacity / transform`，不动画 `width / height / top / left / flex`（进度条、掌握度条、计数条一律用 `scaleX`）
- 时长三档：`--dur-fast: 0.12s`（悬停、焦点）/`--dur-base: 0.18s`（常规）/`--dur-slow: 0.28s`（弹层、段落）
- 缓动曲线用 `--ease-ink / --ease-brush / --ease-page / --ease-drawer / --ease-stamp`，不手写贝塞尔；无限循环动画（旋转、呼吸、闪光）可用 `linear / ease-in-out` 关键字
- 通用过渡（`style.css`，各组件直接用 `name` 引用）：`fade`（骨架/文案切换）、`rise`（面板、状态块）、`x-list`（`<TransitionGroup>` 列表增删，容器需 `position: relative`）、`fold`（目录、解析折叠，直接子元素须是单层包裹）、`pop`（对错图标落印）
- 关键帧：`fade-up / fade-down / ink-reveal / count-up / shake-x`（错选抖动）/`pop-in`（落印）/`opt-stamp`（选项落定）/`ui-spin`（载态旋转，各组件不自定 `spin`）
- 载态圆圈：`<span class="ui-spinner" />`，跟随文字颜色；按钮内自动留间距
- 页面切换：`opacity + translateY`，`mode="out-in"`；路由回顶走 `scroll-behavior: smooth`
- 弱动效偏好：文末全局兜底 + 无限动画组件内本地熔断（`animation: none`）

### 弹层键盘行为

- 打开时焦点移入面板，关闭时归还给触发按钮
- Esc 关闭；Tab 在面板内循环（焦点陷阱）
- 背景滚动锁定，多层弹层用计数器防止误解锁
- 面板带 `role="dialog"`、`aria-modal`、`aria-label`

### 键盘快捷键（刷题页）

弹窗打开时全部暂停；在输入框里只响应回车提交。

| 按键      | 动作                      |
| --------- | ------------------------- |
| A–Z / 1–9 | 选中当前题的真实选项      |
| ↑ / ↓     | 上下移动选项              |
| Enter     | 提交 / 下一题             |
| N         | 下一题（已提交）          |
| P         | 上一题（已提交）          |
| E         | 展开/收起解析             |
| B         | 收藏/取消收藏（随时可用） |

快捷键提示用 `<kbd>` 元素，`font-mono`，1px 边框。

### 状态反馈

- 加载中: 骨架屏（`PageSkeleton`）
- 空数据: `.ui-empty` 居中（标题 + 灰色提示 + 可选操作）
- 操作结果: toast 短暂提示

---

## 八、文案与图标规范

- 全站使用中文，不用英文（代码标识与专有名词除外）
- 界面图标一律用 `UiIcon`（直角线条，跟随文字颜色），共 11 种：`search / close / chat / check / cross / caret / grid / chevron-down / arrow-right / arrow-left / spark`
- 禁止在按钮与导航里用字符符号充当图标（→ ✕ ⌕ ▶ ▦ ▾ ✓ ✗）；装饰性箭头直接删，不换图标
- 以下文字形式保留（小尺寸下比描边图形清晰，或本身就是内容）：
  - 掌握度星星 `★`、历史页与题号格的 `✓ / ✗`
  - 语义箭头：`B→A` 错题对照、图例 `左 → 右 = 旧 → 新`、注释内的流程
  - 树形目录的单汉字印章（专/基/语/一/二…）
- 正确/错误用文字标识，不用图标；按钮用动词："提交答案"、"查看解析"、"标记已掌握"
- 对外口径以 `public/_meta.json` 为准（77 门课程、118 个题库、26000+ 道题），不在页面里手写数字

---

## 九、文件结构约定

```
src/
├── style.css          # 全局令牌、重置、纹理、共享组件样式（唯一全局样式）
├── App.vue            # 根布局 + 导航 + 页面过渡 + 抽屉 + 跳过链接
├── components/ui/     # 基础组件：UiModal、UiIcon、StatCard、TagBadge、Toast…
├── composables/       # useOverlay（浮层行为）、useStudyCenter…
├── features/          # 业务逻辑：quiz 会话、study-center 规划…
├── config/            # 课程树、阶段、类别配置
├── pages/             # 路由页面（全部 <style scoped>）
└── stores/            # Pinia 状态
```

- 全局样式仅 `style.css` 一个文件
- 组件/页面一律使用 `<style scoped>`（`UiModal` 的容器样式与弹窗内容排版是唯二的全局例外）
- 所有颜色/字号/间距/圆角/阴影/层级从 `style.css` 引用令牌，不在组件内重新定义
- 不引入第三方 CSS 框架

---

## 十、禁止事项 (Anti-patterns)

- 用表情或字符符号代替图标（走 `UiIcon`）
- 圆角不用令牌（只许 `radius-none / radius-full`）
- `box-shadow` 不用令牌（只许 `--shadow-float`，只给浮层）
- `transition: all`（只过渡具名属性）
- `font-size / margin / padding` 手写像素值（走 `--text-*` / `--space-*`）
- 蓝紫色调（尤其 #6366f1、#818cf8 等 indigo 系）
- 大面积使用 accent 颜色（朱红只做三职责，见第二章）
- 在组件内硬编码颜色值（用 `var(--xxx)` 引用令牌）
- 弹层自定 `z-index` 数字（走 `--z-modal`）
- 新增 CSS 变量而不更新本文档
- 引入第三方 CSS 库
- `<style>` 不带 `scoped`（除了 style.css 与弹窗两处例外）
- 按钮文字用 "点击这里" 等不明确表达
