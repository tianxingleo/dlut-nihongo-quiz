# set-10

> 来源：`习题集15套（包含离散数学1和2）.pdf`（试卷十，共6页，20题；原填空第2、5题题干不完整已略去）

## 题组一：填空题（共3题）

### 第1题

#### 题目

若 $P$，$Q$ 为二命题，$P \leftrightarrow Q$ 真值为 $1$，当且仅当＿＿＿。

#### 答案与解析

**正确答案：$P$，$Q$ 的真值相同**

等价式 $P \leftrightarrow Q$ 为真当且仅当 $P$ 与 $Q$ 同真或同假，即两者真值相同。

### 第2题

#### 题目

$\forall xF(x) \land \lnot(\exists xG(x))$ 的前束范式为＿＿＿。

#### 答案与解析

**正确答案：$\forall x(F(x) \land \lnot G(x))$**

（原卷填空第2题"对自由变元进行代入"未指明代入项，无法唯一作答，已略去，此处编号顺延。）$\lnot(\exists xG(x))$ 等价于 $\forall x\lnot G(x)$，与 $\forall xF(x)$ 合并全称量词得 $\forall x(F(x) \land \lnot G(x))$。

### 第3题

#### 题目

设 $x$ 是谓词合式公式 $A$ 的一个客体变元，$A$ 的论域为 $D$，$A(x)$ 关于 $y$ 是自由的，则＿＿＿被称为全称量词消去规则，记为 US。

#### 答案与解析

**正确答案：$\forall xA(x) \Rightarrow A(y)$**

（原卷填空第5题"与非门的逻辑网络"未给出逻辑函数，题干不完整，已略去。）全称消去规则是由 $\forall xA(x)$ 推出 $A(y)$，其中 $y$ 在 $A(x)$ 中自由（代入后不被约束），记为 US。

## 题组二：选择题（共10题）

### 第4题

#### 题目

下列各符号串，不是合式公式的有（多选）（ ）。

