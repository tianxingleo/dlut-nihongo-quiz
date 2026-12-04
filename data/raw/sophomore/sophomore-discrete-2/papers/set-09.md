# set-09

> 来源：`习题集15套（包含离散数学1和2）.pdf`（试卷九，共5页，29题）

## 题组一：填空题（共12题）

### 第1题

#### 题目

选择合适的论域和谓词表达集合 $A$ ="直角坐标系中，单位圆（不包括单位圆周）的点集"，则 $A =$＿＿＿。

#### 答案与解析

**正确答案：$A = \{\langle x,y \rangle \mid x, y \in R \land x^2 + y^2 < 1\}$**

取论域为实数集 $R$。单位圆内部的点 $\langle x,y \rangle$ 满足到原点距离小于 $1$，即 $x^2 + y^2 < 1$（不含等于 $1$ 的圆周），故 $A$ 为满足该条件的序偶全体。

### 第2题

#### 题目

集合 $A = \{\Phi, \{\Phi\}\}$ 的幂集 $P(A) =$＿＿＿。

#### 答案与解析

**正确答案：$\{\Phi, \{\Phi\}, \{\{\Phi\}\}, \{\Phi, \{\Phi\}\}\}$**

$A$ 有 $2$ 个元素（$\Phi$ 与 $\{\Phi\}$），幂集有 $2^2 = 4$ 个元素：空集、两个单元素集 $\{\Phi\}$ 与 $\{\{\Phi\}\}$、全集 $\{\Phi, \{\Phi\}\}$。

### 第3题

#### 题目

设 $A = \{1,2,3,4\}$，$A$ 上二元关系 $R = \{\langle 1,2 \rangle, \langle 2,1 \rangle, \langle 2,3 \rangle, \langle 3,4 \rangle\}$。画出 $R$ 的关系图[原卷附图：试卷九关系图]。

#### 答案与解析

**正确答案：关系图为 $4$ 个结点带 $4$ 条有向边：$1 \to 2$，$2 \to 1$，$2 \to 3$，$3 \to 4$**

关系图的每条有向边对应 $R$ 的一个序偶：$\langle 1,2 \rangle$ 对应边 $1 \to 2$，$\langle 2,1 \rangle$ 对应边 $2 \to 1$，$\langle 2,3 \rangle$ 对应边 $2 \to 3$，$\langle 3,4 \rangle$ 对应边 $3 \to 4$，无自环。

### 第4题

#### 题目

设 $A = \{\langle 1,2 \rangle, \langle 2,4 \rangle, \langle 3,3 \rangle\}$，$B = \{\langle 1,3 \rangle, \langle 2,4 \rangle, \langle 4,2 \rangle\}$，则 $A \cup B =$＿＿＿，$A \circ B =$＿＿＿。

#### 答案与解析

**正确答案：$A \cup B = \{\langle 1,2 \rangle, \langle 2,4 \rangle, \langle 3,3 \rangle, \langle 1,3 \rangle, \langle 4,2 \rangle\}$；$A \circ B = \{\langle 1,4 \rangle, \langle 2,2 \rangle\}$**

并集取两关系序偶之并（$\langle 2,4 \rangle$ 在两边都出现，只计一次）。复合按先 $A$ 后 $B$ 的次序：$\langle 1,2 \rangle \in A$ 且 $\langle 2,4 \rangle \in B$ 得 $\langle 1,4 \rangle$；$\langle 2,4 \rangle \in A$ 且 $\langle 4,2 \rangle \in B$ 得 $\langle 2,2 \rangle$；$\langle 3,3 \rangle$ 经 $A$ 到 $3$，$B$ 中无首元 $3$ 的序偶。故 $A \circ B = \{\langle 1,4 \rangle, \langle 2,2 \rangle\}$。

### 第5题

#### 题目

设 $|A| = 3$，则 $A$ 上有＿＿＿个二元关系。

#### 答案与解析

**正确答案：$2^9$**

$A$ 上的二元关系是 $A \times A$ 的子集，$|A \times A| = 9$，子集数为 $2^9$。

### 第6题

#### 题目

$A = \{1,2,3\}$ 上关系 $R =$＿＿＿时，$R$ 既是对称的又是反对称的。

