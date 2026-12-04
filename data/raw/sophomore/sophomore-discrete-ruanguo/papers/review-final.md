# review-final

> 来源：`local:软国 大二课合集/ISE/离散数学/Review-final.pdf`（共123页，47题；有解例题照录、无解例题独立求解；与两份真题重复的内容已去重）

## 题组一：逻辑——命题逻辑与谓词逻辑（共9题）

### 第1题

#### 题目

Translate the following sentence into propositional logic: "You can access the Internet from campus only if you are a computer science major or you are not a freshman."

#### 答案与解析

**正确答案：$p \to (q \lor \lnot r)$，其中 $p$ 表示"你能在校园网上网"，$q$ 表示"你是计算机专业"，$r$ 表示"你是新生"**

"only if" 连接的是条件 $p \to q$（$p$ 仅当 $q$）。"你是计算机专业或你不是新生"即 $q \lor \lnot r$，故整句为 $p \to (q \lor \lnot r)$。

### 第2题

#### 题目

Use a truth table to verify that $\lnot p \lor q$ is logically equivalent to $p \to q$.

#### 答案与解析

**正确答案：两公式在四组赋值下真值完全相同，故等价**

| $p$ | $q$ | $\lnot p$ | $\lnot p \lor q$ | $p \to q$ |
|---|---|---|---|---|
| T | T | F | T | T |
| T | F | F | F | F |
| F | T | T | T | T |
| F | F | T | T | T |

$\lnot p \lor q$ 与 $p \to q$ 的真值列逐行一致，因此两复合命题逻辑等价。

### 第3题

#### 题目

Show that $\lnot(p \lor (\lnot p \land q))$ is logically equivalent to $\lnot p \land \lnot q$.

#### 答案与解析

**正确答案：用等价律逐步化简得 $\lnot p \land \lnot q$，证明如下**

$\lnot(p \lor (\lnot p \land q)) \Leftrightarrow \lnot p \land \lnot(\lnot p \land q)$（第二德摩根律）$\Leftrightarrow \lnot p \land [\lnot(\lnot p) \lor \lnot q]$（第一德摩根律）$\Leftrightarrow \lnot p \land (p \lor \lnot q)$（双重否定律）$\Leftrightarrow (\lnot p \land p) \lor (\lnot p \land \lnot q)$（第二分配律）$\Leftrightarrow F \lor (\lnot p \land \lnot q)$（因 $\lnot p \land p \Leftrightarrow F$）$\Leftrightarrow (\lnot p \land \lnot q) \lor F$（析取交换律）$\Leftrightarrow \lnot p \land \lnot q$（同一律）。

### 第4题

#### 题目

Find the principal conjunctive normal form (PCNF) and principal disjunctive normal form (PDNF) of $(p \to \lnot q) \to \lnot r$.

#### 答案与解析

**正确答案：主合取范式为 $\Pi(1,3,5)$，主析取范式为 $\Sigma(0,2,4,6,7)$**

先化简：$(p \to \lnot q) \to \lnot r \Leftrightarrow \lnot(\lnot p \lor \lnot q) \lor \lnot r \Leftrightarrow (p \land q) \lor \lnot r \Leftrightarrow (p \lor \lnot r) \land (q \lor \lnot r)$。再补足变元得主合取范式 $(p \lor q \lor \lnot r) \land (p \lor \lnot q \lor \lnot r) \land (\lnot p \lor q \lor \lnot r) = M_1 \land M_3 \land M_5 = \Pi(1,3,5)$，对应主析取范式为 $\Sigma(0,2,4,6,7)$。

### 第5题

#### 题目

Let CNF of $A$ be $(P \lor Q \lor \lnot R) \land (P \lor \lnot Q \lor \lnot R)$. Find the DNF (主析取范式) of $A$.

#### 答案与解析

**正确答案：$\Sigma(0,2,4,5,6,7) = (\lnot P \land \lnot Q \land \lnot R) \lor (\lnot P \land Q \land \lnot R) \lor (P \land \lnot Q \land \lnot R) \lor (P \land \lnot Q \land R) \lor (P \land Q \land \lnot R) \lor (P \land Q \land R)$**

已知合取范式为 $M_1 \land M_3$（$P \lor Q \lor \lnot R = M_1$，$P \lor \lnot Q \lor \lnot R = M_3$）。主合取范式取极大项 $1, 3$，则主析取范式取其余极小项 $0, 2, 4, 5, 6, 7$，展开即得答案。

