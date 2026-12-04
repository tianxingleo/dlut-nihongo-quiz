# set-15

> 来源：`习题集15套（包含离散数学1和2）.pdf`（试卷十五，共5页，19题）

## 题组一：填空题（共7题）

### 第1题

#### 题目

如果有限集合 $A$ 有 $n$ 个元素，则 $|2^A| =$＿＿＿。

#### 答案与解析

**正确答案：$2^n$**

$A$ 的幂集 $2^A$ 有 $2^{|A|} = 2^n$ 个元素。

### 第2题

#### 题目

某集合有 $101$ 个元素，则有＿＿＿个子集的元素为奇数。

#### 答案与解析

**正确答案：$2^{100}$**

$101$ 元集合的子集总数 $2^{101}$ 中，奇数元子集与偶数元子集各占一半（固定一元取舍配对），故奇数元子集 $2^{101}/2 = 2^{100}$ 个。

### 第3题

#### 题目

设 $S = \{a_1, a_2, \cdots, a_8\}$，$B_i$ 是 $S$ 的子集，由 $B_{17}$ 表达的子集为＿＿＿，子集 $\{a_2, a_6, a_7\}$ 规定为＿＿＿。

#### 答案与解析

**正确答案：$B_{17} = \{a_4, a_8\}$；$\{a_2, a_6, a_7\}$ 规定为 $B_{01000110}$（即 $B_{70}$）**

下标二进制 $8$ 位对应 $a_1 \sim a_8$：$17 = 00010001_2$，第 $4$、$8$ 位为 $1$，故 $B_{17} = \{a_4, a_8\}$。$\{a_2, a_6, a_7\}$ 的特征串为 $01000110_2 = 70$，故记作 $B_{70}$。

### 第4题

#### 题目

由 $A_1, A_2, \cdots, A_n$ 生成的最小集的形式为＿＿＿，它们的并为＿＿＿集，它们的交为＿＿＿集。

#### 答案与解析

**正确答案：最小集形如 $\hat{A_1} \cap \hat{A_2} \cap \cdots \cap \hat{A_n}$（其中 $\hat{A_i} = A_i$ 或 $\bar{A_i}$）；并为全集；交为 $\Phi$**

极小集（最小集）是每个 $A_i$ 取自身或补集后的交。全体极小项之并不重不漏地覆盖全集；不同极小项两两不交，故全体之交为空集。

### 第5题

#### 题目

某人有三个儿子，组成集合 $A = \{S_1, S_2, S_3\}$，在 $A$ 上的兄弟关系具有＿＿＿性质。

#### 答案与解析

**正确答案：反自反性、对称性、传递性**

兄弟关系：自己不是自己的兄弟（反自反）；若甲是乙的兄弟则乙是甲的兄弟（对称）；兄弟的兄弟仍是兄弟（传递，同一家庭内）。

### 第6题

#### 题目

每一个良序集必为全序集，而＿＿＿全序集必为良序集。

#### 答案与解析

**正确答案：有限**

良序集的任两个元素可比（取二元子集的最小元比较），故必为全序集。反之，有限全序集的任一非空子集有限，从中必能挑出最小元，故必为良序集（无限全序集未必良序，如整数集无最小元）。

### 第7题

#### 题目

若 $f: A \to B$ 是函数，则当 $f$ 是 $A \to B$ 的＿＿＿，$f^c: B \to A$ 是 $f$ 的逆函数。

#### 答案与解析

**正确答案：双射**

函数有逆函数当且仅当它是双射（既单又满），此时逆对应 $f^c: B \to A$ 也是函数。

## 题组二：选择题（共5题）

### 第8题

#### 题目

集合 $B = \{\Phi, \{\Phi\}, \{\Phi, \{\Phi\}\}\}$ 的幂集为（ ）。

A. $\{\{\Phi\}, \{\{\Phi\}, \Phi\}, \Phi\}$
B. $\{\Phi, \{\Phi\}, \{\{\Phi\}\}, \{\{\Phi, \{\Phi\}\}\}, \{\Phi, \{\Phi\}\}, \{\Phi, \{\Phi, \{\Phi\}\}\}, \{\{\Phi\}, \{\Phi, \{\Phi\}\}\}, B\}$
C. $\{\Phi, \{\Phi\}, \{\{\Phi\}\}, \{\Phi, \{\Phi\}\}, \{\Phi, \{\Phi\}\}, \{\Phi, \{\Phi, \{\Phi\}\}\}, \{\{\Phi\}, \{\Phi, \{\Phi\}\}\}, B\}$
D. $\{\{\Phi\}, \{\Phi, \{\Phi\}\}, \{\Phi, \{\Phi, \{\Phi\}\}\}, \{\{\Phi\}, \{\Phi, \{\Phi\}\}\}, \Phi, B\}$

