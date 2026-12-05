# lianxi-ch1

> 来源：`25dwj各章线代练习题.zip/dwj各章线代练习题/第1章练习题.pdf`（共 10 页，38 题）

## 题组一：第1章练习题单选题

### 第1题

#### 题目

一、单选题。设 $A$ 是 $t\times k$ 矩阵，$B$ 是 $k\times t$ 矩阵，若 $B$ 的第 $j$ 列元素全为零，则下列结论正确的是（ ）

A. $AB$ 的第 $j$ 行元素全为零
B. $AB$ 的第 $j$ 列元素全为零
C. $BA$ 的第 $j$ 行元素全为零
D. $BA$ 的第 $j$ 行元素全为零

#### 答案与解析

**正确答案：B $AB$ 的第 $j$ 列元素全为零**

$AB$ 的第 $j$ 列 $=A\times(B$ 的第 $j$ 列）$=A\times 0=0$。（注：原卷 C、D 两选项文字相同，疑 D 应为“$BA$ 的第 $j$ 列”，此处据原图如实转写，不影响答案为 B。）

### 第2题

#### 题目

设 $A$ 为 $n$ 阶方阵，$e_i$ 表示第 $i$ 个分量是 1、其余分量都是零的 $n$ 元列向量，则 $e_i^TAe_j=$（ ）

A. $A$ 的第 $(i,i)$ 元
B. $A$ 的第 $(j,j)$ 元
C. $A$ 的第 $(i,j)$ 元
D. $A$ 的第 $(j,i)$ 元

#### 答案与解析

**正确答案：C $A$ 的第 $(i,j)$ 元**

$Ae_j$ 是 $A$ 的第 $j$ 列，$e_i^T$ 取其第 $i$ 个分量，即 $a_{ij}$。

### 第3题

#### 题目

矩阵 $A$ 的分块形式为 $A=[a_1,a_2,\cdots,a_n]$，则 $A^T$ 的形式可以表示为

A. $A^T=\begin{bmatrix}a_1\\a_2\\\vdots\\a_n\end{bmatrix}$
B. $A^T=\begin{bmatrix}a_1^T\\a_2^T\\\vdots\\a_n^T\end{bmatrix}$
C. $A^T=[a_1^T,a_2^T,\cdots,a_n^T]$

#### 答案与解析

**正确答案：B $A^T=\begin{bmatrix}a_1^T\\a_2^T\\\vdots\\a_n^T\end{bmatrix}$**

$a_i$ 是列向量，转置后 $A$ 的第 $i$ 列变为 $A^T$ 的第 $i$ 行，即行向量 $a_i^T$ 纵向排列。A 把列向量直接作行，维数不对；C 把行向量横向排列，不对。

### 第4题

#### 题目

设 $A=\begin{bmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{bmatrix}$，$B=\begin{bmatrix}a_{21}&a_{22}&a_{23}\\a_{11}&a_{12}&a_{13}\\a_{31}+a_{11}&a_{32}+a_{12}&a_{33}+a_{13}\end{bmatrix}$，$P_1=\begin{bmatrix}0&1&0\\1&0&0\\0&0&1\end{bmatrix}$，$P_2=\begin{bmatrix}1&0&0\\0&1&0\\1&0&1\end{bmatrix}$，则（ ）正确

A. $AP_1P_2$
B. $AP_2P_1$
C. $P_1P_2A$
D. $P_2P_1A$

#### 答案与解析

**正确答案：C $P_1P_2A$**

$B$ 是对 $A$ 作行变换：第 3 行加第 1 行（左乘 $P_2$），再对调第 1、2 行（左乘 $P_1$），即 $B=P_1P_2A$。注意变换按从右到左的顺序作用于 $A$。

### 第5题

#### 题目

$\begin{pmatrix}1&2&0\\0&1&0\\0&0&1\end{pmatrix}\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}^{2020}=$（ ）

A. $\begin{pmatrix}9&12&15\\4&5&6\\7&8&9\end{pmatrix}$
B. $\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}$
C. $\begin{pmatrix}9&12&15\\7&8&9\\4&5&6\end{pmatrix}$
D. $\begin{pmatrix}12&9&15\\5&4&6\\8&7&9\end{pmatrix}$