### 第6题

#### 题目

What do the following statements mean for the domain of real numbers? (1) $\forall x < 0, x^2 > 0$; (2) $\forall y \ne 0, y^3 \ne 0$; (3) $\exists z > 0, z^2 = 2$.

#### 答案与解析

**正确答案：(1) $\forall x(x < 0 \to x^2 > 0)$；(2) $\forall y(y \ne 0 \to y^3 \ne 0)$；(3) $\exists z(z > 0 \land z^2 = 2)$**

受限论域的改写规则：全称量词后接条件（$\to$），存在量词后接合取（$\land$）。(1) 表示"一切负实数的平方都大于 0"；(2) 表示"一切非零实数的立方都不为 0"；(3) 表示"存在正实数 $z$ 使 $z^2 = 2$"。

### 第7题

#### 题目

Express "Every real number has an inverse" using nested quantifiers, where the domains of $x$ and $y$ are the real numbers.

#### 答案与解析

**正确答案：$\forall x\exists y(x + y = 0)$**

"每个实数都有加法逆元"即：对一切实数 $x$，存在实数 $y$ 使 $x + y = 0$。该式可看作 $\forall x Q(x)$，其中 $Q(x)$ 为 $\exists y P(x, y)$，$P(x, y)$ 为 $x + y = 0$。

### 第8题

#### 题目

Translate the statement $\forall x(C(x) \lor \exists y(C(y) \land F(x, y)))$ into English, where $C(x)$ is "$x$ has a computer", $F(x, y)$ is "$x$ and $y$ are friends", and the domain for both $x$ and $y$ consists of all students in your school.

#### 答案与解析

**正确答案：你们学校每个学生都有电脑，或者有一个有电脑的朋友**

$\forall x$ 断言对本校每个学生 $x$：$C(x)$（$x$ 有电脑）成立，或者 $\exists y(C(y) \land F(x, y))$（存在一个朋友 $y$ 有电脑）成立。合起来即每个学生自己有电脑或有朋友有电脑。

### 第9题

#### 题目

Translate the statement $\exists x\forall y\forall z((F(x, y) \land F(x, z) \land (y \ne z)) \to \lnot F(y, z))$ into English, where $F(x, y)$ is "$x$ and $y$ are friends" and the domain consists of all students in your school.

#### 答案与解析

**正确答案：存在一个学生，他的朋友之间互不是朋友**

$\exists x$ 断言存在学生 $x$，使得对任意两个不同的朋友 $y, z$（$F(x,y) \land F(x,z) \land y \ne z$），$y$ 与 $z$ 之间没有朋友关系（$\lnot F(y, z)$），即 $x$ 的朋友们两两互不为朋友。

## 题组二：集合与函数（共10题）

### 第10题

#### 题目

Compute the cardinality of each of the following sets: (1) $\{1, -13, 4, -13, 1\}$; (2) $\{3, \{1,2,3,4\}, \emptyset\}$; (3) $\{\}$; (4) $\{\{\}, \{\{\}\}, \{\{\{\}\}\}\}$.

#### 答案与解析

**正确答案：(1) 3；(2) 3；(3) 0；(4) 3**

(1) 去重得 $\{1, -13, 4\}$，基数 3。(2) 三个元素 $3$、$\{1,2,3,4\}$、$\emptyset$ 互不相同，基数 3。(3) 空集基数为 0。(4) 三个元素为 $\emptyset$、$\{\emptyset\}$、$\{\{\emptyset\}\}$，互不相同，基数 3。技巧：去重后数顶层逗号数加 1（空集除外）。

### 第11题

#### 题目

Let $A = \{1, 2\}$, $B = \{3, 4\}$, $C = \{5, 6, 7\}$. (1) List all elements of $A \times B \times C$. (2) What does $\emptyset \times S$ equal?

#### 答案与解析

**正确答案：(1) $\{(1,3,5),(1,3,6),(1,3,7),(1,4,5),(1,4,6),(1,4,7),(2,3,5),(2,3,6),(2,3,7),(2,4,5),(2,4,6),(2,4,7)\}$；(2) $\emptyset \times S = \emptyset$**

(1) 三元组总数为 $|A| \cdot |B| \cdot |C| = 2 \times 2 \times 3 = 12$，枚举如答案。(2) 由基数公式 $|\emptyset \times S| = |\emptyset| \cdot |S| = 0$，故 $\emptyset \times S = \emptyset$。

### 第12题

#### 题目

