# ch8-exercise

> 来源：`ppt_2025_张旭/8-x第8章习题.pdf`（共 26 页，原卷 21 题；原9、10题与已发布试卷内容重复已去重，原15、16题题干相同合并收录，新卷 18 题）

## 题组一：特征值与特征向量

### 第1题

#### 题目

原1题。设 $A$ 和 $B$ 都是 $n$ 阶方阵，$\lambda$ 是 $AB$ 的特征值，证明：$\lambda$ 也是 $BA$ 的特征值。

#### 答案与解析

**正确答案：$\lambda=0$ 时 $|AB|=0$ 得 $|BA|=0$；$\lambda\ne0$ 时 $(BA)(Bp)=\lambda(Bp)$ 且 $Bp\ne0$**

分情况讨论。设 $\lambda=0$，则 $|AB|=0$；$|AB|=|A||B|=|BA|$，故 $|BA|=0$，$\lambda=0$ 也是 $BA$ 的特征值。设 $\lambda\ne0$，$p\ne0$ 为对应特征向量，$ABp=\lambda p\ne0$，故 $Bp\ne0$；$(BA)(Bp)=B(ABp)=\lambda(Bp)$，故 $\lambda$ 也是 $BA$ 的特征值，$Bp$ 是特征向量。（卷面有证明，已核对。注：$AB$ 与 $BA$ 特征值相同、特征多项式相同，但特征向量不同。）

### 第2题

#### 题目

原2题。设方阵 $A$ 满足 $A^2-6A+9E=O$，证明 $A+kE$ 可逆 $\iff k\ne-3$。

#### 答案与解析

**正确答案：$A$ 的特征值只能是3；$A+kE$ 奇异 $\iff$ $-k$ 是特征值 $\iff$ $k=-3$**

若 $\lambda$ 是 $A$ 的特征值，则 $\lambda$ 满足 $\lambda^2-6\lambda+9=0$，故 $\lambda=3$，即 $A$ 的特征值只能是3。$A+kE$ 奇异 $\iff$ $-k$ 是 $A$ 的特征值：必要性由上得 $-k=3$；充分性：$(A-3E)^2=A^2-6A+9E=O$，$A-3E$ 幂零故奇异，即 $k=-3$ 时 $A+kE$ 奇异。因此 $A+kE$ 可逆 $\iff k\ne-3$。（卷面有证明，已核对；$k=-3$ 方向的论证系规范补全。）

### 第3题

#### 题目

原3题。设 $A$ 为方阵，若存在正整数 $k$ 使得 $A^k=O$，则称 $A$ 是幂零矩阵，证明：幂零矩阵只有零特征值。

#### 答案与解析

**正确答案：$\lambda$ 是特征值则 $\lambda^k$ 是 $A^k=O$ 的特征值，故 $\lambda^k=0$，$\lambda=0$**

设 $\lambda$ 是 $A$ 的特征值，则 $\lambda^k$ 是 $A^k$ 的特征值；$A^k=O$ 的特征值只有0，故 $\lambda^k=0$，$\lambda=0$。（卷面有证明，已核对。）

### 第4题

#### 题目

原4题。设 $a=(a_1,a_2,\cdots,a_n)^T$ 和 $b=(b_1,b_2,\cdots,b_n)^T$ 是两个相互正交的非零向量。(1) 证明：$A=ab^T$ 只有零特征值。(2) 求 $A$ 的全部特征向量。

#### 答案与解析

**正确答案：(1) $A^2=O$，幂零故只有零特征值；(2) 即 $Ax=0$ 的非零解：$b^Tx=0$，基础解系 $v_1,\cdots,v_{n-1}$，全部特征向量为其非零线性组合**

(1) $A^2=ab^Tab^T=a(b^Ta)b^T=O$（$b^Ta=0$），$A$ 幂零，由上题只有零特征值。(2) $A$ 的全部特征向量即 $Ax=0$ 的全部非零解：$ab^Tx=0\iff b^Tx=0$（$a\ne0$），即 $b_1x_1+\cdots+b_nx_n=0$；不妨设 $b_1\ne0$，基础解系可取 $v_1=(-b_2,b_1,0,\cdots,0)^T$，$v_2=(-b_3,0,b_1,\cdots,0)^T$，$\cdots$，$v_{n-1}=(-b_n,0,\cdots,b_1)^T$，全部特征向量为 $p=k_1v_1+\cdots+k_{n-1}v_{n-1}$（$k_i$ 不同时为0）。（卷面有证明，已核对。）

