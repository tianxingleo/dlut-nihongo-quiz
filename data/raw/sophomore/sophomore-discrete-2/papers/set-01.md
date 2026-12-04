# set-01

> 来源：`习题集15套（包含离散数学1和2）.pdf`（试卷一，共6页，27题）

## 题组一：填空题（共10题）

### 第1题

#### 题目

设 $A=\{x \mid (x \in N)\text{且}(x < 5)\}$，$B = \{x \mid x \in E^+\text{且} x < 7\}$（$N$：自然数集，$E^+$：正偶数集），则 $A \cup B =$＿＿＿。

#### 答案与解析

**正确答案：$\{0,1,2,3,4,6\}$**

自然数集含 $0$，故 $A = \{0,1,2,3,4\}$；小于 $7$ 的正偶数有 $B = \{2,4,6\}$。取并集得 $A \cup B = \{0,1,2,3,4,6\}$。

### 第2题

#### 题目

集合 $A$，$B$，$C$ 的文氏图中，阴影部分为仅属于 $B$ 的区域与仅属于 $C$ 的区域（两处均不含 $A$ 的部分）[原卷附图：试卷一文氏图]。阴影部分的集合表达式为＿＿＿。

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-01-01.webp)

#### 答案与解析

**正确答案：$(B \oplus C) - A$**

对称差 $B \oplus C = (B - C) \cup (C - B)$ 恰为"仅属于 $B$ 或仅属于 $C$"的部分，再减去 $A$ 即排除与 $A$ 相交的区域，与图中两处阴影一致。

### 第3题

#### 题目

设命题 $P$，$Q$ 的真值为 $0$，$R$，$S$ 的真值为 $1$，则公式 $\lnot(P \lor (Q \to (R \land \lnot P))) \to (R \lor \lnot S)$ 的真值 $=$＿＿＿。

#### 答案与解析

**正确答案：$1$**

由里向外计算：$\lnot P = 1$，$R \land \lnot P = 1$，$Q \to 1 = 0 \to 1 = 1$，$P \lor 1 = 1$，$\lnot 1 = 0$；后件 $R \lor \lnot S = 1 \lor 0 = 1$。故公式为 $0 \to 1$，真值为 $1$。

### 第4题

#### 题目

公式 $(P \land R) \lor (S \land R) \lor \lnot P$ 的主合取范式为＿＿＿。

#### 答案与解析

**正确答案：$(\lnot P \lor S \lor R) \land (\lnot P \lor \lnot S \lor R)$**

先化简：若 $P$ 为假则 $\lnot P$ 为真，公式为真；若 $P$ 为真则公式化为 $R \lor (S \land R) = R$。于是原式等价于 $\lnot P \lor R$。对变元 $P, S, R$ 补足变元 $S$，得主合取范式 $(\lnot P \lor S \lor R) \land (\lnot P \lor \lnot S \lor R)$。

### 第5题

#### 题目

若解释 $I$ 的论域 $D$ 仅包含一个元素，则 $\exists xP(x) \to \forall xP(x)$ 在 $I$ 下真值为＿＿＿。

#### 答案与解析

**正确答案：$1$**

论域只有一个元素 $a$ 时，$\exists xP(x)$ 与 $\forall xP(x)$ 都等于 $P(a)$ 的真值，公式化为 $P(a) \to P(a)$，恒为真，故真值为 $1$。

### 第6题

#### 题目

设 $A = \{1,2,3,4\}$，$A$ 上关系 $R = \{\langle 1,2 \rangle, \langle 2,1 \rangle, \langle 2,3 \rangle, \langle 3,4 \rangle\}$（由原卷关系图读出，图中有边 $1 \to 2$，$2 \to 1$，$2 \to 3$，$3 \to 4$）[原卷附图：试卷一关系图]，则 $R^2 =$＿＿＿。

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-01-02.webp)

#### 答案与解析

**正确答案：$\{\langle 1,1 \rangle, \langle 1,3 \rangle, \langle 2,2 \rangle, \langle 2,4 \rangle\}$**