Let $A = \{a, b\}$, $B = \{b, c, d\}$. Compute (1) $A \cup B$; (2) $A \cap B$; (3) $A - B$; (4) $A \oplus B$.

#### 答案与解析

**正确答案：(1) $\{a, b, c, d\}$；(2) $\{b\}$；(3) $\{a\}$；(4) $\{a, c, d\}$**

(1) 并集取至少属于一方的元素。(2) 交集取同时属于两方的元素。(3) 差集取属于 $A$ 但不属于 $B$ 的元素，即 $A \cap B^c$。(4) 对称差取恰属于一方的元素：$(A - B) \cup (B - A) = (A \cup B) - (A \cap B) = \{a, c, d\}$。

### 第13题

#### 题目

Prove that $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$.

#### 答案与解析

**正确答案：用元素法（逻辑等价）证明，过程如下**

任取 $x$：$x \in A \cup (B \cap C) \Leftrightarrow x \in A \lor x \in (B \cap C) \Leftrightarrow x \in A \lor (x \in B \land x \in C) \Leftrightarrow (x \in A \lor x \in B) \land (x \in A \lor x \in C)$（命题逻辑分配律）$\Leftrightarrow x \in (A \cup B) \land x \in (A \cup C) \Leftrightarrow x \in (A \cup B) \cap (A \cup C)$。两集合元素完全相同，故相等。

### 第14题

#### 题目

Function $f: R \to R$, $f(x) = x^2$. Is $f$ one-to-one (injective)? Prove your answer.

#### 答案与解析

**正确答案：不是单射；反例：$f(3) = f(-3) = 9$ 但 $3 \ne -3$**

单射要求 $f(x) = f(y) \to x = y$。此处 $3 \ne -3$ 却有 $f(3) = f(-3)$，用反例推翻了单射性。

### 第15题

#### 题目

Let $f(x) = 7x - 4$, $g(x) = 3x$, $f: R \to R$, $g: R \to R$. Compute (1) $(f \circ g)(5)$; (2) $(f \circ g)(x)$.

#### 答案与解析

**正确答案：(1) 101；(2) $21x - 4$**

复合 $(f \circ g)(a) = f(g(a))$ 先作用 $g$ 再作用 $f$。(1) $(f \circ g)(5) = f(g(5)) = f(15) = 7 \times 15 - 4 = 101$。(2) $(f \circ g)(x) = f(3x) = 21x - 4$。

### 第16题

#### 题目

Prove that if $f \circ g$ is injective, then $g$ is injective.

#### 答案与解析

**正确答案：用反证法证明，过程如下**

假设 $g$ 不是单射，则存在 $a \ne b$ 使 $g(a) = g(b)$，于是 $(f \circ g)(a) = (f \circ g)(b)$。但 $f \circ g$ 是单射且 $a \ne b$，应有 $(f \circ g)(a) \ne (f \circ g)(b)$，矛盾。故 $g$ 必为单射。

### 第17题

#### 题目

If $f \circ g$ is surjective, is $f$ surjective? Prove your answer.

#### 答案与解析

**正确答案：是，$f$ 必为满射；证明如下**

设 $g: A \to B$，$f: B \to C$ 使 $f \circ g$ 满。任取 $c \in C$，由 $f \circ g$ 满知存在 $a \in A$ 使 $f(g(a)) = c$。令 $b = g(a) \in B$，则 $f(b) = c$。故 $C$ 中每元都有 $B$ 中原像，$f$ 满。

### 第18题

#### 题目

Compute the following modulus (模运算) values: (1) $13 \bmod 3$; (2) $234 \bmod 19$; (3) $2002 \bmod 111$.

#### 答案与解析

**正确答案：(1) 1；(2) 6；(3) 4**

$r = x \bmod y$ 是 $x$ 除以 $y$ 的余数。(1) $13 = 3 \times 4 + 1$，余 1。(2) $234 = 19 \times 12 + 6$，余 6。(3) $2002 = 111 \times 18 + 4$，余 4。

### 第19题

#### 题目

Let $A = \{1, 2, 3\}$ and $B = \{a, b, c\}$. List all elements of $A \times B$.

#### 答案与解析

**正确答案：$\{(1,a),(1,b),(1,c),(2,a),(2,b),(2,c),(3,a),(3,b),(3,c)\}$**

笛卡尔积 $A \times B$ 是第一分量取自 $A$、第二分量取自 $B$ 的全部有序对，共 $3 \times 3 = 9$ 个，列表如答案。也可用 3 行 3 列的表格表示。