#### 答案与解析

**正确答案：A $\begin{pmatrix}9&12&15\\4&5&6\\7&8&9\end{pmatrix}$**

右端对调阵自逆，2020 次方为单位阵。左乘把第 1 行变为原第 1 行加 2 倍第 2 行：$(1+8,2+10,3+12)=(9,12,15)$，其余行不变。

### 第6题

#### 题目

设 $B=(\alpha_1,\alpha_2,\alpha_3)=\begin{pmatrix}\beta_1^T\\\beta_2^T\\\beta_3^T\end{pmatrix}$ 分别是 $B$ 的列、行分块，$E_{1,3}B=$

A. $\begin{pmatrix}\beta_3^T\\\beta_2^T\\\beta_1^T\end{pmatrix}$
B. $(\alpha_3,\alpha_2,\alpha_1)$
C. $\begin{pmatrix}\beta_1^T+\beta_3^T\\\beta_2^T\\\beta_3^T\end{pmatrix}$
D. $(\alpha_1+\alpha_3,\alpha_2,\alpha_3)$

#### 答案与解析

**正确答案：A $\begin{pmatrix}\beta_3^T\\\beta_2^T\\\beta_1^T\end{pmatrix}$**

左乘 $E_{1,3}$ 是对调第 1、3 行，即行分块变为 $(\beta_3^T,\beta_2^T,\beta_1^T)^T$。B 是对调列（右乘的效果）；C、D 是倍加变换，不对。

### 第7题

#### 题目

已知 $A=(\alpha_1,\alpha_2,\alpha_3)$，$B=(\alpha_1+\alpha_2,\alpha_2+\alpha_3,\alpha_3+\alpha_1)$，$B=AP$，则 $P=$（ ）

A. $\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}$
B. $\begin{pmatrix}1&0&1\\1&1&0\\1&0&1\end{pmatrix}$
C. $\begin{pmatrix}0&1&1\\1&1&0\\0&1&1\end{pmatrix}$
D. $\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}$

#### 答案与解析

**正确答案：D $\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}$**

$B$ 的三列在 $A$ 的列基下的坐标依次为 $(1,1,0)^T$、$(0,1,1)^T$、$(1,0,1)^T$，纵向排列即 $P$。

### 第8题

#### 题目

$\begin{pmatrix}1&2&3&2\\2&4&2&1\\4&8&8&5\end{pmatrix}$ 的标准形是（ ）

A. $\begin{pmatrix}1&2&3&2\\0&0&1&1\\0&0&0&0\end{pmatrix}$
B. $\begin{pmatrix}1&2&0&17\\0&0&1&1\\0&0&0&0\end{pmatrix}$
C. $\begin{pmatrix}1&0&0&0\\0&0&1&0\\0&0&0&0\end{pmatrix}$
D. $\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&0\end{pmatrix}$

#### 答案与解析

**正确答案：D $\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&0\end{pmatrix}$**

原矩阵第 2 行减 2 倍第 1 行、第 3 行减 4 倍第 1 行后，后两行成比例，秩为 2。$3\times 4$ 矩阵秩 2 的标准形为 $\mathrm{diag}(1,1,0)$ 形式，即 D。A、B 是行阶梯形，C 主元位置不对。

## 题组二：第1章练习题多选题

### 第9题

#### 题目

二、多选题。设 $A$ 为 $4\times 5$ 型矩阵，$B$ 为 $5\times 4$ 型矩阵，$C$ 为 $4\times 1$ 型矩阵，$D$ 为 $5\times 4$ 型矩阵，判断下列哪些表达式是正确的（多选）

A. $BA$
B. $A(B+D)$
C. $ABC$
D. $AD+BC$
E. $ABABC$