#### 答案与解析

**正确答案：B 所列 $8$ 个子集恰为 $B$ 的全部子集**

$B$ 有 $3$ 个元素（$\Phi$、$\{\Phi\}$、$\{\Phi, \{\Phi\}\}$），幂集 $8$ 个子集：$\Phi$；三个单元素集 $\{\Phi\}$、$\{\{\Phi\}\}$、$\{\{\Phi, \{\Phi\}\}\}$；三个二元集 $\{\Phi, \{\Phi\}\}$、$\{\Phi, \{\Phi, \{\Phi\}\}\}$、$\{\{\Phi\}, \{\Phi, \{\Phi\}\}\}$；全集 $B$。B 项 exactly 这 $8$ 个。A 项仅 $3$ 个。C 项 $\{\Phi, \{\Phi\}\}$ 重复且缺 $\{\{\Phi, \{\Phi\}\}\}$。D 项仅 $6$ 个。故选 B。

### 第9题

#### 题目

下列结果正确的是（多选）（ ）。

A. $(A \cup B) - A = B$
B. $(A \cap B) - A = \Phi$
C. $(A - B) \cup B = A$
D. $\Phi \cup \{\Phi\} = \Phi$
E. $\Phi \cap \{\Phi\} = \Phi$
F. $A \oplus A = A$

#### 答案与解析

**正确答案：BE B、E 恒成立，其余皆有反例**

A 项：$(A \cup B) - A = B - A$，一般不等于 $B$（如 $B \subset A$ 时左边为 $\Phi$）。B 项：$A \cap B \subseteq A$，减去 $A$ 得 $\Phi$，正确。C 项：$(A - B) \cup B$ 含 $B - A$ 的部分，一般大于 $A$（如 $A = \{2\}$，$B = \{1\}$ 得 $\{1,2\} \ne A$）。D 项：$\Phi \cup \{\Phi\} = \{\Phi\} \ne \Phi$。E 项：$\Phi$ 与任何集交为 $\Phi$，正确。F 项：$A \oplus A = \Phi \ne A$（$A$ 非空时）。故选 B、E。

### 第10题

#### 题目

集合 $A \cup \bar{B}$ 的最小集范式为（ ）（由 $A$、$B$、$C$ 生成）。

A. $(A \cap B \cap C) \cup (A \cap B \cap \bar{C}) \cup (A \cap \bar{B} \cap C) \cup (A \cap \bar{B} \cap \bar{C}) \cup (\bar{A} \cap \bar{B} \cap C) \cup (\bar{A} \cap \bar{B} \cap \bar{C})$
B. $(A \cap B) \cup (A \cap \bar{B}) \cup (\bar{A} \cap \bar{B})$
C. $(\bar{A} \cup \bar{B} \cup \bar{C}) \cap (\bar{A} \cup \bar{B} \cup C) \cap (\bar{A} \cup B \cup \bar{C}) \cap (\bar{A} \cup B \cup C) \cap (A \cup B \cup \bar{C}) \cap (A \cup B \cup C)$
D. $(\bar{A} \cup \bar{B}) \cap (\bar{A} \cup B) \cap (A \cup B)$

#### 答案与解析

**正确答案：A $A \cup \bar{B}$ 为真的 $6$ 个极小项之析取**

$A \cup \bar{B}$ 为真当且仅当 $A = 1$ 或 $B = 0$，对应极小项 $111, 110, 101, 100, 001, 000$ 共 $6$ 个，A 项 exactly 这 $6$ 个极小项之析取。B 项只用两变元且缺项。C、D 是合取式（极大项之合取），不是最小集（析取）范式。故选 A。

### 第11题

#### 题目

在（ ）下有 $A \times B \subseteq A$。

A. $A = B$
B. $B \subseteq A$
C. $A \subseteq B$
D. $A = \Phi$ 或 $B = \Phi$

#### 答案与解析

**正确答案：D 任一为空集时笛卡尔积为空集，自然被包含**

$A = \Phi$ 或 $B = \Phi$ 时 $A \times B = \Phi \subseteq A$，成立。A 项 $A = B$ 时 $A \times A \subseteq A$ 一般不成立（如 $A = \{1,2\}$，$\langle 1,1 \rangle \notin A$）。B、C 项的包含关系不能把序偶压回集合。故选 D。

