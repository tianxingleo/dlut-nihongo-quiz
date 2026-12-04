# set-04

> 来源：`习题集15套（包含离散数学1和2）.pdf`（试卷四，共5页，22题）

## 题组一：填空题（共5题）

### 第1题

#### 题目

若 $P$，$Q$ 为二命题，$P \to Q$ 真值为 $0$ 当且仅当＿＿＿。

#### 答案与解析

**正确答案：$P$ 真值为 $1$，$Q$ 的真值为 $0$**

蕴涵式 $P \to Q$ 仅在前件真、后件假时为假，即 $P$ 真值为 $1$ 且 $Q$ 真值为 $0$。

### 第2题

#### 题目

命题"对于任意给定的正实数，都存在比它大的实数"。令 $F(x)$：$x$ 为实数，$L(x,y)$：$x > y$。则命题的逻辑谓词公式为＿＿＿。

#### 答案与解析

**正确答案：$\forall x((F(x) \land L(x,0)) \to \exists y(F(y) \land L(y,x)))$**

"正实数 $x$"符号化为 $F(x) \land L(x,0)$（$x$ 为实数且大于 $0$）；"存在比 $x$ 大的实数 $y$"为 $\exists y(F(y) \land L(y,x))$；"任意给定"对应全称量词 $\forall x$，整体为蕴涵式。

### 第3题

#### 题目

谓词合式公式 $\forall xP(x) \to \exists xQ(x)$ 的前束范式为＿＿＿。

#### 答案与解析

**正确答案：$\exists x(\lnot P(x) \lor Q(x))$**

$\forall xP(x) \to \exists xQ(x)$ 等价于 $\lnot\forall xP(x) \lor \exists xQ(x)$，即 $\exists x\lnot P(x) \lor \exists xQ(x)$，合并存在量词得 $\exists x(\lnot P(x) \lor Q(x))$。

### 第4题

#### 题目

将量词辖域中出现的＿＿＿和指导变元交换为另一变元符号，公式其余的部分不变，这种方法称为换名规则。

#### 答案与解析

**正确答案：约束变元**

换名规则是对约束变元更名：将量词辖域内出现的约束变元连同指导变元一起换成另一变元符号，公式其余部分不变，公式真值不变。

### 第5题

#### 题目

设 $x$ 是谓词合式公式 $A$ 的一个客体变元，$A$ 的论域为 $D$，$A(x)$ 关于 $y$ 是自由的，则＿＿＿被称为存在量词消去规则，记为 ES。

#### 答案与解析

**正确答案：$\exists xA(x) \Rightarrow A(y)$，其中 $y$ 为 $D$ 的特定元素**

存在消去规则是由 $\exists xA(x)$ 推出 $A(y)$，其中 $y$ 须取论域 $D$ 中此前未出现过的特定个体（新个体），以保证推理的有效性。

## 题组二：选择题（共10题）

### 第6题

#### 题目

下列语句是命题的有（多选）（ ）。

A. 明年中秋节的晚上是晴天
B. $x + y > 0$
C. $xy > 0$ 当且仅当 $x$ 和 $y$ 都大于 $0$
D. 我正在说谎

#### 答案与解析

**正确答案：AC A、C 有确定真值，B 含自由变量，D 为悖论**

A 项陈述了确定的事实，有唯一真值（虽暂时未知），是命题。B 项含自由变量 $x, y$，真值不确定，不是命题。C 项是"假"的断言（$x, y$ 同为负时 $xy > 0$ 也成立），但有确定真值，是命题。D 项是说谎者悖论，真值自指矛盾，不是命题。故选 A、C。

### 第7题

#### 题目

下列各命题中等价式真值为真的命题有（多选）（ ）。

A. $2 + 2 = 4$ 当且仅当 $3$ 是奇数
B. $2 + 2 = 4$ 当且仅当 $3$ 不是奇数
C. $2 + 2 \ne 4$ 当且仅当 $3$ 是奇数
D. $2 + 2 \ne 4$ 当且仅当 $3$ 不是奇数

#### 答案与解析

**正确答案：AD 两边真值相同时等价式为真**

等价式真值规则：两边同真或同假则为真。A 项真当且仅当真，为真。B 项真当且仅当假，为假。C 项假当且仅当真，为假。D 项假当且仅当假，为真。故选 A、D。

### 第8题

#### 题目

下列符号串是合式公式的有（多选）（ ）。

