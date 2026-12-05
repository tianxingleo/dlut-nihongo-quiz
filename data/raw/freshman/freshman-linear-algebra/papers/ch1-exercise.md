# ch1-exercise

> 来源：`ppt_2025_张旭/1-x第1章习题.pdf`（共 14 页，15 题）

## 题组一：习题1-1

### 第1题

#### 题目

习题1-1第13题。证明：对任意矩阵 $A$，$A^TA$ 和 $AA^T$ 都是对称阵。

#### 答案与解析

**正确答案：$(A^TA)^T=A^TA$，$(AA^T)^T=AA^T$，故二者均为对称阵**

$(A^TA)^T=A^T(A^T)^T=A^TA$，$(AA^T)^T=(A^T)^TA^T=AA^T$。（卷面有证明，已核对。）

### 第2题

#### 题目

习题1-1第14题。设 $A$ 和 $B$ 分别是 $n$ 阶对称阵和反对称阵，$P$ 是 $n$ 阶方阵，证明：(1) $P^TAP$ 是对称阵；(2) $P^TBP$ 是反对称阵；(3) $AB$ 是反对称阵 $\iff AB=BA$；(4) $AB-BA$ 和 $AB+BA$ 分别是对称阵和反对称阵。

#### 答案与解析

**正确答案：(1)(2)直接验算转置成立；(3) $(AB)^T=-BA$，故 $(AB)^T=-AB\iff AB=BA$；(4) $(AB-BA)^T=AB-BA$，$(AB+BA)^T=-(AB+BA)$**

已知 $A^T=A$，$B^T=-B$。(1) $(P^TAP)^T=P^TA^T(P^T)^T=P^TAP$，故为对称阵。(2) $(P^TBP)^T=P^TB^T(P^T)^T=-P^TBP$，故为反对称阵。(3) $(AB)^T=B^TA^T=-BA$，于是 $AB$ 反对称（即 $(AB)^T=-AB$）当且仅当 $AB=BA$。(4) $(AB-BA)^T=(AB)^T-(BA)^T=B^TA^T-A^TB^T=-BA+AB=AB-BA$，故为对称阵；$(AB+BA)^T=(AB)^T+(BA)^T=B^TA^T+A^TB^T=-BA-AB=-(AB+BA)$，故为反对称阵。（卷面有证明，已核对。）

### 第3题

#### 题目

习题1-1第15题。设 $A$ 为 $n$ 阶方阵，证明 $A+A^T$ 是对称阵，$A-A^T$ 是反对称阵。

#### 答案与解析

**正确答案：$(A+A^T)^T=A+A^T$，$(A-A^T)^T=-(A-A^T)$**

$(A+A^T)^T=A^T+(A^T)^T=A^T+A=A+A^T$，故为对称阵；$(A-A^T)^T=A^T-(A^T)^T=A^T-A=-(A-A^T)$，故为反对称阵。（卷面有证明，已核对。）

### 第4题

#### 题目

习题1-1第16题。证明：任意 $n$ 阶方阵可以表示成一个对称阵和一个反对称阵的和。

#### 答案与解析

**正确答案：$A=\frac{1}{2}(A+A^T)+\frac{1}{2}(A-A^T)$，前者对称、后者反对称**

由上题结论，$\frac{1}{2}(A+A^T)$ 是对称阵，$\frac{1}{2}(A-A^T)$ 是反对称阵，二者之和恰为 $A$。（卷面有证明，已核对。）

## 题组二：提高题1-1与拓展

### 第5题

#### 题目

提高题1-1第1题。证明：

$$\begin{pmatrix}\lambda&1&0\\0&\lambda&1\\0&0&\lambda\end{pmatrix}^n=\begin{pmatrix}\lambda^n&n\lambda^{n-1}&\frac{n(n-1)}{2}\lambda^{n-2}\\0&\lambda^n&n\lambda^{n-1}\\0&0&\lambda^n\end{pmatrix}$$