### 第5题

#### 题目

原5题。设 $u=(-4,0,2)^T$，三阶方阵 $A$ 的特征值为 $\lambda_1=1,\lambda_2=-1,\lambda_3=2$，对应的特征向量分别为 $p_1=(-2,1,0)^T$，$p_2=(1,0,1)^T$，$p_3=(1,-2,3)^T$，求 $A^ku$。

#### 答案与解析

**正确答案：$A^ku=(-4+(-1)^{k+1}+2^k,2-2^{k+1},(-1)^{k+1}+3\cdot2^k)^T$**

解一：$p_1,p_2,p_3$ 线性无关可作 $R^3$ 的基，$u=2p_1-p_2+p_3$；$A^ku=2A^kp_1-A^kp_2+A^kp_3=2\lambda_1^kp_1-\lambda_2^kp_2+\lambda_3^kp_3=2(-2,1,0)^T-(-1)^k(1,0,1)^T+2^k(1,-2,3)^T$，即上式。解二：$P=(p_1,p_2,p_3)$，$P^{-1}AP=\Lambda=\mathrm{diag}(1,-1,2)$，$P^{-1}A^kP=\Lambda^k=\mathrm{diag}(1,(-1)^k,2^k)$；$P^{-1}=\begin{pmatrix}-1/3&1/3&1/3\\1/2&1&1/2\\-1/6&-1/3&1/6\end{pmatrix}$，$A^ku=P\Lambda^k(P^{-1}u)$ 得同式。（卷面有两种解法，已核对。）

### 第6题

#### 题目

原6题。设 $A,B$ 都是 $n$ 阶方阵，且 $r(A)+r(B)<n$，证明：$A$ 和 $B$ 至少有一个相同的特征向量。

#### 答案与解析

**正确答案：$|A|=|B|=0$，0为共同特征值；$\binom{A}{B}x=0$ 有非零解，即共同特征向量**

$r(A)+r(B)<n$ 故 $|A|=|B|=0$，$0$ 是 $A$ 与 $B$ 的共同特征值。考察 $\binom{A}{B}x=0$：$r\binom{A}{B}=r(A^T,B^T)\le r(A^T)+r(B^T)=r(A)+r(B)<n$，故有非零解，该非零解即 $A$ 与 $B$ 对应于特征值 $0$ 的相同特征向量。（卷面有证明，已核对。）

### 第7题

#### 题目

原7题。设 $A$ 为 $n$ 阶降秩阵，证明：$A^*$ 的特征值要么全为零，要么有 $n-1$ 重零特征值和一个特征值 $\sum_{i=1}^{n}A_{ii}$，其中 $A_{ii}$ 为 $a_{ii}$ 的代数余子式。

#### 答案与解析

**正确答案：$r(A)<n-1$ 时 $A^*=O$；$r(A)=n-1$ 时 $r(A^*)=1$，0为 $n-1$ 重特征值，另一特征值由迹 $\mathrm{tr}(A^*)=\sum A_{ii}$ 确定**

$r(A)<n-1$ 时 $A^*=O$，特征值全为零。$r(A)=n-1$ 时 $r(A^*)=1$；0是 $A^*$ 的特征值，对应特征向量为 $A^*x=0$ 的非零解（解空间 $n-1$ 维），故0至少是 $n-1$ 重特征值；$\mathrm{tr}(A^*)=\sum_{i=1}^{n}A_{ii}$ 等于特征值之和，故另一特征值为 $\sum A_{ii}$。（卷面有证明，已核对。）

### 第8题

#### 题目

原8题。设 $\alpha,\beta$ 是正交的三元单位列向量，求 $A=\alpha\alpha^T+2\beta\beta^T$ 的特征值。

#### 答案与解析

**正确答案：$1,2,0$**