$R^2 = R \circ R$ 由长度为 $2$ 的通路决定：$1 \to 2 \to 1$ 得 $\langle 1,1 \rangle$；$1 \to 2 \to 3$ 得 $\langle 1,3 \rangle$；$2 \to 1 \to 2$ 得 $\langle 2,2 \rangle$；$2 \to 3 \to 4$ 得 $\langle 2,4 \rangle$。其余结点对之间无长度为 $2$ 的通路。

### 第7题

#### 题目

设 $A = \{a,b,c,d\}$，其上偏序关系 $R$ 的哈斯图为菱形：$a$ 在最下，$b$ 与 $c$ 在中间层，$d$ 在最上[原卷附图：试卷一哈斯图]，则 $R =$＿＿＿。

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-01-03.webp)

#### 答案与解析

**正确答案：$\{\langle a,b \rangle, \langle a,c \rangle, \langle a,d \rangle, \langle b,d \rangle, \langle c,d \rangle\} \cup I_A$**

哈斯图覆盖关系为 $a \prec b$，$a \prec c$，$b \prec d$，$c \prec d$，加上自反对 $\langle a,a \rangle, \langle b,b \rangle, \langle c,c \rangle, \langle d,d \rangle$（即 $I_A$）及传递对 $\langle a,d \rangle$，共 $9$ 个序偶。

### 第8题

#### 题目

无向图 $G$ 的顶点为 $a, b, c, d, e$，边为 $ac, ad, bc, cd, de$（$a$ 在顶部连 $c, d$；$b$ 在左侧连 $c$；$c, d$ 在底部相连；$e$ 在右侧连 $d$）[原卷附图：试卷一无向图]，则 $G$ 的补图为＿＿＿。

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-01-04.webp)

#### 答案与解析

**正确答案：补图顶点仍为 $a,b,c,d,e$，边为 $ab, ae, bd, be, ce$**

$5$ 个顶点的完全图有 $\binom{5}{2} = 10$ 条边，原图已有 $5$ 条边 $ac, ad, bc, cd, de$，补图取其余 $5$ 条：$ab, ae, bd, be, ce$。

### 第9题

#### 题目

设 $A = \{a,b,c,d\}$，$A$ 上二元运算 $*$ 的运算表如下：

| $*$ | $a$ | $b$ | $c$ | $d$ |
|---|---|---|---|---|
| $a$ | $a$ | $b$ | $c$ | $d$ |
| $b$ | $b$ | $c$ | $d$ | $a$ |
| $c$ | $c$ | $d$ | $a$ | $b$ |
| $d$ | $d$ | $a$ | $b$ | $c$ |

那么代数系统 $\langle A, * \rangle$ 的幺元是＿＿＿，有逆元的元素为＿＿＿，它们的逆元分别为＿＿＿。

#### 答案与解析

**正确答案：幺元是 $a$；有逆元的元素为 $a, b, c, d$；逆元分别为 $a, d, c, b$**

$a$ 行与 $a$ 列均为原序，故 $a$ 是幺元。该运算表是 $4$ 阶循环群的表，每个元素都可逆：$a * a = a$ 故 $a^{-1} = a$；$b * d = a$ 故 $b^{-1} = d$，$d^{-1} = b$；$c * c = a$ 故 $c^{-1} = c$。

### 第10题

#### 题目

下图所示的三个偏序集(a)(b)(c)中：(a)为菱形下方再悬挂一个与左右两结点都相连的底结点；(b)为顶部带三分支、中部菱形、底部两结点交叉连接的复杂偏序集；(c)为立方体形八元偏序集[原卷附图：试卷一格判断三图]。其中是格的为＿＿＿。

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-01-05.webp)

#### 答案与解析

**正确答案：$c$**

格要求任意两个元素都有最小上界和最大下界。(a)中左右两结点有两个极大下界（菱形底点与悬挂底点），无最大下界；(b)中底部两结点有两个极小上界（中间层左右两结点），无最小上界；(c)是八元布尔格（立方体），任意两元的上确界与下确界都存在且唯一，故只有(c)是格。

## 题组二：选择题（共10题）

### 第11题

#### 题目

下列是真命题的有（多选）（ ）。