#### 答案与解析

**正确答案：ABCE $BA$、$A(B+D)$、$ABC$、$ABABC$**

A：$5\times 4$ 乘 $4\times 5$ 得 $5\times 5$，可乘。B：$B+D$ 为 $5\times 4$，左乘 $A$ 得 $4\times 4$，可乘。C：$AB$ 为 $4\times 4$，再乘 $C$ 得 $4\times 1$，可乘。D：$AD$ 为 $4\times 4$，$BC$ 为 $5\times 1$，型不同不能相加。E：依次相乘 $4\times 4\to 4\times 5\to 4\times 4\to 4\times 1$，可乘。

### 第10题

#### 题目

对于矩阵的乘法，以下定律哪些不成立？（多选）

A. 结合律
B. 消去律
C. 交换律
D. 分配律

#### 答案与解析

**正确答案：BC 消去律、交换律**

矩阵乘法满足结合律与分配律；交换律一般不成立（$AB\ne BA$）；消去律不成立（$AB=AC$ 且 $A\ne O$ 不能推出 $B=C$）。

## 题组三：第1章练习题填空题

### 第11题

#### 题目

三、填空题。$\begin{bmatrix}1&2&-1\\-2&1&0\\1&0&3\end{bmatrix}\begin{bmatrix}3&3\\1&-1\\2&4\end{bmatrix}=\begin{pmatrix}a&b\\c&d\\e&f\end{pmatrix}$，则 $a=$______，$b=$______，$c=$______，$d=$______，$e=$______，$f=$______。

#### 答案与解析

**正确答案：$a=3$，$b=-3$，$c=-5$，$d=-7$，$e=9$，$f=15$**

逐行计算：第一行 $(3+2-2,3-2-4)=(3,-3)$；第二行 $(-6+1,-6-1)=(-5,-7)$；第三行 $(3+6,3+12)=(9,15)$。

### 第12题

#### 题目

$\begin{bmatrix}1&0&0\\0&1&0\\-2&0&1\end{bmatrix}\begin{bmatrix}2&3&6\\9&5&1\\4&7&8\end{bmatrix}\begin{bmatrix}0&1&0\\1&0&0\\0&0&1\end{bmatrix}=\begin{pmatrix}a&b&c\\d&e&f\\g&h&x\end{pmatrix}$，则 $x=$______。

#### 答案与解析

**正确答案：$-4$**

右乘对调第 1、2 列得 $\begin{pmatrix}3&2&6\\5&9&1\\7&4&8\end{pmatrix}$；左乘第 3 行减 2 倍第 1 行，$(3,3)$ 元 $=8-2\times 6=-4$。

### 第13题

#### 题目

设 $A=\begin{bmatrix}1&2\\x&-1\end{bmatrix}$，$B=\begin{bmatrix}2&y\\1&0\end{bmatrix}$，$AB=BA$，求 $x$ 和 $y$。$x=$______，$y=$______。

#### 答案与解析

**正确答案：$x=1$，$y=2$**

$AB=\begin{bmatrix}4&y\\2x-1&xy\end{bmatrix}$，$BA=\begin{bmatrix}2+xy&4-y\\1&2\end{bmatrix}$。比较得 $y=4-y$，$2x-1=1$，即 $y=2$，$x=1$（且 $xy=2$ 一致）。

### 第14题

#### 题目

设 $a\in\mathbb{R}^n$，$k=a^Ta\ne 0$，$A=E-aa^T$，$B=E+3aa^T$，$AB=E$，求 $k$。

#### 答案与解析

**正确答案：$\frac{2}{3}$**

$AB=(E-aa^T)(E+3aa^T)=E+2aa^T-3(a^Ta)aa^T=E+(2-3k)aa^T=E$，故 $2-3k=0$，$k=2/3$。

### 第15题

#### 题目

已知 $\alpha=[1,2,-1]^T$，且 $(\alpha\alpha^T)^{15}=k(\alpha\alpha^T)$，则 $k=$______。