## 题组三：关系（共20题）

### 第20题

#### 题目

Let $X = \{2, 3, 4, 5\}$ and $R = \{(x, y) \mid x + y \text{ divides by } 3\}$. Write the relation matrix $M_R$ (rows and columns ordered 2, 3, 4, 5).

#### 答案与解析

**正确答案：$\begin{pmatrix}0&0&1&0\\0&1&0&0\\1&0&0&1\\0&0&1&0\end{pmatrix}$**

$x + y$ 被 3 整除的序偶为 $(2,4)$、$(3,3)$、$(4,2)$、$(4,5)$、$(5,4)$。按 2, 3, 4, 5 的行列顺序把这 5 个位置记 1、其余记 0，即得答案矩阵。

### 第21题

#### 题目

Determine which of the properties reflexive, symmetric, transitive hold for each of the following relations: (1) "siblinghood" (兄弟姐妹关系); (2) "$<$" on integers; (3) "$\le$" on integers.

#### 答案与解析

**正确答案：(1) 对称、传递，不自反；(2) 反自反、非对称（从而反对称）、传递，不自反、不对称；(3) 自反、反对称、传递，不对称**

(1) 兄弟姐妹关系对称（互为手足）、传递（同父母），但自己不是自己的手足，不自反（反自反）。(2) $<$ 恒有 $x \nless x$（反自反），$x < y$ 则 $y \nless x$（非对称，从而反对称），且传递。(3) $\le$ 自反（$x \le x$）、反对称（互 $\le$ 则相等）、传递，但 $1 \le 2$ 而 $2 \nle 1$，不对称。

### 第22题

#### 题目

Let $A = \{1, 2, 3, 4\}$, $R = \{(1,2), (2,2), (3,4), (4,1)\}$. Determine whether $R$ is symmetric, asymmetric, antisymmetric, and explain why.

#### 答案与解析

**正确答案：$R$ 是非对称（not symmetric）、非不对称（not asymmetric）、反对称（antisymmetric）的**

非对称：$(1,2) \in R$ 但 $(2,1) \notin R$。非不对称：$(2,2) \in R$，即存在 $aRb$ 形如 $bRa$ 同时成立的情形（自环）。反对称：对任意 $a \ne b$，不存在 $(a,b)$ 与 $(b,a)$ 同时属于 $R$ 的情形，故满足反对称定义。

### 第23题

#### 题目

Let $R = \{(1,1), (1,4), (2,3), (3,1), (3,4)\}$ and $S = \{(1,0), (2,0), (3,1), (3,2), (4,1)\}$. Compute the composite relation $S \circ R$.

#### 答案与解析

**正确答案：$S \circ R = \{(1,0), (1,1), (2,1), (2,2), (3,0), (3,1)\}$**

按 $(a,b) \in S \circ R \leftrightarrow \exists x((a,x) \in R \land (x,b) \in S)$ 计算：$a = 1$ 经 $x = 1$ 得 $(1,0)$、经 $x = 4$ 得 $(1,1)$；$a = 2$ 经 $x = 3$ 得 $(2,1)$、$(2,2)$；$a = 3$ 经 $x = 1$ 得 $(3,0)$、经 $x = 4$ 得 $(3,1)$。

### 第24题

#### 题目

Let $X$ and $Y$ be relations on $A = \{1, 2, 3, \dots\}$, $X = \{(a, b) \mid b = a + 1\}$, $Y = \{(a, b) \mid b = 3a\}$. Find $X \bullet Y$.

#### 答案与解析

**正确答案：$X \bullet Y = \{(a, b) \mid b = 3a + 1\}$**

$X \bullet Y$ 先经 $Y$ 再经 $X$：$(a, b) \in X \bullet Y$ 当且仅当存在 $c$ 使 $c = 3a$ 且 $b = c + 1$，代入得 $b = 3a + 1$。

### 第25题

#### 题目

Let $R = \{(1,1), (2,1), (3,2), (4,3)\}$. Compute $R^2$, $R^3$ and $R^4$.

#### 答案与解析

**正确答案：$R^2 = \{(1,1),(2,1),(3,1),(4,2)\}$；$R^3 = \{(1,1),(2,1),(3,1),(4,1)\}$；$R^4 = R^3$**