$A\alpha=(\alpha\alpha^T+2\beta\beta^T)\alpha=\alpha$（$\alpha^T\alpha=1$，$\beta^T\alpha=0$），故 $\lambda_1=1$，$\alpha$ 为对应特征向量；$A\beta=(\alpha\alpha^T+2\beta\beta^T)\beta=2\beta$，故 $\lambda_2=2$，$\beta$ 为对应特征向量；$r(A)\le r(\alpha\alpha^T)+r(2\beta\beta^T)=1+1=2<3$，故 $\lambda_3=0$。（卷面有答案，已核对。附：非零列向量 $\alpha,\beta$，$r(\alpha\beta^T)=1$，因 $r(\alpha\beta^T)\le\min(r(\alpha),r(\beta))=1$ 且 $\alpha\beta^T\ne O$。）

## 题组二：相似对角化与综合应用

### 第9题

#### 题目

原11题。设 $P^{-1}AP=B$，$\alpha$ 是 $A$ 的特征值 $\mu$ 对应的特征向量，证明：$P^{-1}\alpha$ 是 $B$ 的特征值 $\mu$ 对应的特征向量。

#### 答案与解析

**正确答案：$B(P^{-1}\alpha)=P^{-1}A\alpha=\mu P^{-1}\alpha$，$P^{-1}\alpha\ne0$**

$A\alpha=\mu\alpha$，$B(P^{-1}\alpha)=P^{-1}APP^{-1}\alpha=P^{-1}A\alpha=\mu P^{-1}\alpha$；$\alpha\ne0$，$P$ 可逆，故 $P^{-1}\alpha\ne0$，即为 $B$ 的特征值 $\mu$ 对应的特征向量。（卷面有证明，已核对。）

### 第10题

#### 题目

原12题。设方阵 $A$ 可以相似对角化，证明：存在可逆阵 $B$，使得 $AB-BA^T=O$。

#### 答案与解析

**正确答案：取 $B=PP^T$，由 $P^TA^T(P^T)^{-1}=P^{-1}AP$ 得 $PP^TA^T=APP^T$**

存在可逆阵 $P$ 和对角阵 $\Lambda$ 使 $P^{-1}AP=\Lambda$，两边取转置 $P^TA^T(P^{-1})^T=\Lambda^T=\Lambda$，即 $P^TA^T(P^T)^{-1}=P^{-1}AP$，得 $PP^TA^T=APP^T$；令 $B=PP^T$，可逆，结论成立。（卷面有证明，已核对。）

### 第11题

#### 题目

原13题。设 $A$ 为2阶方阵，$\alpha_1,\alpha_2$ 是线性无关的二元列向量，$A\alpha_1=\alpha_1+\alpha_2$，$A\alpha_2=4\alpha_1+\alpha_2$，求 $A$ 的特征值。

#### 答案与解析

**正确答案：$3$ 和 $-1$**

$A(\alpha_1,\alpha_2)=(\alpha_1,\alpha_2)\begin{pmatrix}1&4\\1&1\end{pmatrix}$，记 $P=(\alpha_1,\alpha_2)$ 可逆，得 $P^{-1}AP=\begin{pmatrix}1&4\\1&1\end{pmatrix}$；$\begin{vmatrix}\lambda-1&-4\\-1&\lambda-1\end{vmatrix}=(\lambda-1)^2-4=0$，特征值 $3,-1$，即 $A$ 的特征值。（卷面有答案，已核对。）

### 第12题

#### 题目

原14题。证明：若矩阵 $A$ 可逆，$P^{-1}AP=B$，则 $A^{-1}$ 与 $B^{-1}$ 相似，$A^*$ 与 $B^*$ 相似。

#### 答案与解析

**正确答案：取逆得 $P^{-1}A^{-1}P=B^{-1}$；$|A|=|B|$，故 $P^{-1}A^*P=B^*$**

$A$ 可逆则 $B$ 可逆，$P^{-1}AP=B$ 两边取逆得 $P^{-1}A^{-1}P=B^{-1}$，即 $A^{-1}$ 与 $B^{-1}$ 相似；$A$ 与 $B$ 相似故 $|A|=|B|$，$P^{-1}(|A|A^{-1})P=|B|B^{-1}$，即 $P^{-1}A^*P=B^*$，$A^*$ 与 $B^*$ 相似。（卷面有证明，已核对。）