#### 答案与解析

**正确答案：$6^{14}$**

$(\alpha\alpha^T)^{15}=(\alpha^T\alpha)^{14}(\alpha\alpha^T)$，$\alpha^T\alpha=1+4+1=6$，故 $k=6^{14}$。

### 第16题

#### 题目

设 $\begin{pmatrix}1&2\\-1&3\end{pmatrix}\xrightarrow[r_2+r_1]{r_1+r_2}B$，$B=\begin{pmatrix}a&b\\c&d\end{pmatrix}$，$a=$______，$b=$______，$c=$______，$d=$______。

#### 答案与解析

**正确答案：$a=0$，$b=5$，$c=-1$，$d=8$**

按从上到下的顺序依次作行变换：先 $r_1+r_2\to r_1$ 得第一行 $(0,5)$；再用更新后的第一行作 $r_2+r_1\to r_2$，得第二行 $(-1,3)+(0,5)=(-1,8)$。

## 题组四：第1章练习题判断题

### 第17题

#### 题目

四、判断题。$(A+B)^2=A^2+2AB+B^2$。

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

$(A+B)^2=A^2+AB+BA+B^2$，$A,B$ 不一定可交换，$AB+BA$ 未必等于 $2AB$。

### 第18题

#### 题目

设 $A$ 和 $E$ 为同阶矩阵，下式是否正确：$(A+E)^2=A^2+2A+E$。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

$A$ 与 $E$ 可交换，$(A+E)^2=A^2+2AE+E^2=A^2+2A+E$。

### 第19题

#### 题目

设 $A$ 和 $E$ 为同阶矩阵，下式是否正确：$(A+E)(A-E)=(A-E)(A+E)$。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

$A$ 与 $E$ 可交换，两边展开都是 $A^2-E$，故相等。

### 第20题

#### 题目

下式是否正确：若 $A^2=O$，则 $A=O$。

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

反例：$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}\ne O$，但 $A^2=O$。

### 第21题

#### 题目

对称阵的第 $i$ 行与第 $i$ 列的对应元素相等。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

对称阵 $a_{ij}=a_{ji}$，第 $i$ 行的第 $j$ 个元素与第 $i$ 列的第 $j$ 个元素都是 $a_{ij}$，对应相等。

### 第22题

#### 题目

若 $A$ 为反对称阵，则 $A^k$ 也为反对称阵（$k$ 为正整数）。

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

$(A^k)^T=(A^T)^k=(-A)^k=(-1)^kA^k$，$k$ 为偶数时 $A^k$ 是对称阵而非反对称阵，须分奇偶讨论。

### 第23题

#### 题目

若 $A^2=E$，则 $A=E$ 或 $A=-E$。

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

反例：$A=\mathrm{diag}(1,-1)$，$A^2=E$ 但 $A\ne\pm E$。

### 第24题

#### 题目

设 $A,B$ 是 $n$ 阶方阵，则 $(AB)^2=A^2B^2\Rightarrow AB=BA$。

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

反例：$A=\begin{pmatrix}1&1\\0&0\end{pmatrix}$，$B=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，则 $AB=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，$(AB)^2=A^2B^2=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，但 $BA=\begin{pmatrix}1&1\\0&0\end{pmatrix}\ne AB$。

### 第25题

#### 题目

设 $A,B$ 是 $n$ 阶方阵，则 $(AB)^2=A^2B^2\Leftarrow AB=BA$。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

若 $AB=BA$，则 $(AB)^2=ABAB=AABB=A^2B^2$。

### 第26题

#### 题目

设 $A$ 为 $n$ 阶方阵，且 $A^2=A$，则 $A=E$ 或 $A=O$。

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

反例：$A=\mathrm{diag}(1,0)$（或任意非零非单位的投影矩阵），$A^2=A$ 但 $A\ne E,O$。

### 第27题

#### 题目

设 $A,B,C,D$ 都是 $n$ 阶方阵，若 $AB=CD$，问是否对任意 $n$ 阶方阵 $X$ 都有 $AXB=CXD$。

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