$R^2 = R \circ R$：$3 \to 2 \to 1$ 得 $(3,1)$，$4 \to 3 \to 2$ 得 $(4,2)$，$(1,1)$、$(2,1)$ 保持。$R^3 = R^2 \circ R$：$4 \to 3$ 再经 $R^2$ 中 $(3,1)$ 得 $(4,1)$，其余保持。$R^4 = R^3 \circ R = R^3$，幂序列从此稳定。

### 第26题

#### 题目

Let $X = \{a, b, c\}$, $R_1 = \{(a,b), (a,c), (c,b)\}$, $R_2 = \{(a,b), (b,c), (c,a)\}$, $R_3 = \{(a,b), (b,c), (c,c)\}$, $R_4 = \{(a,b), (b,a), (c,c)\}$. Show the powers of these relations.

#### 答案与解析

**正确答案：$R_1^2 = \{(a,b)\}$，$R_1^3 = R_1^4 = \cdots = \emptyset$；$R_2^2 = \{(a,c),(b,a),(c,b)\}$，$R_2^3 = R_2^0$，$R_2^4 = R_2$，$R_2^5 = R_2^2$，$R_2^6 = R_2^3, \cdots$；$R_3^2 = \{(a,c),(b,c),(c,c)\} = R_3^3 = R_3^4 = \cdots$；$R_4^2 = \{(a,a),(b,b),(c,c)\} = R_4^0$，$R_4^3 = R_4$，$R_4^5 = R_4^3, \cdots$**

$R_1$：$R_1^2$ 只有 $a \to c \to b$ 得 $(a,b)$，$R_1^3 = R_1^2 \circ R_1 = \emptyset$（$b$ 无出边），之后恒空。$R_2$ 是三元轮换，$R_2^2$ 前进一步，$R_2^3$ 回到恒等关系，以 3 为周期。$R_3$：$R_3^2 = \{(a,c),(b,c),(c,c)\}$，再复合不变，稳定。$R_4$：$a \leftrightarrow b$ 互逆、$c$ 自环，$R_4^2$ 为恒等关系，奇偶交替。

### 第27题

#### 题目

Find the reflexive closure of relation $R = \{(1,1), (1,2), (2,1), (3,2)\}$ on the set $A = \{1, 2, 3\}$.

#### 答案与解析

**正确答案：$\{(1,1), (1,2), (2,1), (2,2), (3,2), (3,3)\}$**

$A$ 上的自反关系必须包含 $(1,1)$、$(2,2)$、$(3,3)$。$R$ 已含 $(1,1)$，补上缺失的 $(2,2)$ 与 $(3,3)$ 即得自反闭包：它自反、包含 $R$，且被任何包含 $R$ 的自反关系包含。

### 第28题

#### 题目

Find the symmetric closure of the relation $R = \{(a, b) \mid a > b\}$ on the set of positive integers.

#### 答案与解析

**正确答案：$\{(a, b) \mid a \ne b\}$**

对称闭包为 $R \cup R^{-1} = \{(a,b) \mid a > b\} \cup \{(b,a) \mid a > b\} = \{(a,b) \mid a > b\} \cup \{(a,b) \mid a < b\} = \{(a,b) \mid a \ne b\}$。

### 第29题

#### 题目

Suppose that $R$ is the relation on the set of strings that consist of English letters such that $aRb$ if and only if $l(a) = l(b)$, where $l(x)$ is the length of the string $x$. Is $R$ an equivalence relation?

#### 答案与解析

**正确答案：是等价关系；$R$ 自反、对称、传递**

自反：$l(a) = l(a)$，故 $aRa$。对称：若 $l(a) = l(b)$ 则 $l(b) = l(a)$，即 $aRb$ 蕴含 $bRa$。传递：$l(a) = l(b)$ 且 $l(b) = l(c)$ 则 $l(a) = l(c)$，即 $aRb$ 与 $bRc$ 蕴含 $aRc$。三条皆满足，故为等价关系。

### 第30题

#### 题目

Consider set $X = \{1, 2, \dots, 13\}$. Define $xRy$ as 5 divides $x - y$ (i.e., $x - y = 5k$ for some int $k$). List the equivalence classes $[1], [2], [3], [4], [5]$.

#### 答案与解析

**正确答案：$[1] = \{1,6,11\}$；$[2] = \{2,7,12\}$；$[3] = \{3,8,13\}$；$[4] = \{4,9\}$；$[5] = \{5,10\}$**

$R$ 是模 5 同余，易验自反、对称、传递。$[1]$ 由满足 $5 \mid x - 1$ 的 $x$ 组成，即 $\{1, 6, 11\}$；同理 $[2] = \{2,7,12\}$，$[3] = \{3,8,13\}$，$[4] = \{4,9\}$，$[5] = \{5,10\}$。