### 第13题

#### 题目

原15、16题（合并）。已知 $n$ 阶方阵 $A$ 满足 $A^2+2A-3E=O$，证明 $A$ 可相似对角化，并写出其相似标准型。

#### 答案与解析

**正确答案：特征值只可能是 $-3,1$；单特征值时 $A$ 为数量阵；双特征值时 $r(A+3E)+r(E-A)=n$，几何重数之和为 $n$，可对角化；标准型对角元为 $n-r_1$ 个 $-3$ 和 $n-r_2$ 个 $1$（$r_1=r(A+3E)$，$r_2=r(E-A)$）**

$A$ 的特征值 $\lambda$ 满足 $\lambda^2+2\lambda-3=0$，只可能为 $-3,1$。若只有 $-3$ 是特征值而1不是，则 $E-A$ 可逆（$|E-A|\ne0$），由 $(A+3E)(A-E)=O$ 得 $A+3E=O$，$A=-3E$ 为对角阵；1是特征值而 $-3$ 不是时类似。若 $-3,1$ 都是特征值：$(A+3E)(A-E)=O$ 得 $r(A+3E)+r(E-A)\le n$；又 $r(A+3E)+r(E-A)\ge r(4E)=n$，故 $=n$；设 $r_1=r(A+3E)$，$r_2=r(E-A)$，$r_1+r_2=n$，$\lambda_1=-3$ 对应 $n-r_1$ 个无关特征向量，$\lambda_2=1$ 对应 $n-r_2$ 个，共 $n$ 个无关特征向量，故 $A$ 可相似对角化，相似标准型对角元为 $n-r_1$ 个 $-3$ 和 $n-r_2$ 个 $1$。（卷面有证明，已核对；原卷15、16题题干相同、按情形分两页，此处合并为一题。）

### 第14题

#### 题目

原17题。设 $\alpha,\beta$ 是三元列向量，$\alpha\beta^T$ 相似于 $\mathrm{diag}(2,0,0)$，求 $\beta^T\alpha$。

#### 答案与解析

**正确答案：$2$**

存在可逆阵 $P$ 使 $P^{-1}\alpha\beta^TP=\mathrm{diag}(2,0,0)$；平方得 $P^{-1}\alpha\beta^T\alpha\beta^TP=\mathrm{diag}(4,0,0)$，即 $\beta^T\alpha\cdot P^{-1}\alpha\beta^TP=2\mathrm{diag}(2,0,0)$，故 $\beta^T\alpha=2$。（卷面有答案，已核对。）

### 第15题

#### 题目

原18题。设 $\alpha\in R^n$ 是单位向量，求 (1) 矩阵 $A=\alpha\alpha^T$ 的秩、迹和特征值；(2) 矩阵 $B=E-2\alpha\alpha^T$ 的秩、迹和特征值。

#### 答案与解析

**正确答案：(1) $r(A)=1$，$\mathrm{tr}(A)=1$，$\lambda_1=1$（单），$\lambda_2=0$（$n-1$ 重）；(2) $r(B)=n$，$\mathrm{tr}(B)=n-2$，$\mu_1=-1$（单），$\mu_2=1$（$n-1$ 重）**

(1) $A\ne O$ 故 $r(A)\ge1$，$r(A)\le r(\alpha)=1$，故 $r(A)=1$；$\mathrm{tr}(A)=\alpha_1^2+\cdots+\alpha_n^2=\|\alpha\|^2=1$；$A$ 实对称，非零特征值个数等于秩，故只有一个非零特征值，结合迹为1得 $\lambda_1=1$（单），$\lambda_2=0$（$n-1$ 重）。(2) $B=E-2A$ 是正交阵（豪斯霍尔德阵），故 $r(B)=n$；$B$ 是 $A$ 的矩阵多项式，$A$ 的特征值 $\lambda$ 对应 $B$ 的特征值 $1-2\lambda$，故 $\mu_1=1-2=-1$（单），$\mu_2=1-0=1$（$n-1$ 重）；$\mathrm{tr}(B)=\mathrm{tr}(E)-2\mathrm{tr}(\alpha\alpha^T)=n-2$。（卷面有答案，已核对。）