#### 答案与解析

**正确答案：$\{\langle 1,1 \rangle, \langle 2,2 \rangle, \langle 3,3 \rangle\}$**

既对称又反对称的关系恰为恒等关系的子关系。如取恒等关系 $\{\langle 1,1 \rangle, \langle 2,2 \rangle, \langle 3,3 \rangle\}$：对称（每对的逆对都在其中），反对称（不同元之间无序偶）。

### 第7题

#### 题目

偏序集 $\langle A, R_{\le} \rangle$ 的哈斯图为：$a$ 在最下；$b, c$ 在 $a$ 上层；$d, e$ 在 $b$ 上层；$f, g$ 在 $c$ 上层[原卷附图：试卷九哈斯图]。则 $R_{\le} =$＿＿＿。

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-09-01.webp)

#### 答案与解析

**正确答案：$\{\langle a,b \rangle, \langle a,d \rangle, \langle a,e \rangle, \langle b,d \rangle, \langle b,e \rangle, \langle a,c \rangle, \langle a,f \rangle, \langle a,g \rangle, \langle c,f \rangle, \langle c,g \rangle\}$（另含 $7$ 个自反对）**

覆盖关系为 $a \prec b$，$a \prec c$，$b \prec d$，$b \prec e$，$c \prec f$，$c \prec g$，加上传递对 $\langle a,d \rangle, \langle a,e \rangle, \langle a,f \rangle, \langle a,g \rangle$，共 $10$ 个非自反序偶；完整偏序另含 $\langle a,a \rangle, \cdots, \langle g,g \rangle$ 共 $7$ 个自反对。

### 第8题

#### 题目

设 $|X| = n$，$|Y| = m$，则（1）从 $X$ 到 $Y$ 有＿＿＿个不同的函数；（2）当 $n, m$ 满足＿＿＿时，存在双射，有＿＿＿个不同的双射。

#### 答案与解析

**正确答案：（1）$m^n$；（2）$n = m$；$n!$**

（1）$X$ 中每个元的像有 $m$ 种选择，共 $m^n$ 个函数。（2）双射要求两集合等势，即 $n = m$；此时双射是一一对应，共 $n!$ 个。

### 第9题

#### 题目

$\sqrt{2}$ 是有理数的真值为＿＿＿。

#### 答案与解析

**正确答案：假**

$\sqrt{2}$ 是无理数（可用反证法证明：若 $\sqrt{2} = p/q$ 既约分数，则 $p, q$ 皆偶数，矛盾），故"$\sqrt{2}$ 是有理数"是假命题。

### 第10题

#### 题目

$Q$：我将去上海，$R$：我有时间，公式 $(Q \to R) \land (R \to Q)$ 的自然语言为＿＿＿。

#### 答案与解析

**正确答案：我将去上海当且仅当我有时间**

$(Q \to R) \land (R \to Q)$ 即等价式 $Q \leftrightarrow R$，译为"我将去上海当且仅当我有时间"。

### 第11题

#### 题目

公式 $(Q \to P) \land (\lnot P \land Q)$ 的主合取范式是＿＿＿。

#### 答案与解析

**正确答案：$(P \lor Q) \land (P \lor \lnot Q) \land (\lnot P \lor Q) \land (\lnot P \lor \lnot Q)$**

化简：$(Q \to P) \land \lnot P \land Q \iff (\lnot Q \lor P) \land \lnot P \land Q$。$\lnot P \land Q$ 为真要求 $P$ 假 $Q$ 真，此时 $\lnot Q \lor P$ 为假，故公式恒假，是矛盾式。矛盾式的主合取范式含全部 $2^2 = 4$ 个极大项，如答案所示。

### 第12题

#### 题目

若 $S = \{S_1, S_2, \cdots, S_m\}$ 是集合 $A$ 的一个分划，则它应满足＿＿＿。

#### 答案与解析

**正确答案：①每个 $S_i$ 非空；② $S_i$ 两两不交（$i \ne j$ 时 $S_i \cap S_j = \Phi$）；③ $\bigcup_{i=1}^{m} S_i = A$**

分划（划分）要求：所有分块非空、彼此不交、并集恰为全集 $A$。

## 题组二：选择题（共11题）

### 第13题

#### 题目

