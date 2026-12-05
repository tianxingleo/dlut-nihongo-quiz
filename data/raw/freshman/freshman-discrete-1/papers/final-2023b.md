# final-2023b

> 来源：`2020_2023_2024_2025期末试卷&答案/离散数学期末2020_2023_2024.pdf` 第12–19页（2023年11月19日计算机学院B卷，共8页）与 `2020_2023_2024_2025期末试卷&答案/2023-2024参考答案.pdf` 第6–10页（手写自制参考答案）；本卷共收录40题（无弃题）

## 题组一：判断题（共10题）

### 第1题

#### 题目

在无向图 $G$ 中，点连通度 $\kappa \ge$ 边连通度 $\lambda \ge$ 最小度 $\delta$。（ ）

A. 正确
B. 错误

#### 答案与解析

> 🤖 答案由 AI 推得（自制答案缺此题，独立求解）

**正确答案：B 错误**

无向图恒有点连通度 $\kappa(G) \le$ 边连通度 $\lambda(G) \le$ 最小度 $\delta(G)$，题干把两处不等式方向都写反了，故为假。

### 第2题

#### 题目

$P \land Q \to P$ 是永假式。（ ）

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

$P \land Q \to P$ 等值于 $\lnot(P \land Q) \lor P$，恒为真，是永真式而非永假式，故题干为假。

### 第3题

#### 题目

若 $g \circ f$ 是双射函数，则 $f$ 必是单射，$g$ 必是满射。（ ）

A. 正确
B. 错误

#### 答案与解析

> 🤖 答案由 AI 推得（自制答案缺此题，独立求解）

**正确答案：A 正确**

$g \circ f$ 双射则它既单又满。$g \circ f$ 单推出 $f$ 单（否则 $f(x_1) = f(x_2)$ 将导致复合值相等）；$g \circ f$ 满推出 $g$ 满（复合的值域含于 $g$ 的值域）。故 $f$ 必单射、$g$ 必满射。

### 第4题

#### 题目

$(\forall x)(\forall y)(A(x) \to B(y)) \Leftrightarrow (\exists x)A(x) \to (\forall y)B(y)$。（ ）

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

左端 $= (\forall x)(\forall y)(\lnot A(x) \lor B(y)) = (\forall x)\lnot A(x) \lor (\forall y)B(y) = \lnot(\exists x)A(x) \lor (\forall y)B(y) =$ 右端（量词辖域收缩规则），等值成立。

### 第5题

#### 题目

优先级从低到高：$\leftrightarrow$、$\to$、$\land$、$\lor$、$\lnot$。（ ）

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

标准优先级从低到高是 $\leftrightarrow$、$\to$、$\lor$、$\land$、$\lnot$，即合取高于析取。题干把 $\land$、$\lor$ 的顺序写反了，故为假。

### 第6题

#### 题目

在至少有 $2$ 个人的人群中，至少有 $2$ 个人，他们有相同的朋友数。（ ）

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

$n \ge 2$ 个人，朋友数（度数）取值 $0$–$n-1$ 共 $n$ 种，但 $0$ 与 $n-1$ 不能同时出现（若有人认识所有人，则无人朋友数为 $0$），故至多 $n-1$ 种取值。$n$ 个人按鸽巢原理至少两人朋友数相同。

### 第7题

#### 题目

已知 $R$，$S$ 都是对称的，则 $R \circ S$ 对称。（ ）

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

对称关系复合后对称当且仅当 $R \circ S = S \circ R$，一般不成立。反例：$A = \{1,2,3\}$ 上 $R = \{\langle 1,2 \rangle, \langle 2,1 \rangle\}$、$S = \{\langle 2,3 \rangle, \langle 3,2 \rangle\}$ 均对称，但 $R \circ S = \{\langle 1,3 \rangle\}$ 不对称。

### 第8题

#### 题目

“我明天要去看球赛”是一个命题。（ ）

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

这是陈述句，其真值客观确定（到明天即可验证为真或假），只是当前未知。按“具有确切真值的陈述句即命题”的课程口径，它是命题。

### 第9题

#### 题目

将 $\forall x(P(x) \to Q(x,y)) \land R(x,y)$ 中的约束变元改名为 $(\forall z)(P(z) \to Q(z,y)) \land R(z,y)$ 是否正确？（ ）

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

