# set-03

> 来源：`习题集15套（包含离散数学1和2）.pdf`（试卷三，共6页，26题）

## 题组一：填空题（共8题）

### 第1题

#### 题目

设 $f$，$g$ 是自然数集 $N$ 上的函数，$\forall x \in N$，$f(x) = x + 1$，$g(x) = 2x$，则 $f \circ g(x) =$＿＿＿。

#### 答案与解析

**正确答案：$2(x + 1)$**

按复合次序先作用 $f$ 再作用 $g$：$(f \circ g)(x) = g(f(x)) = g(x + 1) = 2(x + 1)$。

### 第2题

#### 题目

设 $A = \{a,b,c\}$，$A$ 上二元关系 $R = \{\langle a,a \rangle, \langle a,b \rangle, \langle a,c \rangle, \langle c,c \rangle\}$，则对称闭包 $s(R) =$＿＿＿。

#### 答案与解析

**正确答案：$\{\langle a,a \rangle, \langle a,b \rangle, \langle a,c \rangle, \langle c,c \rangle, \langle b,a \rangle, \langle c,a \rangle\}$**

$s(R) = R \cup R^{-1}$。$R$ 中缺少逆对的序偶是 $\langle a,b \rangle$ 与 $\langle a,c \rangle$，补入 $\langle b,a \rangle$ 与 $\langle c,a \rangle$ 即得对称闭包。

### 第3题

#### 题目

设 $A = \{1,2,3,4,5,6\}$，$A$ 上二元关系 $T = \{\langle x,y \rangle \mid x \div y \text{是素数}\}$。用列举法 $T =$＿＿＿；$T$ 的关系图为＿＿＿；$T$ 具有＿＿＿性质。

#### 答案与解析

**正确答案：$T = \{\langle 2,1 \rangle, \langle 3,1 \rangle, \langle 5,1 \rangle, \langle 4,2 \rangle, \langle 6,2 \rangle, \langle 6,3 \rangle\}$；关系图为 $6$ 个结点带上述 $6$ 条有向边（$2 \to 1$，$3 \to 1$，$5 \to 1$，$4 \to 2$，$6 \to 2$，$6 \to 3$）[原卷附图：试卷三关系图]；$T$ 具有反自反性与反对称性**

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-03-01.webp)

$x/y$ 为素数要求 $y$ 整除 $x$ 且商为素数：$2/1, 3/1, 5/1, 4/2, 6/2, 6/3$ 满足，其余皆不满足。$T$ 无自环故反自反；无互逆边对故反对称；$\langle 6,3 \rangle, \langle 3,1 \rangle \in T$ 但 $\langle 6,1 \rangle \notin T$（$6$ 非素数），故不传递。

### 第4题

#### 题目

集合 $A = \{\{\Phi, 2\}, \{2\}\}$ 的幂集 $2^A =$＿＿＿。

#### 答案与解析

**正确答案：$\{\Phi, \{\{\Phi, 2\}\}, \{\{2\}\}, \{\{\Phi, 2\}, \{2\}\}\}$**

$A$ 有 $2$ 个元素（$\{\Phi, 2\}$ 与 $\{2\}$），幂集有 $2^2 = 4$ 个元素：空集、两个单元素集与全集本身。

### 第5题

#### 题目

$P$，$Q$ 真值为 $0$；$R$，$S$ 真值为 $1$。则合式公式 $(P \land (R \lor S)) \to ((P \lor Q) \land (R \land S))$ 的真值为＿＿＿。

#### 答案与解析

**正确答案：$1$**

前件 $P \land (R \lor S)$ 中 $P = 0$，故前件为 $0$，蕴涵式 $0 \to \text{后件}$ 恒为真，真值为 $1$。

### 第6题

#### 题目

合式公式 $\lnot((P \land Q) \lor R) \to R$ 的主合取范式为＿＿＿。

#### 答案与解析

**正确答案：$(P \lor \lnot Q \lor R) \land (\lnot P \lor Q \lor R) \land (P \lor Q \lor R)$**

化简：$\lnot((P \land Q) \lor R) \to R$ 等价于 $((P \land Q) \lor R) \lor R$，即 $(P \land Q) \lor R$，再化为 $(P \lor R) \land (Q \lor R)$。补足变元：$P \lor R = (P \lor Q \lor R) \land (P \lor \lnot Q \lor R)$，$Q \lor R = (P \lor Q \lor R) \land (\lnot P \lor Q \lor R)$，合并去重即得答案。

