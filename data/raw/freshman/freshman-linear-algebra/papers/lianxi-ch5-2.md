# lianxi-ch5-2

> 来源：`25dwj各章线代练习题.zip/dwj各章线代练习题/第5章练习题2.pdf`（共 5 页，10 题）

## 题组一：第5章练习题2

### 第1题

#### 题目

设向量组 $a_1,a_2,a_3$ 线性无关，$b_1$ 能由 $a_1,a_2,a_3$ 线性表示，$b_2$ 不能由 $a_1,a_2,a_3$ 线性表示，证明：$a_1,a_2,a_3,kb_1+b_2$ 线性无关。

#### 答案与解析

**正确答案：$a_1,a_2,a_3,kb_1+b_2$ 线性无关。证明如下。**

$b_2$ 不能被表示，故 $a_1,a_2,a_3,b_2$ 线性无关。设 $b_1=\lambda_1a_1+\lambda_2a_2+\lambda_3a_3$。

证法一（列变换）：$r([a_1,a_2,a_3,kb_1+b_2])=r([a_1,a_2,a_3,k\lambda_1a_1+k\lambda_2a_2+k\lambda_3a_3+b_2])$，作 $c_4-(k\lambda_1)c_1-(k\lambda_2)c_2-(k\lambda_3)c_3$ 得 $r([a_1,a_2,a_3,b_2])=4$，故无关。

证法二（定义）：设 $l_1a_1+l_2a_2+l_3a_3+l_4(kb_1+b_2)=0$，代入 $b_1$ 得 $(l_1+l_4k\lambda_1)a_1+(l_2+l_4k\lambda_2)a_2+(l_3+l_4k\lambda_3)a_3+l_4b_2=0$。由 $a_1,a_2,a_3,b_2$ 无关得 $l_4=0$，进而 $l_1=l_2=l_3=0$。

### 第2题

#### 题目

设 $a_1=\begin{pmatrix}0\\0\\c_1\end{pmatrix},a_2=\begin{pmatrix}0\\1\\c_2\end{pmatrix},a_3=\begin{pmatrix}1\\-1\\c_3\end{pmatrix},a_4=\begin{pmatrix}-1\\1\\c_4\end{pmatrix}$，其中 $c_1,c_2,c_3,c_4$ 是任意常数，则下列向量组线性相关的是（ ）

A. $a_1,a_2,a_3$
B. $a_1,a_2,a_4$
C. $a_1,a_3,a_4$
D. $a_2,a_3,a_4$

#### 答案与解析

**正确答案：C $a_1,a_3,a_4$**

$a_3+a_4=(0,0,c_3+c_4)^T$ 与 $a_1=(0,0,c_1)^T$ 同在 $z$ 轴上：若 $c_1=0$ 则 $a_1$ 为零向量；若 $c_3+c_4=0$ 则 $a_3+a_4=0$；否则两向量成比例。三种情形下 $a_1,a_3,a_4$ 都相关（对任意常数恒成立）。其余三组在 $c_1\ne 0$（或对应条件）时行列式非零，不恒相关。

### 第3题

#### 题目

设 $a_1=\begin{bmatrix}1\\k_1\\k_1^2\end{bmatrix},a_2=\begin{bmatrix}1\\k_2\\k_2^2\end{bmatrix},a_3=\begin{bmatrix}1\\k_3\\k_3^2\end{bmatrix},a_4=\begin{bmatrix}1\\k_4\\k_4^2\end{bmatrix}$，$k_1,k_2,k_3,k_4$ 互不相等，求该向量组的秩和一个极大无关组。

#### 答案与解析

**正确答案：秩为 3，$a_1,a_2,a_3$ 是一个极大无关组（任三向量皆可）。**

四个三元向量必相关。$|a_1,a_2,a_3|=\begin{vmatrix}1&1&1\\k_1&k_2&k_3\\k_1^2&k_2^2&k_3^2\end{vmatrix}=(k_2-k_1)(k_3-k_1)(k_3-k_2)\ne 0$，故 $a_1,a_2,a_3$ 无关，秩为 3。同理任三向量都无关，都是极大无关组。

### 第4题

#### 题目

设矩阵 $A=\begin{pmatrix}k&-1&-1\\-1&k&-1\\-1&-1&k\end{pmatrix}$ 与 $B=\begin{pmatrix}1&1&0\\0&-1&1\\1&0&1\end{pmatrix}$ 等价，则 $k=$______。

#### 答案与解析

**正确答案：2**