原式中 $\forall x$ 的辖域仅为 $P(x) \to Q(x,y)$，而 $R(x,y)$ 中的 $x$ 是自由的。改名规则只允许更改约束出现，改名后把自由的 $x$ 也换成了 $z$，改变了公式含义，故错误。

### 第10题

#### 题目

在无向图 $G = \langle V, E \rangle$ 中，如果 $|E| = |V|$ 且无圈，那么它就是一棵树。（ ）

A. 正确
B. 错误

#### 答案与解析

> 🤖 答案由 AI 推得（自制答案缺此题，独立求解）

> ⚠ 待核对：本题依赖空真逻辑——前件恒不可能成立故蕴涵恒真；若阅卷按“树须满足|E|=|V|−1”字面意图则可能判错，待复核。

**正确答案：A 正确**

无圈图的每个连通分支都是树，若有 $k \ge 1$ 个分支则 $|E| = |V| - k < |V|$。故“$|E| = |V|$ 且无圈”的前件对任何无向图都不成立，蕴涵式空真，命题为真。

## 题组二：填空题（共15题）

### 第11题

#### 题目

在如右图所示的有向图中，由 $V_1$ 到 $V_4$ 的长度为 $3$ 的路径有＿＿＿条。

[原卷附图：有向图，V1（上）、V2（中左）、V4（中右）、V3（左下）、V5（右下）；双向边V1↔V2、V1↔V4、V2↔V3、V4↔V5，单向边V2→V5，另有单向边V2-V4、V3-V5]

![原卷附图](./banks/freshman/img/freshman-discrete-1/final-2023b-01.webp)

#### 答案与解析

**正确答案：$4$**

边集经高分辨率页图核对：双向边 $V_1 \leftrightarrow V_2$、$V_1 \leftrightarrow V_4$、$V_2 \leftrightarrow V_3$、$V_4 \leftrightarrow V_5$（均为双线双向），对角单向边 $V_2 \to V_5$，另有单向边 $V_2$-$V_4$、$V_3$-$V_5$（方向见图，不影响计数）。长度 $3$ 的 $V_1 \to V_4$ 路径恰 $4$ 条：$V_1 \to V_4 \to V_1 \to V_4$、$V_1 \to V_4 \to V_5 \to V_4$、$V_1 \to V_2 \to V_1 \to V_4$、$V_1 \to V_2 \to V_5 \to V_4$。计数 $4$ 反过来印证了对角边确为 $V_2 \to V_5$（若反向则只有 $3$ 条），与自制答案一致。

### 第12题

#### 题目

设 $M = \{x \mid 1 \le x \le 12, x$ 被 $2$ 整除$, x \in Z\}$，$N = \{x \mid 1 \le x \le 12, x$ 被 $3$ 整除$, x \in Z\}$，则 $M \cap N =$＿＿＿，$M \cup N =$＿＿＿。

#### 答案与解析

**正确答案：$M \cap N = \{6, 12\}$；$M \cup N = \{2, 3, 4, 6, 8, 9, 10, 12\}$**

$M = \{2, 4, 6, 8, 10, 12\}$，$N = \{3, 6, 9, 12\}$。交集为同时被 $2$、$3$ 整除的 $\{6, 12\}$，并集为 $\{2, 3, 4, 6, 8, 9, 10, 12\}$。

### 第13题

#### 题目

有 $15$ 条边的简单无向完全图有＿＿＿个结点。

#### 答案与解析

**正确答案：$6$**

$n(n-1)/2 = 15$ 得 $n(n-1) = 30$，解得 $n = 6$。

### 第14题

#### 题目

设 $X = \{a, b, c, d\}$，$Y = \{1, 2, 3, 4, 5\}$，$f = \{\langle a, 1 \rangle, \langle b, 3 \rangle, \langle c, 4 \rangle, \langle d, 4 \rangle\}$，则 $dm(f) =$＿＿＿，$rn(f) =$＿＿＿。

#### 答案与解析

**正确答案：$dm(f) = \{a, b, c, d\}$；$rn(f) = \{1, 3, 4\}$**

定义域为全体第一分量 $\{a,b,c,d\}$；值域为全体第二分量，$4$ 重复出现一次，计 $\{1,3,4\}$。

### 第15题

#### 题目

公式 $((\forall x)P(x) \lor (\exists y)Q(y)) \to (\forall x)R(x)$ 的前束范式为＿＿＿。