### 第31题

#### 题目

Is $(x, y) \in R$ in partial order if $x \ge y$? Explain why.

#### 答案与解析

**正确答案：是偏序；$\ge$ 自反、反对称、传递**

自反：$(x, x) \in R$（$x \ge x$）。反对称：若 $(x, y) \in R$ 且 $x \ne y$，则 $(y, x) \notin R$。传递：若 $(x, y) \in R$ 且 $(y, z) \in R$，则 $(x, z) \in R$。三条皆满足，故 $\ge$ 是偏序。

### 第32题

#### 题目

Is the inclusion relation $\subseteq$ a partial ordering on the power set of a set $S$? Explain why.

#### 答案与解析

**正确答案：是偏序；$(P(S), \subseteq)$ 是偏序集**

自反：每个 $A \in P(S)$ 都有 $A \subseteq A$。反对称：若 $A \ne B$，则 $A \subseteq B \land B \subseteq A$ 为假。传递：$A \subseteq B$ 且 $B \subseteq C$ 则 $A \subseteq C$。故 $\subseteq$ 是幂集上的偏序。

### 第33题

#### 题目

(1) Is $(Z, \le)$ a totally ordered poset? (2) Is $(Z^+, \text{division})$ a totally ordered poset? Explain why.

#### 答案与解析

**正确答案：(1) 是；(2) 不是**

(1) 是：任意整数 $a, b$ 都有 $a \le b$ 或 $b \le a$，两两可比。(2) 不是：存在不可比元，例如 5 与 7 互不整除。

### 第34题

#### 题目

In the poset $(Z \times Z, \le)$ with lexicographic order: (1) is $(5,5) < (6,4)$? (2) is $(6,5) < (6,4)$? (3) is $(3,3) < (3,3)$?

#### 答案与解析

**正确答案：(1) Yes；(2) No；(3) No**

字典序先比第一分量。(1) $5 < 6$，成立。(2) 第一分量相等（$6 = 6$），第二分量 $5 \nless 4$，不成立。(3) 第一分量相等且第二分量 $3 \nless 3$，不成立（$<$ 是严格的）。

### 第35题

#### 题目

With lexicographic order on 5-tuples: (1) is $(1,1,1,2,1) < (1,1,1,1,2)$? (2) is $(1,1,1,1,1) < (1,1,1,1,2)$?

#### 答案与解析

**正确答案：(1) No；(2) Yes**

$n$ 元组字典序找第一个不相等的分量比较。(1) 前三位相同，第四位 $2 \nless 1$，不成立。(2) 前四位相同，第五位 $1 < 2$，成立。

### 第36题

#### 题目

Draw the Hasse Diagram of $A = \{1, 2, 3, 4, 6, 8, 12\}$ with integral division relation [原卷附图：Review-final.pdf 第90页].

#### 答案与解析

**正确答案：覆盖关系为 $\{(1,2),(1,3),(2,4),(2,6),(3,6),(4,8),(4,12),(6,12)\}$；自底向上四层为 $\{1\}$、$\{2,3\}$、$\{4,6\}$、$\{8,12\}$**

![原卷附图](./banks/sophomore/img/sophomore-discrete-ruanguo/review-final-01.webp)

整除偏序的覆盖对即"直接整除"（中间无第三元）：1 被 2、3 直接覆盖；2 被 4、6 直接覆盖；3 被 6 直接覆盖；4 被 8、12 直接覆盖；6 被 12 直接覆盖。去掉自环与传递边、按层排列即得哈斯图。

### 第37题

#### 题目

Draw the Hasse Diagram of $(P(S), \subseteq)$ with $S = \{a, b, c\}$ [原卷附图：Review-final.pdf 第91页].

#### 答案与解析

**正确答案：底层 $\{\emptyset\}$；第二层 $\{a\},\{b\},\{c\}$；第三层 $\{a,b\},\{a,c\},\{b,c\}$；顶层 $\{a,b,c\}$；覆盖关系为相差恰一个元素的集合对，共 12 条边**

![原卷附图](./banks/sophomore/img/sophomore-discrete-ruanguo/review-final-02.webp)

幂集包含序的覆盖关系是"添一个元素"：$\emptyset$ 被三个单集覆盖；每个单集被含它的两个二元集覆盖；每个二元集被 $\{a, b, c\}$ 覆盖。图形为立方体：底层 1 点、逐层 3、3、顶层 1 点。