A. $\{a\} \subseteq \{\{a\}\}$
B. $\{\{\Phi\}\} \in \{\Phi, \{\Phi\}\}$
C. $\Phi \in \{\{\Phi\}, \Phi\}$
D. $\{\Phi\} \in \{\{\Phi\}\}$

#### 答案与解析

**正确答案：CD $\{a\}$ 的包含关系不成立，$\{\{\Phi\}\}$ 不属于 $\{\Phi,\{\Phi\}\}$，而 C、D 两项成立**

A 项：$\{a\} \subseteq \{\{a\}\}$ 要求 $a \in \{\{a\}\}$，即 $a = \{a\}$，不成立。B 项：$\{\{\Phi\}\}$ 既不等于 $\Phi$ 也不等于 $\{\Phi\}$，故不属于该集合。C 项：$\Phi$ 是集合 $\{\{\Phi\}, \Phi\}$ 的一个元素，成立。D 项：$\{\Phi\}$ 恰为单元素集 $\{\{\Phi\}\}$ 的元素，成立。故选 C、D。

### 第12题

#### 题目

下列集合中相等的有（多选）（ ）。

A. $\{4,3\} \cup \Phi$
B. $\{\Phi, 3, 4\}$
C. $\{4, \Phi, 3, 3\}$
D. $\{3,4\}$

#### 答案与解析

**正确答案：BC B 与 C 相等，A 与 D 相等但与 B、C 不等**

集合不计重复与顺序：A 化简为 $\{3,4\}$，与 D 相等；B 化简为 $\{\Phi, 3, 4\}$，C 化简为 $\{\Phi, 3, 4\}$，B 与 C 相等。但 B、C 含有元素 $\Phi$ 而 A、D 不含，故"相等的"一组是 B 与 C。

### 第13题

#### 题目

设 $A = \{1,2,3\}$，则 $A$ 上的二元关系有（ ）个。

A. $2^3$
B. $3^2$
C. $2^{3 \times 3}$
D. $3^{2 \times 2}$

#### 答案与解析

**正确答案：C $2^{3 \times 3}$**

$A$ 上的二元关系是 $A \times A$ 的子集。$|A \times A| = 3 \times 3 = 9$，子集个数为 $2^9 = 2^{3 \times 3}$，故选 C。

### 第14题

#### 题目

设 $R$，$S$ 是集合 $A$ 上的关系，则下列说法正确的是（ ）。

A. 若 $R$，$S$ 是自反的，则 $R \circ S$ 是自反的
B. 若 $R$，$S$ 是反自反的，则 $R \circ S$ 是反自反的
C. 若 $R$，$S$ 是对称的，则 $R \circ S$ 是对称的
D. 若 $R$，$S$ 是传递的，则 $R \circ S$ 是传递的

#### 答案与解析

**正确答案：A 自反关系的复合仍自反，其余三项均有反例**

A 项：$R, S$ 自反则对任意 $a$ 有 $\langle a,a \rangle \in R$ 且 $\langle a,a \rangle \in S$，故 $\langle a,a \rangle \in R \circ S$，成立。B 项反例：$R = \{\langle 1,2 \rangle\}$，$S = \{\langle 2,1 \rangle\}$ 均反自反，但 $R \circ S = \{\langle 1,1 \rangle\}$ 不是反自反的。C 项：对称关系的复合对称当且仅当二者可交换，一般不成立。D 项：传递关系的复合一般不传递。故选 A。

### 第15题

#### 题目

设 $A = \{1,2,3,4\}$，$P(A)$（$A$ 的幂集）上规定二元关系如下：$R = \{\langle s,t \rangle \mid s,t \in P(A) \land (|s| = |t|)\}$，则 $P(A)/R =$（ ）。

A. $A$
B. $P(A)$
C. $\{\{\{1\}\}, \{\{1,2\}\}, \{\{1,2,3\}\}, \{\{1,2,3,4\}\}\}$
D. $\{\{\Phi\}, \{2\}, \{2,3\}, \{\{2,3,4\}\}, \{A\}\}$

#### 答案与解析

**正确答案：D 按子集基数 $0 \sim 4$ 分成 $5$ 个等价类**