### 第12题

#### 题目

下列二元关系中是函数的有（ ）。

A. $R = \{\langle x,y \rangle \mid x \in N \land y \in N \land x + y < 10\}$
B. $R = \{\langle x,y \rangle \mid x \in R \land y \in R \land y = x^2\}$
C. $R = \{\langle x,y \rangle \mid x \in R \land y \in R \land x = y^2\}$

#### 答案与解析

**正确答案：B 只有 $y = x^2$ 对每个 $x$ 有唯一像**

A 项：如 $x = 1$ 可对应 $y = 1, 2, \cdots$ 多个值，且 $x \ge 10$ 时无对应，非函数。B 项：每实数 $x$ 有唯一 $y = x^2$，是函数。C 项：如 $x = 4$ 对应 $y = 2$ 与 $y = -2$，非函数。故选 B。

## 题组三：Warshall算法（共1题）

### 第13题

#### 题目

用 Warshall 算法，对集合 $A = \{1,2,3,4,5\}$ 上二元关系 $R = \{\langle 1,1 \rangle, \langle 1,2 \rangle, \langle 2,4 \rangle, \langle 3,5 \rangle, \langle 4,2 \rangle\}$ 求 $t(R)$。（15分）

#### 答案与解析

**正确答案：$t(R) = \{\langle 1,1 \rangle, \langle 1,2 \rangle, \langle 1,4 \rangle, \langle 2,2 \rangle, \langle 2,4 \rangle, \langle 3,5 \rangle, \langle 4,2 \rangle, \langle 4,4 \rangle\}$，迭代如下**

关系矩阵 $M_R = \begin{pmatrix} 1 & 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix}$。$i = 1$ 时 $M_R[1,1] = 1$，经 $1$ 中转无新增。$i = 2$ 时 $M[1,2] = M[4,2] = 1$，第 $1, 4$ 行或上第 $2$ 行，新增 $\langle 1,4 \rangle$（$1 \to 2 \to 4$）与 $\langle 4,4 \rangle$（$4 \to 2 \to 4$）。$i = 3$ 时第 $3$ 列全 $0$，无新增。$i = 4$ 时 $M[1,4] = M[2,4] = M[4,4] = 1$，第 $1, 2, 4$ 行或上第 $4$ 行，新增 $\langle 2,2 \rangle$（$2 \to 4 \to 2$）。$i = 5$ 时 $M[3,5] = 1$ 但第 $5$ 行全 $0$，无新增。最终得 $8$ 个序偶如答案所示。

## 题组四：等价关系（共1题）

### 第14题

#### 题目

集合 $C^* = \{a + bi \mid i^2 = -1, a, b \text{是任意实数}, a \ne 0\}$，$C^*$ 上定义关系 $R = \{\langle a+bi, c+di \rangle \mid ac > 0\}$，则 $R$ 是 $C^*$ 上的一个等价关系，并给出 $R$ 等价类的几何说明。（15分）

#### 答案与解析

**正确答案：验证自反、对称、传递；两等价类为左右开半平面，证明如下**

自反性：$\forall a+bi \in C^*$（$a \ne 0$），$aa = a^2 > 0$，故 $\langle a+bi, a+bi \rangle \in R$。对称性：$\langle a+bi, c+di \rangle \in R$ 即 $ac > 0$，则 $ca > 0$，故 $\langle c+di, a+bi \rangle \in R$。传递性：$ac > 0$ 且 $ce > 0$ 时 $acce > 0$，即 $(ac)(ce) = ae \cdot c^2 > 0$，因 $c^2 > 0$ 得 $ae > 0$，故传递。故 $R$ 是等价关系。$R$ 的两等价类：$\pi_1 = \{z \mid z = a+bi, a > 0\}$（右半平面），$\pi_2 = \{z \mid z = a+bi, a < 0\}$（左半平面）。

## 题组五：计算题（共3题）

### 第15题

#### 题目

设 $A = \{1,2,3,4\}$，$S = \{\{1\}, \{2,3\}, \{4\}\}$ 为 $A$ 的一个分划，求由 $S$ 导出的等价关系。（4分）

#### 答案与解析

**正确答案：$R = \{\langle 1,1 \rangle, \langle 2,2 \rangle, \langle 2,3 \rangle, \langle 3,2 \rangle, \langle 3,3 \rangle, \langle 4,4 \rangle\}$**