等价即同型同秩。$B$ 经 $r_3-r_1$、$r_3-r_2$ 化为 $\begin{pmatrix}1&1&0\\0&-1&1\\0&0&0\end{pmatrix}$，$r(B)=2$。$A$ 化简得 $\begin{pmatrix}-1&-1&k\\0&k+1&-k-1\\0&0&k^2-k-2\end{pmatrix}$：$k\ne -1$ 且 $k\ne 2$ 时 $r(A)=3$；$k=-1$ 时 $r(A)=1$；$k=2$ 时 $r(A)=2$。故 $k=2$。

### 第5题

#### 题目

设 $a=(1,1,0)^T,b=(1,2,3)^T,A=ab^T,r(B_{3\times 3})=2$，求 $r(AB-2B)$。

#### 答案与解析

**正确答案：2**

$r(AB-2B)=r((A-2E)B)$。$A=ab^T=\begin{bmatrix}1&2&3\\1&2&3\\0&0&0\end{bmatrix}$，$A-2E=\begin{bmatrix}-1&2&3\\1&0&3\\0&0&-2\end{bmatrix}$，$|A-2E|=4\ne 0$，$A-2E$ 可逆，故 $r((A-2E)B)=r(B)=2$。

### 第6题

#### 题目

设 $A$ 和 $B$ 都是 5 阶方阵，$A^3=O$，$r(B)=2$，求 $r(AB-B)$。

#### 答案与解析

**正确答案：2**

$r(AB-B)=r((A-E)B)$。$A^3=O\Rightarrow(A-E)(A^2+A+E)=A^3-E=-E$，故 $A-E$ 可逆，$r((A-E)B)=r(B)=2$。

### 第7题

#### 题目

设 $A$ 为 4 阶方阵，$|A|=0,A^*\ne O$，求 $r(A)$。

#### 答案与解析

**正确答案：3**

$|A|=0\Rightarrow r(A)<4$；$A^*\ne O\Rightarrow r(A)=3$ 或 $4$（$r(A^*)=n,1,0$ 分别对应 $r(A)=n,n-1,\le n-2$）。联立得 $r(A)=3$。

### 第8题

#### 题目

设 $Q=\begin{bmatrix}1&2&3\\2&4&t\\3&6&9\end{bmatrix}$，$P$ 为三阶非零矩阵，$PQ=O$，则（ ）

A. $r(P)=3$
B. $t\ne 6$ 时，$P$ 的秩必为 1
C. $t=6$ 时，$P$ 的秩必为 2
D. $t=6$ 时，$P$ 的秩必为 1

#### 答案与解析

**正确答案：B $t\ne 6$ 时，$P$ 的秩必为 1**

$PQ=O\Rightarrow r(P)+r(Q)\le 3$，$P\ne O\Rightarrow r(P)\ge 1$，故 $1\le r(P)\le 3-r(Q)$。$t=6$ 时 $r(Q)=1$，$1\le r(P)\le 2$，不能断定；$t\ne 6$ 时 $r(Q)=2$，得 $r(P)=1$。

### 第9题

#### 题目

设 $a$ 为 10 元列向量，$a^Ta=2,A=aa^T$，求 $r(A-2E)$。

#### 答案与解析

**正确答案：9**

$A^2=(aa^T)(aa^T)=a(a^Ta)a^T=2A$，故 $A(A-2E)=O$，$r(A)+r(A-2E)\le 10$；又 $r(A)+r(A-2E)=r(A)+r(2E-A)\ge r(2E)=10$，故和为 10。$a\ne 0$，$r(A)=r(aa^T)=1$，故 $r(A-2E)=9$。

### 第10题

#### 题目

设 $A=\begin{pmatrix}1&0&3\\0&1&1\\1&-1&k\end{pmatrix}$，三元列向量组 $\alpha_1,\alpha_2,\alpha_3$ 线性无关，而向量组 $A\alpha_1,A\alpha_2,A\alpha_3$ 线性相关，求 $k$。

#### 答案与解析

**正确答案：2**

$[A\alpha_1,A\alpha_2,A\alpha_3]=A[\alpha_1,\alpha_2,\alpha_3]$，故 $|A\alpha_1,A\alpha_2,A\alpha_3|=|A|\cdot|\alpha_1,\alpha_2,\alpha_3|$。左端为零（相关），$|\alpha_1,\alpha_2,\alpha_3|\ne 0$（无关），故 $|A|=0$。$|A|=k-2$，得 $k=2$。