A. $(P \land Q) \land \lnot R$
B. $((P \to Q) \to (R \land S)$
C. $P \lor Q \lor \land R$
D. $(\lnot(P \lor Q) \land R) \lor S$

#### 答案与解析

**正确答案：BC B 括号不配对，C 联结词缺运算对象**

A 项括号配对、联结词完整，是合式公式。B 项左括号 $3$ 个、右括号 $2$ 个，不配对，不是合式公式。C 项 $\land$ 缺少左运算对象（$Q \lor \land R$ 非法），不是合式公式。D 项结构完整，是合式公式。故选 B、C。

### 第5题

#### 题目

下列语句是命题的有（多选）（ ）。

A. $2$ 是素数
B. $x + 5 > 6$
C. 地球外的星球上也有人
D. 这朵花多好看呀！

#### 答案与解析

**正确答案：AC A、C 有确定真值，B 含变量，D 是感叹句**

A 项是真命题。B 项含自由变量 $x$，真值不确定，不是命题。C 项有确定真值（虽未知），是命题。D 项是感叹句，不是命题。故选 A、C。

### 第6题

#### 题目

下列公式是重言式的有（ ）。

A. $\lnot(P \leftrightarrow Q)$
B. $(P \land Q) \to Q$
C. $\lnot(Q \to P) \land P$
D. $(P \to Q) \leftrightarrow P$

#### 答案与解析

**正确答案：B $(P \land Q) \to Q$ 恒真，其余皆可假**

A 项 $\lnot(P \leftrightarrow Q)$ 在 $P, Q$ 同真值时为假。B 项：$P \land Q$ 为真则 $Q$ 为真，蕴涵恒真。C 项 $\lnot(Q \to P) \land P = (Q \land \lnot P) \land P$ 恒假。D 项在 $P$ 真 $Q$ 假时 $(P \to Q) \leftrightarrow P$ 为 $F \leftrightarrow T$，为假。故选 B。

### 第7题

#### 题目

下列问题成立的有（多选）（ ）。

A. 若 $A \lor C \iff B \lor C$，则 $A \iff B$
B. 若 $A \land C \iff B \land C$，则 $A \iff B$
C. 若 $\lnot A \iff \lnot B$，则 $A \iff B$
D. 若 $A \iff B$，则 $\lnot A \iff \lnot B$

#### 答案与解析

**正确答案：CD C、D 成立，A、B 可举反例**

A 项反例：取 $C = T$，则 $A \lor C$ 与 $B \lor C$ 恒为 $T$ 从而等价，但 $A, B$ 可任意不等价。B 项反例：取 $C = F$，则 $A \land C$ 与 $B \land C$ 恒为 $F$ 从而等价，但 $A, B$ 可任意。C 项：$\lnot A \iff \lnot B$ 即 $\lnot A \leftrightarrow \lnot B$ 永真，等价于 $A \leftrightarrow B$ 永真，故 $A \iff B$ 成立。D 项：等价式两边同时否定仍等价，成立。故选 C、D。

### 第8题

#### 题目

命题逻辑演绎的 CP 规则为（ ）。

A. 在推演过程中可随便使用前提
B. 在推演过程中可随便使用前面演绎出的某些公式的逻辑结果
C. 如果要演绎出的公式为 $B \to C$ 形式，那么将 $B$ 作为前提，设法演绎出 $C$
D. 设 $\Phi(A)$ 是含公式 $A$ 的命题公式，$B \iff A$，则可用 $B$ 替换 $\Phi(A)$ 中的 $A$

#### 答案与解析

**正确答案：C CP 规则即条件证明：附加前件证后件**

C 项是 CP 规则（条件证明规则）的准确表述：欲证 $B \to C$，将 $B$ 作附加前提演绎出 $C$。A 项错在"随便"（前提须按规则使用）。B 项说的是传字推理/逻辑结果引用。D 项说的是等值置换规则。故选 C。

### 第9题

#### 题目

命题"有的人喜欢所有的花"的逻辑符号化为（ ）。设 $D$：全总个体域，$F(x)$：$x$ 是花，$M(x)$：$x$ 是人，$H(x,y)$：$x$ 喜欢 $y$。

A. $\forall x(M(x) \to \forall y(F(y) \to H(x,y)))$
B. $\forall x(M(x) \land \forall y(F(y) \to H(x,y)))$
C. $\exists x(M(x) \to \forall y(F(y) \to H(x,y)))$
D. $\exists x(M(x) \land \forall y(F(y) \to H(x,y)))$

#### 答案与解析

**正确答案：D 存在断言用人合取，全称断言用蕴涵**

"有的人"即存在某人 $x$ 既是人又喜欢所有的花：$\exists x(M(x) \land \forall y(F(y) \to H(x,y)))$，选 D。A、B 是全称断言（"所有人"），语义不符。C 项 $\exists x(M(x) \to \cdots)$ 中蕴涵前件可假使整式平凡为真，不能表达"有人"，错误。

### 第10题

#### 题目

公式 $\forall x\forall y(P(x,y) \lor Q(y,z)) \land \exists xP(x,y)$ 换名（多选）（ ）。

A. $\forall x\forall u(P(x,u) \lor Q(u,z)) \land \exists xP(x,y)$
B. $\forall x\forall y(P(x,u) \lor Q(u,z)) \land \exists xP(x,u)$
C. $\forall x\forall y(P(x,y) \lor Q(y,z)) \land \exists xP(x,u)$
D. $\forall u\forall y(P(u,y) \lor Q(y,z)) \land \exists uP(u,y)$

#### 答案与解析

**正确答案：AD A 将约束 $y$ 更名为 $u$，D 将约束 $x$ 更名为 $u$，B、C 皆违规**

A 项：将第一部分约束变元 $y$ 更名为新变元 $u$（$P(x,y) \to P(x,u)$，$Q(y,z) \to Q(u,z)$，$\forall y \to \forall u$），$u$ 未在原式出现，合法。B 项：量词仍为 $\forall y$ 而辖域出现 $u$（指导变元与辖域脱节），且第二部分自由 $y$ 被换成 $u$，违规。C 项：将第二部分的自由变元 $y$ 换成 $u$（换名只针对约束变元），违规。D 项：将两处约束变元 $x$ 更名为新变元 $u$（$u$ 未在原式出现，分属不同辖域无捕获），合法。故选 A、D。

### 第11题

#### 题目

给定公式 $\exists xP(x) \to \forall xP(x)$，当 $D = \{a,b\}$ 时，解释（多选）（ ）使该公式真值为 $0$。

A. $P(a) = 0$、$P(b) = 0$
B. $P(a) = 0$、$P(b) = 1$
C. $P(a) = 1$、$P(b) = 0$
D. $P(a) = 1$、$P(b) = 1$

#### 答案与解析

**正确答案：BC 公式为 $0$ 当且仅当 $P(a)$、$P(b)$ 恰一真一假**

$\exists xP(x) \to \forall xP(x)$ 为 $0$ 当且仅当前件真（$P(a), P(b)$ 至少一真）且后件假（至少一假），即恰一真一假。B、C 满足；A 使前件假（公式为 $1$），D 使后件真（公式为 $1$）。故选 B、C。

### 第12题

#### 题目

下面蕴涵关系成立的是（多选）（ ）。

A. $\forall xP(x) \land \forall xQ(x) \Rightarrow \forall x(P(x) \lor Q(x))$
B. $\exists xP(x) \to \forall xQ(x) \Rightarrow \forall x(P(x) \to Q(x))$
C. $\forall xP(x) \to \forall xQ(x) \Rightarrow \forall x(P(x) \to Q(x))$
D. $\exists x\forall yA(x,y) \Rightarrow \forall y\exists xA(x,y)$

#### 答案与解析

**正确答案：ABD A、B、D 恒成立，C 可举反例**

A 项：前件真则 $P, Q$ 处处真，从而 $P \lor Q$ 处处真，成立。B 项：若 $\exists xP(x)$ 为假则 $P$ 处处假，$P \to Q$ 处处真；若 $\exists xP(x)$ 为真则由前件 $\forall xQ(x)$ 为真，$P \to Q$ 仍处处真；故后件恒真，成立。C 项反例：论域 $\{a,b\}$，$P(a) = T$，$P(b) = F$，$Q$ 恒假：前件 $\forall xP(x) \to \forall xQ(x)$ 为 $F \to F$（真），后件在 $a$ 处 $T \to F$ 为假，故蕴涵不成立。D 项是标准的 $\exists\forall \Rightarrow \forall\exists$（ Skolem 化方向），成立。故选 A、B、D。

### 第13题

#### 题目

下列推理步骤错在（ ）。① $\forall x\exists yF(x,y)$（前提）；② $\exists yF(z,y)$（全称消去①）；③ $F(z,c)$（存在消去②）；④ $\forall xF(x,c)$（全称推广③）；⑤ $\exists y\forall xF(x,y)$（存在推广④）。

A. ①→②
B. ②→③
C. ③→④
D. ④→⑤

#### 答案与解析

**正确答案：C 错在③→④：$c$ 依赖 $z$，不能对 $z$ 作全称推广**

（原卷第①步印作 $\forall y\exists yF(x,y)$，系 $\forall x$ 之误，此处据题意订正。）②全称消去得 $\exists yF(z,y)$ 合规；③存在消去引入新个体 $c$ 合规，但 $c$ 是依赖于 $z$ 的存在 witness；④对 $z$ 作全称推广时，因 $c$ 依赖于 $z$（$c$ 并非与 $z$ 无关的任意个体），违反全称推广的限制条件，故错在③→④，选 C。

## 题组三：逻辑判断（共3题）

### 第14题

#### 题目

下列命题相容吗？$A \to B$，$\lnot(B \lor C)$，$A$。（8分）

#### 答案与解析

**正确答案：不相容，可从三式推出矛盾 $F$，推证如下**

① $A \to B$（前提）；② $A$（前提）；③ $B$（由①②分离）；④ $\lnot(B \lor C)$（前提）；⑤ $\lnot B \land \lnot C$（由④德摩根）；⑥ $\lnot B$（由⑤化简）；⑦ $F$（由③⑥合取）。能推出矛盾，故三命题不相容。

### 第15题

#### 题目

用范式方法判断公式 $(P \to Q) \land (P \to R)$，$P \to Q \land R$ 是否等价。（10分）

#### 答案与解析

**正确答案：两式主合取范式相同，故等价，验证如下**

$(P \to Q) \land (P \to R) \iff (\lnot P \lor Q) \land (\lnot P \lor R) \iff (\lnot P \lor Q \lor R) \land (\lnot P \lor Q \lor \lnot R) \land (\lnot P \lor \lnot Q \lor R)$。$P \to Q \land R \iff \lnot P \lor (Q \land R) \iff (\lnot P \lor Q) \land (\lnot P \lor R)$，同样展开得 $(\lnot P \lor Q \lor R) \land (\lnot P \lor Q \lor \lnot R) \land (\lnot P \lor \lnot Q \lor R)$。两者主合取范式相同，故等价。

### 第16题

#### 题目

下列前提下结论是否有效？今天或者天晴或者下雨。如果天晴，我去看电影；若我去看电影，我就不看书。故我在看书时，说明今天下雨。（10分）

#### 答案与解析

**正确答案：结论有效，推证如下**

设 $P$：今天天晴，$Q$：今天下雨，$R$：我不看书（看书即 $\lnot R$），$S$：我看电影。符号化为：$P \lor Q$，$P \to S$，$S \to R \Rightarrow \lnot R \to Q$。① $P \to S$（前提）；② $S \to R$（前提）；③ $P \to R$（由①②三段论）；④ $\lnot R \to \lnot P$（由③逆否）；⑤ $P \lor Q$（前提）；⑥ $\lnot P \to Q$（由⑤等值）；⑦ $\lnot R \to Q$（由④⑥三段论）。结论有效。

## 题组四：计算题（共2题）

### 第17题

#### 题目

给定 $3$ 个命题：$P$：北京比天津人口多；$Q$：$2$ 大于 $1$；$R$：$15$ 是素数。求复合命题 $(Q \to R) \leftrightarrow (P \land \lnot R)$ 的真值。（5分）

#### 答案与解析

**正确答案：$0$**

$P$ 是真命题（北京人口多于天津），$Q$ 是真命题（$2 > 1$），$R$ 是假命题（$15 = 3 \times 5$ 是合数）。$(Q \to R) \leftrightarrow (P \land \lnot R) = (1 \to 0) \leftrightarrow (1 \land 1) = 0 \leftrightarrow 1 = 0$。

### 第18题

#### 题目

给定解释 $I$：$D = \{2,3\}$，$L(x,y)$ 为 $L(2,2) = L(3,3) = 1$，$L(2,3) = L(3,2) = 0$，求谓词合式公式 $\exists y\forall xL(x,y)$ 的真值。（7分）

#### 答案与解析

**正确答案：$0$**

$\exists y\forall xL(x,y) \iff \exists y(L(2,y) \land L(3,y)) \iff (L(2,2) \land L(3,2)) \lor (L(2,3) \land L(3,3)) \iff (1 \land 0) \lor (0 \land 1) = 0 \lor 0 = 0$。

## 题组五：逻辑推理（共2题）

### 第19题

#### 题目

所有有理数是实数，某些有理数是整数，因此某些实数是整数。（10分）

#### 答案与解析

**正确答案：符号化后经存在消去、全称消去与存在推广得到结论，证明如下**

设 $R(x)$：$x$ 是实数，$Q(x)$：$x$ 是有理数，$I(x)$：$x$ 是整数。前提：$\forall x(Q(x) \to R(x))$，$\exists x(Q(x) \land I(x))$；结论：$\exists x(R(x) \land I(x))$。① $\exists x(Q(x) \land I(x))$（前提）；② $Q(c) \land I(c)$（由①存在消去）；③ $\forall x(Q(x) \to R(x))$（前提）；④ $Q(c) \to R(c)$（由③全称消去）；⑤ $Q(c)$（由②化简）；⑥ $R(c)$（由④⑤分离）；⑦ $I(c)$（由②化简）；⑧ $R(c) \land I(c)$（由⑥⑦合取引入）；⑨ $\exists x(R(x) \land I(x))$（由⑧存在推广）。

### 第20题

#### 题目

符号化语句："有些病人相信所有的医生，但是病人都不相信骗子，所以医生都不是骗子"。并推证其结论。（10分）

#### 答案与解析

**正确答案：符号化为 $\exists x(F(x) \land \forall y(G(y) \to L(x,y)))$，$\forall x(F(x) \to \forall y(H(y) \to \lnot L(x,y))) \Rightarrow \forall x(G(x) \to \lnot H(x))$，推证如下**

设 $F(x)$：$x$ 是病人，$G(x)$：$x$ 是医生，$H(x)$：$x$ 是骗子，$L(x,y)$：$x$ 相信 $y$。⑴ $\exists x(F(x) \land \forall y(G(y) \to L(x,y)))$（前提）；⑵ $F(a) \land \forall y(G(y) \to L(a,y))$（由⑴存在消去）；⑶ $F(a)$（由⑵化简）；⑷ $\forall y(G(y) \to L(a,y))$（由⑵化简）；⑸ $\forall x(F(x) \to \forall y(H(y) \to \lnot L(x,y)))$（前提）；⑹ $F(a) \to \forall y(H(y) \to \lnot L(a,y))$（由⑸全称消去）；⑺ $\forall y(H(y) \to \lnot L(a,y))$（由⑶⑹分离）；⑻ $\forall y(L(a,y) \to \lnot H(y))$（由⑺等值）；⑼ $G(z) \to L(a,z)$（由⑷全称消去）；⑽ $L(a,z) \to \lnot H(z)$（由⑻全称消去）；⑾ $G(z) \to \lnot H(z)$（由⑼⑽三段论）；⑿ $\forall x(G(x) \to \lnot H(x))$（由⑾全称推广）。