### 第38题

#### 题目

In a poset $S$, an element $z$ is a minimum element if there is no element $b \in S$ with $b \le z$ and $b \ne z$. Give the definition of a maximum element.

#### 答案与解析

**正确答案：$z$ 是极大元，若不存在 $b \in S$ 使 $z \le b$ 且 $b \ne z$，即 $\lnot\exists b(b \in S \land z \le b \land b \ne z)$**

与极小元定义对偶：极小元要求"下方无更小元"，极大元要求"上方无更大元"。注意极大/极小元可以有多个。

### 第39题

#### 题目

In a poset $S$, an element $z$ is a Least element if $\forall b \in S, z \le b$. Give the definition of a Greatest element.

#### 答案与解析

**正确答案：$z$ 是最大元，若 $\forall b \in S, b \le z$**

与最小元定义对偶：最小元小于等于一切元，最大元大于等于一切元。最大元/最小元若存在则唯一，但可以不存在。

## 题组四：图与树（共8题）

### 第40题

#### 题目

Given a directed multigraph with vertices $\{1, 2, 3\}$ and edges: two edges $1 \to 2$, one loop $2 \to 2$, two edges $2 \to 3$, two loops $3 \to 3$ [原卷附图：Review-final.pdf 第102页]. What are in-degrees and out-degrees of all the vertices?

![原卷附图](./banks/sophomore/img/sophomore-discrete-ruanguo/review-final-03.webp)

#### 答案与解析

**正确答案：顶点 1 入度 0、出度 2；顶点 2 入度 3、出度 3；顶点 3 入度 4、出度 2**

入度计射入边数，出度计射出边数，自环两边各计 1。顶点 1：无射入，两条射向 2。顶点 2：两条来自 1 加一条自环射入（入度 3），一条自环加两条射向 3（出度 3）。顶点 3：两条来自 2 加两条自环射入（入度 4），两条自环射出（出度 2）。入度之和 $= 7 =$ 出度之和 $=$ 边数，验证无误。

### 第41题

#### 题目

In a party of 5 people can each person be friends with exactly three others? Explain why.

#### 答案与解析

**正确答案：不可能**

把 5 人看作顶点、朋友关系看作无向边（友谊对称、无自环），每人恰有 3 个朋友即 5 个顶点度数均为 3。由握手定理 $2|E| = $ 度数之和 $= 5 \times 3 = 15$，15 是奇数，不可能等于 $2|E|$，故不可能。

### 第42题

#### 题目

Given a directed multigraph with vertices $\{1, 2, 3, 4\}$ and edges: three edges $1 \to 2$, one edge $1 \to 4$, one loop $2 \to 2$, two edges $2 \to 3$, one edge $3 \to 2$, two loops $3 \to 3$ [原卷附图：Review-final.pdf 第105页]. Write its adjacency matrix (rows and columns ordered 1, 2, 3, 4).

![原卷附图](./banks/sophomore/img/sophomore-discrete-ruanguo/review-final-04.webp)

#### 答案与解析

**正确答案：$\begin{pmatrix}0&3&0&1\\0&1&2&0\\0&1&2&0\\0&0&0&0\end{pmatrix}$**

有向多重图的邻接矩阵第 $i$ 行第 $j$ 列记 $i \to j$ 的边数：第 1 行 $1 \to 2$ 有 3 条、$1 \to 4$ 有 1 条；第 2 行自环 1 条、$2 \to 3$ 有 2 条；第 3 行 $3 \to 2$ 有 1 条、自环 2 条；第 4 行全 0。

### 第43题

#### 题目

Given an undirected pseudograph with vertices $\{1, 2, 3, 4\}$ and edges: two edges between 1 and 2, one edge between 1 and 3, one edge between 2 and 3, two loops at 2, one loop at 4 [原卷附图：Review-final.pdf 第106页]. Write its adjacency matrix (rows and columns ordered 1, 2, 3, 4).

![原卷附图](./banks/sophomore/img/sophomore-discrete-ruanguo/review-final-05.webp)

#### 答案与解析

**正确答案：$\begin{pmatrix}0&2&1&0\\2&2&1&0\\1&1&0&0\\0&0&0&1\end{pmatrix}$**

无向伪图的邻接矩阵对称为：$1$-$2$ 间 2 条边；$1$-$3$、$2$-$3$ 各 1 条；对角线上顶点 2 的两个自环记 2，顶点 4 的一个自环记 1。答案矩阵对称，符合无向图性质。