$R$ 按子集基数分类，是等价关系，商集有 $5$ 个等价类（基数 $0,1,2,3,4$ 各一类）。A、B 不是商集；C 只有 $4$ 类且形式不对；D 列出了 $5$ 个类的代表（空集、一元集、二元集、三元集与全集），故选 D。

### 第16题

#### 题目

设 $A = \{\Phi, \{1\}, \{1,3\}, \{1,2,3\}\}$，则 $A$ 上包含关系"$\subseteq$"的哈斯图为（ ）。四个选项的图形分别为：A 为菱形；B 为带水平交叉边的菱形；C 为四结点垂直链；D 为带垂直连线的菱形[原卷附图：试卷一选择6哈斯图]。

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-01-06.webp)

A. 菱形图
B. 带水平边的菱形图
C. 四结点垂直链
D. 带垂直连线的菱形图

#### 答案与解析

**正确答案：C 四结点垂直链**

四个集合满足链式包含 $\Phi \subset \{1\} \subset \{1,3\} \subset \{1,2,3\}$，故哈斯图为四结点垂直链，选 C。A、B、D 均为分叉的菱形结构，与链式包含关系不符。

### 第17题

#### 题目

下列函数是双射的为（ ）（注：$I$—整数集，$E$—偶数集，$N$—自然数集，$R$—实数集）。

A. $f: I \to E$，$f(x) = 2x$
B. $f: N \to N \times N$，$f(n) = \langle n, n+1 \rangle$
C. $f: R \to I$，$f(x) = [x]$
D. $f: I \to N$，$f(x) = |x|$

#### 答案与解析

**正确答案：A $f(x) = 2x$ 是整数集到偶数集的双射**

A 项：$f(x) = 2x$ 既单又满，是 $I$ 到 $E$ 的双射。B 项：值域只覆盖对角线附近点对，如 $\langle 0, 0 \rangle$ 无原像，非满射。C 项：取整函数多对一（如 $f(1.2) = f(1.5)$），非单射。D 项：$f(1) = f(-1)$，非单射。故选 A。

### 第18题

#### 题目

有向图顶点为 $v_1, v_2, v_3, v_4$，边为：$v_1$ 上的环，$v_1 \to v_3$，$v_1 \to v_4$，$v_2 \to v_1$，$v_3 \to v_2$，$v_4 \to v_1$，$v_4 \to v_3$[原卷附图：试卷一有向图]。图中从 $v_1$ 到 $v_3$ 长度为 $3$ 的通路有（ ）条。

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-01-07.webp)

A. $0$
B. $1$
C. $2$
D. $3$

#### 答案与解析

**正确答案：D $3$ 条**

从 $v_1$ 出发长度为 $3$ 到达 $v_3$ 的通路逐条枚举：$v_1 \to v_1 \to v_1 \to v_3$；$v_1 \to v_1 \to v_4 \to v_3$；$v_1 \to v_4 \to v_1 \to v_3$。其余分支（如经 $v_3 \to v_2 \to v_1$ 或经 $v_4 \to v_3 \to v_2$）终点都不是 $v_3$。共 $3$ 条，故选 D。

### 第19题

#### 题目

下图中既不是 Eular 图，也不是 Hamilton 图的图是（ ）。四个选项分别为：A 为三角形；B 为三角形与菱形共用一个顶点连接而成的图；C 为蝴蝶形图（左右两个三角形共用中间顶点）；D 为正方形加两条对角线（对角线交点为第五个顶点）[原卷附图：试卷一欧拉哈密顿四图]。

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-01-08.webp)

A. 三角形
B. 三角形与菱形共点连接图
C. 蝴蝶形图
D. 正方形加对角线图

#### 答案与解析

**正确答案：B 三角形与菱形共点连接图**

A 是三角形，既是 Eular 图也是 Hamilton 图。B 中共用顶点度数为 $5$（奇数），故不是 Eular 图；该顶点是割点，删去后图分成两块，故也不是 Hamilton 图。C 中各顶点度数均为偶数，是 Eular 图。D 中外圈正方形构成 Hamilton 回路，是 Hamilton 图。故选 B。

### 第20题

#### 题目

在一棵树中有 $7$ 片树叶，$3$ 个 $3$ 度结点，其余都是 $4$ 度结点，则该树有（ ）个 $4$ 度结点。