### 第7题

#### 题目

设 $P(x)$：$x$ 是素数，$E(x)$：$x$ 是偶数，$O(x)$：$x$ 是奇数，$N(x,y)$：$x$ 可以整除 $y$。则谓词合式公式 $\forall x(P(x) \to \exists y(O(y) \land N(y,x)))$ 的自然语言是＿＿＿。

#### 答案与解析

**正确答案：任意 $x$，如果 $x$ 是素数，则存在一个 $y$，$y$ 是奇数且 $y$ 整除 $x$**

全称量词 $\forall x$ 译为"任意 $x$"，蕴涵前件 $P(x)$ 译为"$x$ 是素数"，后件 $\exists y(O(y) \land N(y,x))$ 译为"存在 $y$ 使 $y$ 是奇数且 $y$ 整除 $x$"，组合即得答案。

### 第8题

#### 题目

谓词合式公式 $\forall x\forall y(\exists z(P(x,z) \land P(y,z)) \to \exists uQ(x,y,u))$ 的前束范式为＿＿＿。

#### 答案与解析

**正确答案：$\forall x\forall y\forall z\exists u(\lnot P(x,z) \lor \lnot P(y,z) \lor Q(x,y,u))$**

蕴涵前件 $\exists z(P(x,z) \land P(y,z))$ 位于蕴涵左侧，当前束量词 $\forall x\forall y$ 提出后，$\exists z$ 变为 $\forall z$ 且辖域取反：$\lnot(P(x,z) \land P(y,z)) = \lnot P(x,z) \lor \lnot P(y,z)$；后件 $\exists u$ 保持存在量词前移，母式为三个文字的析取。

## 题组二：选择题（共10题）

### 第9题

#### 题目

下述命题公式中，是重言式的为（多选）（ ）。

A. $(p \land q) \to (p \lor q)$
B. $(p \leftrightarrow q) \leftrightarrow ((p \to q) \land (q \to p))$
C. $\lnot(p \to q) \land q$
D. $(p \land \lnot p) \leftrightarrow q$

#### 答案与解析

**正确答案：AB A、B 均为重言式，C 为矛盾式，D 等价于 $\lnot q$**

A 项：$p \land q$ 为真则 $p$ 为真，从而 $p \lor q$ 为真，蕴涵恒真。B 项：$p \leftrightarrow q$ 按定义恒等价于 $(p \to q) \land (q \to p)$，故等价式两边恒同真值。C 项：$\lnot(p \to q) = p \land \lnot q$，再与 $q$ 合取消化为矛盾式。D 项：$(p \land \lnot p) \leftrightarrow q$ 即 $F \leftrightarrow q$，等价于 $\lnot q$，非重言式。故选 A、B。

### 第10题

#### 题目

合式公式 $\lnot(p \land q) \to r$ 的主析取范式中含极小项的个数为（ ）。

A. $2$
B. $3$
C. $5$
D. $0$
E. $8$

#### 答案与解析

**正确答案：C $5$ 个**

公式等价于 $(p \land q) \lor r$。成真赋值：$r = 1$ 的 $4$ 组，加上 $r = 0$ 且 $p = q = 1$ 的 $1$ 组，共 $5$ 组，主析取范式含 $5$ 个极小项，选 C。

### 第11题

#### 题目

给定推理：① $\forall x(F(x) \to G(x))$（前提）；② $F(y) \to G(y)$（全称消去①）；③ $\exists xF(x)$（前提）；④ $F(y)$（存在消去③）；⑤ $G(y)$（由②④）；⑥ $\forall xG(x)$（全称推广⑤）。$\therefore \forall x(F(x) \to G(x)) \Rightarrow \forall xG(x)$。推理过程中错在（ ）。

A. ①→②
B. ②→③
C. ③→④
D. ④→⑤
E. ⑤→⑥

#### 答案与解析

**正确答案：C 错在③→④，存在消去须引入新个体**

存在消去规则要求引入此前未出现过的新个体常元，而④沿用了已在②中出现的 $y$，违反规则，故错在③→④，选 C。其余步骤均合规。

### 第12题

#### 题目

设 $S_1 = \{1,2,\cdots,8,9\}$，$S_2 = \{2,4,6,8\}$，$S_3 = \{1,3,5,7,9\}$，$S_4 = \{3,4,5\}$，$S_5 = \{3,5\}$。在条件 $X \subseteq S_1$ 且 $X \nsubseteq S_3$ 下，$X$ 与（ ）集合相等。