### 第44题

#### 题目

Consider two graphs. Left graph $U$: path $u_1-u_2-u_3-u_4-u_5-u_6$ with pendant $u_7$ at $u_2$ and pendant $u_8$ at $u_5$. Boxed graph $V$: path $v_1-v_2-v_3-v_4-v_5$ with pendant $v_7$ at $v_2$ and pendant $v_8$ at $v_4$ [原卷附图：Review-final.pdf 第110页]. Prove that the boxed graph is not isomorphic to any subgraph of the left graph.

![原卷附图](./banks/sophomore/img/sophomore-discrete-ruanguo/review-final-06a.webp)
![原卷附图](./banks/sophomore/img/sophomore-discrete-ruanguo/review-final-06b.webp)

#### 答案与解析

**正确答案：用度数论证推出矛盾，证明如下**

若方框图嵌入左图，3 度顶点须映到 3 度顶点。方框图与左图都对称，可设 $v_2$ 映到 $u_2$；与 $v_2$ 相邻的 1 度顶点须映到 1 度顶点，迫使与 $v_2$ 相邻的 2 度顶点 $v_3$ 映到 $u_3$；进而与 $v_3$ 相邻的另一顶点 $v_4$ 须映到 $u_4$。但 $v_4$ 是 3 度顶点而 $u_4$ 是 2 度顶点，矛盾。故方框图不是左图的子图。

### 第45题

#### 题目

Given a weighted $3 \times 3$ grid graph with vertices $v_{ij}$ (row $i$, column $j$). Horizontal edges: $v_{11}$-$v_{12}$: 1, $v_{12}$-$v_{13}$: 5, $v_{21}$-$v_{22}$: 4, $v_{22}$-$v_{23}$: 1, $v_{31}$-$v_{32}$: 3, $v_{32}$-$v_{33}$: 6. Vertical edges: $v_{11}$-$v_{21}$: 3, $v_{21}$-$v_{31}$: 2, $v_{12}$-$v_{22}$: 5, $v_{22}$-$v_{32}$: 5, $v_{13}$-$v_{23}$: 2, $v_{23}$-$v_{33}$: 7 [原卷附图：Review-final.pdf 第115页]. Find the minimum spanning tree.

![原卷附图](./banks/sophomore/img/sophomore-discrete-ruanguo/review-final-07.webp)

#### 答案与解析

**正确答案：最小生成树的边集为 $\{v_{11}v_{12}, v_{22}v_{23}, v_{21}v_{31}, v_{13}v_{23}, v_{11}v_{21}, v_{31}v_{32}, v_{21}v_{22}, v_{32}v_{33}\}$，树权为 22**

用 Kruskal 算法按权从小到大选边：1、1、2、2、3、3、4 对应的七条边依次加入且不成圈；三条权 5 的边都会成圈，舍去；最后加入权 6 的 $v_{32}v_{33}$。共 $9 - 1 = 8$ 条边，树权为 $1 + 1 + 2 + 2 + 3 + 3 + 4 + 6 = 22$。

### 第46题

#### 题目

Given N nodes, what is the minimum depth of a binary tree? What is the maximum depth of a binary tree with N nodes?

#### 答案与解析

**正确答案：最小深度为 $\lfloor\log_2 N\rfloor$（根在 0 层）；最大深度为 $N - 1$**

深度最小的二叉树是完全二叉树：$N$ 个结点、最深层为 $h$ 时 $2^h \le N \le 2^{h+1} - 1$，故最小深度 $h = \lfloor\log_2 N\rfloor$（如 31 个结点时为 4）。深度最大的是退化成链的二叉树（每层恰一结点），深度为 $N - 1$。

### 第47题

#### 题目

Construct a binary search tree for the strings math, computer, power, north, zoo, dentist, book.

#### 答案与解析

**正确答案：根为 math；左子树根 computer（左孩子 book，右孩子 dentist）；右子树根 power（左孩子 north，右孩子 zoo）**

按给定顺序以字典序插入：math 作根；computer $< $ math 进入左子树；power $> $ math 进入右子树；north $> $ math 且 $< $ power，成为 power 的左孩子；zoo $> $ power，成为其右孩子；dentist $< $ math 且 $> $ computer，成为 computer 的右孩子；book $< $ computer，成为其左孩子。树形如下：

```
        math
       /    \
  computer  power
   /   \    /   \
 book dentist north zoo
```