A. $1$
B. $2$
C. $3$
D. $4$

#### 答案与解析

**正确答案：A $1$ 个**

设 $4$ 度结点有 $x$ 个，则总结点数 $v = 7 + 3 + x = 10 + x$，度数之和 $7 \times 1 + 3 \times 3 + 4x = 16 + 4x$。树满足度数之和 $= 2(v - 1) = 18 + 2x$，解 $16 + 4x = 18 + 2x$ 得 $x = 1$，故选 A。

## 题组三：证明题（共3题）

### 第21题

#### 题目

$R$ 是集合 $X$ 上的一个自反关系，求证：$R$ 是对称和传递的，当且仅当 $\langle a,b \rangle$ 和 $\langle a,c \rangle$ 在 $R$ 中时有 $\langle b,c \rangle$ 在 $R$ 中。（8分）

#### 答案与解析

**正确答案：必要性由对称性与传递性直接得到；充分性利用自反对先得对称性再得传递性，证明如下**

必要性（$\Rightarrow$）：设 $\langle a,b \rangle, \langle a,c \rangle \in R$，由 $R$ 对称得 $\langle b,a \rangle \in R$，再由传递性得 $\langle b,c \rangle \in R$。充分性（$\Leftarrow$）：对任意 $a, b \in X$，若 $\langle a,b \rangle \in R$，因 $R$ 自反有 $\langle a,a \rangle \in R$，由条件得 $\langle b,a \rangle \in R$，故 $R$ 对称；若 $\langle a,b \rangle, \langle b,c \rangle \in R$，由对称性 $\langle b,a \rangle \in R$，再由条件得 $\langle a,c \rangle \in R$，故 $R$ 传递。证毕。

### 第22题

#### 题目

$f$ 和 $g$ 都是群 $\langle G_1, \bigstar \rangle$ 到 $\langle G_2, * \rangle$ 的同态映射，证明 $\langle C, \bigstar \rangle$ 是 $\langle G_1, \bigstar \rangle$ 的一个子群。其中 $C = \{x \mid x \in G_1 \text{且} f(x) = g(x)\}$。（8分）

#### 答案与解析

**正确答案：验证 $a, b \in C$ 蕴含 $a \bigstar b^{-1} \in C$，即得子群，证明如下**

任取 $a, b \in C$，有 $f(a) = g(a)$，$f(b) = g(b)$。同态保持逆元：$f(b^{-1}) = f(b)^{-1} = g(b)^{-1} = g(b^{-1)}$。于是 $f(a \bigstar b^{-1}) = f(a) * f(b)^{-1} = g(a) * g(b)^{-1} = g(a \bigstar b^{-1})$，故 $a \bigstar b^{-1} \in C$。由子群判定定理，$\langle C, \bigstar \rangle$ 是 $\langle G_1, \bigstar \rangle$ 的子群。

### 第23题

#### 题目

$G = \langle V, E \rangle$（$|V| = v$，$|E| = e$）是每一个面至少由 $k$（$k \ge 3$）条边围成的连通平面图，则 $e \le \dfrac{k(v-2)}{k-2}$，由此证明彼得森图（Peterson 图）是非平面图。（11分）

#### 答案与解析

**正确答案：由握手定理与欧拉公式推出边数上界，再代入彼得森图参数得矛盾，证明如下**

设 $G$ 有 $r$ 个面，各面度数之和 $2e = \sum_{i=1}^{r} d(F_i) \ge rk$，即 $r \le \dfrac{2e}{k}$。代入欧拉公式 $v - e + r = 2$ 得 $2 \le v - e + \dfrac{2e}{k}$，整理得 $e \le \dfrac{k(v-2)}{k-2}$。彼得森图 $v = 10$，$e = 15$，围长为 $5$（取 $k = 5$），上界为 $\dfrac{5 \times 8}{3} = \dfrac{40}{3} < 15$，不满足不等式，故彼得森图是非平面图。

## 题组四：逻辑推演（共2题）

### 第24题

#### 题目

用 CP 规则证明：$A \lor B \to C \land D$，$D \lor E \to F \Rightarrow A \to F$。（8分）