A. $X = S_2$ 或 $S_5$
B. $X = S_4$ 或 $S_5$
C. $X = S_1$，$S_2$ 或 $S_4$
D. $X$ 与 $S_1, \cdots, S_5$ 中任何集合都不等

#### 答案与解析

**正确答案：C $X$ 为 $S_1$、$S_2$、$S_4$ 之一**

条件要求 $X \subseteq \{1,\cdots,9\}$ 且 $X$ 不是奇数集 $S_3$ 的子集。$S_1$ 含偶数故非 $S_3$ 子集，符合；$S_2$ 为偶数集，符合；$S_3$ 是自身的子集，不合；$S_4$ 含 $4$ 故非 $S_3$ 子集，符合；$S_5 = \{3,5\} \subseteq S_3$，不合。故 $X$ 为 $S_1$、$S_2$ 或 $S_4$，选 C。

### 第13题

#### 题目

设 $R$ 和 $S$ 是 $P$ 上的关系，$P$ 是所有人的集合，$R = \{\langle x,y \rangle \mid x,y \in P \land x\text{是}y\text{的父亲}\}$，$S = \{\langle x,y \rangle \mid x,y \in P \land x\text{是}y\text{的母亲}\}$。则 $S^{-1} \circ R$ 表示关系（ ）。

A. $\{\langle x,y \rangle \mid x,y \in P \land x\text{是}y\text{的丈夫}\}$
B. $\{\langle x,y \rangle \mid x,y \in P \land x\text{是}y\text{的孙子或孙女}\}$
C. $\Phi$
D. $\{\langle x,y \rangle \mid x,y \in P \land x\text{是}y\text{的祖父或祖母}\}$

#### 答案与解析

**正确答案：A $x$ 是 $y$ 的丈夫**

$\langle x,y \rangle \in S^{-1} \circ R$ 当且仅当存在 $z$ 使 $\langle x,z \rangle \in R$ 且 $\langle z,y \rangle \in S^{-1}$，即 $x$ 是 $z$ 的父亲且 $y$ 是 $z$ 的母亲。同一孩子的父亲与母亲互为夫妻，故 $x$ 是 $y$ 的丈夫，选 A。

### 第14题

#### 题目

下面函数（ ）是单射而非满射（其中 $R$ 为实数集，$Z$ 为整数集，$R^+$，$Z^+$ 分别表示正实数与正整数集）。

A. $f: R \to R$，$f(x) = -x^2 + 2x - 1$
B. $f: Z^+ \to R$，$f(x) = \ln x$
C. $f: R \to Z$，$f(x) = [x]$，$[x]$ 表示不大于 $x$ 的最大整数
D. $f: R \to R$，$f(x) = 2x + 1$

#### 答案与解析

**正确答案：B 自然对数在正整数上单但不满**

A 项是开口向下的抛物线，既非单射也非满射。B 项：$\ln x$ 严格单调故单射；值域 $\{\ln 1, \ln 2, \cdots\}$ 不等于 $R$，故非满射。C 项取整函数多对一，非单射。D 项 $2x + 1$ 是双射。故选 B。

### 第15题

#### 题目

设 $S = \{1,2,3\}$，$R$ 为 $S$ 上的关系，其关系图为三个结点各带一个自环且无其他边[原卷附图：试卷三关系图]。则 $R$ 具有（ ）的性质。

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-03-02.webp)

A. 自反、对称、传递
B. 什么性质也没有
C. 反自反、反对称、传递
D. 自反、对称、反对称、传递

#### 答案与解析

**正确答案：D 四条性质同时成立**

关系图只有三个自环，故 $R = I_S$（恒等关系）。恒等关系自反；对称（每对都有逆对）；反对称（不同元之间无序偶）；传递（$I_S \circ I_S = I_S$）。四条性质齐备，选 D。

### 第16题

#### 题目

设 $S = \{\Phi, \{1\}, \{1,2\}\}$，则有（ ）$\subseteq S$。

A. $\{\{1,2\}\}$
B. $\{1,2\}$
C. $\{1\}$
D. $\{2\}$

#### 答案与解析

**正确答案：A $\{\{1,2\}\}$ 是 $S$ 的子集**

