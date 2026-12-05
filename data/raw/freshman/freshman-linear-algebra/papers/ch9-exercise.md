# ch9-exercise

> 来源：`ppt_2025_张旭/9-x第9章习题.pdf`（共 10 页，9 题）

## 题组一：二次型与正定矩阵

### 第1题

#### 题目

1. 设 $a<5$，用正交变换 $x=Qy$ 把二次型 $f(x_1,x_2,x_3)=2a(x_1^2+x_3^2)+x_2^2+2(x_1x_2+x_2x_3)$ 化为标准形 $g(y_1,y_2,y_3)=by_1^2+2y_2^2+3y_3^2$，求 $a$ 和 $b$。

#### 答案与解析

**正确答案：$a=1$，$b=0$**

$f$ 对应的矩阵为 $A=\begin{pmatrix}2a&1&0\\1&1&1\\0&1&2a\end{pmatrix}$，$g$ 对应的矩阵为 $B=\mathrm{diag}(b,2,3)$；正交变换不改变迹与行列式：$\mathrm{tr}(A)=\mathrm{tr}(B)$ 即 $4a+1=b+5$，$|A|=|B|$ 即 $4a(a-1)=6b$；解得 $a=1$ 或 $a=6$（舍去，$a<5$），故 $a=1$，$b=0$。（卷面有答案，已核对。）

### 第2题

#### 题目

2. 设 $n$ 阶实对称阵 $A$ 的特征值为 $\lambda_1\le\lambda_2\le\cdots\le\lambda_n$，证明：对任何 $n$ 元单位向量 $x$，都有 $\lambda_1\le x^TAx\le\lambda_n$。

#### 答案与解析

**正确答案：正交对角化 $Q^TAQ=\mathrm{diag}(\lambda_i)$，$x=Qy$，$x^TAx=\sum\lambda_iy_i^2$ 介于 $\lambda_1,\lambda_n$ 之间**

存在正交阵 $Q$ 使 $Q^TAQ=\mathrm{diag}(\lambda_1,\cdots,\lambda_n)$；任取单位向量 $y=(y_1,\cdots,y_n)^T$，$y^TQ^TAQy=\lambda_1y_1^2+\cdots+\lambda_ny_n^2$；$\lambda_1=\lambda_1(y_1^2+\cdots+y_n^2)\le\sum\lambda_iy_i^2\le\lambda_n(y_1^2+\cdots+y_n^2)=\lambda_n$；$Q$ 正交、$y$ 任意单位向量，故 $x=Qy$ 为任意单位向量，即 $\lambda_1\le x^TAx\le\lambda_n$。（卷面有证明，已核对。）

### 第3题

#### 题目

3. 证明：二次型的矩阵是唯一的，即若 $x^TAx=x^TBx$，$A$ 和 $B$ 都为实对称阵，则 $A=B$。

#### 答案与解析

**正确答案：$e_i^TAe_i=e_i^TBe_i$ 得 $a_{ii}=b_{ii}$；$(e_i+e_j)^TA(e_i+e_j)=(e_i+e_j)^TB(e_i+e_j)$ 得 $a_{ij}=b_{ij}$**

$e_i^TAe_i=e_i^TBe_i\Rightarrow a_{ii}=b_{ii}$（$i=1,\cdots,n$）；$(e_i+e_j)^TA(e_i+e_j)=(e_i+e_j)^TB(e_i+e_j)\Rightarrow a_{ii}+a_{jj}+a_{ij}+a_{ji}=b_{ii}+b_{jj}+b_{ij}+b_{ji}\Rightarrow a_{ij}+a_{ji}=b_{ij}+b_{ji}$；$A,B$ 对称故 $a_{ij}=b_{ij}$，即 $A=B$。（卷面有证明，已核对。）

### 第4题

#### 题目

4. 设 $A$ 为 $n$ 阶负定阵，证明：当 $n$ 为奇数时，$A^*$ 为正定阵，当 $n$ 为偶数时，$A^*$ 为负定阵。

#### 答案与解析

**正确答案：$A^*$ 对称，特征值 $|A|/\lambda$；$|A|$ 符号 $=(-1)^n$，$\lambda<0$，故 $n$ 奇时特征值全正，$n$ 偶时全负**

$A^*=|A|A^{-1}$，$(A^*)^T=|A|(A^{-1})^T=|A|(A^T)^{-1}=|A|A^{-1}=A^*$（$A$ 对称），故 $A^*$ 对称；$A$ 负定故特征值 $\lambda<0$，$A^*$ 的特征值为 $|A|\lambda^{-1}$；$n$ 奇数时 $|A|<0$，$n$ 偶数时 $|A|>0$，故 $n$ 奇数时 $A^*$ 特征值全正、为正定阵，$n$ 偶数时特征值全负、为负定阵。（卷面有证明，已核对。）

### 第5题

#### 题目