#### 答案与解析

**正确答案：以 $A$ 为附加前提演绎出 $F$，再用 CP 规则得到结论，证明如下**

① $A$（附加前提）；② $A \lor B$（由①附加）；③ $A \lor B \to C \land D$（前提）；④ $C \land D$（由②③分离）；⑤ $D$（由④化简）；⑥ $D \lor E$（由⑤附加）；⑦ $D \lor E \to F$（前提）；⑧ $F$（由⑥⑦分离）；⑨ $A \to F$（CP 规则）。

### 第25题

#### 题目

用 CP 规则证明：$\forall x(P(x) \to Q(x)) \Rightarrow \forall xP(x) \to \forall xQ(x)$。（8分）

#### 答案与解析

**正确答案：以 $\forall xP(x)$ 为附加前提，经全称消去与全称推广得到 $\forall xQ(x)$，证明如下**

① $\forall xP(x)$（附加前提）；② $P(c)$（由①全称消去）；③ $\forall x(P(x) \to Q(x))$（前提）；④ $P(c) \to Q(c)$（由③全称消去）；⑤ $Q(c)$（由②④分离）；⑥ $\forall xQ(x)$（由⑤全称推广，$c$ 任意）；⑦ $\forall xP(x) \to \forall xQ(x)$（CP 规则）。

## 题组五：计算题（共2题）

### 第26题

#### 题目

设集合 $A = \{a,b,c,d\}$ 上的关系 $R = \{\langle a,b \rangle, \langle b,a \rangle, \langle b,c \rangle, \langle c,d \rangle\}$，用矩阵运算求出 $R$ 的传递闭包 $t(R)$。（9分）

#### 答案与解析

**正确答案：$t(R) = \{\langle a,a \rangle, \langle a,b \rangle, \langle a,c \rangle, \langle a,d \rangle, \langle b,a \rangle, \langle b,b \rangle, \langle b,c \rangle, \langle b,d \rangle, \langle c,d \rangle\}$**

关系矩阵及其幂为 $M_R = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}$，$M_{R^2} = \begin{pmatrix} 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}$，$M_{R^3} = \begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}$，$M_{R^4} = M_{R^2}$。故 $R^2 = \{\langle a,a \rangle, \langle a,c \rangle, \langle b,b \rangle, \langle b,d \rangle\}$，$R^3 = \{\langle a,b \rangle, \langle a,d \rangle, \langle b,a \rangle, \langle b,c \rangle\}$（其中 $\langle a,d \rangle$ 来自通路 $a \to b \to c \to d$），$R^4 = R^2$。传递闭包 $t(R) = R \cup R^2 \cup R^3$，共 $9$ 个序偶，如答案所示。

### 第27题

#### 题目

赋权无向图表示七个城市 $v_1, v_2, \cdots, v_7$ 及它们之间直接通信线路造价，边权为：$v_1v_2 = 20$，$v_2v_3 = 15$，$v_3v_4 = 3$，$v_4v_5 = 17$，$v_5v_6 = 28$，$v_1v_6 = 23$，$v_1v_7 = 1$，$v_2v_7 = 4$，$v_3v_7 = 9$，$v_4v_7 = 16$，$v_5v_7 = 25$，$v_6v_7 = 36$[原卷附图：试卷一赋权图]。试给出一个设计方案，使得各城市之间能够通信而且总造价最小。（9分）

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-01-09.webp)

#### 答案与解析

**正确答案：最小生成树取边 $v_1v_7, v_3v_4, v_2v_7, v_3v_7, v_4v_5, v_1v_6$，总造价 $C(T) = 1 + 3 + 4 + 9 + 17 + 23 = 57$**

用 Kruskal 算法按权从小到大选边：选 $v_1v_7(1)$，$v_3v_4(3)$，$v_2v_7(4)$，$v_3v_7(9)$；跳过 $v_2v_3(15)$（与已选边成圈）与 $v_4v_7(16)$（成圈）；选 $v_4v_5(17)$；跳过 $v_1v_2(20)$（成圈）；选 $v_1v_6(23)$。此时 $6$ 条边连通 $7$ 个城市，总造价 $57$ 最小。