A. $P \iff Q$
B. $P \Rightarrow P \lor Q$
C. $(\lnot P \lor Q) \land (P \lor \lnot Q)$
D. $\lnot(P \leftrightarrow Q)$

#### 答案与解析

**正确答案：CD A、B 使用了元语言符号**

$\iff$ 与 $\Rightarrow$ 是元语言符号（表示公式间的等价与蕴涵关系），不是对象语言的联结词，故 A、B 不是合式公式。C、D 仅使用 $\lnot, \lor, \land, \leftrightarrow$ 联结词构成，是合式公式。故选 C、D。

### 第9题

#### 题目

下列等价式成立的有（多选）（ ）。

A. $P \to Q \iff \lnot Q \to \lnot P$
B. $P \lor (P \land R) \iff R$
C. $P \land (P \to Q) \iff Q$
D. $P \to (Q \to R) \iff (P \land Q) \to R$

#### 答案与解析

**正确答案：AD A 为逆否命题，D 为输出律，B、C 不成立**

A 项是逆否等价，成立。B 项按吸收律 $P \lor (P \land R) = P$，不等于 $R$。C 项 $P \land (P \to Q) = P \land (\lnot P \lor Q) = P \land Q$，不等于 $Q$（如 $P$ 假 $Q$ 真时两边真值不同）。D 项为输出律（Exportation），$P \to (Q \to R)$ 与 $(P \land Q) \to R$ 恒同真值，成立。故选 A、D。

### 第10题

#### 题目

若 $A_1, A_2, \cdots, A_n$ 和 $B$ 为合式公式，且 $A_1 \land A_2 \land \cdots \land A_n \Rightarrow B$，则（多选）（ ）。

A. 称 $A_1 \land A_2 \land \cdots \land A_n$ 为 $B$ 的前件
B. 称 $B$ 为 $A_1, A_2, \cdots, A_n$ 的有效结论
C. 当且仅当 $A_1 \land A_2 \land \cdots \land A_n \land B \iff F$
D. 当且仅当 $A_1 \land A_2 \land \cdots \land A_n \land \lnot B \iff F$

#### 答案与解析

**正确答案：BD B 为有效结论的定义，D 为归谬判定，A、C 错误**

$A_1 \land \cdots \land A_n \Rightarrow B$ 表示 $B$ 是前提的有效结论，故 B 正确。归谬法：有效性等价于前提与结论否定之合取不可满足，即 $A_1 \land \cdots \land A_n \land \lnot B \iff F$，故 D 正确、C 错误。A 项"前件"的说法不符合定义。故选 B、D。

### 第11题

#### 题目

$A$，$B$ 为二合式公式，且 $A \iff B$，则（多选）（ ）。

A. $A \to B$ 为重言式
B. $A^* \Rightarrow B^*$（$A^*, B^*$ 为对偶式）
C. $A \Rightarrow B$
D. $A^* \iff B^*$
E. $A \leftrightarrow B$ 为重言式

#### 答案与解析

**正确答案：ABCDE 五项全部成立**

$A \iff B$ 表示两公式恒同真值。A 项：$A \to B$ 在 $A$ 真时 $B$ 必真，恒真。C 项是语义蕴涵，成立。E 项：$A \leftrightarrow B$ 两边恒同真值，恒真。D 项为对偶原理：等价公式的对偶式仍等价。B 项由 D 推出。故五项全选。

### 第12题

#### 题目

"人总是要死的"谓词公式表示为（ ）（论域为全总个体域，$M(x)$：$x$ 是人；$Mortal(x)$：$x$ 是要死的）。

A. $M(x) \to Mortal(x)$
B. $M(x) \land Mortal(x)$
C. $\forall x(M(x) \to Mortal(x))$
D. $\exists x(M(x) \land Mortal(x))$

#### 答案与解析

**正确答案：C $\forall x(M(x) \to Mortal(x))$**

"人总是要死的"即"对一切个体，若它是人则它要死"，全称断言用蕴涵连接：$\forall x(M(x) \to Mortal(x))$，选 C。A、B 缺少量词；D 是存在断言（"有人要死"），语义不符。

### 第13题

#### 题目

公式 $A = \exists x(P(x) \to Q(x))$ 的解释 $I$ 为：个体域 $D = \{2\}$，$P(x)$：$x > 3$，$Q(x)$：$x = 4$。则 $A$ 的真值为（ ）。

A. $1$
B. $0$
C. 可满足式
D. 无法判定

#### 答案与解析

**正确答案：A $1$**