#### 答案与解析

**正确答案：数学归纳法：$n=2$ 直接验证成立；设 $n-1$ 时成立，右乘原矩阵即得 $n$ 时成立**

$n=2$ 时直接相乘得 $\begin{pmatrix}\lambda^2&2\lambda&1\\0&\lambda^2&2\lambda\\0&0&\lambda^2\end{pmatrix}$，结论成立。设 $n-1$ 时成立，则 $n$ 次幂等于原矩阵乘以 $n-1$ 次幂：第一行依次为 $\lambda\cdot\lambda^{n-1}=\lambda^n$，$\lambda(n-1)\lambda^{n-2}+\lambda^{n-1}=n\lambda^{n-1}$，$\lambda\cdot\frac{(n-1)(n-2)}{2}\lambda^{n-3}+(n-1)\lambda^{n-2}=\frac{n(n-1)}{2}\lambda^{n-2}$，其余行同理，即得 $n$ 时结论。（卷面有证明，已核对。）

### 第6题

#### 题目

提高题1-1第2、3题（拆分法）。设 $A=\begin{pmatrix}1&2&3\\-1&-2&-3\\2&4&6\end{pmatrix}$，求 $A^k$。

#### 答案与解析

**正确答案：$A^k=5^{k-1}A$**

记 $a=(1,-1,2)^T$，$b^T=(1,2,3)$，则 $A=ab^T$，$b^Ta=1-2+6=5$，故 $A^k=ab^Tab^T\cdots ab^T=(b^Ta)^{k-1}ab^T=5^{k-1}A$。或者由 $A^2=5A$ 递推得 $A^3=AA^2=5A^2=5^2A$，一般地 $A^k=5^{k-1}A$。（卷面有答案，已核对；原卷标题为第2、3题，页内仅此一具体题目，收录一次。）

### 第7题

#### 题目

提高题1-1第4题（对角阵乘法的结论：习题1-1第5题(1)(2)）。设 $a_1,a_2,\cdots,a_n$ 为互不相等的数，证明：与 $A=\mathrm{diag}(a_1,a_2,\cdots,a_n)$ 可交换的矩阵只能是对角阵。

#### 答案与解析

**正确答案：设 $AB=BA$，比较 $(i,j)$ 元得 $a_ib_{ij}=a_jb_{ij}$，$i\ne j$ 时 $b_{ij}=0$，故 $B$ 为对角阵**

设 $B=[b_{ij}]_{n\times n}$ 与 $A$ 可交换。根据对角阵与另一矩阵相乘的运算特点，$AB$ 的 $(i,j)$ 元为 $a_ib_{ij}$，$BA$ 的 $(i,j)$ 元为 $a_jb_{ij}$。由 $AB=BA$ 得 $a_ib_{ij}=a_jb_{ij}$；当 $i\ne j$ 时 $a_i\ne a_j$，故 $b_{ij}=0$，即 $B$ 为对角阵。（卷面有证明，已核对。）

### 第8题

#### 题目

拓展题。证明：与所有 $n$ 阶方阵可交换的矩阵只能是数量矩阵。

#### 答案与解析

**正确答案：先由上题结论知只能是对角阵，再证其对角元全相等，即为数量阵**

对角元互不相同的对角阵也是 $n$ 阶方阵，利用上题结论可知与所有 $n$ 阶方阵可交换的矩阵只能是对角阵。设其为 $\Lambda=\mathrm{diag}(\lambda_1,\lambda_2,\cdots,\lambda_n)$，任取 $n$ 阶方阵 $A=(a_{ij})$，由 $\Lambda A=A\Lambda$ 得 $\lambda_ia_{ij}=\lambda_ja_{ij}$ 对一切 $i,j$ 及一切 $A$ 成立，取 $a_{ij}\ne0$ 即得 $\lambda_i=\lambda_j$，故 $\Lambda$ 是数量阵。（卷面有证明，已核对。）