分划的每一块内部两两相关：$\{1\}$ 给出 $\langle 1,1 \rangle$；$\{2,3\}$ 给出 $\langle 2,2 \rangle, \langle 2,3 \rangle, \langle 3,2 \rangle, \langle 3,3 \rangle$；$\{4\}$ 给出 $\langle 4,4 \rangle$。不同块之间无关。

### 第16题

#### 题目

设 $Z$ 为整数集，关系 $R = \{\langle a,b \rangle \mid a, b \in Z \land a \equiv b \pmod k\}$ 为 $Z$ 上等价关系，求 $R$ 的模 $K$ 等价关系的商集 $Z/R$，并指出 $R$ 的秩。（5分）

#### 答案与解析

**正确答案：$Z/R = \{[0], [1], \cdots, [k-1]\}$；$R$ 的秩为 $k$**

模 $k$ 同余按余数 $0, 1, \cdots, k-1$ 分为 $k$ 个等价类，商集 $Z/R = \{[0], [1], \cdots, [k-1]\}$，故 $R$ 的秩（等价类个数）为 $k$。

### 第17题

#### 题目

设 $A = \{1,2,3,4,5\}$，$A$ 上的偏序关系的 Hass 图为：$1$ 在顶，$2, 3$ 在中层，$4$ 在 $2, 3$ 之下，$5$ 在 $3$ 之下（即 $4 < 2 < 1$，$4 < 3 < 1$，$5 < 3 < 1$）[原卷附图：试卷十五哈斯图]。求 $A$ 的子集 $\{3,4,5\}$ 和 $\{1,2,3\}$ 的上界，下界，上确界和下确界。（6分）

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-15-01.webp)

#### 答案与解析

**正确答案：$\{3,4,5\}$：上界 $1, 3$，上确界 $3$，下界无，下确界无；$\{1,2,3\}$：上界 $1$，上确界 $1$，下界 $4$，下确界 $4$**

偏序为 $4 < 2$，$4 < 3$，$5 < 3$，$2 < 1$，$3 < 1$（$4 \parallel 5$，$2 \parallel 3$，$2 \parallel 5$）。$\{3,4,5\}$：$\ge 3,4,5$ 的是 $1$（$1 > 3,4,5$）与 $3$（$3 \ge 3,4,5$），故上界 $1, 3$，最小的是 $3$（上确界）；$\le 3,4,5$ 的须同时 $\le 4$ 且 $\le 5$，但 $4 \parallel 5$，$2 \nleq 4$，故无下界、无下确界。$\{1,2,3\}$：上界须 $\ge 1$，只有 $1$，上确界 $1$；下界须 $\le 1,2,3$，$4$ 满足（$4 < 1,2,3$）且是唯一极大的，故下界与下确界都是 $4$。

## 题组六：证明题（共2题）

### 第18题

#### 题目

假定 $f: A \to B$，$g: B \to C$，且 $g \circ f$ 是一个满射，$g$ 是个入射，则 $f$ 是满射。（10分）

#### 答案与解析

**正确答案：任取 $b \in B$，令 $c = g(b)$，由 $g \circ f$ 满射得 $a$ 使 $g(f(a)) = g(b)$，再由 $g$ 单射得 $f(a) = b$，证明如下**

$\forall b \in B$，$g(b) = c \in C$（$c$ 唯一）。由 $g \circ f$ 满射，对 $c$ 有 $a \in A$ 使 $(g \circ f)(a) = c$，即 $g(f(a)) = c = g(b)$。由 $g$ 入射得 $f(a) = b$。故 $\forall b \in B$ 均有 $a \in A$ 使 $f(a) = b$，$f$ 是满射。

### 第19题

#### 题目

设 $f$，$g$ 是 $A$ 到 $B$ 的函数，$f \subseteq g$ 且 $\mathrm{dom}g \subseteq \mathrm{dom}f$，证明 $f = g$。（10分）

#### 答案与解析

**正确答案：证 $g \subseteq f$ 即得互含相等，证明如下**

$\forall \langle x,y \rangle \in g$，有 $x \in \mathrm{dom}g$ 且 $y \in \mathrm{range}g$，由 $\mathrm{dom}g \subseteq \mathrm{dom}f$ 得 $x \in \mathrm{dom}f$，故有唯一的 $y'$ 使 $\langle x,y' \rangle \in f$。而 $f \subseteq g$ 蕴涵 $\langle x,y' \rangle \in g$，由 $g$ 是函数得 $y' = y$。于是 $\langle x,y \rangle \in f$，即 $g \subseteq f$。与 $f \subseteq g$ 合得 $f = g$。