论域只有一个元素 $2$：$P(2)$（$2 > 3$）为假，$Q(2)$（$2 = 4$）为假，$P(2) \to Q(2)$ 为 $F \to F$，真值为 $1$，故存在量词公式真值为 $1$，选 A。

### 第14题

#### 题目

下列等价关系正确的是（ ）。

A. $\forall x(P(x) \lor Q(x)) \iff \forall xP(x) \lor \forall xQ(x)$
B. $\exists x(P(x) \lor Q(x)) \iff \exists xP(x) \lor \exists xQ(x)$
C. $\forall x(P(x) \to Q) \iff \forall xP(x) \to Q$（$Q$ 与 $x$ 无关）
D. $\exists x(P(x) \to Q) \iff \exists xP(x) \to Q$（$Q$ 与 $x$ 无关）

#### 答案与解析

**正确答案：B 存在量词对析取可分配，其余三项均不成立**

B 项：$\exists x(P(x) \lor Q(x))$ 恒等价于 $\exists xP(x) \lor \exists xQ(x)$，成立。A 项反例：论域 $\{a,b\}$，$P$ 仅 $a$ 真、$Q$ 仅 $b$ 真，左边真右边假。C 项：左边等价于 $\exists xP(x) \to Q$，不是 $\forall xP(x) \to Q$。D 项：左边等价于 $\forall xP(x) \to Q$，不是 $\exists xP(x) \to Q$。故选 B。

### 第15题

#### 题目

下列推理：① $\forall x(F(x) \to G(x))$（前提）；② $F(y) \to G(y)$（全称消去①）；③ $\exists xF(x)$（前提）；④ $F(y)$（存在消去③）；⑤ $G(y)$（由②④）；⑥ $\exists xG(x)$（存在推广⑤）。推理步骤错在（ ）。

A. ②
B. ④
C. ⑤
D. ⑥

#### 答案与解析

**正确答案：B 错在第④步，存在消去沿用了已出现的个体**

存在消去须引入此前未出现的新个体，而第④步沿用了已在第②步出现的 $y$，违反规则。错误根源在第④步（存在推广⑥本身合规），选 B。

## 题组三：逻辑判断（共3题）

### 第16题

#### 题目

用等值演算法和真值表法判断公式 $A = ((P \to Q) \land (Q \to P)) \leftrightarrow (P \leftrightarrow Q)$ 的类型。（10分）

#### 答案与解析

**正确答案：$A$ 为重言式，两种方法验证如下**

等值演算法：$A = ((P \to Q) \land (Q \to P)) \leftrightarrow (P \leftrightarrow Q) \iff (P \leftrightarrow Q) \leftrightarrow (P \leftrightarrow Q) \iff T$。真值表法：$P, Q$ 的四组赋值下，$(P \to Q) \land (Q \to P)$ 与 $P \leftrightarrow Q$ 的真值分别为 $1, 0, 0, 1$，逐行相同，故 $A$ 恒为 $1$。所以 $A$ 为重言式。

### 第17题

#### 题目

下列问题，若成立请证明，若不成立请举出反例：（10分）

（1）已知 $A \lor C \iff B \lor C$，问 $A \iff B$ 成立吗？

（2）已知 $\lnot A \iff \lnot B$，问 $A \iff B$ 成立吗？

#### 答案与解析

**正确答案：（1）不成立，反例取 $C = T$；（2）成立，证明如下**

（1）取 $C = T$，则 $A \lor C \iff T$ 且 $B \lor C \iff T$，从而 $A \lor C \iff B \lor C$ 恒成立，但 $A$ 与 $B$ 可为任意不等价的公式，故 $A \iff B$ 不成立。（2）$\lnot A \iff \lnot B$ 即 $\lnot A \leftrightarrow \lnot B \iff T$，而 $(\lnot A \to \lnot B) \land (\lnot B \to \lnot A) \iff (A \lor \lnot B) \land (B \lor \lnot A) \iff (A \to B) \land (B \to A) \iff A \leftrightarrow B$，故 $A \leftrightarrow B \iff T$，即 $A \iff B$ 成立。

### 第18题

#### 题目

如果厂方拒绝增加工资，那么罢工就不会停止，除非罢工超过一年并且工厂撤换了厂长。问：若厂方拒绝增加工资，而罢工刚开始，罢工是否能够停止。（10分）

#### 答案与解析

**正确答案：罢工不会停止是有效结论，推证如下**