## 题组三：习题1-2与提高题

### 第9题

#### 题目

习题1-2第3题。设 $a,b\in R^3$，且 $ab^T=\begin{pmatrix}1&2&3\\1&2&3\\1&2&3\end{pmatrix}$，求 $ba^T$，$b^Ta$。

#### 答案与解析

**正确答案：$ba^T=\begin{pmatrix}1&1&1\\2&2&2\\3&3&3\end{pmatrix}$，$b^Ta=6$**

直接可得 $ba^T=(ab^T)^T=\begin{pmatrix}1&1&1\\2&2&2\\3&3&3\end{pmatrix}$。$b^Ta$ 是前行后列相乘的常数：由 $(ab^T)(ab^T)=a(b^Ta)b^T=(b^Ta)ab^T$，左端等于 $\begin{pmatrix}6&12&18\\6&12&18\\6&12&18\end{pmatrix}=6ab^T$，比较得 $b^Ta=6$。（卷面有答案，已核对。）

### 第10题

#### 题目

提高题1-2第1题。设 $A$ 是 $m\times n$ 型矩阵，且对任一向量 $x$ 都有 $Ax=0$，证明：$A=O$。

#### 答案与解析

**正确答案：取 $x=e_j$（$j=1,\cdots,n$）得 $A$ 的各列向量均为零，故 $A=O$**

利用分块矩阵。因为对任一向量 $x$ 都有 $Ax=0$，可以取 $x=e_j$（$j=1,2,\cdots,n$），则 $Ae_j=0$；当 $j=1,2,\cdots,n$ 时，$Ae_j$ 表示 $A$ 的 $n$ 个列向量，故 $A=O$。（卷面有证明，已核对。）

### 第11题

#### 题目

提高题1-2第2题。设 $A$ 是 $n$ 阶实对称阵，且 $A^2=O$，证明：$A=O$。

#### 答案与解析

**正确答案：$A^2=A^TA=O$ 的对角元 $a_i^Ta_i=0$ 蕴含各列 $a_i=0$，故 $A=O$**

设 $A^T=A=(a_1,a_2,\cdots,a_n)$，则 $A^2=A^TA=\begin{pmatrix}a_1^T\\a_2^T\\\vdots\\a_n^T\end{pmatrix}(a_1,a_2,\cdots,a_n)$，其 $(i,i)$ 元为 $a_i^Ta_i=a_{1i}^2+a_{2i}^2+\cdots+a_{ni}^2=0$；实数平方和为零，故 $a_i=0$（$i=1,2,\cdots,n$），即 $A=O$。（卷面有证明，已核对。）

## 题组四：习题1-3与提高题

### 第12题

#### 题目

习题1-3第2题。设 $A=\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}$，$P=\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}$，$Q=\begin{pmatrix}1&3&0\\0&1&0\\0&0&1\end{pmatrix}$，计算 $PA,AP,QA,AQ$，并说明它们与矩阵的初等变换的关系。

#### 答案与解析

**正确答案：$PA=\begin{pmatrix}4&5&6\\1&2&3\\7&8&9\end{pmatrix}$，$AP=\begin{pmatrix}2&1&3\\5&4&6\\8&7&9\end{pmatrix}$，$QA=\begin{pmatrix}13&17&21\\4&5&6\\7&8&9\end{pmatrix}$，$AQ=\begin{pmatrix}1&5&3\\4&17&6\\7&29&9\end{pmatrix}$；$PA$ 为 $A$ 的第1、2行对调，$AP$ 为第1、2列对调，$QA$ 为第2行的3倍加到第1行，$AQ$ 为第1列的3倍加到第2列**

直接相乘即得上式。$P$ 是对调第1、2行（列）的初等阵：左乘 $P$ 作相应的初等行变换（第1、2行对调），右乘 $P$ 作相应的初等列变换（第1、2列对调）；$Q$ 是第2行3倍加到第1行的初等阵：左乘 $Q$ 作相应的初等行变换，右乘 $Q$ 作相应的初等列变换（第1列的3倍加到第2列）。（卷面有答案，已核对；原卷公式以原图为准。）