5. 设 $A$ 为 $m\times n$ 型矩阵，证明：$A^TA$ 为正定阵 $\iff r(A)=n$。

#### 答案与解析

**正确答案：必要性：正定则可逆，$n=r(A^TA)\le r(A)\le n$；充分性：$r(A)=n$ 则 $x\ne0$ 时 $Ax\ne0$，$x^TA^TAx=\|Ax\|^2>0$，对称故正定**

必要性：$A^TA$ 正定即为可逆阵（$n$ 阶），$r(A^TA)=n$；$r(A^TA)\le r(A)\le n$，故 $r(A)=n$。充分性：$r(A)=n$，$\forall x\ne0$ 有 $Ax\ne0$，故 $x^TA^TAx=(Ax)^T(Ax)=\|Ax\|^2>0$；$A^TA$ 对称，故为正定阵。（卷面有证明，已核对。）

### 第6题

#### 题目

6. 设 $A$ 既是正交阵又是正定阵，证明：$A$ 为单位阵。

#### 答案与解析

**正确答案：$A^TA=E$ 且 $A^T=A$ 得 $A^2=E$，特征值 $\lambda=\pm1$ 且 $\lambda>0$ 得 $\lambda=1$，正交对角化得 $A=E$**

$A$ 正交故 $A^TA=E$；$A$ 正定故 $A^T=A$，于是 $A^2=E$；$\lambda$ 是 $A$ 的特征值则 $\lambda^2-1=0$ 且 $\lambda>0$（正定），故 $\lambda=1$；$A$ 可正交相似对角化，存在正交阵 $Q$ 使 $Q^{-1}AQ=E$，即 $A=E$。（卷面有证明，已核对。）

### 第7题

#### 题目

7. 设 $A$ 和 $B$ 都是 $n$ 阶实对称阵且 $B$ 正定，证明：存在可逆阵 $P$，使得 $P^TAP$ 和 $P^TBP$ 都是对角阵。

#### 答案与解析

**正确答案：$B$ 正定故有 $F^TBF=E$；$F^TAF$ 对称，正交对角化 $Q^TF^TAFQ=\Lambda$；取 $P=FQ$**

$B$ 正定故存在可逆阵 $F$ 使 $F^TBF=E$；$F^TAF$ 仍对称，存在正交阵 $Q$ 使 $Q^TF^TAFQ=\Lambda$（对角阵）；同时 $Q^TF^TBFQ=Q^TEQ=E$；取 $P=FQ$，则 $P^TAP=\Lambda$、$P^TBP=E$ 均为对角阵。（卷面有证明，已核对。）

### 第8题

#### 题目

8. 设 $A$ 和 $B$ 是同阶正定阵，证明 $AB$ 也为正定阵 $\iff AB=BA$。

#### 答案与解析

**正确答案：必要性：正定则对称，$(AB)^T=BA=AB$；充分性：$AB$ 对称，且 $FABF^{-1}=(PF^T)^T(PF^T)$ 正定（$A=P^TP$，$B=F^TF$），相似故 $AB$ 特征值全正**

必要性：$AB$ 正定则 $(AB)^T=AB$，即 $BA=AB$。充分性：$AB=BA$ 则 $(AB)^T=AB$，对称；$A,B$ 正定故存在可逆阵 $P,F$ 使 $A=P^TP$，$B=F^TF$；$FABF^{-1}=FP^TPF^TF F^{-1}=(PF^T)^T(PF^T)$，$PF^T$ 可逆故 $FABF^{-1}$ 正定、特征值全正；相似矩阵特征值相同，故 $AB$ 特征值全正，对称故正定。（卷面有证明，已核对。）

### 第9题

#### 题目

9. 设 $A$ 是 $n$ 阶正定阵，$x=(x_1,x_2,\cdots,x_n)^T$，证明：$f(x)=\begin{vmatrix}A&x\\x^T&0\end{vmatrix}$ 是负定二次型。

#### 答案与解析

**正确答案：$f(x)=|A|(-x^TA^{-1}x)=x^T(-|A|A^{-1})x$；$-|A|A^{-1}=-A^*$ 负定，故 $f$ 为负定二次型**

对分块矩阵作初等变换：$\begin{pmatrix}E&0\\-x^TA^{-1}&1\end{pmatrix}\begin{pmatrix}A&x\\x^T&0\end{pmatrix}=\begin{pmatrix}A&x\\0^T&-x^TA^{-1}x\end{pmatrix}$（左乘行列式为1的初等阵不改变行列式），故 $f(x)=|A|(-x^TA^{-1}x)=x^T(-|A|A^{-1})x$；$A$ 正定则 $A^*=|A|A^{-1}$ 也是正定阵（特征值 $|A|/\lambda>0$），故 $-|A|A^{-1}=-A^*$ 是负定阵，$f$ 是负定二次型。（卷面有证明，已核对。）
