# english-linear-algebra

> 来源：`exam/线性代数.pdf`（共 4 页，9 题）

## 题组一：英文线性代数试卷

### 第1题

#### 题目

1. (12 points) Calculate the following matrices
$$\begin{pmatrix}1&-1&-1\\-1&1&1\\1&-1&-1\end{pmatrix}^n,\quad \begin{pmatrix}1&0&0\\0&1&0\\0&-1&1\end{pmatrix}^n\begin{pmatrix}1&-1&0\\-1&1&-2\\1&-1&1\end{pmatrix}\begin{pmatrix}0&1&0\\-1&0&0\\0&0&2\end{pmatrix}.$$

#### 答案与解析

**正确答案：$\begin{pmatrix}1&-1&-1\\-1&1&1\\1&-1&-1\end{pmatrix}^n=\begin{pmatrix}1&-1&-1\\-1&1&1\\1&-1&-1\end{pmatrix}$（$n\ge 1$）；第二式 $=\begin{pmatrix}1&1&0\\-1&-1&-4\\n+1&n+1&4n+2\end{pmatrix}$。**

第一式：记该矩阵为 $A$，直接验算 $A^2=A$（幂等），故 $A^n=A$。第二式：记 $P=\begin{pmatrix}1&0&0\\0&1&0\\0&-1&1\end{pmatrix}=E+N$，$N^2=O$，故 $P^n=E+nN=\begin{pmatrix}1&0&0\\0&1&0\\0&-n&1\end{pmatrix}$。先算后两矩阵之积 $=\begin{pmatrix}1&1&0\\-1&-1&-4\\1&1&2\end{pmatrix}$（各列依次为 $-M$ 的第 2 列、$M$ 的第 1 列、$2$ 倍 $M$ 的第 3 列），再左乘 $P^n$ 得上式。

### 第2题

#### 题目

2. (10 points) Let $A=\begin{pmatrix}3&1&3\\-2&1&2\\1&2&5\end{pmatrix}$. Find bases for $N(A)$, $R(A^T)$, $N(A^T)$, $R(A)$.

#### 答案与解析

**正确答案：$N(A)$ 的基 $\{(-1,-12,5)^T\}$；$R(A^T)$ 的基 $\{(1,0,1/5)^T,(0,1,12/5)^T\}$；$N(A^T)$ 的基 $\{(-1,-12,5)^T\}$；$R(A)$ 的基 $\{(3,-2,1)^T,(1,1,2)^T\}$。**

$A$ 行化简得行最简形 $\begin{pmatrix}1&0&1/5\\0&1&12/5\\0&0&0\end{pmatrix}$，秩为 2。$N(A)$：$x_1=-x_3/5$，$x_2=-12x_3/5$，取 $x_3=5$ 得基。$R(A^T)$ 取行最简形两个非零行。$R(A)$ 取原矩阵第 1、2 主元列。$N(A^T)$：与两行均正交，$(3,1,3)\times(-2,1,2)=(-1,-12,5)$，验证点积为零即得基。

### 第3题

#### 题目

3. (8 points) Suppose $A,B$ are both $n\times n$ matrices and $I$ is the $n\times n$ identity matrix. $I-AB$ is nonsingular. Prove that the matrix $I-BA$ is nonsingular $(I-BA)^{-1}=I+B(I-AB)^{-1}A$.

#### 答案与解析

**正确答案：记 $C=(I-AB)^{-1}$，则 $(I-AB)C=E$，即 $C=E+ABC$。直接展开 $(I-BA)(I+BCA)=I+BCA-BA-BABCA=I+B(C-E-ABC)A=I$，故 $I-BA$ 可逆且逆为 $I+B(I-AB)^{-1}A$。**

关键是由 $(I-AB)C=E$ 得出关系 $C-E-ABC=O$，使展开式中含 $B$ 的三项相消。

### 第4题

#### 题目

4. (10 points) Find an equation involving $a,b,c$ that makes the augmented matrix
$$\begin{pmatrix}1&2&3&a\\0&1&-2&b\\2&5&4&c\end{pmatrix}$$
correspond to consistent system. If $a=2,b=3,c=7$, find all solutions.

#### 答案与解析

**正确答案：相容条件为 $2a+b-c=0$；$a=2,b=3,c=7$ 时全部解为 $(-4-7t,3+2t,t)$（$t\in\mathbb{R}$）。**

第三行减 2 倍第一行再减第二行得 $(0,0,0\mid c-2a-b)$，相容当且仅当 $c-2a-b=0$。代入 $a=2,b=3,c=7$ 满足条件，$x_2=3+2x_3$，$x_1=2-2x_2-3x_3=-4-7x_3$，令 $x_3=t$ 即得通解。

### 第5题

#### 题目

5. (10 points) Suppose vectors $\alpha_1,\alpha_2,\alpha_3$ are linearly independent. $\alpha_2,\alpha_3,\alpha_4$ are linearly dependent. Prove $\alpha_4$ is a linear combination of $\alpha_2,\alpha_3$ and $\alpha_1$ is not a linear combination of $\alpha_3,\alpha_4$.

#### 答案与解析

**正确答案：$\alpha_2,\alpha_3$ 线性无关（无关组的子组），添上 $\alpha_4$ 后相关，故 $\alpha_4\in\mathrm{span}\{\alpha_2,\alpha_3\}$。若 $\alpha_1\in\mathrm{span}\{\alpha_3,\alpha_4\}$，把 $\alpha_4$ 表为 $\alpha_2,\alpha_3$ 的组合代入，得 $\alpha_1$ 可由 $\alpha_2,\alpha_3$ 表示，与 $\alpha_1,\alpha_2,\alpha_3$ 无关矛盾，故 $\alpha_1\notin\mathrm{span}\{\alpha_3,\alpha_4\}$。**