$X \subseteq S$ 要求 $X$ 的每个元素都是 $S$ 的元素。A 项：$\{1,2\} \in S$，故 $\{\{1,2\}\} \subseteq S$。B 项：$1 \notin S$（$S$ 的元素是 $\Phi$、$\{1\}$、$\{1,2\}$），故 $\{1,2\} \nsubseteq S$。C、D 项同理因 $1, 2$ 不是 $S$ 的元素而不成立。故选 A。

### 第17题

#### 题目

设 $A = \{1,2,3\}$，则 $A$ 上有（ ）个二元关系。

A. $2^3$
B. $3^2$
C. $2^{2^3}$
D. $2^{3^2}$

#### 答案与解析

**正确答案：D $2^{3^2}$ 个**

$A$ 上的二元关系是 $A \times A$ 的子集，$|A \times A| = 9$，子集数为 $2^9 = 2^{3^2}$，选 D。

### 第18题

#### 题目

全体小项合取式为（ ）。

A. 可满足式
B. 矛盾式
C. 永真式
D. A，B，C 都有可能

#### 答案与解析

**正确答案：B 矛盾式**

任意一组赋值下恰有一个小项为真、其余小项为假，故全体小项的合取在任何赋值下恒为假，是矛盾式，选 B。（全体小项的析取才是永真式。）

## 题组三：用CP规则证明（共2题）

### 第19题

#### 题目

用 CP 规则证明：$A \lor B \to C \land D$，$D \lor E \to F \Rightarrow A \to F$。（8分）

#### 答案与解析

**正确答案：以 $A$ 为附加前提演绎出 $F$，再用 CP 规则得到结论，证明如下**

① $A$（附加前提）；② $A \lor B$（由①附加）；③ $A \lor B \to C \land D$（前提）；④ $C \land D$（由②③分离）；⑤ $D$（由④化简）；⑥ $D \lor E$（由⑤附加）；⑦ $D \lor E \to F$（前提）；⑧ $F$（由⑥⑦分离）；⑨ $A \to F$（CP 规则）。

### 第20题

#### 题目

用 CP 规则证明：$\forall x(P(x) \lor Q(x)) \Rightarrow \forall xP(x) \lor \exists xQ(x)$。（8分）

#### 答案与解析

**正确答案：$\forall xP(x) \lor \exists xQ(x)$ 等价于 $\lnot\forall xP(x) \to \exists xQ(x)$，以后者为目标用 CP 规则证明如下**

① $\lnot\forall xP(x)$（附加前提）；② $\exists x\lnot P(x)$（由①量词转换）；③ $\lnot P(a)$（由②存在消去）；④ $\forall x(P(x) \lor Q(x))$（前提）；⑤ $P(a) \lor Q(a)$（由④全称消去）；⑥ $Q(a)$（由③⑤析取三段论）；⑦ $\exists xQ(x)$（由⑥存在推广）；⑧ $\lnot\forall xP(x) \to \exists xQ(x)$（CP 规则），即 $\forall xP(x) \lor \exists xQ(x)$。

## 题组四：等价关系与商集（共2题）

### 第21题

#### 题目

集合 $X = \{\langle 1,2 \rangle, \langle 3,4 \rangle, \langle 5,6 \rangle, \cdots\}$，$R = \{\langle\langle x_1,y_1 \rangle, \langle x_2,y_2 \rangle\rangle \mid x_1 + y_2 = x_2 + y_1\}$。证明 $R$ 是 $X$ 上的等价关系。（10分）

#### 答案与解析

**正确答案：验证自反、对称、传递三条性质，证明如下**

自反性：任取 $\langle x,y \rangle \in X$，$x + y = x + y$ 恒成立，故 $\langle\langle x,y \rangle, \langle x,y \rangle\rangle \in R$。对称性：若 $\langle\langle x_1,y_1 \rangle, \langle x_2,y_2 \rangle\rangle \in R$，即 $x_1 + y_2 = x_2 + y_1$，等式对称即得 $\langle\langle x_2,y_2 \rangle, \langle x_1,y_1 \rangle\rangle \in R$。传递性：若 $x_1 + y_2 = x_2 + y_1$ 且 $x_2 + y_3 = x_3 + y_2$，两式相加约去 $x_2 + y_2$ 得 $x_1 + y_3 = x_3 + y_1$，故传递。故 $R$ 是等价关系。

### 第22题

#### 题目