设全集为 $I$，下列相等的集合是（多选）（ ）。

A. $A = \{x \mid x \text{是偶数或奇数}\}$
B. $B = \{x \mid \exists y(y \in I \land x = 2y)\}$
C. $C = \{x \mid \exists y(y \in I \land x = 2y + 1)\}$
D. $D = \{x \mid 0, 1, -1, 2, -2, 3, -3, 4, -4, \cdots\}$

#### 答案与解析

**正确答案：AD A 与 D 都是整数集，B 为偶数集，C 为奇数集**

A 是全体整数（偶数与奇数之并），D 枚举的也是全体整数，故 A 与 D 相等。B 是偶数集，C 是奇数集，二者不等。故选 A、D。

### 第14题

#### 题目

设 $S = \{N, Q, R\}$，下列命题正确的是（ ）。

A. $2 \in N$，$N \in S$，则 $2 \in S$
B. $N \subset Q$，$Q \in S$，则 $N \subset S$
C. $N \subset Q$，$Q \subset R$，则 $N \subset R$
D. $\Phi \subset N$，$\Phi \subset S$，则 $\Phi \subset N \cap S$

#### 答案与解析

**正确答案：C 真包含关系可传递，其余三项均有反例**

A 项：$2 \in N$ 且 $N \in S$，但 $2 \notin S$（$S$ 的元素是 $N, Q, R$ 三个集合），$\in$ 不传递。B 项：$N \subset S$ 要求 $N$ 的每个元素属于 $S$，但 $2 \in N$ 而 $2 \notin S$。C 项：真包含关系可传递，$N \subset Q \subset R$ 蕴涵 $N \subset R$，正确。D 项：$N \cap S = \Phi$（$N$ 的元素是自然数而 $S$ 的元素是数集），故 $\Phi \subset N \cap S$ 即 $\Phi \subset \Phi$ 为假，前提真结论假，整个命题为假。故选 C。

### 第15题

#### 题目

设 $C = \{\{a\}, \{b\}, \{a,b\}\}$，则 $\bigcup_{S \in C} S$ 与 $\bigcap_{S \in C} S$ 分别为（ ）。

A. $C$ 和 $\{a,b\}$
B. $\{a,b\}$ 与 $\Phi$
C. $\{a,b\}$ 与 $\{a,b\}$
D. $C$ 与 $C$

#### 答案与解析

**正确答案：B 广义并为 $\{a,b\}$，广义交为空集**

广义并：$\{a\} \cup \{b\} \cup \{a,b\} = \{a,b\}$。广义交：$\{a\} \cap \{b\} \cap \{a,b\} = \Phi$（$\{a\}$ 与 $\{b\}$ 无公共元素）。故选 B。

### 第16题

#### 题目

下列语句不是命题的有（多选）（ ）。

A. $x = 13$
B. 离散数学是计算机系的一门必修课
C. 鸡有三只脚
D. 太阳系以外的星球上有生物
E. 你打算考硕士研究生吗？

#### 答案与解析

**正确答案：AE A 含自由变量，E 是疑问句，其余皆有确定真值**

A 项含自由变量 $x$，真值不确定，不是命题。B、C、D 都是陈述句，有确定真值（B 真、C 假、D 真值确定但未知），是命题。E 项是疑问句，不是命题。故选 A、E。

### 第17题

#### 题目

$(P \to Q) \to R$ 的合取范式为（多选）（ ）。

A. $(P \land \lnot Q) \lor R$
B. $(P \lor R) \land (\lnot Q \lor R)$
C. $(P \land \lnot Q \land R) \lor (P \land \lnot Q \land \lnot R) \lor (P \land Q \land R) \lor (P \land \lnot Q \land R) \lor (\lnot P \land Q \land R) \lor (\lnot P \land \lnot Q \land R)$
D. $(P \lor Q \lor R) \land (P \lor \lnot Q \lor R) \land (P \lor \lnot Q \lor R) \land (\lnot P \lor \lnot Q \lor R)$

#### 答案与解析

**正确答案：BD B 为合取范式，D 为主合取范式（含一重复子句），A、C 是析取式**