### 第13题

#### 题目

提高题1-3第2题。设矩阵 $C$ 是将矩阵 $A$ 作有限次初等行变换所得到的矩阵，$P$ 是满足 $PA=C$ 的唯一矩阵，试证明：$P$ 是将 $E$ 作与 $A$ 同样的初等行变换所得到的矩阵。

#### 答案与解析

**正确答案：设各次行变换对应的初等阵依次为 $P_1,\cdots,P_k$，则 $C=P_k\cdots P_1A$，故 $P=P_k\cdots P_1=P_k\cdots P_1E$，即 $P$ 是 $E$ 经同样行变换所得**

设对矩阵 $A$ 所作初等行变换对应的初等阵依次为 $P_1,P_2,\cdots,P_k$，则 $P_k\cdots P_2P_1A=C$。由 $PA=C$ 及 $P$ 唯一，得 $P=P_k\cdots P_2P_1=P_k\cdots P_2P_1E$；因为 $A$ 和 $E$ 左侧乘的初等阵相同，所作初等行变换也相同，因而 $P$ 是将 $E$ 作与 $A$ 同样的初等行变换所得到的矩阵。（卷面有证明，已核对。）

### 第14题

#### 题目

应用（提高题1-3第3题）。设 $A$ 为3阶方阵，$A \xrightarrow{r_2+2r_1} A_1 \xrightarrow{r_3-r_1} A_2 \xrightarrow{3\times r_2} A_3 \xrightarrow{r_1\leftrightarrow r_3} A_4$，且 $P$ 是满足 $PA=A_4$ 的唯一矩阵，试求 $P$。

#### 答案与解析

**正确答案：$P=\begin{pmatrix}-1&0&1\\6&3&0\\1&0&0\end{pmatrix}$**

由上题结论，$P$ 是 $E$ 经同样初等行变换所得：$\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix} \xrightarrow{r_2+2r_1} \begin{pmatrix}1&0&0\\2&1&0\\0&0&1\end{pmatrix} \xrightarrow{r_3-r_1} \begin{pmatrix}1&0&0\\2&1&0\\-1&0&1\end{pmatrix} \xrightarrow{3\times r_2} \begin{pmatrix}1&0&0\\6&3&0\\-1&0&1\end{pmatrix} \xrightarrow{r_1\leftrightarrow r_3} \begin{pmatrix}-1&0&1\\6&3&0\\1&0&0\end{pmatrix}$，故 $P$ 如上。（卷面有答案，已核对；原卷公式以原图为准。）

### 第15题

#### 题目

提高题1-3第4题。设 $A$ 为 $3\times2$ 型矩阵，$A \xrightarrow{r_3+2r_1} B \xrightarrow{c_1\leftrightarrow c_2} C$，则方框内填初等阵使 $[\quad]C[\quad]=A$ 成立。

#### 答案与解析

**正确答案：$\begin{pmatrix}1&0&0\\0&1&0\\-2&0&1\end{pmatrix}C\begin{pmatrix}0&1\\1&0\end{pmatrix}=A$**

$C$ 由 $A$ 经 $r_3+2r_1$（左乘 $\begin{pmatrix}1&0&0\\0&1&0\\2&0&1\end{pmatrix}$）再经 $c_1\leftrightarrow c_2$（右乘 $\begin{pmatrix}0&1\\1&0\end{pmatrix}$）得到。逆回去：右乘对调阵的逆（即其自身）$\begin{pmatrix}0&1\\1&0\end{pmatrix}$，左乘 $r_3-2r_1$ 对应的初等阵 $\begin{pmatrix}1&0&0\\0&1&0\\-2&0&1\end{pmatrix}$，即得 $A$。（卷面有答案，已核对；原卷公式以原图为准。）