### 第16题

#### 题目

原19题。设 $A$ 是 $n$ 阶实对称阵，$A^2=A$，$r(A)=r$（$0<r<n$），证明：$A$ 相似于 $\begin{pmatrix}E_r&O\\O&O\end{pmatrix}$。

#### 答案与解析

**正确答案：特征值只能是0、1；实对称故可对角化，秩 $=$ 非零特征值个数，得0（$n-r$ 重）、1（$r$ 重）**

$\lambda$ 是 $A$ 的特征值则 $\lambda^2-\lambda=0$，故 $\lambda=0$ 或 $1$；$A$ 实对称故可相似对角化，秩等于非零特征值个数，又 $0<r<n$，故0（$n-r$ 重）、1（$r$ 重）为 $A$ 的特征值，$A$ 相似于 $\begin{pmatrix}E_r&O\\O&O\end{pmatrix}$。（卷面有证明，已核对。）

### 第17题

#### 题目

原20题。证明：正交阵的特征值的模为1。

#### 答案与解析

**正确答案：$\bar p^T\bar A^TAp=\lambda\bar\lambda\bar p^Tp$，$(|\lambda|^2-1)\|p\|^2=0$，故 $|\lambda|=1$**

设 $A$ 正交（实矩阵），$\lambda$ 为特征值，$p$ 为对应特征向量，$Ap=\lambda p$；取共轭 $\bar A\bar p=\overline{Ap}=\bar\lambda\bar p$（$\bar A=A$），取转置 $\bar p^T\bar A^T=\bar\lambda\bar p^T$；$\bar p^T\bar A^TAp=\lambda\bar\lambda\bar p^Tp$，左端 $\bar p^Tp$（$\bar A^TA=A^TA=E$），得 $(|\lambda|^2-1)\bar p^Tp=0$；$p\ne0$ 故 $\bar p^Tp=\|p\|^2\ne0$，$|\lambda|^2=1$，即模为1。（卷面有证明，已核对。）

### 第18题

#### 题目

原21题。设 $\alpha,\beta$ 是正交的三元单位列向量，$A=\alpha\beta^T+\beta\alpha^T$，(1) 证明：$r(A)=2$；(2) 证明：$A$ 与 $B=\begin{pmatrix}0&0&1\\0&0&0\\1&0&0\end{pmatrix}$ 相似。

#### 答案与解析

**正确答案：(1) $A=(\alpha,\beta)\binom{\beta^T}{\alpha^T}$，秩夹逼得 $r(A)=2$；(2) $A$ 有特征值 $1,-1,0$，$B$ 的特征值也是 $1,-1,0$，三单特征值故都可对角化且相似**

(1) $A=(\alpha,\beta)\binom{\beta^T}{\alpha^T}$；$\alpha,\beta$ 正交单位故无关，$r(\alpha,\beta)=r\binom{\beta^T}{\alpha^T}=2$；$r(\alpha,\beta)+r\binom{\beta^T}{\alpha^T}-2\le r(A)\le r(\alpha,\beta)$，即 $2\le r(A)\le2$，故 $r(A)=2$。(2) $A(\alpha+\beta)=\alpha\beta^T\alpha+\alpha\beta^T\beta+\beta\alpha^T\alpha+\beta\alpha^T\beta=\alpha+\beta$，同理 $A(\alpha-\beta)=-(\alpha-\beta)$；$\alpha+\beta$ 与 $\alpha-\beta$ 非零（$\alpha,\beta$ 无关），故 $1,-1$ 是 $A$ 的特征值，对应特征向量为 $\alpha+\beta,\alpha-\beta$；$r(A)=2<3$ 故 $0$ 也是特征值。$B$ 的特征多项式 $|\lambda E-B|=\begin{vmatrix}\lambda&0&-1\\0&\lambda&0\\-1&0&\lambda\end{vmatrix}=\lambda(\lambda^2-1)$，特征值亦为 $1,-1,0$；$A$ 与 $B$ 都有3个单特征值，都可相似对角化且相似于同一对角阵，故 $A$ 与 $B$ 相似。（卷面有证明，已核对。）