承上题，求出 $X$ 关于 $R$ 的商集。（4分）

#### 答案与解析

**正确答案：$X/R = \{[\langle 1,2 \rangle]_R\}$**

条件 $x_1 + y_2 = x_2 + y_1$ 即 $x_1 - y_1 = x_2 - y_2$，等价类由差值决定。$X$ 中每个序偶 $\langle 2k-1, 2k \rangle$ 的差值都是 $-1$，故全体元素同属一类，商集为单元素集 $\{[\langle 1,2 \rangle]_R\}$。

## 题组五：关系矩阵与闭包（共2题）

### 第23题

#### 题目

设集合 $A = \{a,b,c,d\}$ 上关系 $R = \{\langle a,b \rangle, \langle b,a \rangle, \langle b,c \rangle, \langle c,d \rangle\}$。写出 $R$ 的关系矩阵和关系图。（4分）

#### 答案与解析

**正确答案：$M_R = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}$；关系图为 $4$ 结点带边 $a \to b$，$b \to a$，$b \to c$，$c \to d$**

按 $a, b, c, d$ 的行列次序，$\langle a,b \rangle$ 对应第 $1$ 行第 $2$ 列为 $1$，$\langle b,a \rangle$ 对应第 $2$ 行第 $1$ 列为 $1$，$\langle b,c \rangle$ 对应第 $2$ 行第 $3$ 列为 $1$，$\langle c,d \rangle$ 对应第 $3$ 行第 $4$ 列为 $1$，其余为 $0$。关系图即以此 $4$ 条有向边连接 $4$ 结点。

### 第24题

#### 题目

承上题，用矩阵运算求出 $R$ 的传递闭包。（6分）

#### 答案与解析

**正确答案：$t(R) = \{\langle a,a \rangle, \langle a,b \rangle, \langle a,c \rangle, \langle a,d \rangle, \langle b,a \rangle, \langle b,b \rangle, \langle b,c \rangle, \langle b,d \rangle, \langle c,d \rangle\}$**

$M_{R^2} = \begin{pmatrix} 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}$，$M_{R^3} = \begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}$，$M_{R^4} = M_{R^2}$（且 $M_{R^5} = M_{R^3}$，周期循环）。$M_{t(R)} = M_R + M_{R^2} + M_{R^3} + M_{R^4} = \begin{pmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}$，对应 $9$ 个序偶如答案所示（其中 $\langle a,d \rangle$ 来自通路 $a \to b \to c \to d$）。

## 题组六：函数证明（共2题）

### 第25题

#### 题目

设 $f$ 和 $g$ 是函数，证明 $f \cap g$ 也是函数。（10分）

#### 答案与解析

**正确答案：$f \cap g$ 中同一首元只能对应同一像，满足函数定义，证明如下**

$f \cap g = \{\langle x,y \rangle \mid x \in \mathrm{dom}f \land x \in \mathrm{dom}g \land y = f(x) \land y = g(x)\}$。令 $h = f \cap g$，则 $\mathrm{dom}h = \{x \mid x \in \mathrm{dom}f \cap \mathrm{dom}g, f(x) = g(x)\}$。任取 $x \in \mathrm{dom}h$，若 $y_1 = h(x)$ 且 $y_2 = h(x)$，则 $y_1 = f(x) = y_2$（因 $f$ 是函数），故像唯一，$h$ 是函数。

### 第26题

#### 题目

设函数 $g: S \to T$，$f: T \to S$，证明 $f: T \to S$ 有一左逆函数当且仅当 $f$ 是入射函数。（10分）

#### 答案与解析

**正确答案：左逆存在蕴含单射；单射时按像集构造左逆，证明如下**

必要性：若 $f$ 有左逆 $g$，则 $\forall t \in T$ 有 $g \circ f(t) = t$。$g \circ f$ 是入射，故 $f$ 是入射（若 $f(t_1) = f(t_2)$ 则作用 $g$ 得 $t_1 = t_2$）。充分性：设 $f$ 入射，定义 $g: S \to T$ 如下：对 $s \in f(T)$，由入射有唯一 $t$ 使 $f(t) = s$，令 $g(s) = t$；对 $s \notin f(T)$，令 $g(s) = c$（$T$ 中固定元）。则 $g$ 是函数且 $\forall t \in T$ 有 $g \circ f(t) = g(s) = t$（其中 $s = f(t)$），故 $g$ 是 $f$ 的左逆函数。