设 $P$：厂方拒绝增加工资；$Q$：罢工停止；$R$：罢工超过一年；$S$：撤换厂长。前提：$P \to (\lnot(R \land S) \to \lnot Q)$，$P$，$\lnot R$；结论：$\lnot Q$。① $P \to (\lnot(R \land S) \to \lnot Q)$（前提）；② $P$（前提）；③ $\lnot(R \land S) \to \lnot Q$（由①②分离）；④ $\lnot R$（前提）；⑤ $\lnot R \lor \lnot S$（由④附加）；⑥ $\lnot(R \land S)$（由⑤德摩根）；⑦ $\lnot Q$（由③⑥分离）。故罢工不会停止。

## 题组四：计算题（共2题）

### 第19题

#### 题目

设命题 $A_1$，$A_2$ 的真值为 $1$，$A_3$，$A_4$ 真值为 $0$，求命题 $(A_1 \lor (A_2 \to (A_3 \land \lnot A_1))) \leftrightarrow (A_2 \lor \lnot A_4)$ 的真值。（5分）

#### 答案与解析

**正确答案：$1$**

代入求值：$A_3 \land \lnot A_1 = 0 \land 0 = 0$；$A_2 \to 0 = 1 \to 0 = 0$；$A_1 \lor 0 = 1$；$A_2 \lor \lnot A_4 = 1 \lor 1 = 1$。故原式为 $1 \leftrightarrow 1$，真值为 $1$。

### 第20题

#### 题目

利用主析取范式，求公式 $\lnot(P \to Q) \land Q \land R$ 的类型。（5分）

#### 答案与解析

**正确答案：矛盾式**

$\lnot(P \to Q) \land Q \land R \iff \lnot(\lnot P \lor Q) \land (Q \land R) \iff (P \land \lnot Q) \land (Q \land R) \iff P \land \lnot Q \land Q \land R \iff F$。公式无成真赋值，主析取范式为空（$0$ 个极小项），故为矛盾式。

## 题组五：谓词逻辑推理（共1题）

### 第21题

#### 题目

符号化语句："有些人喜欢所有的花，但是人们不喜欢杂草，那么花不是杂草"。并推证其结论。（15分）

#### 答案与解析

**正确答案：符号化为 $\exists x(M(x) \land \forall y(F(y) \to H(x,y)))$，$\forall x(M(x) \to \forall y(G(y) \to \lnot H(x,y))) \Rightarrow \forall x(F(x) \to \lnot G(x))$，推证如下**

设 $M(x)$：$x$ 是人；$F(x)$：$x$ 是花；$G(x)$：$x$ 是杂草；$H(x,y)$：$x$ 喜欢 $y$。⑴ $\exists x(M(x) \land \forall y(F(y) \to H(x,y)))$（前提）；⑵ $M(a) \land \forall y(F(y) \to H(a,y))$（由⑴存在消去）；⑶ $M(a)$（由⑵化简）；⑷ $\forall y(F(y) \to H(a,y))$（由⑵化简）；⑸ $\forall x(M(x) \to \forall y(G(y) \to \lnot H(x,y)))$（前提）；⑹ $M(a) \to \forall y(G(y) \to \lnot H(a,y))$（由⑸全称消去）；⑺ $\forall y(G(y) \to \lnot H(a,y))$（由⑶⑹分离）；⑻ $\forall y(H(a,y) \to \lnot G(y))$（由⑺等值）；⑼ $F(z) \to H(a,z)$（由⑷全称消去）；⑽ $H(a,z) \to \lnot G(z)$（由⑻全称消去）；⑾ $F(z) \to \lnot G(z)$（由⑼⑽三段论）；⑿ $\forall x(F(x) \to \lnot G(x))$（由⑾全称推广）。

## 题组六：证明题（共1题）

### 第22题

#### 题目

设论域 $D = \{a,b,c\}$，求证：$\forall xA(x) \lor \forall xB(x) \Rightarrow \forall x(A(x) \lor B(x))$。（10分）

#### 答案与解析

**正确答案：在有限论域上展开量词，由合取蕴涵其子合取即得，证明如下**

$\forall xA(x) \lor \forall xB(x) \iff (A(a) \land A(b) \land A(c)) \lor (B(a) \land B(b) \land B(c))$。按分配律展开为 $9$ 个子句的合取：$(A(a) \lor B(a)) \land (A(a) \lor B(b)) \land \cdots \land (A(c) \lor B(c))$，它蕴涵子合取 $(A(a) \lor B(a)) \land (A(b) \lor B(b)) \land (A(c) \lor B(c)) \iff \forall x(A(x) \lor B(x))$。证毕。