前半用“无关组添向量后相关则新向量可被表示”；后半用反证法归约到已知无关组上。

### 第6题

#### 题目

6. (15 points) Find the matrix $A$ associated with the following quadratic form
$$2x_1^2+5x_2^2+5x_3^2+4x_1x_2-4x_1x_3-8x_2x_3.$$
(1). Compute the eigenvalues of the matrix $A$ and the corresponding orthogonal eigenvectors.
(2). Let $B=3A^2-4A$. Then what is the value of $\det(B)$?

#### 答案与解析

**正确答案：$A=\begin{pmatrix}2&2&-2\\2&5&-4\\-2&-4&5\end{pmatrix}$。（1）特征值 $1$（二重）、$10$；$\lambda=1$ 的正交特征向量 $(-2,1,0)^T$、$(2,4,5)^T$，$\lambda=10$ 的特征向量 $(1,2,-2)^T$。（2）$\det(B)=260$。**

$|A-\lambda E|=-(\lambda-1)^2(\lambda-10)$。$\lambda=1$ 时方程组化为 $x_1+2x_2-2x_3=0$，取 $(-2,1,0)^T$ 与 $(2,0,1)^T$，施密特正交化得 $(2,4,5)^T$；$\lambda=10$ 得 $(1,2,-2)^T$，三向量两两正交可直接验算。（2）$B$ 的特征值为 $3\lambda^2-4\lambda$：$-1,-1,260$，行列式为 $260$。

### 第7题

#### 题目

7. (15 points) Let
$$A=\begin{pmatrix}0&1&-1&0\\5&3&4&2\\1&2&1&1\\2&-1&3&-2\end{pmatrix}.$$
(1). Use the elimination method to calculate $\det(A)$.
(2). Compute $\det\left((2A)^{-1}+adj A\right)$.
(3). Let $A_{ij}$ be the cofactor of $a_{ij}$. Calculate the values
$$10A_{21}+2A_{31}+4A_{41},\quad -A_{13}-3A_{23}-2A_{33}+A_{43}.$$

#### 答案与解析

**正确答案：（1）$\det(A)=20$；（2）$\det\left((2A)^{-1}+adj A\right)=2825761/320$；（3）$40$ 与 $0$。**

（1）交换第 1、3 行（变号）消元，再交换第 2、3 行（变号），化为上三角，主对角元 $1,1,-8,-5/2$，两次变号相抵，行列式 $=20$。（2）$(2A)^{-1}+adj A=(\frac12+20)A^{-1}=\frac{41}{2}A^{-1}$，行列式 $=(41/2)^4/20=2825761/320$。（3）第一式是以 $(0,10,2,4)^T=2\times A$ 的第 1 列替换第 1 列的行列式，值为 $2|A|=40$；第二式是以 $(-1,-3,-2,1)^T=-A$ 的第 2 列替换第 3 列的行列式，含重复列，值为 0。

### 第8题

#### 题目

8. (10 points) Let $S=\left\{\begin{pmatrix}a&a\\a-b&b\end{pmatrix}\right\}$, where $a,b\in R$. Prove $S$ is a subspace of $R^{2\times 2}$ and give the basis of $S$.

#### 答案与解析

**正确答案：$S=\left\{a\begin{pmatrix}1&1\\1&0\end{pmatrix}+b\begin{pmatrix}0&0\\-1&1\end{pmatrix}\mid a,b\in\mathbb{R}\right\}$，对加法与数乘封闭（含零矩阵），故为子空间；一组基为 $\left\{\begin{pmatrix}1&1\\1&0\end{pmatrix},\begin{pmatrix}0&0\\-1&1\end{pmatrix}\right\}$，维数为 2。**

任一 $S$ 中矩阵都是两个固定矩阵的线性组合，反之任意组合仍形如 $\begin{pmatrix}a&a\\a-b&b\end{pmatrix}$，故 $S$ 恰为这两矩阵的张成空间。

### 第9题

#### 题目

9. (10 points) Let
$$a_1=\begin{pmatrix}1\\0\\1\end{pmatrix},a_2=\begin{pmatrix}0\\1\\-1\end{pmatrix},a_3=\begin{pmatrix}1\\1\\2\end{pmatrix},b_1=\begin{pmatrix}0\\1\\1\end{pmatrix},b_2=\begin{pmatrix}1\\1\\0\end{pmatrix},b_3=\begin{pmatrix}2\\-1\\3\end{pmatrix}.$$
(1) Find the transition matrix from $\{a_1,a_2,a_3\}$ to $\{b_1,b_2,b_3\}$.
(2) If $x=4a_1+2a_2+a_3$, determine the coordinates of $x$ with respect to $\{b_1,b_2,b_3\}$.

#### 答案与解析

**正确答案：（1）过渡矩阵 $P=\begin{pmatrix}-1&1&2\\0&1&-1\\1&0&0\end{pmatrix}$；（2）坐标为 $(1,3,1)^T$。**

（1）$P=A^{-1}B$，$A=[a_1,a_2,a_3]$，$B=[b_1,b_2,b_3]$，$|A|=2$，算得 $P$ 如上。可验证：$-a_1+a_3=b_1$，$a_1+a_2=b_2$，$2a_1-a_2=b_3$。（2）$x$ 在 $a$ 基下坐标为 $(4,2,1)^T$，在 $b$ 基下为 $P^{-1}(4,2,1)^T=(1,3,1)^T$，验证 $b_1+3b_2+b_3=(5,3,4)^T=4a_1+2a_2+a_3$ 成立。