原式等价于 $(P \land \lnot Q) \lor R$。A、C 是析取式（析取范式），不是合取范式。B 项 $(P \lor R) \land (\lnot Q \lor R)$ 是子句的合取且与原式等价，是合取范式。原式为假当且仅当 $R$ 假且 $(P, Q) \ne (T, F)$，即成假赋值为 $(F,F,F), (F,T,F), (T,T,F)$，主合取范式为 $(P \lor Q \lor R) \land (P \lor \lnot Q \lor R) \land (\lnot P \lor \lnot Q \lor R)$，D 项即此（第二子句重复一次，不影响等价性）。故选 B、D。

### 第18题

#### 题目

设 $|A| = n$，则 $A$ 上有（ ）二元关系。

A. $2^n$
B. $n^2$
C. $2^{n^2}$
D. $n^n$
E. $2^{n^n}$

#### 答案与解析

**正确答案：C $2^{n^2}$ 个**

$A$ 上的二元关系是 $A \times A$ 的子集，$|A \times A| = n^2$，子集数为 $2^{n^2}$，选 C。

### 第19题

#### 题目

设 $r$ 为集合 $A$ 上的相容关系，其简化关系图为：左三角形 $x_1x_2x_3$、右三角形 $x_2x_4x_5$ 共用顶点 $x_2$，另有边 $x_3x_4$[原卷附图：试卷九相容图]。[I] $r$ 产生的最大相容类为（多选）（ ）。

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-09-02.webp)

A. $\{x_1,x_2\}$
B. $\{x_1,x_2,x_3\}$
C. $\{x_4,x_5\}$
D. $\{x_2,x_4,x_5\}$

#### 答案与解析

**正确答案：BD B、D 都是极大团，A、C 被它们真包含故不最大**

简化关系图的团对应相容类。$\{x_1,x_2,x_3\}$ 两两相容（左三角形），加 $x_4$ 需 $x_1x_4$ 边（无）、加 $x_5$ 需 $x_1x_5$ 边（无），故最大。$\{x_2,x_4,x_5\}$ 两两相容（右三角形），加 $x_1$ 需 $x_1x_4$ 边（无）、加 $x_3$ 需 $x_3x_5$ 边（无），故最大。A 被 B 真包含、C 被 D 真包含，故不最大。选 B、D。（注：$\{x_2,x_3,x_4\}$ 也是最大相容类，但未列入选项。）

### 第20题

#### 题目

承上题简化关系图，[II] $A$ 的完全覆盖为（ ）。

A. $\{x_1,x_2,x_3,x_4,x_5\}$
B. $\{\{x_1,x_2\}, \{x_1,x_2,x_3\}, \{x_4,x_5\}\}$
C. $\{\{x_1,x_2,x_3\}, \{x_2,x_4,x_5\}\}$
D. $\{\{x_1,x_2\}, \{x_3\}, \{x_4,x_5\}\}$

#### 答案与解析

**正确答案：C 两类皆相容且覆盖全部五元**

完全覆盖要求每类相容且全体覆盖 $A$。C 项两类都是相容类（左、右三角形），并集为 $\{x_1,\cdots,x_5\}$，是完全覆盖。A 项全集本身不相容（如 $x_1, x_4$ 无关）。B、D 两项虽覆盖全集，但含被其他类真包含的冗余类（$\{x_1,x_2\} \subset \{x_1,x_2,x_3\}$），不是由最大相容类构成的完全覆盖。故选 C。

### 第21题

#### 题目

集合 $A = \{1,2,3,4\}$ 上的偏序关系图为：四结点各有自环，另有边 $1 \to 2$，$3 \to 1$，$3 \to 2$，$3 \to 4$，$1 \to 4$[原卷附图：试卷九偏序图]。则它的哈斯图为（ ）。四个选项分别为：A 为 $3$ 在下、$1$ 居中、$2$ 与 $4$ 在上的 Y 形；B 为交叉形；C 为 $3$-$1$-$4$-$2$ 垂直链；D 为 $4$ 在下的 V 形[原卷附图：试卷九哈斯图选项]。

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-09-03a.webp)

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-09-03b.webp)

A. Y 形图（$3$ 下、$1$ 中、$2$ 与 $4$ 上）
B. 交叉形图
C. 垂直链
D. V 形图

#### 答案与解析