#### 答案与解析

**正确答案：$(\exists x)(\forall y)(\forall z)((\lnot P(x) \land \lnot Q(y)) \lor R(z))$（换名与量词次序不唯一，满足前束定义即可）**

先把后件 $(\forall x)R(x)$ 换名为 $(\forall z)R(z)$ 避免冲突；蕴涵前件量词翻转：$\lnot((\forall x)P(x) \lor (\exists y)Q(y)) = (\exists x)\lnot P(x) \land (\forall y)\lnot Q(y)$，再与 $(\forall z)R(z)$ 合并辖域即得前束范式（自制答案缺最外层括号，按优先级补全后一致）。

### 第16题

#### 题目

以下哪些是二部图？＿＿＿

[原卷附图：a（上4点下2点交叉连线）、b（共点双三角蝴蝶形）、c（矩形框加交叉对角线）、d（上3点下2点交叉连线）]

![原卷附图](./banks/freshman/img/freshman-discrete-1/final-2023b-02.webp)

#### 答案与解析

**正确答案：a、d**

a 的全部边都连在上行点与下行点之间（行内无边），是二部图；d 同理。b 是共点双三角形，含 $3$ 圈（奇圈），不是二部图；c 含三角形（如上框边与两条对角线构成的 $3$ 圈），有奇圈，不是二部图。

### 第17题

#### 题目

写出 $P \lor \lnot Q \land S$ 的对偶式：＿＿＿。

#### 答案与解析

> ⚠ 待核对：自制答案写作“P∧¬Q∨S”缺括号，按优先级会被误读为(P∧¬Q)∨S；对偶式括号不可省，应为P∧(¬Q∨S)。

**正确答案：$P \land (\lnot Q \lor S)$**

原式按优先级为 $P \lor (\lnot Q \land S)$。对偶时 $\lor$/$\land$ 互换（$\lnot$ 不变），得 $P \land (\lnot Q \lor S)$，其中括号不可省略。

### 第18题

#### 题目

将“如果 $X$ 有时间，并且导师没有布置任务，他将去健身房或者去超市”（$P$：$X$ 晚上有时间、$Q$：$X$ 的导师没有布置任务、$L$：$X$ 将去健身房、$M$：$X$ 将去超市）转换为命题：＿＿＿。

#### 答案与解析

**正确答案：$(P \land Q) \to (L \lor M)$**

前件是“有时间并且无任务”即 $P \land Q$，后件是“去健身房或去超市”即 $L \lor M$，用蕴涵连接。

### 第19题

#### 题目

$S$：他是个工科生 $R$：他成为一个优秀的工程师。将“不是所有工科生都能成为一个优秀的工程师”符号化：＿＿＿。

#### 答案与解析

**正确答案：$(\exists x)(S(x) \land \lnot R(x))$**

“并非每个工科生都是优秀工程师”即存在个体是工科生但不是优秀工程师。

### 第20题

#### 题目

设 $A = \{2, 4, 8, 12\}$，$M = \{\langle x, y \rangle \mid x \in A \land y \in A, gcd(x,y) = 2 \land lcm(x,y) = 12\}$，$gcd(x,y)$，$lcm(x,y)$ 分别表示 $x$ 与 $y$ 的最大公约数和最小公倍数，则 $M$ 的关系矩阵为＿＿＿。

#### 答案与解析

**正确答案：$\begin{pmatrix} 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix}$（行列均按2、4、8、12排序）**

逐对验算：$gcd(2,12) = 2$ 且 $lcm(2,12) = 12$，故 $\langle 2,12 \rangle$、$\langle 12,2 \rangle \in M$；其余 $14$ 对中 $gcd$ 与 $lcm$ 不同时满足（如 $gcd(4,12) = 4$，$lcm(2,4) = 4$）。故 $M = \{\langle 2,12 \rangle, \langle 12,2 \rangle\}$，对应矩阵如上，与自制答案一致。

### 第21题

#### 题目

公式 $(\forall x)((\forall y)P(x,y) \lor Q(y,z))$ 的约束变元为＿＿＿，自由变元为＿＿＿。

#### 答案与解析

**正确答案：约束变元为 $x$、$y$（$P(x,y)$ 中的）；自由变元为 $y$、$z$（$Q(y,z)$ 中的）**