矩阵乘法没有这样的代入律。反例：取 $A=C=E$，$B=D\ne E$，则 $AB=CD$ 成立，但取 $X$ 与 $B$ 不可交换时 $AXB=XB\ne BX=CXD$。

### 第28题

#### 题目

对任意矩阵 $A$，$A^TA$ 与 $AA^T$ 都是对称阵。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

$(A^TA)^T=A^TA^{TT}=A^TA$，同理 $(AA^T)^T=AA^T$，都是对称阵。

### 第29题

#### 题目

对任意矩阵 $A$，$A+A^T$ 是对称阵。

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

$A$ 非方阵时 $A+A^T$ 根本无意义（型不同不能相加），命题不成立。只对方阵才有 $(A+A^T)^T=A+A^T$。

### 第30题

#### 题目

若 $a$ 和 $b$ 都是 $n$ 元列向量，则 $a^Tb=b^Ta$。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

两边都是数（1 阶矩阵），数的转置等于自身：$b^Ta=(b^Ta)^T=a^Tb$。

### 第31题

#### 题目

若 $a$ 和 $b$ 都是 $n$ 元列向量，则 $ab^T=ba^T$。

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

$ab^T$ 与 $ba^T$ 互为转置，一般不相等。反例：$a=(1,0)^T$，$b=(0,1)^T$，$ab^T=\begin{pmatrix}0&1\\0&0\end{pmatrix}\ne\begin{pmatrix}0&0\\1&0\end{pmatrix}=ba^T$。

### 第32题

#### 题目

对任意的 $n$ 元列向量 $u$，都有 $(uu^T)(uu^T)=(u^Tu)(uu^T)$。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

$(uu^T)(uu^T)=u(u^Tu)u^T=(u^Tu)(uu^T)$（$u^Tu$ 是数，可提出来）。

### 第33题

#### 题目

只用倍加行变换能把方阵 $A$ 化为下三角阵。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

倍加行变换对应左乘行列式为 1 的矩阵。取 $T$ 的第 $i$ 行与 $A$ 的第 $i+1,\cdots,n$ 列都正交（非零解恒存在，且可逐行选得线性无关并调整行列式为 1），则 $TA$ 为下三角阵；行列式为 1 的矩阵可表为倍加矩阵之积。

### 第34题

#### 题目

若 $A$ 与 $B$ 等价，则 $B$ 与 $A$ 等价。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

等价即经初等变换互化，初等变换皆可逆，故等价关系对称。

### 第35题

#### 题目

一次对调可用三次倍加和一次倍乘表示。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

如 $\begin{pmatrix}0&1\\1&0\end{pmatrix}
=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}1&0\\1&1\end{pmatrix}\begin{pmatrix}1&-1\\0&1\end{pmatrix}$（一次倍乘、三次倍加），一般情形同理。

### 第36题

#### 题目

若 $A$ 与 $B$ 等价，$B$ 与 $C$ 等价，则 $A$ 与 $C$ 等价。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

等价关系满足传递性（初等变换的复合仍是初等变换的复合）。

### 第37题

#### 题目

矩阵 $A$ 只经过初等行变换就可以化成标准形。

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

初等行变换只能化为行阶梯形/行最简形；标准形 $\mathrm{diag}(E_r,O)$ 一般还需列变换才能得到。

### 第38题

#### 题目

$\begin{pmatrix}E_{i,j}(k)&O\\O&E\end{pmatrix}$ 是倍加阵，$\begin{pmatrix}E&O\\O&E_{i,j}(k)\end{pmatrix}$ 不是倍加阵。

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

前半对：左上嵌入倍加块仍是单位阵经一次倍加得到。后半错：右下嵌入同样只是单位阵的某个非对角元变为 $k$（行列指标平移），仍是一次倍加得到的初等矩阵，即仍是倍加阵。整个“前者是、后者不是”的断言不成立。
