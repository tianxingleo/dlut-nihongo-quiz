# set-12

> 来源：`习题集15套（包含离散数学1和2）.pdf`（卷十二，共6页，24题）

## 题组一：填空题（共7题）

### 第1题

#### 题目

设集合 $A = \{1,2,3,4,5,6,7,8,9,10\}$，定义 $A$ 上的二元关系"$\le$"为 $x \le y \iff x \mid y$（$x$ 整除 $y$），则 $x \lor y =$＿＿＿。

#### 答案与解析

**正确答案：$\mathrm{LCM}(x,y)$（$x$ 与 $y$ 的最小公倍数）**

整除偏序中 $x \lor y$ 是 $x, y$ 的最小上界，即同时被 $x, y$ 整除的最小正整数，也就是最小公倍数 $\mathrm{LCM}(x,y)$。

### 第2题

#### 题目

设 $A = \{x \mid x = 2^n, n \in N\}$，定义 $A$ 上的二元运算为普通乘法、除法和加法，则代数系统 $\langle A, * \rangle$ 中运算 $*$ 关于＿＿＿运算具有封闭性。

#### 答案与解析

**正确答案：乘法**

$2^m \cdot 2^n = 2^{m+n} \in A$，乘法封闭。除法不封闭（如 $1 \div 2 = 1/2 \notin A$），加法不封闭（如 $1 + 2 = 3 \notin A$）。

### 第3题

#### 题目

设集合 $S = \{\alpha, \beta, \gamma, \delta, \zeta\}$，$S$ 上的运算 $*$ 定义为（行左乘列上）：$\alpha$ 行：$\alpha, \beta, \gamma, \delta, \zeta$；$\beta$ 行：$\beta, \delta, \alpha, \gamma, \delta$；$\gamma$ 行：$\gamma, \alpha, \beta, \alpha, \beta$；$\delta$ 行：$\delta, \alpha, \gamma, \delta, \gamma$；$\zeta$ 行：$\zeta, \delta, \alpha, \gamma, \zeta$。则代数系统 $\langle S, * \rangle$ 中幺元是＿＿＿，$\beta$ 左逆元是＿＿＿，无左逆元的元素是＿＿＿。

#### 答案与解析

**正确答案：幺元是 $\alpha$；$\beta$ 的左逆元是 $\gamma$、$\delta$；无左逆元的元素是 $\zeta$**

$\alpha$ 行与 $\alpha$ 列均为原序，故 $\alpha$ 是幺元。$x$ 是 $a$ 的左逆元指 $x * a = \alpha$：$\beta$ 列（$x * \beta$）中 $\gamma * \beta = \alpha$ 且 $\delta * \beta = \alpha$，故 $\beta$ 的左逆元为 $\gamma$、$\delta$。逐一检查：$\alpha$ 的左逆元是 $\alpha$；$\gamma$ 列中 $\beta * \gamma = \alpha$、$\zeta * \gamma = \alpha$，故 $\gamma$ 有左逆元 $\beta$、$\zeta$；$\delta$ 列中 $\gamma * \delta = \alpha$，故 $\delta$ 有左逆元 $\gamma$；$\zeta$ 列（$\zeta, \delta, \beta, \gamma, \zeta$）无 $\alpha$，故 $\zeta$ 无左逆元。

### 第4题

#### 题目

在群坯、半群、独异点、群中＿＿＿满足消去律。

#### 答案与解析

**正确答案：群**

群中每个元素可逆，由 $a * b = a * c$ 左乘 $a^{-1}$ 得 $b = c$（右消去同理），满足消去律。群坯、半群、独异点一般不满足（如零元 $0 \cdot a = 0 \cdot b$ 推不出 $a = b$）。

### 第5题

#### 题目

设 $\langle G, * \rangle$ 是由元素 $a \in G$ 生成的循环群，且 $|G| = n$，则 $G =$＿＿＿。

#### 答案与解析

**正确答案：$G = \{a, a^2, \cdots, a^{n-1}, a^n = e\}$**