$(\forall y)$ 辖域仅为 $P(x,y)$，故 $P$ 中的 $x$、$y$ 被约束；$(\forall x)$ 辖域覆盖整个析取式。$Q(y,z)$ 中的 $y$、$z$ 不在任何量词辖域内，是自由的（$y$ 兼具约束出现与自由出现）。

### 第22题

#### 题目

$A = \{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$，$R$ 是 $A$ 上除 $3$ 同余关系（除 $3$ 的余数相同），则 $[2]_R =$＿＿＿。

#### 答案与解析

**正确答案：$\{2, 5, 8\}$**

$A$ 中除 $3$ 余 $2$ 的元素为 $2$、$5$、$8$，即 $2$ 的等价类。

### 第23题

#### 题目

如果无向图 $G$ 中每个点的度数 $d = 4$，有 $12$ 条边，那么 $G$ 中共有＿＿＿个结点。

#### 答案与解析

**正确答案：$6$**

度数之和 $= 2 \times 12 = 24$，全 $4$ 度故顶点数 $= 24/4 = 6$。

### 第24题

#### 题目

设命题公式 $A$ 含有 $3$ 个命题变项，若 $A$ 的主析取范式为 $m_1 \lor m_3 \lor m_7$，则 $A$ 的主合取范式为＿＿＿。

#### 答案与解析

**正确答案：$M_0 \land M_2 \land M_4 \land M_5 \land M_6$**

$3$ 变元共 $8$ 个极小项。主析取含 $m_1, m_3, m_7$，缺 $m_0, m_2, m_4, m_5, m_6$，故主合取为对应下标的极大项之合取。

### 第25题

#### 题目

设 $R_1 = \{\langle 1,2 \rangle, \langle 1,3 \rangle, \langle 2,3 \rangle\}$，$R_2 = \{\langle 2,2 \rangle, \langle 2,3 \rangle, \langle 3,4 \rangle\}$，则 $R_2 - R_1 =$＿＿＿，$R_2 * R_1 =$＿＿＿。

#### 答案与解析

> 🤖 答案由 AI 推得（自制答案缺此题，独立求解）

**正确答案：$R_2 - R_1 = \{\langle 2,2 \rangle, \langle 3,4 \rangle\}$；$R_2 * R_1 = \{\langle 2,3 \rangle\}$（复合按先$R_2$后$R_1$的右复合口径）**

差集去掉两关系共有序偶 $\langle 2,3 \rangle$，得 $\{\langle 2,2 \rangle, \langle 3,4 \rangle\}$。复合 $R_2 * R_1 = \{\langle x,z \rangle \mid \exists y(\langle x,y \rangle \in R_2 \land \langle y,z \rangle \in R_1)\}$：$\langle 2,2 \rangle \in R_2$ 接 $\langle 2,3 \rangle \in R_1$ 得 $\langle 2,3 \rangle$；$\langle 2,3 \rangle$、$\langle 3,4 \rangle$ 在 $R_1$ 中无后继。故结果为 $\{\langle 2,3 \rangle\}$。

## 题组三：选择题（共10题）

### 第26题

#### 题目

给定公式：$(\forall x)(A(x) \to B)$，与之等价的公式是（ ）

A. $(\forall x)A(x) \to B$
B. $(\exists x)A(x) \to B$
C. $\lnot B \to (\forall x)A(x)$
D. $\lnot B \to (\exists x)A(x)$

#### 答案与解析

**正确答案：B (∃x)A(x)→B**

$(\forall x)(A(x) \to B) = (\forall x)(\lnot A(x) \lor B) = (\forall x)\lnot A(x) \lor B = \lnot(\exists x)A(x) \lor B = (\exists x)A(x) \to B$（$B$ 中无 $x$，量词收缩时全称变存在）。

### 第27题

#### 题目

判断下列四句话中有（ ）个命题。

①月球比地球大。 ②我说的是假话。 ③你能听懂吗？ ④$11 + 1 = 100$。

A. 1
B. 2
C. 3
D. 4

#### 答案与解析

**正确答案：B 2个**

①是陈述句且有确定真值（假），是命题；④在二进制下为真（一般理解为命题，十进制下为假命题），是命题。②是说谎者悖论，真值矛盾，不是命题；③是疑问句，不是命题。共 $2$ 个。

### 第28题

#### 题目

设 $A = \{a, b, c\}$，$B = \{1, 2, 3\}$，使 $A$ 到 $B$ 构成一一函数关系的是（ ）

A. $\{\langle a,2 \rangle, \langle b,2 \rangle, \langle c,1 \rangle\}$
B. $\{\langle a,3 \rangle, \langle b,1 \rangle, \langle c,2 \rangle\}$
C. $\{\langle a,1 \rangle, \langle b,2 \rangle, \langle c,3 \rangle, \langle a,3 \rangle\}$
D. $\{\langle a,1 \rangle, \langle b,2 \rangle\}$

#### 答案与解析

> 🤖 答案由 AI 推得（自制答案缺此题，且题干“一”被蓝色水印覆盖，已用高分辨率页图复原题干并独立求解）

**正确答案：B {⟨a,3⟩,⟨b,1⟩,⟨c,2⟩}**

一一函数即单射（此处同时是双射）。B 中 $a, b, c$ 的像 $3, 1, 2$ 互不相同，是单射。A 中 $a$、$b$ 像相同，非单射；C 中 $a$ 有两个像，不是函数；D 中 $c$ 无像，不是 $A$ 到 $B$ 的函数。

### 第29题

#### 题目

设连通子图个数 $\omega(G)$，$G = \langle V, E \rangle$，$S \subseteq V$，则 $\omega(G - S) \le |S|$ 是 $G$ 为哈密顿图的（ ）

A. 充要条件
B. 充分条件
C. 必要条件
D. 既不充分也不必要条件

#### 答案与解析

**正确答案：C 必要条件**

哈密顿图删去 $S$ 后分支数不超过 $|S|$（哈密顿圈被打断至多成 $|S|$ 段），故是必要条件。但非充分：如彼得森图满足该不等式却无哈密顿圈。

### 第30题

#### 题目

集合 $A = \{1, 2, 3, 4\}$，则对 $A$ 的元素进行划分正确的是（ ）

A. $\{\varnothing, \{1, 2\}, \{3, 4\}\}$
B. $\{\{1, 2, 3, 4\}\}$
C. $\{\{1\}, \{3, 4\}\}$
D. $\{\{1, 2, 3\}, \{3, 4\}\}$

#### 答案与解析

**正确答案：B {{1,2,3,4}}**

划分要求块非空、两两不交、并为全集。A 含空集；C 遗漏 $2$；D 两块交叠（含公共元 $3$）。B 是最大划分，合法。

### 第31题

#### 题目

命题：“没有最大的自然数”的符号化公式为（ ）

假设：$N(x)$：$x$ 是自然数；$G(x, y)$：$y$ 大于 $x$。

A. $(\forall x)(N(x) \land (\exists y)(N(y) \land G(x, y)))$
B. $(\forall x)(N(x) \to (\forall y)(N(y) \land G(x, y)))$
C. $(\forall x)(N(x) \to (\exists y)(N(y) \land G(x, y)))$
D. $(\exists y)(\forall x)(N(x) \to (N(y) \to G(x, y)))$

#### 答案与解析

**正确答案：C ∀x(N(x)→∃y(N(y)∧G(x,y)))**

“没有最大”即每个自然数 $x$ 都有更大的自然数 $y$：全称加蕴涵限制 $x$，存在加合取表 $y$。A 用合取要求论域每物都是自然数，语义过强；B 用全称要求所有 $y$ 都大于 $x$，错误；D 把存在提前，变成存在一个比一切都大的数（恰为“有最大”之意），错误。

### 第32题

#### 题目

下列图中，哪个是哈密顿图，但不是欧拉图？（ ）

[原卷附图：A（十字方块加上下三角）、B（共点双菱形8字形）、C（五角星套五边形K5）、D（大小方套叠加四角连线，立方体图）]

![原卷附图](./banks/freshman/img/freshman-discrete-1/final-2023b-03.webp)

A. 图A
B. 图B
C. 图C
D. 图D

#### 答案与解析

**正确答案：D 图D**

D 为立方体图：$8$ 顶点全 $3$ 度，有奇度点故不是欧拉图；沿外圈三边、过桥、内圈三边、返回可构成哈密顿圈，是哈密顿图。A 全偶度连通且有哈密顿圈，两者皆是；B 有割点（中心）故非哈密顿，全偶度故是欧拉图；C 为 $K_5$（全 $4$ 度），两者皆是。

### 第33题

#### 题目

集合 $A = \{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$，$\rho = \{\langle x, y \rangle \mid x + y = 10, x, y \in A\}$，则关系 $\rho$ 具有的性质是（ ）

A. 自反性
B. 对称性
C. 对称性、传递性
D. 自反性、传递性

#### 答案与解析

**正确答案：B 对称性**

$x + y = 10 \Leftrightarrow y + x = 10$，故对称。非自反（如 $\langle 1,1 \rangle \notin \rho$）；非传递（如 $\langle 1,9 \rangle$、$\langle 9,1 \rangle \in \rho$ 但 $\langle 1,1 \rangle \notin \rho$）。

### 第34题

#### 题目

给定命题公式：$(\lnot P \lor Q) \land (P \to R)$，与之等价的是（ ）

A. $P \to (Q \lor R)$
B. $\lnot P \to (Q \land R)$
C. $P \to (\lnot Q \land R)$
D. $P \to (Q \land R)$

#### 答案与解析

**正确答案：D P→(Q∧R)**

（题干被蓝色水印覆盖，已用高分辨率页图复原为 $(\lnot P \lor Q) \land (P \to R)$。）$(\lnot P \lor Q) \land (\lnot P \lor R) = \lnot P \lor (Q \land R) = P \to (Q \land R)$，即 D。

### 第35题

#### 题目

一棵树有 $6$ 片树叶，$2$ 个 $2$ 度结点，其余全是 $4$ 度结点，则该树有（ ）个 $4$ 度结点。

A. 1
B. 2
C. 3
D. 4

#### 答案与解析

> 🤖 答案由 AI 推得（自制答案缺此题，独立求解）

**正确答案：B 2**

设 $4$ 度点 $y$ 个，则 $n = 6 + 2 + y = 8 + y$，度数之和 $6 \times 1 + 2 \times 2 + 4y = 10 + 4y = 2(n-1) = 14 + 2y$，解得 $y = 2$。

## 题组四：解答与证明题（共5题）

### 第36题

#### 题目

证明下列蕴涵式：$(Q \to (P \land \lnot P)) \to (R \to (R \to (P \land \lnot P))) \Rightarrow R \to Q$。（8分）

#### 答案与解析

**正确答案：左端等值于 $Q \lor \lnot R$，故左→右为永真式，蕴涵成立**

记 $F = P \land \lnot P$（永假）。左端 $(Q \to F) \to (R \to (R \to F)) \Leftrightarrow \lnot Q \to (R \to \lnot R) \Leftrightarrow \lnot Q \to \lnot R \Leftrightarrow Q \lor \lnot R$。于是左→右 $\Leftrightarrow (Q \lor \lnot R) \to (\lnot R \lor Q)$，前后件相同，恒为 $T$。故左端蕴涵右端。

### 第37题

#### 题目

符号化下列命题，并给出构造推理证明：每位作家都是笔耕不辍的，每个笔耕不辍而又才华横溢的作家可以青史留名。鲁迅是一位作家并且是才华横溢的，所以鲁迅可以青史留名。（8分）

#### 答案与解析

**正确答案：符号化后用全称特指与假言推理得 $S(a)$，推理有效**

设 $P(x)$：$x$ 是作家；$Q(x)$：$x$ 笔耕不辍；$R(x)$：$x$ 才华横溢；$S(x)$：$x$ 可以青史留名；$a$：鲁迅。前提：$(\forall x)(P(x) \to Q(x))$，$(\forall x)((P(x) \land Q(x) \land R(x)) \to S(x))$，$P(a)$，$R(a)$。论证：（1）$(\forall x)(P(x) \to Q(x))$，前提引入；（2）$P(a) \to Q(a)$，由（1）全称特指；（3）$P(a)$，前提引入；（4）$Q(a)$，由（2）（3）假言推理；（5）$R(a)$，前提引入；（6）$(\forall x)((P(x) \land Q(x) \land R(x)) \to S(x))$，前提引入；（7）$(P(a) \land Q(a) \land R(a)) \to S(a)$，由（6）全称特指；（8）$P(a) \land Q(a) \land R(a)$，由（3）（4）（5）合取引入；（9）$S(a)$，由（7）（8）假言推理。故鲁迅可以青史留名。

### 第38题

#### 题目

试求下列公式主析取范式和主合取范式，并判断公式类型：$((P \lor Q) \to R) \to P$。（8分）

#### 答案与解析

**正确答案：主析取 $\Sigma(2,4,5,6,7)$，主合取 $\Pi(0,1,3)$，为可满足式**

$((P \lor Q) \to R) \to P \Leftrightarrow (\lnot(P \lor Q) \lor R) \to P \Leftrightarrow ((\lnot P \land \lnot Q) \lor R) \to P \Leftrightarrow \lnot((\lnot P \land \lnot Q) \lor R) \lor P \Leftrightarrow ((P \lor Q) \land \lnot R) \lor P \Leftrightarrow P \lor (Q \land \lnot R)$。展开得主析取 $m_2 \lor m_4 \lor m_5 \lor m_6 \lor m_7$（$P$ 真对应 $m_4$–$m_7$，$\lnot P \land Q \land \lnot R$ 对应 $m_2$），即 $\Sigma(2,4,5,6,7)$；主合取为 $M_0 \land M_1 \land M_3 = (P \lor Q \lor R) \land (P \lor Q \lor \lnot R) \land (P \lor \lnot Q \lor \lnot R)$，即 $\Pi(0,1,3)$。主析取非空（可满足）且非全（$m_0$ 使之为假），故为可满足式。

### 第39题

#### 题目

设无向图 $G = \langle V, E \rangle$，$V = \{V_1, V_2, V_3, V_4, V_5, V_6\}$，$E = \{(V_1,V_4), (V_2,V_5), (V_3,V_4), (V_3,V_5), (V_4,V_5), (V_4,V_6), (V_5,V_6)\}$，试求：1. 画出 $G$ 的图形表示；（2分）2. 求出每个结点的度数；（2分）3. 画出 $G$ 的补图；（2分）4. 写出 $G$ 的邻接矩阵。（2分）

#### 答案与解析

**正确答案：度数依次为1、1、2、4、4、2；补图8条边；邻接矩阵如下**

1. 图形：$V_4$ 为中心连 $V_1$、$V_3$、$V5$、$V_6$，$V_5$ 另连 $V_2$、$V_3$、$V_6$，$V_3$ 另连 $V_4$（$V_1$、$V_2$ 为垂悬点）。
2. $d(V_1) = 1$，$d(V_2) = 1$，$d(V_3) = 2$，$d(V_4) = 4$，$d(V_5) = 4$，$d(V_6) = 2$（度数和 $14 = 2 \times 7$）。
3. $K_6$ 共 $15$ 对顶点，去掉 $G$ 的 $7$ 条边，补图边集为 $\{V_1V_2, V_1V_3, V_1V_5, V_1V_6, V_2V_3, V_2V_4, V_2V_6, V_3V_6\}$（$8$ 条）。
4. 邻接矩阵（行列均按 $V_1$–$V_6$）：$\begin{pmatrix} 0 & 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & 1 & 0 & 1 \\ 0 & 0 & 0 & 1 & 1 & 0 \end{pmatrix}$。以上与自制答案逐项核对一致。

### 第40题

#### 题目

设 $R$ 是 $A$ 上的一个二元关系，且有 $S = \{\langle a, b \rangle \mid (a, b \in A) \land ($对于某一个 $c \in A$，有 $\langle a, c \rangle \in R$ 且 $\langle c, b \rangle \in R)\}$，试证明：若 $R$ 是 $A$ 的一个等价关系，则 $S$ 也是 $A$ 上的一个等价关系。（8分）

#### 答案与解析

**正确答案：$S = R \circ R$ 继承自反、对称、传递性，故为等价关系（与2024年卷第五题同题）**

$S$ 即 $R \circ R$。自反：$\langle x, x \rangle \in R$，取 $c = x$ 得 $\langle x, x \rangle \in S$。对称：$\langle x, y \rangle \in S$ 时有 $z$ 使 $\langle x, z \rangle, \langle z, y \rangle \in R$，由 $R$ 对称得 $\langle y, z \rangle, \langle z, x \rangle \in R$，故 $\langle y, x \rangle \in S$。传递：$\langle x, y \rangle, \langle y, z \rangle \in S$ 时有 $a, b$ 使 $\langle x, a \rangle, \langle a, y \rangle, \langle y, b \rangle, \langle b, z \rangle \in R$，由 $R$ 传递得 $\langle x, y \rangle, \langle y, z \rangle \in R$，取 $c = y$ 得 $\langle x, z \rangle \in S$。故 $S$ 为等价关系。