**正确答案：A 覆盖关系为 $3 \prec 1$，$1 \prec 2$，$1 \prec 4$**

去掉自环与传递边：$3 \to 2$ 经由 $3 \to 1 \to 2$（传递边，去掉），$3 \to 4$ 经由 $3 \to 1 \to 4$（传递边，去掉）。覆盖关系为 $3 \prec 1$，$1 \prec 2$，$1 \prec 4$，哈斯图为 $3$ 在下、$1$ 居中、$2$ 与 $4$ 在上的 Y 形，选 A。

### 第22题

#### 题目

下列关系中能构成函数的是（ ）。

A. $\{\langle x,y \rangle \mid (x, y \in N) \land (x + y < 10)\}$
B. $\{\langle x,y \rangle \mid (x, y \in R) \land (y = x^2)\}$
C. $\{\langle x,y \rangle \mid (x, y \in R) \land (y^2 = x)\}$
D. $\{\langle x,y \rangle \mid (x, y \in I) \land (x \equiv y \bmod 3)\}$

#### 答案与解析

**正确答案：B 只有 $y = x^2$ 对每个 $x$ 有唯一像**

A 项：如 $x = 1$ 可对应 $y = 1, 2, \cdots$ 多个值，非函数。B 项：每实数 $x$ 有唯一 $y = x^2$，是函数。C 项：如 $x = 4$ 对应 $y = 2$ 与 $y = -2$，非函数。D 项：如 $x = 1$ 对应一切 $y \equiv 1 \bmod 3$，非函数。故选 B。

### 第23题

#### 题目

$N$ 是自然数集，定义 $f: N \to N$，$f(x) = (x) \bmod 3$（即 $x$ 除以 $3$ 的余数），则 $f$ 是（ ）。

A. 满射不是单射
B. 单射不是满射
C. 双射
D. 不是单射也不是满射

#### 答案与解析

**正确答案：D 值域 $\{0,1,2\}$ 既非单又非满**

$f$ 的值域为 $\{0,1,2\}$，是 $N$ 的真子集（如 $5$ 无原像），故非满射；$f(0) = f(3) = 0$，故非单射。既非单射也非满射，选 D。

## 题组三：简答题（共2题）

### 第24题

#### 题目

设 $S = \{1,2,3,4,6,8,12,24\}$，"$\le$"为 $S$ 上整除关系，问：（1）偏序集 $\langle S, \le \rangle$ 的 Hass 图如何？（2）偏序集 $\langle S, \le \rangle$ 的极小元、最小元、极大元、最大元是什么？（10分）

#### 答案与解析

**正确答案：覆盖关系为 $\mathrm{cov}S = \{\langle 1,2 \rangle, \langle 1,3 \rangle, \langle 2,4 \rangle, \langle 2,6 \rangle, \langle 3,6 \rangle, \langle 4,8 \rangle, \langle 4,12 \rangle, \langle 6,12 \rangle, \langle 8,24 \rangle, \langle 12,24 \rangle\}$；极小元、最小元是 $1$，极大元、最大元是 $24$**

（1）整除偏序的覆盖关系如答案所列（$a \prec b$ 当且仅当 $a \mid b$ 且无第三元居间）：底层 $1$；第二层 $2, 3$；第三层 $4$（$2$ 上）、$6$（$2, 3$ 上）；第四层 $8$（$4$ 上）、$12$（$4, 6$ 上）；顶层 $24$（$8, 12$ 上）。（2）$1$ 整除一切元，是唯一的极小元从而是最小元；$24$ 被一切元整除，是唯一的极大元从而是最大元。

### 第25题

#### 题目

设解释 $R$ 如下：$D_R$ 是实数集，$D_R$ 中特定元素 $a = 0$，$D_R$ 中特定函数 $f(x,y) = x - y$，特定谓词 $F(x,y): x < y$。问公式 $A = \forall x\forall y\forall z(F(x,y) \to F(f(x,z), f(y,z)))$ 的涵义如何？真值如何？（5分）

#### 答案与解析

**正确答案：涵义为"对任意实数 $x, y, z$，若 $x < y$ 则 $(x - z) < (y - z)$"；真值为真**