$n$ 阶循环群由生成元 $a$ 的幂组成：$a^1, a^2, \cdots, a^{n-1}$ 互异，$a^n = e$（幺元），共 $n$ 个元素。

### 第6题

#### 题目

拉格朗日定理说明若 $\langle H, * \rangle$ 是群 $\langle G, * \rangle$ 的子群，则可建立 $G$ 中的等价关系 $R =$＿＿＿。若 $|G| = n$，$|H| = m$，则 $m$ 和 $n$ 关系为＿＿＿。

#### 答案与解析

**正确答案：$R = \{\langle a,b \rangle \mid a \in G, b \in G, a^{-1} * b \in H\}$；$m \mid n$（$m$ 整除 $n$）**

子群 $H$ 诱导左陪集等价关系：$a \sim b \iff a^{-1} * b \in H$。拉格朗日定理：子群的阶整除群的阶，即 $m \mid n$。

### 第7题

#### 题目

设 $f$ 是由群 $\langle G, \bigstar \rangle$ 到群 $\langle G', * \rangle$ 的同态映射，$e'$ 是 $G'$ 中的幺元，则 $f$ 的同态核 $\mathrm{Ker}(f) =$＿＿＿。

#### 答案与解析

**正确答案：$\{x \mid x \in G \text{且} f(x) = e'\}$**

同态核是映到像群幺元的原像全体，即 $f(x) = e'$ 的 $x \in G$ 之集合，它是 $G$ 的正规子群。

## 题组二：选择题（共10题）

### 第8题

#### 题目

设 $f$ 是由群 $\langle G, \bigstar \rangle$ 到群 $\langle G', * \rangle$ 的同态映射，则 $\ker(f)$ 是（ ）。

A. $G'$ 的子群
B. $G$ 的子群
C. 包含 $G'$
D. 包含 $G$

#### 答案与解析

**正确答案：B $G$ 的子群（还是正规子群）**

$\ker(f) = \{x \in G \mid f(x) = e'\}$ 是定义域 $G$ 的子集，可验证对运算封闭且含逆元，是 $G$ 的子群（进一步是正规子群）。它不是 $G'$ 的子群，也不包含 $G$ 或 $G'$。故选 B。

### 第9题

#### 题目

设 $\langle A, +, \cdot \rangle$ 是环，$\forall a, b \in A$，$a \cdot b$ 的关于"$+$"的逆元是（多选）（ ）。

A. $(-a) \cdot (-b)$
B. $(-a) \cdot b$
C. $a \cdot (-b)$
D. $a \cdot b$

#### 答案与解析

**正确答案：BC $(-a) \cdot b$ 与 $a \cdot (-b)$ 都等于 $-(a \cdot b)$**

环中 $(-a) \cdot b = -(a \cdot b)$ 且 $a \cdot (-b) = -(a \cdot b)$（由分配律：$a \cdot b + (-a) \cdot b = (a + (-a)) \cdot b = 0 \cdot b = 0$），故 B、C 都是 $a \cdot b$ 的加法逆元。A 项 $(-a) \cdot (-b) = a \cdot b$ 是其自身，一般不是逆元。D 项是其自身。故选 B、C。

### 第10题

#### 题目

设 $\langle A, +, \cdot \rangle$ 是一代数系统且 $\langle A, + \rangle$ 是 Abel 群，如果还满足（ ），$\langle A, +, \cdot \rangle$ 是域。

A. $\langle A, \cdot \rangle$ 是独异点且 $\cdot$ 对 $+$ 可分配
B. $\langle A - \{\theta\}, \cdot \rangle$ 是独异点，无零因子且 $\cdot$ 对 $+$ 可分配
C. $\langle A - \{\theta\}, \cdot \rangle$ 是 Abel 群且无零因子
D. $\langle A - \{\theta\}, \cdot \rangle$ 是 Abel 群且 $\cdot$ 对 $+$ 可分配

#### 答案与解析

**正确答案：D 非零元乘法交换群加分配律即域，C 缺分配律**

域要求 $\langle A, + \rangle$ 是 Abel 群、$\langle A - \{\theta\}, \cdot \rangle$ 是 Abel 群，且乘法对加法可分配。D 项恰为这三条（$\theta$ 为加法幺元/零元），故是域。A 项只得含幺环。B 项缺乘法交换性。C 项虽有乘法交换群但缺分配律（没有分配律连环都不是），故不是域。故选 D。

### 第11题

#### 题目

设 $\langle A, +, \cdot \rangle$ 是一代数系统，$+$、$\cdot$ 为普通加法和乘法运算，当 $A$ 为（ ）时，$\langle A, +, \cdot \rangle$ 是域。

A. $\{x \mid x = a + b\sqrt{5}, a, b \text{均为有理数}\}$
B. $\{x \mid x = a + b\sqrt[3]{5}, a, b \text{均为有理数}\}$
C. $\{x \mid x = \dfrac{a}{b}, a, b \in I_+, \text{且} a \ne kb\}$
D. $\{x \mid x \ge 0, x \in I\}$

#### 答案与解析

**正确答案：A 二次域 $\mathbb{Q}(\sqrt{5})$ 对四则运算封闭**

A 项是二次域：加减乘封闭，非零元 $a + b\sqrt{5}$ 的逆为 $\dfrac{a - b\sqrt{5}}{a^2 - 5b^2}$ 仍在集合中，是域。B 项对乘法不封闭（如 $\sqrt[3]{5} \cdot \sqrt[3]{5} = \sqrt[3]{25}$ 不在集合中）。C 项所列分数组成的集合对加法不封闭（且缺幺元），不是域。D 项非负整数集加法逆元不存在。故选 A。

### 第12题

#### 题目

设 $\langle A, \le \rangle$ 是一个格，由格诱导的代数系统为 $\langle A, \lor, \land \rangle$，则（ ）成立。

A. $\langle A, \lor, \land \rangle$ 满足 $\lor$ 对 $\land$ 的分配律
B. $\forall a, b \in A$，$a \le b \iff a \lor b = b$
C. $\forall a, b, c \in A$，若 $a \lor b = a \lor c$ 则 $b = c$
D. $\forall a, b \in A$，有 $a \lor (a \land b) = b$ 且 $a \land (a \lor b) = b$

#### 答案与解析

**正确答案：B $a \le b \iff a \lor b = b$ 是格的基本性质**

B 项是偏序与代数运算的联系，不等式与等式互推，成立。A 项：一般格不满足分配律（仅分配格满足）。C 项：格无消去律。D 项：吸收律应为 $a \lor (a \land b) = a$ 且 $a \land (a \lor b) = a$（等于 $a$ 而非 $b$）。故选 B。

### 第13题

#### 题目

设 $\langle A, \le \rangle$ 是偏序集，"$\le$"定义为：$\forall a, b \in A$，$a \le b \iff a \mid b$，则当 $A =$（ ）时，$\langle A, \le \rangle$ 是格。

A. $\{1,2,3,4,6,12\}$
B. $\{1,2,3,4,6,8,12,14\}$
C. $\{1,2,3,\cdots,12\}$
D. $\{1,2,3,4\}$

#### 答案与解析

**正确答案：A $12$ 的因子格中任意两元的 $\gcd$ 与 $\mathrm{lcm}$ 都在集合中**

整除偏序中 $a \lor b = \mathrm{lcm}(a,b)$，$a \land b = \gcd(a,b)$。A 项任意两元的 $\gcd$ 与 $\mathrm{lcm}$ 都落在集合中（如 $\mathrm{lcm}(3,4) = 12$，$\gcd(4,6) = 2$），是格。B 项 $\mathrm{lcm}(6,8) = 24 \notin B$。C 项 $\mathrm{lcm}(5,7) = 35 \notin C$。D 项 $\mathrm{lcm}(2,3) = 6 \notin D$。故选 A。

### 第14题

#### 题目

设 $\langle A, \lor, \land \rangle$ 是由格 $\langle A, \le \rangle$ 诱导的代数系统，若对 $\forall a, b, c \in A$，当 $b \le a$ 时，有（ ）则 $\langle A, \le \rangle$ 是模格。

A. $a \land (b \lor c) = b \lor (a \land c)$
B. $c \land (a \lor c) = a \lor (b \land c)$
C. $a \lor (b \land c) = b \land (a \lor c)$
D. $c \lor (a \land c) = b \land (a \lor c)$

#### 答案与解析

**正确答案：A 模恒等式为 $b \le a \Rightarrow a \land (b \lor c) = b \lor (a \land c)$**

模格的定义条件正是：当 $b \le a$ 时 $a \land (b \lor c) = b \lor (a \land c)$（模恒等式），选 A。B、C、D 三项变量位置错乱，不是模恒等式。

### 第15题

#### 题目

在（ ）中，补元是唯一的。

A. 有界格
B. 有补格
C. 分配格
D. 有补分配格

#### 答案与解析

**正确答案：D 有补保证存在，分配保证至多一个**

分配格中任一元的补元至多一个（若 $b, c$ 都是 $a$ 的补元，由分配律 $b = b \land 1 = b \land (a \lor c) = (b \land a) \lor (b \land c) = 0 \lor (b \land c) = b \land c$，同理 $c = b \land c$，故 $b = c$）；有补保证每个元至少一个补元。两者结合则补元存在唯一，选 D。单独的有界格、有补格、分配格都不保证唯一。

### 第16题

#### 题目

在布尔代数 $\langle A, \lor, \land, \bar{\ } \rangle$ 中，$b \land \bar{c} = 0$ 当且仅当（ ）。

A. $b \le \bar{c}$
B. $\bar{c} \le b$
C. $b \le c$
D. $c \le b$

#### 答案与解析

**正确答案：C $b \land \lnot c = 0 \iff b \le c$**

$b \land \bar{c} = 0$ 表示 $b$ 与 $c$ 的补不交，即 $b$ 蕴涵 $c$，等价于 $b \le c$（$b \lor c = c$），选 C。A、B 把补元位置放错，D 方向相反。

### 第17题

#### 题目

设 $\langle A, \lor, \land, \bar{\ } \rangle$ 是布尔代数，$f$ 是从 $A^n$ 到 $A$ 的函数，则（多选）（ ）。

A. $f$ 是布尔代数
B. $f$ 能表示成析取范式，也能表示成合取范式
C. 若 $A = \{0,1\}$，则 $f$ 一定能表示成析取范式，也能表示成合取范式
D. 若 $f$ 是布尔函数，它一定能表示成析（合）取范式

#### 答案与解析

**正确答案：CD 二值开关函数与布尔函数可表示为范式，A、B 不成立**

A 项：$f$ 是函数不是代数系统。B 项：一般布尔代数 $A$ 上的任意函数未必能表示成范式（缺 $A = \{0,1\}$ 或布尔函数的前提）。C 项：二值开关函数必可表示成主析取/主合取范式（完全归纳/香农展开），成立。D 项：布尔函数按定义即能表示成范式的函数，成立。故选 C、D。

## 题组三：函数复合表（共1题）

### 第18题

#### 题目

设 $A = \{1,2\}$，$A$ 上所有函数的集合记为 $A^A$，$\circ$ 是函数的复合运算，试给出 $A^A$ 上运算 $\circ$ 的运算表，并指出 $A^A$ 中是否有幺元，哪些元素有逆元。（8分）

#### 答案与解析

**正确答案：运算表如下；$f_1$ 为幺元；$f_1$ 和 $f_4$ 有逆元**

$|A| = 2$，故 $A$ 上共 $2^2 = 4$ 个不同函数，记 $f_1$（恒等：$f_1(1) = 1$，$f_1(2) = 2$），$f_2$（常 $1$），$f_3$（常 $2$），$f_4$（交换：$f_4(1) = 2$，$f_4(2) = 1$）。复合运算表（行左复合列上，先作用列函数再作用行函数）：

| $\circ$ | $f_1$ | $f_2$ | $f_3$ | $f_4$ |
|---|---|---|---|---|
| $f_1$ | $f_1$ | $f_2$ | $f_3$ | $f_4$ |
| $f_2$ | $f_2$ | $f_2$ | $f_2$ | $f_2$ |
| $f_3$ | $f_3$ | $f_3$ | $f_3$ | $f_3$ |
| $f_4$ | $f_4$ | $f_3$ | $f_2$ | $f_1$ |

其中 $f_4 \circ f_2 = f_3$（常 $1$ 经交换变常 $2$），$f_4 \circ f_3 = f_2$，$f_4 \circ f_4 = f_1$。$f_1$ 行列均为原序，是幺元；$f_1$（逆为自身）与 $f_4$（$f_4 \circ f_4 = f_1$，逆为自身）有逆元，$f_2, f_3$ 无逆元。

## 题组四：证明题（共5题）

### 第19题

#### 题目

设 $\langle R, * \rangle$ 是一个代数系统，$*$ 是 $R$ 上二元运算，$\forall a, b \in R$，$a * b = a + b + a \cdot b$，则 $0$ 是幺元且 $\langle R, * \rangle$ 是独异点。（8分）

#### 答案与解析

**正确答案：验证幺元、封闭性与结合律，证明如下**

[幺] $\forall a \in R$，$0 * a = 0 + a + 0 \cdot a = a$，$a * 0 = a + 0 + a \cdot 0 = a$，故 $0$ 为幺元。[乘] $\forall a, b \in R$，$a * b = a + b + a \cdot b \in R$（$+$, $\cdot$ 在 $R$ 封闭），故 $*$ 封闭。[群] $\forall a, b, c \in R$，$(a*b)*c = (a + b + a\cdot b) + c + (a + b + a\cdot b)\cdot c = a + b + c + a\cdot b + a\cdot c + b\cdot c + a\cdot b\cdot c$，$a*(b*c)$ 展开得同样结果，故 $(a*b)*c = a*(b*c)$。因此 $\langle R, * \rangle$ 是独异点。

### 第20题

#### 题目

设 $\langle G, * \rangle$ 是 $n$ 阶循环群，$G = (a)$，设 $b = a^k$，$k \in I_+$，则元素 $b$ 的阶为 $n/d$，这里 $d = \mathrm{GCD}(n, k)$。（10分）

#### 答案与解析

**正确答案：记 $n = d n_1$，先证 $b^{n_1} = e$，再证 $n_1$ 最小，证明如下**

设 $d = \mathrm{GCD}(n,k)$，$n = d n_1$，$k = d k_1$（$\gcd(n_1,k_1) = 1$）。（1）$b^{n_1} = (a^k)^{n_1} = a^{kn_1} = a^{dn_1k_1} = (a^n)^{k_1} = e$。（2）设 $b$ 的阶为 $m$，则 $m \mid n_1$（因 $b^{n_1} = e$）。若 $m < n_1$，由 $b^m = e$ 得 $a^{km} = e$，故 $n \mid km$，即 $dn_1 \mid dk_1m$，$n_1 \mid k_1m$。$\gcd(n_1,k_1) = 1$ 蕴涵 $n_1 \mid m$，与 $m \mid n_1$ 且 $m < n_1$ 矛盾。故 $m = n_1$，即 $b$ 的阶为 $n_1 = n/d$。

### 第21题

#### 题目

证明如果 $f$ 是由 $\langle A, \bigstar \rangle$ 到 $\langle B, * \rangle$ 的同态映射，$g$ 是由 $\langle B, * \rangle$ 到 $\langle C, \triangle \rangle$ 的同态映射，则 $g \circ f$ 是由 $\langle A, \bigstar \rangle$ 到 $\langle C, \triangle \rangle$ 的同态映射。（6分）

#### 答案与解析

**正确答案：逐层用同态定义验证 $(g \circ f)(a \bigstar b) = (g \circ f)(a) \triangle (g \circ f)(b)$，证明如下**

$\forall a, b \in A$，$(g \circ f)(a \bigstar b) = g(f(a \bigstar b)) = g(f(a) * f(b)) = g(f(a)) \triangle g(f(b)) = (g \circ f)(a) \triangle (g \circ f)(b)$。故 $g \circ f$ 是同态映射。

### 第22题

#### 题目

设 $\langle A, +, \cdot \rangle$ 是一个含幺环，且任意 $a \in A$ 都有 $a \cdot a = a$，若 $|A| \ge 3$ 则 $\langle A, +, \cdot \rangle$ 不可能是整环。（8分）

#### 答案与解析

**正确答案：反证：取异于 $0, 1$ 的幂等元 $a$，则 $a(a - 1) = 0$ 给出零因子，证明如下**

反证：设 $\langle A, +, \cdot \rangle$ 是整环。因 $|A| \ge 3$，有 $a \in A$ 使 $a \ne \theta$ 且 $a \ne 1$，且 $a \cdot a = a$。于是 $a \ne \theta$，$a - 1 \ne \theta$，但 $a \cdot (a - 1) = a \cdot a - a = a - a = \theta$，与整环无零因子矛盾。故 $\langle A, +, \cdot \rangle$ 不可能是整环。

### 第23题

#### 题目

$K = \{1,2,5,10,11,22,55,110\}$ 是 $110$ 的所有整因子的集合，证明：具有全上界 $110$ 和全下界 $1$ 的代数系统 $\langle K, \mathrm{LCM}, \mathrm{GCD}, '\ \rangle$ 是一个布尔代数（$\forall x \in K$，$x' = 110/x$）。（10分）

#### 答案与解析

**正确答案：先证 $\langle K, \mid \rangle$ 是分配格（Hass 图为八元布尔格，不含 $M_3$、$N_5$ 子格），再证每元有补元，证明如下**

![原卷附图](./banks/sophomore/img/sophomore-discrete-2/set-12-01.webp)

（1）$\langle K, \mathrm{LCM}, \mathrm{GCD}, ' \rangle$ 是由格 $\langle K, \mid \rangle$ 诱导的。$110 = 2 \times 5 \times 11$ 无平方因子，Hass 图为八元立方体（底层 $1$，中层 $2, 5, 11$ 与 $10, 22, 55$，顶层 $110$）[原卷附图：卷十二哈斯图]，不含与五元格 $M_3$、$N_5$ 同构的子格，故 $\langle K, \mid \rangle$ 是分配格。（2）$\forall x \in K$，取 $x' = 110/x$，则 $\mathrm{LCM}(x,x') = 110$，$\mathrm{GCD}(x,x') = 1$（如 $22' = 5$，$\mathrm{LCM}(22,5) = 110$，$\mathrm{GCD}(22,5) = 1$），即每元有补元。故 $\langle K, \mathrm{LCM}, \mathrm{GCD}, ' \rangle$ 是有补分配格，即布尔代数。

## 题组五：布尔表达式（共1题）

### 第24题

#### 题目

设 $E(x_1, x_2, x_3) = (x_1 \land \bar{x_2}) \lor (x_2 \land \bar{x_3}) \lor (\bar{x_1} \land x_3)$ 是布尔代数 $\langle \{0,1\}, \lor, \land, \bar{\ } \rangle$ 上的一个布尔表达式，试写出其析取范式和合取范式。（10分）

#### 答案与解析

**正确答案：函数表为 $000 \to 0$，$001, 010, 011, 100, 101, 110 \to 1$，$111 \to 0$；析取范式为六个极小项之析取，合取范式为两个极大项之合取，如下**

函数表：$E(0,0,0) = 0$，$E(0,0,1) = E(0,1,0) = E(0,1,1) = E(1,0,0) = E(1,0,1) = E(1,1,0) = 1$，$E(1,1,1) = 0$（$E$ 为真当且仅当三元不全相等）。析取范式（主析取）：$(\lnot x_1 \land \lnot x_2 \land x_3) \lor (\lnot x_1 \land x_2 \land \lnot x_3) \lor (\lnot x_1 \land x_2 \land x_3) \lor (x_1 \land \lnot x_2 \land \lnot x_3) \lor (x_1 \land \lnot x_2 \land x_3) \lor (x_1 \land x_2 \land \lnot x_3)$。合取范式（主合取）：$(x_1 \lor x_2 \lor x_3) \land (\lnot x_1 \lor \lnot x_2 \lor \lnot x_3)$。