代入解释：$F(x,y)$ 即 $x < y$，$f(x,z) = x - z$，$f(y,z) = y - z$，故 $A$ 断言 $x < y \Rightarrow (x - z) < (y - z)$ 对一切实数成立。不等式两边同减 $z$ 保序，这是实数域的真命题，故 $A$ 真值为真（T）。

## 题组四：逻辑推理（共1题）

### 第26题

#### 题目

或者逻辑难学，或者有少数学生不喜欢它；如果数学容易学，那么逻辑并不难学。因此，如果许多学生喜欢逻辑，那么数学并不容易学。（10分）

#### 答案与解析

**正确答案：符号化为 $P \lor Q$，$R \to \lnot P \Rightarrow \lnot Q \to \lnot R$，用 CP 规则推证如下**

设 $P$：逻辑难学；$Q$：有少数学生不喜欢逻辑学；$R$：数学容易学。前提：$P \lor Q$，$R \to \lnot P$；结论：$\lnot Q \to \lnot R$（"许多学生喜欢逻辑"即 $\lnot Q$）。① $\lnot Q$（附加前提）；② $P \lor Q$（前提）；③ $P$（由①②析取三段论）；④ $R \to \lnot P$（前提）；⑤ $P \to \lnot R$（由④逆否等值）；⑥ $\lnot R$（由③⑤分离）；⑦ $\lnot Q \to \lnot R$（CP 规则）。

## 题组五：传递闭包（共1题）

### 第27题

#### 题目

设 $X = \{1,2,3,4,5\}$，$X$ 上的关系 $R = \{\langle 1,1 \rangle, \langle 1,2 \rangle, \langle 2,4 \rangle, \langle 3,5 \rangle, \langle 4,2 \rangle\}$，用 Warshall 方法求 $R$ 的传递闭包 $t(R)$。（10分）

#### 答案与解析

**正确答案：$t(R) = \{\langle 1,1 \rangle, \langle 1,2 \rangle, \langle 1,4 \rangle, \langle 2,2 \rangle, \langle 2,4 \rangle, \langle 3,5 \rangle, \langle 4,2 \rangle, \langle 4,4 \rangle\}$**

Warshall 迭代（$A$ 为关系矩阵）：$k = 1$ 时 $A[1,1] = 1$，经 $1$ 中转无新增；$k = 2$ 时 $A[1,2] = A[4,2] = 1$，经 $2$ 中转新增 $\langle 1,4 \rangle$（$1 \to 2 \to 4$）与 $\langle 4,4 \rangle$（$4 \to 2 \to 4$）；$k = 3$ 时 $A$ 第三列全 $0$，无新增；$k = 4$ 时 $A[1,4] = A[2,4] = A[4,4] = 1$，经 $4$ 中转新增 $\langle 2,2 \rangle$（$2 \to 4 \to 2$）；$k = 5$ 时第五行全 $0$，无新增。最终得 $8$ 个序偶如答案所示。

## 题组六：证明题（共2题）

### 第28题

#### 题目

每一有限全序集必是良序集。（7分）

#### 答案与解析

**正确答案：反证：若某子集无最小元则可造出无限严格递减列，与有限矛盾，证明如下**

设 $A$ 为有限全序集。若 $A$ 不是良序集，则有非空子集 $B \subseteq A$ 无最小元。任取 $b_1 \in B$，$b_1$ 非最小，故有 $b_2 \in B$ 使 $b_2 < b_1$（全序保证可比）；归纳得无限严格递减列 $b_1 > b_2 > \cdots$，与 $B$ 有限矛盾。故每非空子集都有最小元，$A$ 是良序集。

### 第29题

#### 题目

设 $g \circ f$ 是复合函数，如果 $g \circ f$ 满射，则 $g$ 也是满射。（8分）

#### 答案与解析

**正确答案：$g \circ f$ 的满射性经 $f$ 的像传给 $g$，证明如下**

设 $f: X \to Y$，$g: Y \to Z$，$(g \circ f)(x) = g(f(x))$。任取 $z \in Z$，由 $g \circ f$ 满射，有 $x \in X$ 使 $g(f(x)) = z$。令 $y = f(x) \in Y$，则 $g(y) = z$，即 $z$ 在 $g$ 下有原像。由 $z$ 的任意性，$g$ 是满射。
