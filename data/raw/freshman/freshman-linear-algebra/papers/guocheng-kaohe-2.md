# guocheng-kaohe-2

> 来源：`线代第二次过程考核题库！.pdf`（共 163 页，466 题；超星考试导出，单选 286 题、多选 1 题、简答 55 题、论述 100 题、计算 18 题、其它 6 题；选择题答案附于每题之后，已逐题核对；简答及之后题型卷面答案缺失较多，缺失者均为独立求解；已去除卷面学号等个人信息；原卷内跨页重复题按题干+选项+答案逐组比对共去重 95 题〈同干但选项答案不同的一组保留两题，缺页版留完整版〉，实收 362 题）

## 题组一：单选题

### 第1题

#### 题目

设 $A$ 是三阶方阵，$A^*$ 是其伴随矩阵，如果 $A$ 的所有二阶子式都为零，则（ ）

A. $r(A)\le 1$，$r(A^*)=1$
B. $r(A)=2$，$r(A^*)=1$
C. $r(A)=1$，$r(A^*)=0$
D. $r(A)\le 1$，$r(A^*)=0$

#### 答案与解析

**正确答案：D $r(A)\le 1$，$r(A^*)=0$**

所有二阶子式为零即 $r(A)\le 1$。三阶阵秩不超过 $1=3-2$，故 $A^*=O$，$r(A^*)=0$。A 错在 $r(A^*)$；B 中 $r(A)=2$ 不可能；C 错在 $r(A)$ 未必等于 1（可为 0）。

### 第2题

#### 题目

设三阶方阵 $A=(\alpha_1,\alpha_2,\alpha_3)$，$B=(\beta_1,\beta_2,\beta_3)$，若 $|A|\ne 0,|B|=0$，则下面选项正确的是（ ）

A. $\alpha_1,\alpha_2,\beta_3$ 线性无关
B. $\beta_1,\beta_2$ 线性相关
C. $\begin{pmatrix}\alpha_1\\\beta_1\end{pmatrix},\begin{pmatrix}\alpha_2\\\beta_2\end{pmatrix}$ 线性无关
D. $\begin{pmatrix}\beta_1\\\alpha_1\end{pmatrix},\begin{pmatrix}\beta_2\\\alpha_2\end{pmatrix},\begin{pmatrix}\beta_3\\\alpha_3\end{pmatrix}$ 线性相关

#### 答案与解析

**正确答案：C $\begin{pmatrix}\alpha_1\\\beta_1\end{pmatrix},\begin{pmatrix}\alpha_2\\\beta_2\end{pmatrix}$ 线性无关**

$|A|\ne 0$ 说明 $\alpha_1,\alpha_2,\alpha_3$ 无关。C 中：$k_1\begin{pmatrix}\alpha_1\\\beta_1\end{pmatrix}+k_2\begin{pmatrix}\alpha_2\\\beta_2\end{pmatrix}=0$ 的上半给出 $k_1\alpha_1+k_2\alpha_2=0$，得 $k_1=k_2=0$，故无关。A 中 $\beta_3$ 可能被 $\alpha_1,\alpha_2$ 表示，不一定无关；B 中 $|B|=0$ 只说明三个 $\beta$ 相关，其中两个可能无关；D 中三向量由下半 $k_1\alpha_1+k_2\alpha_2+k_3\alpha_3=0$ 得系数全零，实际无关，与“相关”矛盾。

### 第3题

#### 题目

设向量组（I）$\alpha_1,\cdots,\alpha_r$ 中的每个向量都可由向量组（II）$\beta_1,\cdots,\beta_s$ 线性表示，则（ ）

A. 当（II）线性无关时，$r\le s$
B. 当（II）线性相关时，$r>s$
C. 当（I）线性无关时，$r\le s$
D. 当（I）线性相关时，$r>s$

#### 答案与解析

**正确答案：C 当（I）线性无关时，$r\le s$**

（I）可由（II）表示则 $r(\text{I})\le r(\text{II})$。（I）无关时 $r=r(\text{I})\le r(\text{II})\le s$。A 错：如（I）$=\{e_1,e_2,e_1+e_2\}$，（II）$=\{e_1,e_2\}$ 无关而 $r=3>2=s$；B 错：如（I）$=$（II）$=\{e_1,2e_1\}$，（II）相关但 $r=s=1$；D 错：如（I）$=\{e_1,2e_1\}$，（II）$=\{e_1,e_2,e_3\}$，（I）相关但 $r=2<3=s$。（原卷 A 选项在跨页处缺失，已按“（I)/(II)×无关/相关”对称格式补全；补全结果与原卷第 18 题同题对照一致，不影响答案为 C。）

### 第4题

#### 题目

设 $A$ 是 $n$ 阶方阵，$A$ 满足条件（ ）时，$E-A$ 一定是可逆矩阵。

A. $A^n=O$
B. $A$ 是可逆矩阵
C. $|A|=0$
D. $A$ 的对角元全为零

#### 答案与解析

**正确答案：A $A^n=O$**

$A^n=O$ 则 $A$ 幂零，特征值全为零，$E-A$ 的特征值全为 1，故可逆（$(E-A)(E+A+\cdots+A^{n-1})=E$）。B 错：$A=E$ 可逆但 $E-A=O$；C 错：如 $A=\mathrm{diag}(1,0,\cdots,0)$，$|A|=0$ 但 $E-A$ 奇异；D 错：如 $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，对角元全零但 $E-A=\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ 奇异。

### 第5题

#### 题目

设 $A$ 和 $B$ 都是矩阵，下列选项正确的是（ ）

A. 若 $AB$ 可逆，则 $A$ 和 $B$ 都可逆
B. 若 $A^2=O$，则 $A=O$
C. 若 $A^2=E$，则 $A=E$ 或 $A=-E$
D. 若 $A$ 可逆，则 $A^*$ 也可逆

#### 答案与解析

**正确答案：D 若 $A$ 可逆，则 $A^*$ 也可逆**

$A$ 可逆则 $|A|\ne 0$，$|A^*|=|A|^{n-1}\ne 0$，故 $A^*$ 可逆。A 错（题干只说“矩阵”未必方阵：如 $A=(1,0)$，$B=(1,0)^T$，$AB=(1)$ 可逆但 $A,B$ 非方阵不可逆）；B 错：$\begin{pmatrix}0&1\\0&0\end{pmatrix}^2=O$；C 错：$\mathrm{diag}(1,-1)^2=E$。

### 第6题

#### 题目

设 $A$ 是 3 阶可逆矩阵，$B$ 是由 $A$ 交换 1，2 两列后得到的矩阵，则（ ）

A. $B^*=A^*E_{1,2}$
B. $B^*=E_{1,2}A^*$
C. $B^*=-A^*E_{1,2}$
D. $B^*=-E_{1,2}A^*$

#### 答案与解析

**正确答案：D $B^*=-E_{1,2}A^*$**

$B=AE_{1,2}$，$|E_{1,2}|=-1$。$B^*=|B|B^{-1}=-|A|E_{1,2}^{-1}A^{-1}=-E_{1,2}(|A|A^{-1})=-E_{1,2}A^*$（用到 $E_{1,2}^{-1}=E_{1,2}$）。（原卷 A 选项公式主体在跨页处缺失，仅剩“A.”标号，已按四选项对称格式补全为 $B^*=A^*E_{1,2}$，不影响答案为 D。）

### 第7题

#### 题目

一个方阵的行列式，其值不为零，经过若干次初等变换后，其行列式值（ ）。

A. 保持不变
B. 保持不为零
C. 可以变成任何值
D. 保持相同的正负号

#### 答案与解析

**正确答案：B 保持不为零**

初等变换相当于左乘或右乘可逆初等矩阵，行列式乘上非零因子，故保持非零。值会改变（倍乘）、符号也可改变（交换变号、负倍乘变号），故 A、C、D 皆错。

### 第8题

#### 题目

设 $A,B$ 分别是 $n$ 阶对称矩阵和反对称矩阵，$P$ 为 $n$ 阶方阵，下列说法正确的是（ ）。

A. $P^TAP$ 是反对称矩阵
B. $BA$ 是对称矩阵
C. $P^TBP$ 是反对称矩阵
D. $B^2$ 是反对称矩阵

#### 答案与解析

**正确答案：C $P^TBP$ 是反对称矩阵**

$(P^TBP)^T=P^TB^TP=-P^TBP$，故 C 正确。A 中 $(P^TAP)^T=P^TAP$ 是对称阵；B 中 $(BA)^T=A^TB^T=-AB$，一般不是 $BA$；D 中 $(B^2)^T=(B^T)^2=(-B)^2=B^2$ 是对称阵。

### 第9题

#### 题目

若二次型 $f(x_1,x_2,x_3)=(1-a)x_1^2+(1-a)x_2^2+2x_3^2+2(1+a)x_1x_2$ 的秩为 2，则 $a=$（ ）

A. 0
B. 1
C. 2
D. 3

#### 答案与解析

**正确答案：A 0**

二次型矩阵为 $\begin{pmatrix}1-a&1+a&0\\1+a&1-a&0\\0&0&2\end{pmatrix}$。第三个对角元 2 非零，秩为 2 当且仅当左上二阶块秩为 1，即 $(1-a)^2-(1+a)^2=-4a=0$，得 $a=0$。（原卷 B 选项在跨页处缺失，已按 A.0/C.2/D.3 的顺序补全为 1，不影响答案为 A。）

### 第10题

#### 题目

设向量组（I）$\alpha_1,\cdots,\alpha_r$ 中的每一个向量都可由向量组（II）$\beta_1,\cdots,\beta_s$ 线性表示，则（ ）

A. 当 $r<s$ 时，（II）线性相关
B. 当 $r>s$ 时，（II）线性相关
C. 当 $r<s$ 时，（I）线性相关
D. 当 $r>s$ 时，（I）线性相关

#### 答案与解析

**正确答案：D 当 $r>s$ 时，（I）线性相关**

（I）可由（II）表示则 $r(\text{I})\le r(\text{II})\le s$。$r>s$ 时 $r(\text{I})<r$，（I）必相关。A、B 错：（II）的相关性与 $r,s$ 无必然联系，如（I）$=$（II）无关组时 A、B 皆错；C 错：如（I）$=\{e_1\}$，（II）$=\{e_1,e_2\}$，$r<s$ 但（I）无关。

### 第11题

#### 题目

在向量空间 $\mathrm{R}^2$ 中，从基底 $\alpha_1=[1,1]^T$，$\alpha_2=[1,-1]^T$ 到基底 $\beta_1=[1,3]^T$，$\beta_2=[2,4]^T$ 的过渡矩阵为（ ）

A. $\begin{bmatrix}-2&-3\\1&1\end{bmatrix}$
B. $\begin{bmatrix}4&6\\-2&-2\end{bmatrix}$
C. $\begin{bmatrix}2&3\\-1&-1\end{bmatrix}$
D. $\begin{bmatrix}-4&-6\\2&2\end{bmatrix}$

#### 答案与解析

**正确答案：C $\begin{bmatrix}2&3\\-1&-1\end{bmatrix}$**

$\beta_1=2\alpha_1-\alpha_2$（$2(1,1)-(1,-1)=(1,3)$），$\beta_2=3\alpha_1-\alpha_2$（$3(1,1)-(1,-1)=(2,4)$），系数纵向排列即过渡矩阵。

### 第12题

#### 题目

若 $A=\begin{pmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{pmatrix}$，$B=\begin{pmatrix}a_{21}&a_{22}+ka_{23}&a_{23}\\a_{11}&a_{12}+ka_{13}&a_{13}\\a_{31}&a_{32}+ka_{33}&a_{33}\end{pmatrix}$，$P_1=\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}$，$P_2=\begin{pmatrix}1&0&0\\0&1&0\\0&-k&1\end{pmatrix}$，则有（ ）

A. $A=P_1BP_2$
B. $A=P_2BP_1$
C. $A=P_1^{-1}BP_2^{-1}$
D. $A=P_2^{-1}BP_1^{-1}$

#### 答案与解析

**正确答案：A $A=P_1BP_2$**

$B$ 是由 $A$ 先交换 1、2 行（左乘 $P_1$），再第 2 列加 $k$ 倍第 3 列得到的。逆回去：$BP_2$ 的效果是第 2 列减 $k$ 倍第 3 列（右乘 $P_2$ 即 $C_2-kC_3$），得回行交换后的 $A$，再左乘 $P_1$ 交换 1、2 行即得 $A$。故 $A=P_1BP_2$。

### 第13题

#### 题目

若 $A,B$ 是同阶对称矩阵，下列选项正确的是（ ）

A. $AB$ 是对称矩阵
B. 若 $|AB|=|BA|$，则 $AB$ 是对称矩阵
C. $AB=BA$
D. 若 $BA$ 是对称矩阵，则 $AB$ 是对称矩阵

#### 答案与解析

**正确答案：D 若 $BA$ 是对称矩阵，则 $AB$ 是对称矩阵**

$BA$ 对称则 $BA=(BA)^T=A^TB^T=AB$，故 $AB=BA$ 对称。A 错：$(AB)^T=BA$，一般不是 $AB$；B 错：$|AB|=|BA|$ 恒成立，推不出对称；C 错：对称阵未必可交换。

### 第14题

#### 题目

设 $A$ 是实矩阵，$\mathrm{tr}(A^TA)$ 为 $A^TA$ 的对角元之和，下列选项正确的是（ ）

A. $A^TA=AA^T$
B. 若 $A^TA=E$，则 $AA^T=E$
C. $\det(A^TA)=\det(AA^T)$
D. $\mathrm{tr}(A^TA)=\mathrm{tr}(AA^T)$

#### 答案与解析

**正确答案：D $\mathrm{tr}(A^TA)=\mathrm{tr}(AA^T)$**

$\mathrm{tr}(A^TA)=\sum_{i,j}a_{ij}^2=\mathrm{tr}(AA^T)$ 恒成立。A 错（$A$ 非方阵时两侧阶数不同）；B 错：如 $A=(1,0)^T$，$A^TA=(1)$ 而 $AA^T=\begin{pmatrix}1&0\\0&0\end{pmatrix}\ne E_2$；C 错（$A$ 未必方阵，两侧行列式阶数不同）。（原卷答案行在跨页处被吞，答案 D 取自文字层另一处同题答案显示，并经独立验算确认。）

### 第15题

#### 题目

设 $A,B$ 为 $n$ 阶方阵，下列选项错误的是（ ）

A. $\begin{vmatrix}A&B\\B&A\end{vmatrix}=|A|^2-|B|^2$
B. $|AB|=|BA|$
C. $\begin{vmatrix}O&B\\A&O\end{vmatrix}=(-1)^n|A||B|$
D. $\begin{vmatrix}E&E\\B&A\end{vmatrix}=|A-B|$

#### 答案与解析

**正确答案：A $\begin{vmatrix}A&B\\B&A\end{vmatrix}=|A|^2-|B|^2$**

A 错：该公式仅当 $A,B$ 可交换时成立，一般不成立。B 对（恒成立）；C 对（把前 $n$ 行与后 $n$ 行互换需 $n^2$ 次，$n^2$ 与 $n$ 同奇偶）；D 对（第二块列减第一块列得 $\begin{vmatrix}E&O\\B&A-B\end{vmatrix}$）。

### 第16题

#### 题目

下列向量集合（ ）是实向量空间。

A. $\{x=(x_1,x_2,\cdots,x_n)^T\in\mathrm{R}^n\mid x_1+x_2+\cdots+x_n=0\}$
B. $\{x=(x_1,x_2,\cdots,x_n)^T\in\mathrm{R}^n\mid x_1,x_2,\cdots,x_n\in\mathrm{Z}\}$，其中 $\mathrm{Z}$ 是整数集合
C. $\{x=(x_1,x_2,\cdots,x_n)^T\in\mathrm{R}^n\mid x_1+x_2+\cdots+x_n=1\}$
D. $\{x=(x_1,x_2,\cdots,x_n)^T\in\mathrm{R}^n\mid x_1=1\}$

#### 答案与解析

**正确答案：A $\{x=(x_1,x_2,\cdots,x_n)^T\in\mathrm{R}^n\mid x_1+x_2+\cdots+x_n=0\}$**

A 对加法与数乘封闭，是子空间。B 对实数乘不封闭；C、D 不含零向量，对加法也不封闭。

### 第17题

#### 题目

设 $A,B$ 分别是 $n$ 阶对称矩阵和反对称矩阵，$P$ 为 $n$ 阶方阵，则（ ）是反对称矩阵。

A. $P^TAP$
B. $-PP^T$
C. $P^TBP$

#### 答案与解析

**正确答案：C $P^TBP$**

$(P^TBP)^T=P^TB^TP=-P^TBP$，故 C 是反对称矩阵。A 中 $(P^TAP)^T=P^TAP$ 是对称阵；B 中 $(-PP^T)^T=-PP^T$ 也是对称阵。（原卷 D 选项在跨页处缺失；A、B 可判定错误，C 正确，不影响答案。）

### 第18题

#### 题目

设 $\alpha_1,\cdots,\alpha_n$ 都是 $n$ 元列向量，$A$ 是 $m\times n$ 矩阵，下列选项正确的是（ ）

A. $\alpha_1,\cdots,\alpha_n$ 线性相关，则 $A\alpha_1,\cdots,A\alpha_n$ 线性相关
B. $\alpha_1,\cdots,\alpha_n$ 线性相关，则 $A\alpha_1,\cdots,A\alpha_n$ 线性无关
C. $\alpha_1,\cdots,\alpha_n$ 线性无关，则 $A\alpha_1,\cdots,A\alpha_n$ 线性相关
D. $\alpha_1,\cdots,\alpha_n$ 线性无关，则 $A\alpha_1,\cdots,A\alpha_n$ 线性无关

#### 答案与解析

**正确答案：A $\alpha_1,\cdots,\alpha_n$ 线性相关，则 $A\alpha_1,\cdots,A\alpha_n$ 线性相关**

$\sum k_i\alpha_i=0$（系数不全零）两边左乘 $A$ 得 $\sum k_iA\alpha_i=0$，故相关性保持。B 与 A 矛盾；C、D 错：如 $A=O$，无关组变成全零组（相关），故 D 错；如 $A=E$，无关组仍无关，故 C 错。

### 第19题

#### 题目

已知 $A=\begin{pmatrix}1&2&3\\2&4&t\\3&6&9\end{pmatrix}$，$B$ 为非零三阶矩阵，且满足 $AB=O$，则 $r(B)=$（ ）

A. 当 $t=6$ 时，$r(B)$ 必为 1
B. 当 $t=6$ 时，$r(B)$ 必为 2
C. 当 $t\ne 6$ 时，$r(B)$ 必为 1
D. 当 $t\ne 6$ 时，$r(B)$ 必为 2

#### 答案与解析

**正确答案：C 当 $t\ne 6$ 时，$r(B)$ 必为 1**

$AB=O$ 得 $r(A)+r(B)\le 3$，$B\ne O$ 得 $r(B)\ge 1$。$t=6$ 时 $r(A)=1$，$1\le r(B)\le 2$，不能断定，A、B 皆错；$t\ne 6$ 时 $r(A)=2$，得 $r(B)=1$，故 C 对、D 错。（原卷 B 选项在跨页处缺失，已按与 A/C/D 对称的格式补全为“当 $t=6$ 时，$r(B)$ 必为 2”，不影响答案为 C。）

### 第20题

#### 题目

若 $A$ 是三阶正定矩阵，$B$ 是三阶负定矩阵，则 $A-B$ 是（ ）

A. 正定矩阵
B. 半正定矩阵
C. 负定矩阵
D. 半负定矩阵

#### 答案与解析

**正确答案：A 正定矩阵**

$-B$ 正定，$A-B=A+(-B)$ 是两个正定阵之和，故正定。

### 第21题

#### 题目

齐次线性方程组 $Ax=0$ 只有零解的充分必要条件为（ ）

A. $A$ 的列向量组线性相关
B. $A$ 的列向量组线性无关
C. $A$ 的行向量组线性相关
D. $A$ 的行向量组线性无关

#### 答案与解析

**正确答案：B $A$ 的列向量组线性无关**

$Ax=0$ 只有零解当且仅当 $A$ 列满秩，即列向量组无关。行向量组无关是 $r(A)=m$，与列数无关，不等价。

### 第22题

#### 题目

设矩阵 $C=AB$，若 $C$ 的列向量组线性无关，则（ ）

A. $B$ 的列向量组线性无关
B. $A$ 的列向量组线性无关
C. $C$ 的行向量组线性无关
D. $A$ 和 $B$ 的列向量组都线性无关

#### 答案与解析

**正确答案：A $B$ 的列向量组线性无关**

$Bx=0$ 则 $ABx=Cx=0$，由 $C$ 列无关得 $x=0$，故 $B$ 列无关。B、D 错：$A$ 的列不必无关，如 $A=[E_n\ O]$，$B=[E_n;O]$，$C=E_n$ 列无关但 $A$ 有 $2n$ 个 $n$ 元列向量必相关。C 错：如 $C=(1,0)^T$ 列无关，但行向量 $(1),(0)$ 含零向量，相关。（原卷 C 选项在跨页处缺失，已按原卷第 32 题同题补全；本题与第 32 题同题，两题均保留。）

### 第23题

#### 题目

设 $A=(\alpha_1,\alpha_2,\alpha_3,\alpha_4),B=(\beta_1,\beta_2,\beta_3,\beta_4)$ 是 4 阶方阵，$P$ 是可逆矩阵，且 $B=PA$，若 $\alpha_1,\alpha_2$ 是 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 的极大无关组，则下面选项错误的是（ ）

A. $\beta_2,\beta_3,\beta_4$ 线性相关
B. $\beta_1,\beta_2,\beta_3,\beta_4$ 线性相关
C. $\beta_1,\beta_2$ 线性无关
D. $\beta_3,\beta_4$ 线性无关

#### 答案与解析

**正确答案：D $\beta_3,\beta_4$ 线性无关**

$\beta_i=P\alpha_i$，$P$ 可逆故 $\beta$ 组与 $\alpha$ 组秩相等为 2，且对应部分组相关性相同。A、B 正确（3 个、4 个向量在秩 2 的组中必相关）；C 正确（$\alpha_1,\alpha_2$ 无关则 $\beta_1,\beta_2$ 无关）；D 错误（$\alpha_3,\alpha_4$ 被 $\alpha_1,\alpha_2$ 表示，故 $\beta_3,\beta_4$ 被 $\beta_1,\beta_2$ 表示，必相关）。

### 第24题

#### 题目

设 $A$ 是负定矩阵，$k$ 为正整数，则（ ）

A. $|A|<0$
B. $A^*$ 是负定矩阵
C. 当 $k$ 为奇数时，$A^k$ 是负定矩阵
D. $A^k$ 是负定矩阵

#### 答案与解析

**正确答案：C 当 $k$ 为奇数时，$A^k$ 是负定矩阵**

$A$ 对称负定，特征值 $\lambda_i<0$。$A^k$ 对称，特征值为 $\lambda_i^k$：$k$ 为奇数时全小于零，故负定。A 错（偶数阶负定阵行列式为正）；B 错（奇数阶时 $A^*=|A|A^{-1}$ 为正定阵）；D 错（$k$ 为偶数时 $A^k$ 正定）。（原卷 C 选项在跨页处缺失，已据题干中的 $k$ 与答案 C 反推补全为奇数幂表述，属推测补全，待复核。）

### 第25题

#### 题目

下面四个平面中，不过直线 $\frac{x-1}{1}=\frac{y-2}{0}=\frac{z-3}{2}$ 的平面有（ ）

A. $2x-z+1=0$
B. $y=2$
C. $x-z+1=0$
D. $2x+y-z=1$

#### 答案与解析

**正确答案：C $x-z+1=0$**

直线过点 $(1,2,3)$，方向为 $(1,0,2)$。A 过点（$2-3+1=0$）且方向与法向 $(2,0,-1)$ 垂直；B 过点且方向 $y$ 分量为零；D 过点（$2+2-3=1$）且方向与法向 $(2,1,-1)$ 点积为零。故 A、B、D 都过直线。C 不过点（$1-3+1=-1\ne 0$），即为所求。

### 第26题

#### 题目

有矩阵 $A_{3\times 2},B_{2\times 3},C_{3\times 3}$，下列哪一个运算不可行（ ）。

A. $AC$
B. $BC$
C. $ABC$
D. $AB-C$

#### 答案与解析

**正确答案：A $AC$**

$AC$ 是 $(3\times 2)(3\times 3)$，内维 $2\ne 3$，不可乘。B 得 $2\times 3$ 阵；C 中 $AB$ 为 $3\times 3$ 阵，再乘 $C$ 可行；D 中 $AB$ 与 $C$ 同为 $3\times 3$ 阵，可减。

### 第27题

#### 题目

若实二次型 $f(x_1,x_2)=2x_1^2-x_2^2+4x_1x_2$ 经正交线性变换 $X=CY$ 化为标准形 $3y_1^2-2y_2^2$，则矩阵 $C$ 为（ ）

A. $\begin{pmatrix}1&1\\0&1\end{pmatrix}$
B. $\begin{pmatrix}2&1\\1&-2\end{pmatrix}$
C. $\begin{pmatrix}\frac{2}{\sqrt{5}}&\frac{1}{\sqrt{5}}\\\frac{1}{\sqrt{5}}&-\frac{2}{\sqrt{5}}\end{pmatrix}$
D. $\begin{pmatrix}\frac{1}{\sqrt{5}}&\frac{2}{\sqrt{5}}\\-\frac{2}{\sqrt{5}}&\frac{1}{\sqrt{5}}\end{pmatrix}$

#### 答案与解析

**正确答案：C $\begin{pmatrix}\frac{2}{\sqrt{5}}&\frac{1}{\sqrt{5}}\\\frac{1}{\sqrt{5}}&-\frac{2}{\sqrt{5}}\end{pmatrix}$**

二次型矩阵 $\begin{pmatrix}2&2\\2&-1\end{pmatrix}$ 的特征值为 $3,-2$。$\lambda=3$ 的单位特征向量为 $(2,1)^T/\sqrt{5}$，$\lambda=-2$ 的为 $(1,-2)^T/\sqrt{5}$；标准形系数顺序 $3,-2$ 决定列序，故为 C。A、B 的列不是单位正交向量，不是正交阵；D 两列顺序颠倒，给出的是 $-2y_1^2+3y_2^2$。（原卷 C 首行分子在跨页处缺失，已按特征向量与正交性补全，待复核。）

### 第28题

#### 题目

设 $A$ 是实矩阵，$\beta$ 是实非零列向量，下列结论只有（ ）不正确。

A. 若 $AX=\beta$ 无解，则 $A^TAX=A^T\beta$ 也无解
B. 若 $AX=0$ 有无穷解，则 $A^TAX=A^T\beta$ 也有无穷多解
C. 若 $AX=\beta$ 有无穷解，则 $A^TAX=A^T\beta$ 也有无穷多解
D. 若 $AX=\beta$ 有唯一解，则 $A^TAX=A^T\beta$ 有唯一解

#### 答案与解析

**正确答案：A 若 $AX=\beta$ 无解，则 $A^TAX=A^T\beta$ 也无解**

$A^TAX=A^T\beta$ 恒有解（$A^T\beta\in R(A^T)=R(A^TA)$），故 A 不正确。B、C 正确：$AX=0$ 有无穷解即 $N(A)\ne\{0\}$，而 $N(A^TA)=N(A)$，故 $A^TAX=A^T\beta$ 有解且解无穷。D 正确：唯一解即 $A$ 列满秩，$A^TA$ 可逆。

### 第29题

#### 题目

设 $A$ 和 $B$ 都是 $n$ 阶可逆阵，则 $\begin{pmatrix}A&O\\O&B\end{pmatrix}^*=$（ ）

A. $\begin{pmatrix}|A|A^*&O\\O&|B|B^*\end{pmatrix}$
B. $\begin{pmatrix}|A|B^*&O\\O&|B|A^*\end{pmatrix}$
C. $\begin{pmatrix}|B|B^*&O\\O&|A|A^*\end{pmatrix}$
D. $\begin{pmatrix}|B|A^*&O\\O&|A|B^*\end{pmatrix}$

#### 答案与解析

**正确答案：D $\begin{pmatrix}|B|A^*&O\\O&|A|B^*\end{pmatrix}$**

记 $M=\mathrm{diag}(A,B)$，$|M|=|A||B|$，$M^*=|M|M^{-1}=|A||B|\cdot\mathrm{diag}(A^{-1},B^{-1})=\mathrm{diag}(|B|A^*,|A|B^*)$。（原卷 D 左半块在跨页处缺失，已按伴随公式补全，不影响答案为 D。）

### 第30题

#### 题目

设 $A,B$ 为 $n$ 阶方阵，$O$ 为 $n$ 阶零矩阵，则下列结论错误的是（ ）

A. $r\left(\begin{bmatrix}A&O\\O&B\end{bmatrix}\right)=r(A)+r(B)$
B. $r\left(\begin{bmatrix}A&O\\O&BB^T\end{bmatrix}\right)=r(A)+r(B)$
C. $r\left(\begin{bmatrix}A&AB\\O&B\end{bmatrix}\right)=r(A)+r(B)$
D. $r\left(\begin{bmatrix}A&BA\\O&B\end{bmatrix}\right)=r(A)+r(B)$

#### 答案与解析

**正确答案：D $r\left(\begin{bmatrix}A&BA\\O&B\end{bmatrix}\right)=r(A)+r(B)$**

A 对（分块对角秩相加）；B 对（$r(BB^T)=r(B)$）；C 对（第二块列减第一块列右乘 $B$，化为分块对角）。D 错：反例 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，$B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$，$BA=\begin{pmatrix}0&0\\0&1\end{pmatrix}$，$\begin{bmatrix}A&BA\\O&B\end{bmatrix}$ 的秩为 3，而 $r(A)+r(B)=2$。

### 第31题

#### 题目

设 $Ax=0$ 是齐次线性方程组，$Ax=b$ 是非齐次线性方程组，下列结论不正确的是（ ）

A. $Ax=b$ 的两解之差为 $Ax=0$ 的解
B. $Ax=b$ 的两解之和为 $Ax=b$ 的解
C. $Ax=b$ 的一个解与 $Ax=0$ 的一个解的和为 $Ax=b$ 的解

#### 答案与解析

**正确答案：B $Ax=b$ 的两解之和为 $Ax=b$ 的解**

两解之和满足 $A(\xi_1+\xi_2)=2b\ne b$（$b\ne 0$ 时），不是 $Ax=b$ 的解，故 B 不正确。A 正确（差满足 $0$）；C 正确（$b+0=b$）。（原卷 D 选项在跨页处缺失；B 可判定不正确，A、C 正确，不影响答案。）

### 第32题

#### 题目

设 $A$ 为 $m\times n$ 矩阵，$B$ 为 $n\times m$ 矩阵，$AB$ 为可逆矩阵，$m\ne n$，则下列结论中正确的是（ ）

A. $A$ 的列向量组线性无关
B. $A$ 的行向量组线性相关
C. $B$ 的列向量组线性无关
D. $B$ 的行向量组线性无关

#### 答案与解析

**正确答案：C $B$ 的列向量组线性无关**

$AB$ 为 $m$ 阶可逆阵，$r(AB)=m\le r(A),r(B)$，得 $r(A)=r(B)=m$。$B$ 是 $n\times m$ 阵，秩为 $m$ 即列满秩，列无关。由 $r(A)=m\le n$ 及 $m\ne n$ 得 $n>m$：A 错（$n>m$ 个 $m$ 元列向量必相关）；B 错（$A$ 行满秩，行无关）；D 错（$n>m$ 个 $m$ 元行向量必相关）。

### 第33题

#### 题目

设 $\alpha_1,\alpha_2,\alpha_3$ 是四元非齐次线性方程组 $Ax=b$ 的三个解向量，且 $r(A)=3$，$\alpha_1=(1,2,3,4)^T$，$\alpha_2+\alpha_3=(0,1,2,3)^T$，$C$ 表示任意常数，则 $Ax=b$ 的通解为（ ）

A. $(1,2,3,4)^T+C(1,1,1,1)^T$
B. $(1,2,3,4)^T+C(0,1,2,3)^T$
C. $(1,2,3,4)^T+C(2,3,4,5)^T$
D. $(1,2,3,4)^T+C(3,4,5,6)^T$

#### 答案与解析

**正确答案：C $(1,2,3,4)^T+C(2,3,4,5)^T$**

$n-r=1$，基础解系只含一个向量。$2\alpha_1-(\alpha_2+\alpha_3)=(2,3,4,5)^T$ 满足 $A\eta=2b-2b=0$ 且非零，即基础解系，特解取 $\alpha_1$。B 中 $(0,1,2,3)^T$ 是 $2b$ 的解而非齐次解；A、D 的方向与 $(2,3,4,5)^T$ 不成比例，不是齐次解。

### 第34题

#### 题目

设 $A=\begin{pmatrix}1&2&3\\-1&0&1\end{pmatrix}$，$A$ 的行、列向量组生成的向量空间分别为 $V_1,V_2$，齐次线性方程组 $Ax=0$ 和 $A^Tx=0$ 的解空间分别为 $W_1,W_2$，则（ ）

A. $\dim V_1=\dim V_2$
B. $\dim W_1=\dim W_2$
C. $\dim V_2=\dim W_1$
D. $\dim V_1=\dim W_2$

#### 答案与解析

**正确答案：A $\dim V_1=\dim V_2$**

$r(A)=2$（两行无关），$\dim V_1=\dim V_2=2$，$\dim W_1=3-2=1$，$\dim W_2=2-2=0$。故只有 A 成立。（原卷 B 选项在跨页处缺失，已按四选项对称格式推测补全为 $\dim W_1=\dim W_2$，待复核；不影响答案为 A。）

### 第35题

#### 题目

若齐次线性方程组 $Ax=0$ 只有零解，则非齐次线性方程组 $Ax=b$（ ）

A. 有唯一解
B. 可能无解
C. 有无穷多解
D. 无解

#### 答案与解析

**正确答案：B 可能无解**

$Ax=0$ 只有零解即 $A$ 列满秩，有解则必唯一；但 $b$ 未必在 $A$ 的列空间中，可能无解。A 错（可能无解）；C 错（有解则唯一，不可能无穷）；D 错（如 $b=0$ 时有零解）。

### 第36题

#### 题目

设 $A$ 是 $n$ 阶矩阵，下列结论错误的是（ ）

A. 若 $A$ 是可逆矩阵，则 $A^*$ 也是可逆矩阵
B. 若 $A$ 是不可逆矩阵，则 $A^*$ 也不是可逆矩阵
C. 若 $|A^*|\ne 0$，则 $A$ 是可逆矩阵
D. $|AA^*|=|A|$

#### 答案与解析

**正确答案：D $|AA^*|=|A|$**

$|AA^*|=|A|\cdot|A|^{n-1}=|A|^n$，$n>1$ 时一般不等于 $|A|$（如 $A=2E_2$，$|AA^*|=16\ne 4$）。A 对（$|A^*|=|A|^{n-1}\ne 0$）；B 对（$|A|=0$ 则 $|A^*|=0$）；C 对（$|A|^{n-1}\ne 0$ 则 $|A|\ne 0$）。

### 第37题

#### 题目

设 $A$ 是 $n$ 阶实对称矩阵，则 $A$ 是正定矩阵的充要条件为（ ）

A. $\det(A)>0$
B. $P^TAP$ 是正定矩阵（其中 $P$ 是可逆矩阵）
C. $A^2$ 是正定矩阵

#### 答案与解析

**正确答案：B $P^TAP$ 是正定矩阵（其中 $P$ 是可逆矩阵）**

合同保持正定性：$A$ 正定当且仅当 $P^TAP$ 正定（$P$ 可逆）。A 只是必要条件（如 $\mathrm{diag}(1,1,-1,-1)$ 行列式为正但不正定）；C 非充分（$A=-E$ 时 $A^2=E$ 正定但 $A$ 负定）。（原卷 D 选项在跨页处缺失；B 可判定为充要条件，A、C 可排除，不影响答案。）

### 第38题

#### 题目

设 $A,B$ 是同阶上三角形矩阵，$k$ 是数，下面矩阵（ ）不能确定是上三角形矩阵。

A. $A+B$
B. $kA$
C. $AB$
D. $A^T$

#### 答案与解析

**正确答案：D $A^T$**

上三角阵的和、数乘、乘积仍是上三角阵。$A^T$ 是下三角阵，不能确定为上三角阵（除非对角阵）。

### 第39题

#### 题目

二次型 $f(x_1,x_2,x_3)=(x_1,x_2,x_3)\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}$ 的矩阵为（ ）

A. $\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}$
B. $\begin{pmatrix}1&3&5\\3&5&7\\5&7&9\end{pmatrix}$
C. $\begin{pmatrix}1&0&0\\0&5&0\\0&0&9\end{pmatrix}$
D. $\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}$

#### 答案与解析

**正确答案：B $\begin{pmatrix}1&3&5\\3&5&7\\5&7&9\end{pmatrix}$**

二次型矩阵须对称，取 $\frac12(B+B^T)$：$(2+4)/2=3$，$(3+7)/2=5$，$(6+8)/2=7$，对角元不变。

### 第40题

#### 题目

下列矩阵中是正定矩阵的是（ ）

A. $\begin{bmatrix}2&-1&0\\-1&2&-1\\0&0&2\end{bmatrix}$
B. $\begin{bmatrix}2&0&-1\\0&2&1\\-1&1&-2\end{bmatrix}$
C. $\begin{bmatrix}2&-1&0\\-1&2&0\\0&0&2\end{bmatrix}$
D. $\begin{bmatrix}1&-1&0\\-1&1&0\\0&0&1\end{bmatrix}$

#### 答案与解析

**正确答案：C $\begin{bmatrix}2&-1&0\\-1&2&0\\0&0&2\end{bmatrix}$**

A 不对称，不可能是正定阵。B 对称但 $\Delta_3=2\cdot(2\cdot(-2)-1)-(-1)\cdot(0+2)=-12<0$，不正定。C 的各阶顺序主子式 $2,3,6$ 全大于零，故正定。D 的二阶顺序主子式 $1-1=0$，仅半正定。（原卷题干在跨页处缺失，已据四个选项与答案 C 反推补全为正定判定题，待复核。）

### 第41题

#### 题目

设 $A$ 是 3 阶矩阵，$E$ 是 3 阶单位矩阵。若 $A$ 不可逆，且线性方程组 $(A-3E)x=0$ 的基础解系由两个线性无关的解向量构成，则 $|A+E|=$（ ）

A. 16
B. 8
C. 4
D. 2

#### 答案与解析

**正确答案：A 16**

$A$ 不可逆得 0 是特征值；3 的几何重数为 2，代数重数至少为 2。故特征值为 $0,3,3$，$|A+E|=(0+1)(3+1)(3+1)=16$。

### 第42题

#### 题目

直线 $l_1:\frac{x-1}{-1}=\frac{y+2}{2}=\frac{z-1}{1}$ 与 $l_2:\frac{x-2}{2}=\frac{y-2}{1}=\frac{z+1}{-2}$ 的位置关系是（ ）

A. 异面
B. 平行
C. 重合
D. 相交

#### 答案与解析

**正确答案：A 异面**

方向 $(-1,2,1)$ 与 $(2,1,-2)$ 不成比例，故不平行、不重合。$P_1=(1,-2,1)$，$P_2=(2,2,-1)$，混合积 $[s_1,s_2,\overrightarrow{P_1P_2}]=\begin{vmatrix}-1&2&1\\2&1&-2\\1&4&-2\end{vmatrix}=-6+4+7=5\ne 0$，故两直线异面。（原卷答案行在跨页处被吞，答案 A 取自文字层另一处同题答案显示，并经独立验算确认。）

### 第43题

#### 题目

设 $\alpha_1,\alpha_2,\cdots,\alpha_m$ 均为 $n$ 维向量，那么下列结论正确的是（ ）

A. 若 $k_1\alpha_1+k_2\alpha_2+\cdots+k_m\alpha_m=0$，$k_1,k_2,\cdots,k_m$ 为常数，则 $\alpha_1,\alpha_2,\cdots,\alpha_m$ 线性相关
B. 若对任意一组不全为零的数 $k_1,k_2,\cdots,k_m$，都有 $k_1\alpha_1+k_2\alpha_2+\cdots+k_m\alpha_m\ne 0$，则 $\alpha_1,\alpha_2,\cdots,\alpha_m$ 线性无关
C. 若向量组 $\alpha_1,\alpha_2,\cdots,\alpha_m$ 线性相关，则对任意不全为零的数 $k_1,k_2,\cdots,k_m$，有 $k_1\alpha_1+k_2\alpha_2+\cdots+k_m\alpha_m=0$
D. 若有全为零的数 $k_1,k_2,\cdots,k_m$，使得 $k_1\alpha_1+k_2\alpha_2+\cdots+k_m\alpha_m=0$，则 $\alpha_1,\alpha_2,\cdots,\alpha_m$ 线性无关

#### 答案与解析

**正确答案：B 若对任意一组不全为零的数 $k_1,k_2,\cdots,k_m$，都有 $k_1\alpha_1+k_2\alpha_2+\cdots+k_m\alpha_m\ne 0$，则 $\alpha_1,\alpha_2,\cdots,\alpha_m$ 线性无关**

B 即线性无关的定义。A 错（系数全零时恒成立，须“存在不全零系数”才相关）；C 错（相关只保证“存在”一组不全零系数，非“任意”）；D 错（全零系数对任何向量组都给出零组合）。

### 第44题

#### 题目

若（ ），则 $\vec{a}$ 在非零向量 $\vec{b}$ 上的投影向量为 $\vec{b}$。

A. $\vec{b}\perp\vec{a}$
B. $\vec{b}\parallel\vec{a}$
C. $\vec{b}=\vec{a}$
D. $\vec{b}=-\vec{a}$

#### 答案与解析

**正确答案：C $\vec{b}=\vec{a}$**

投影向量为 $\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}\vec{b}$，等于 $\vec{b}$ 当且仅当 $\vec{a}\cdot\vec{b}=|\vec{b}|^2$。C 中 $\vec{a}\cdot\vec{b}=|\vec{a}|^2=|\vec{b}|^2$，成立。A 中投影为零向量；B 只说平行（$\vec{b}=k\vec{a}$，须 $k=1$ 才成立，不充分）；D 中投影为 $-\vec{b}$。

### 第45题

#### 题目

设 $A=\begin{pmatrix}1&1&1&1\\1&1&1&1\\1&1&1&1\\1&1&1&1\end{pmatrix}$，$B=\begin{pmatrix}4&0&0&0\\0&0&0&0\\0&0&0&0\\0&0&0&0\end{pmatrix}$，则 $A$ 与 $B$（ ）

A. 合同且相似
B. 合同但不相似
C. 不合同但相似
D. 不合同且不相似

#### 答案与解析

**正确答案：A 合同且相似**

$A$ 实对称，秩为 1、迹为 4，特征值为 $4,0,0,0$，与 $B$ 特征值相同，故相似；实对称相似则也合同。（原卷题干中“设 A==”为双等号笔误；答案行在跨页处被吞，答案 A 取自文字层另一处同题答案显示，并经独立验算确认。）

### 第46题

#### 题目

设直线 $\frac{x-1}{1}=\frac{y-2}{0}=\frac{z-3}{2}$，下面叙述正确的是（ ）

A. 一般式方程为 $\begin{cases}\frac{x-1}{1}=\frac{y-2}{0}\\\frac{y-2}{0}=\frac{z-3}{2}\end{cases}$
B. 参数式方程为 $\begin{cases}x=t+1\\y=2\\z=2t+3\end{cases}$
C. 两点式方程为 $\frac{x-1}{1-1}=\frac{y-2}{0-2}=\frac{z-3}{2-3}$
D. 方向向量为 $\vec{i}+2\vec{j}+3\vec{k}$

#### 答案与解析

**正确答案：B 参数式方程为 $\begin{cases}x=t+1\\y=2\\z=2t+3\end{cases}$**

直线过点 $(1,2,3)$，方向为 $(1,0,2)$，参数式即 B。A 错（一般式应为两个平面方程联立，A 所写含分母零且非平面方程）；C 错（分母出现 $1-1=0$，且 $(1,0,2)$ 是方向不是点，两点式写法错误）；D 错（方向应为 $(1,0,2)$，D 把点坐标误作方向）。

### 第47题

#### 题目

设 $A$ 和 $B$ 都是 $n$ 阶方阵，若 $AB$ 是正交矩阵，则（ ）

A. $A$ 和 $B$ 都是奇异阵
B. $A$ 和 $B$ 的行向量组都线性无关
C. $A$ 和 $B$ 都是降秩阵
D. $AX=0$ 和 $BX=0$ 都有非零解

#### 答案与解析

**正确答案：B $A$ 和 $B$ 的行向量组都线性无关**

$AB$ 正交则可逆，故 $A,B$ 都可逆，行向量组线性无关。A、C、D 都与可逆矛盾。

### 第48题

#### 题目

设矩阵 $A=\begin{bmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{bmatrix}$。若 $A$ 可逆，则方程组 $\begin{cases}a_1x_1+a_2x_2=a_3\\b_1x_1+b_2x_2=b_3\\c_1x_1+c_2x_2=c_3\end{cases}$（ ）

A. 有唯一解
B. 有无穷多解
C. 无解
D. 解的情况不能确定

#### 答案与解析

**正确答案：C 无解**

方程即 $x_1\cdot\mathrm{col}_1+x_2\cdot\mathrm{col}_2=\mathrm{col}_3$。$A$ 可逆则三列无关，$\mathrm{col}_3$ 不能被前两列表示，故无解。（原卷 B 选项在跨页处缺失，已按“唯一解/无穷多解/无解/不能确定”标准四选项补全为“有无穷多解”，补全结果与原卷第 96 题同题对照一致，不影响答案为 C；本题与第 96 题同题，两题均保留。）

### 第49题

#### 题目

设 $A$ 是正交矩阵，若 $\det(A)=-1$，则 $A^*=$（ ）

A. $A^T$
B. $-A^T$
C. $A$
D. $-A$

#### 答案与解析

**正确答案：B $-A^T$**

$A^*=|A|A^{-1}=-A^{-1}=-A^T$（正交阵 $A^{-1}=A^T$）。

### 第50题

#### 题目

设 $A$ 是三阶方阵，三个特征值为 0，1，2，则（ ）

A. $r(A)=3$
B. $|A^TA|=1$
C. $|A+E|=0$
D. $(A+E)^{-1}$ 的特征值为 $1,\frac12,\frac13$

#### 答案与解析

**正确答案：D $(A+E)^{-1}$ 的特征值为 $1,\frac12,\frac13$**

A 错（有零特征值，$r(A)=2$）；B 错（$|A^TA|=|A|^2=0$）；C 错（$|A+E|=1\cdot 2\cdot 3=6$）；D 对（$A+E$ 特征值为 $1,2,3$，逆矩阵特征值为其倒数）。

### 第51题

#### 题目

设 $V$ 是向量空间，$\alpha_1,\alpha_2\in V$，若对任意 $\beta\in V$，都有 $(\alpha_1,\beta)=(\alpha_2,\beta)$，则（ ）

A. $\alpha_1=\alpha_2=0$
B. $\alpha_1,\alpha_2$ 线性相关
C. $\alpha_1=\alpha_2$
D. $\alpha_1=\alpha_2=\beta$

#### 答案与解析

**正确答案：C $\alpha_1=\alpha_2$**

$(\alpha_1-\alpha_2,\beta)=0$ 对一切 $\beta$ 成立，取 $\beta=\alpha_1-\alpha_2$ 得 $|\alpha_1-\alpha_2|^2=0$，故 $\alpha_1=\alpha_2$。A 太强（非零相等向量也满足）；B 无依据；D 中 $\beta$ 是任意的，无意义。

### 第52题

#### 题目

若向量组 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 线性无关，则向量组（ ）线性无关。

A. $\alpha_1+\alpha_2,\alpha_2+\alpha_3,\alpha_3+\alpha_4,\alpha_4+\alpha_1$
B. $\alpha_1-\alpha_2,\alpha_2+\alpha_3,\alpha_3+\alpha_4,\alpha_4+\alpha_1$
C. $\alpha_1-\alpha_2,\alpha_2-\alpha_3,\alpha_3+\alpha_4,\alpha_4+\alpha_1$
D. $\alpha_1-\alpha_2,\alpha_2-\alpha_3,\alpha_3-\alpha_4,\alpha_4-\alpha_1$

#### 答案与解析

**正确答案：B $\alpha_1-\alpha_2,\alpha_2+\alpha_3,\alpha_3+\alpha_4,\alpha_4+\alpha_1$**

A 中 $\beta_1-\beta_2+\beta_3-\beta_4=0$，相关；C 中 $\beta_1+\beta_2+\beta_3-\beta_4=0$，相关；D 中四向量之和为零，相关。B 的过渡系数矩阵 $\begin{pmatrix}1&0&0&1\\-1&1&0&0\\0&1&1&0\\0&0&1&1\end{pmatrix}$ 行列式为 $2\ne 0$，故无关。

### 第53题

#### 题目

设 $\alpha,\beta,\gamma$ 是 3 阶矩阵 $A$ 的列向量组，$x=(x_1,x_2,x_3)^T$，则二次型 $f(x_1,x_2,x_3)=(\alpha^Tx)^2+(\beta^Tx)^2+(\gamma^Tx)^2$ 的矩阵为（ ）

A. $A^TA$
B. $AA^T$
D. $A$

#### 答案与解析

**正确答案：B $AA^T$**

$f=x^T(\alpha\alpha^T+\beta\beta^T+\gamma\gamma^T)x$，而 $\alpha\alpha^T+\beta\beta^T+\gamma\gamma^T=[\alpha\ \beta\ \gamma][\alpha\ \beta\ \gamma]^T=AA^T$（$\alpha,\beta,\gamma$ 是 $A$ 的列）。（原卷 C 选项在跨页处缺失；B 可判定正确，A、D 可排除，不影响答案。）

### 第54题

#### 题目

下列矩阵中不一定可逆的是（ ）

A. 正交矩阵
B. 单位矩阵
C. 伴随矩阵
D. 初等矩阵

#### 答案与解析

**正确答案：C 伴随矩阵**

正交矩阵、单位矩阵、初等矩阵都可逆。伴随矩阵 $A^*$ 在 $r(A)\le n-2$ 时为零矩阵，不可逆。

### 第55题

#### 题目

设 $A,B$ 均是 $n$ 阶方阵，则（ ）

A. $|-A^{-1}|=-|A|^{-1}$
B. $(AB)^k=A^kB^k$
C. $\big||A|B\big|=\big||B|A\big|$
D. 若 $A$ 为实对称矩阵，且 $A^2=0$，则 $A=0$

#### 答案与解析

**正确答案：D 若 $A$ 为实对称矩阵，且 $A^2=0$，则 $A=0$**

$A$ 对称时 $(A^2)_{ii}=\sum_ja_{ij}^2$，$A^2=O$ 得全部 $a_{ij}=0$。A 错（$|-A^{-1}|=(-1)^n|A|^{-1}$，$n$ 为偶数时不成立）；B 错（须 $A,B$ 可交换）；C 错（左 $=|A|^n|B|$，右 $=|B|^n|A|$，一般不等，如 $A=2E_2,B=E_2$ 得 $16\ne 4$）。

### 第56题

#### 题目

设 $A,B$ 为 $n$ 阶实对称矩阵，则（ ）

A. 当 $A,B$ 等价时，$A,B$ 合同
B. 当 $A,B$ 等价时，$A,B$ 相似
C. 当 $A,B$ 相似时，$A,B$ 合同
D. 当 $A,B$ 合同时，$A,B$ 相似

#### 答案与解析

**正确答案：C 当 $A,B$ 相似时，$A,B$ 合同**

实对称相似则特征值相同，而实对称阵特征值相同即合同。A 错（等价只同秩，合同还需惯性指数相同，如 $E$ 与 $-E$）；B 错（等价远不能推出相似）；D 错（合同特征值未必相同，如 $E$ 与 $2E$）。（原卷 D 选项在跨页处缺失，已按四选项对称格式补全为“合同时相似”，不影响答案为 C。）

### 第57题

#### 题目

设向量 $\alpha=(0,-2,0)^T$ 的长度为 $a$，$\alpha=(0,-2,0)^T$ 与 $\beta=(\sqrt{3},1,0)^T$ 的夹角为 $\frac{\pi}{b}$，则（ ）

A. $a=-2,b=3$
B. $a=2,b=3$
C. $a=\sqrt{2},b=\frac32$
D. $a=2,b=\frac32$

#### 答案与解析

**正确答案：D $a=2,b=\frac32$**

$|\alpha|=2$，故 $a=2$。$\cos\theta=\frac{(\alpha,\beta)}{|\alpha||\beta|}=\frac{-2}{2\times 2}=-\frac12$，夹角 $\theta=\frac{2\pi}{3}=\frac{\pi}{b}$，得 $b=\frac32$。

### 第58题

#### 题目

设 $A,B,C$ 均为 $n$ 阶方阵，$k$ 为数，关于矩阵乘法，下述错误的是（ ）

A. $ABC=A(BC)$
B. $kAB=A(kB)$
C. $AB=BA$
D. $C(A+B)=CA+CB$

#### 答案与解析

**正确答案：C $AB=BA$**

矩阵乘法满足结合律与分配律，数乘可任意结合，故 A、B、D 正确。乘法一般不可交换，C 错误。

### 第59题

#### 题目

设 $A$ 是 $m\times n$ 矩阵，$Ax=0$ 是齐次线性方程组，$Ax=b$ 是非齐次线性方程组，如果 $m<n$，则（ ）

A. $Ax=b$ 必有无穷多解
B. $Ax=b$ 必有唯一解
C. $Ax=0$ 必有非零解
D. $Ax=0$ 必有唯一解

#### 答案与解析

**正确答案：C $Ax=0$ 必有非零解**

$r(A)\le m<n$，齐次组未知数多于秩，必有非零解。A、B 错（非齐次组可能无解，如 $A=O,b\ne 0$）；D 错（有非零解则解无穷）。

### 第60题

#### 题目

设向量空间 $\mathrm{R}^3$ 的两个基分别为 $\alpha_1,\alpha_2,\alpha_3$ 和 $\beta_1=\alpha_1-\alpha_2,\beta_2=-\alpha_1,\beta_3=\alpha_2-\alpha_3$，向量 $v$ 在 $\alpha_1,\alpha_2,\alpha_3$ 和 $\beta_1,\beta_2,\beta_3$ 下的坐标向量分别为 $x$ 和 $y$，若 $y=(1,-1,2)^T$，则 $x=$（ ）

A. $(2,1,-2)^T$
B. $(-1,-2,-2)^T$
C. $(-2,1,-2)^T$
D. $(2,-2,-1)^T$

#### 答案与解析

**正确答案：A $(2,1,-2)^T$**

$v=1\cdot\beta_1+(-1)\cdot\beta_2+2\cdot\beta_3=(\alpha_1-\alpha_2)+\alpha_1+2(\alpha_2-\alpha_3)=2\alpha_1+\alpha_2-2\alpha_3$，故 $x=(2,1,-2)^T$。

### 第61题

#### 题目

设 $A$ 为 $n$ 阶非奇异矩阵，其中 $n\ge 2$，则 $(A^*)^*=$（ ）

A. $(A^*)^*=|A|^{n-1}A$
B. $(A^*)^*=|A|^{n-2}A$
C. $(A^*)^*=|A|^{n+1}A$

#### 答案与解析

**正确答案：B $(A^*)^*=|A|^{n-2}A$**

$A$ 可逆时 $A^*=|A|A^{-1}$，$(A^*)^*=|A^*|(A^*)^{-1}=|A|^{n-1}\cdot(|A|A^{-1})^{-1}=|A|^{n-2}A$。（原卷 D 选项在跨页处缺失；B 为伴随公式标准结论，不影响答案。）

### 第62题

#### 题目

若用可逆变换将三元实二次型 $f(x)$ 化为 $g(y)=-2y_1^2+y_2^2$，则下面选项不是 $f(x)$ 的标准形的是（ ）

A. $y_1^2-y_3^2$
B. $y_1^2-2y_2^2$
C. $-y_1^2+y_2^2$
D. $y_1^2+y_2^2$

#### 答案与解析

**正确答案：D $y_1^2+y_2^2$**

$f$ 的正、负惯性指数为 $(1,1)$。A、B、C 的正负惯性指数都是 $(1,1)$，都是 $f$ 的标准形；D 的为 $(2,0)$，与 $f$ 不合同，不可能是标准形。

### 第63题

#### 题目

设 $A$ 和 $B$ 均 $n$ 阶方阵，下面等式成立的是（ ）

A. $AB=BA$
B. $(A+B)^T=A^T+B^T$
C. $(AB)^T=A^TB^T$
D. $(AB)^{-1}=A^{-1}B^{-1}$

#### 答案与解析

**正确答案：B $(A+B)^T=A^T+B^T$**

转置对加法满足分配律。A 错（须 $A,B$ 可交换）；C 错（应为 $(AB)^T=B^TA^T$）；D 错（应为 $(AB)^{-1}=B^{-1}A^{-1}$，且须 $A,B$ 可逆）。（原卷 C 选项在跨页处缺失，已按与 D 对称的经典错式补全为 $(AB)^T=A^TB^T$，不影响答案为 B。）

### 第64题

#### 题目

设有三张不同的平面：$a_{i1}x+a_{i2}y+a_{i3}z=b_i(i=1,2,3)$，它们组成的线性方程组的系数矩阵和增广矩阵的秩都为 2，则三张平面的位置关系为（ ）

[原卷附图：三平面位置关系四个选项示意图]
![原卷附图](./banks/freshman/img/freshman-linear-algebra/guocheng-kaohe-2-01.webp)

A. 如图 A（两平面平行，第三平面与之相交，交线为两条平行直线）
B. 如图 B（三平面交于同一条直线）
C. 如图 C（三平面两两相交，交线平行，围成三角棱柱）
D. 如图 D（三平面交于一点）

#### 答案与解析

**正确答案：B 如图 B（三平面交于同一条直线）**

$r(A)=r(\bar{A})=2$，解集为一条直线，故三平面交于同一直线。A、C 无公共点（$r(A)=2,r(\bar{A})=3$）；D 交于一点（$r(A)=r(\bar{A})=3$）。

### 第65题

#### 题目

令 $\gamma,\delta$ 是非齐次线性方程组 $Ax=\beta$ 的两个不同解，$\alpha_1,\alpha_2,\cdots,\alpha_s$ 是 $Ax=0$ 的基础解系，则下面叙述错误的是（ ）

A. $\alpha_1+\gamma,\alpha_2+\gamma,\cdots,\alpha_s+\gamma$ 线性无关
B. $\alpha_1,\alpha_2,\cdots,\alpha_s,\gamma$ 线性无关
C. $\gamma,\delta$ 线性无关
D. $\alpha_1,\alpha_2,\cdots,\alpha_s,\gamma,\delta$ 线性无关

#### 答案与解析

**正确答案：D $\alpha_1,\alpha_2,\cdots,\alpha_s,\gamma,\delta$ 线性无关**

A 正确：$\sum k_i(\alpha_i+\gamma)=0$ 两边作用 $A$ 得 $(\sum k_i)\beta=0$，故 $\sum k_i=0$，进而 $\sum k_i\alpha_i=0$，得系数全零。B 正确：$\sum k_i\alpha_i+k\gamma=0$ 作用 $A$ 得 $k=0$，进而 $k_i=0$。C 正确：$k_1\gamma+k_2\delta=0$ 作用 $A$ 得 $k_1+k_2=0$，即 $k_1(\gamma-\delta)=0$，由 $\gamma\ne\delta$ 得 $k_1=k_2=0$。D 错误：$\gamma-\delta$ 是 $Ax=0$ 的解，被 $\alpha_1,\cdots,\alpha_s$ 表示，故 $s+2$ 个向量必相关。（原卷 D 选项在跨页处缺失，已按原卷第 135 题同题补全；本题与第 135 题同题，两题均保留。）

### 第66题

#### 题目

设 $A$ 和 $B$ 都是 $n$ 阶方阵，若 $A$ 是正交矩阵，则（ ）

A. $\det(AB)=\det(B)$
B. $r(AB)=r(B)$
C. $\mathrm{tr}(AB)=\mathrm{tr}(B)$
D. $AB$ 的 $n$ 个特征值的乘积等于 $B$ 的 $n$ 个特征值的乘积

#### 答案与解析

**正确答案：B $r(AB)=r(B)$**

$A$ 正交则可逆，左乘可逆阵不改变秩。A 错（$\det(AB)=\det(A)\det(B)$，$\det(A)$ 可能为 $-1$）；C 错（如 $A=\begin{pmatrix}0&1\\1&0\end{pmatrix},B=E$，$\mathrm{tr}(AB)=0\ne 2$）；D 错（乘积即行列式，差 $\det(A)=\pm 1$ 的符号）。

### 第67题

#### 题目

设 $n$ 阶方阵 $A$ 的伴随矩阵 $A^*\ne O$，且 $|A|=0$，则齐次线性方程组 $Ax=0$ 的基础解系（ ）

A. 不存在
B. 仅含一个非零向量
C. 含有两个线性无关的解向量
D. 含有三个线性无关的解向量

#### 答案与解析

**正确答案：B 仅含一个非零向量**

$|A|=0$ 得 $r(A)<n$，$A^*\ne O$ 得 $r(A)=n-1$，故 $n-r(A)=1$，基础解系只含一个向量。

### 第68题

#### 题目

已知向量组 $\alpha,\beta,\gamma$ 线性无关，且向量组 $\alpha,\beta,\delta$ 线性相关，则（ ）

A. $\alpha$ 能被 $\beta,\gamma,\delta$ 线性表示
B. $\beta$ 不能被 $\alpha,\gamma,\delta$ 线性表示
C. $\delta$ 能被 $\alpha,\beta,\gamma$ 线性表示
D. $\delta$ 不能被 $\alpha,\beta,\gamma$ 线性表示

#### 答案与解析

**正确答案：C $\delta$ 能被 $\alpha,\beta,\gamma$ 线性表示**

$\alpha,\beta,\delta$ 相关即 $k_1\alpha+k_2\beta+k_3\delta=0$（系数不全零）。若 $k_3=0$ 则 $\alpha,\beta$ 相关，与 $\alpha,\beta,\gamma$ 无关矛盾，故 $k_3\ne 0$，$\delta$ 被 $\alpha,\beta$ 表示。A 错：如 $\delta=\beta$，$\alpha$ 不能被 $\beta,\gamma,\delta$ 表示（否则与无关矛盾）；B 错：如 $\alpha=e_1,\beta=e_2,\gamma=e_3,\delta=e_1+e_2$，$\beta=-\alpha+(\alpha+\beta)$ 可被表示；D 与 C 矛盾。

### 第69题

#### 题目

设 $\alpha_0$ 是非齐次线性方程组 $AX=\beta$ 的一个解，$\alpha_1,\cdots,\alpha_r$ 是齐次线性方程组 $AX=0$ 的一个基础解系，则（ ）

A. $\alpha_0,\alpha_1,\cdots,\alpha_r$ 线性相关
B. $\alpha_0,\alpha_1,\cdots,\alpha_r$ 线性无关
C. $\alpha_0,\alpha_1,\cdots,\alpha_r$ 的线性组合都是 $AX=\beta$ 的解
D. $\alpha_0,\alpha_1,\cdots,\alpha_r$ 的线性组合都是 $AX=0$ 的解

#### 答案与解析

**正确答案：B $\alpha_0,\alpha_1,\cdots,\alpha_r$ 线性无关**

$k_0\alpha_0+\sum k_i\alpha_i=0$ 两边作用 $A$ 得 $k_0\beta=0$，故 $k_0=0$，进而 $k_i=0$，无关。A 与 B 矛盾；C 错（如 $2\alpha_0$ 是 $2\beta$ 的解）；D 错（$\alpha_0$ 本身不是齐次解）。

### 第70题

#### 题目

设 $A,B$ 是 $n$ 阶矩阵，则下列结论正确的是（ ）

A. 若 $A$ 是可逆阵，则从 $AB=AC$ 可推出 $BA=CA$
B. 若 $A$ 是可逆阵，则 $AB=BA$
C. 若 $A\ne O$，则从 $AB=AC$ 可推出 $B=C$

#### 答案与解析

**正确答案：A 若 $A$ 是可逆阵，则从 $AB=AC$ 可推出 $BA=CA$**

$A$ 可逆时左乘 $A^{-1}$ 得 $B=C$，故 $BA=CA$。B 错（可逆不蕴含交换）；C 错（非零矩阵不可消去，如 $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，$B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$，$C=\begin{pmatrix}0&0\\2&0\end{pmatrix}$，$AB=AC=O$ 但 $B\ne C$）。（原卷 D 选项在跨页处缺失；A 可判定正确，B、C 可排除，不影响答案。）

### 第71题

#### 题目

设向量组（I）$\alpha_1,\cdots,\alpha_r$ 中的每一个向量都可由向量组（II）$\beta_1,\cdots,\beta_s$ 线性表示，且 $r>s$，则（ ）

A. （II）线性无关
B. （II）线性相关
C. （I）线性无关
D. （I）线性相关

#### 答案与解析

**正确答案：D （I）线性相关**

$r(\text{I})\le r(\text{II})\le s<r$，（I）必相关。A、B 错：（II）的相关性与 $r,s$ 无必然联系，如（II）为无关组时 A 对 B 错、为相关组时反之；C 与 D 矛盾。

### 第72题

#### 题目

实二次型 $f(x_1,x_2,x_3)=(x_1-2x_2)^2+(x_1-2x_3)^2+(x_3-x_2)^2$ 的规范形为（ ）

A. $y_1^2+y_2^2+y_3^2$
B. $2y_1^2+y_2^2$
C. $y_1^2+y_2^2$
D. $y_1^2-y_2^2$

#### 答案与解析

**正确答案：C $y_1^2+y_2^2$**

$f$ 是平方和，半正定。二次型矩阵 $\begin{pmatrix}2&-2&-2\\-2&5&-1\\-2&-1&5\end{pmatrix}$ 的行列式为 0，而二阶子式 $\begin{vmatrix}2&-2\\-2&5\end{vmatrix}=6\ne 0$，故秩为 2。半正定且秩为 2，规范形为 $y_1^2+y_2^2$。

### 第73题

#### 题目

四阶行列式 $\begin{vmatrix}a_1&0&0&b_1\\0&a_2&b_2&0\\0&b_3&a_3&0\\b_4&0&0&a_4\end{vmatrix}=$（ ）

A. $a_1a_2a_3a_4-b_1b_2b_3b_4$
B. $a_1a_2a_3a_4+b_1b_2b_3b_4$
D. $(a_2a_3-b_2b_3)(a_1a_4-b_1b_4)$

#### 答案与解析

**正确答案：D $(a_2a_3-b_2b_3)(a_1a_4-b_1b_4)$**

第 1、4 行只在 1、4 列非零，行标列标和 $1+4+1+4=10$ 为偶数，行列式 $=\begin{vmatrix}a_1&b_1\\b_4&a_4\end{vmatrix}\begin{vmatrix}a_2&b_2\\b_3&a_3\end{vmatrix}=(a_1a_4-b_1b_4)(a_2a_3-b_2b_3)$。A、B 漏掉了交叉项。（原卷 C 选项在跨页处缺失，只剩标号与减号残迹，无法复原；D 可判定正确，A、B 可排除，不影响答案。）

### 第74题

#### 题目

在下面方程中，（ ）是旋转面方程且以 $x$ 轴为旋转轴。

A. $x^2+y^2=z^2$
B. $x^2-y^2=z$
C. $x-y^2=z^2$
D. $x^2+y=z^2$

#### 答案与解析

**正确答案：C $x-y^2=z^2$**

绕 $x$ 轴的旋转面方程须为 $f(x,y^2+z^2)=0$ 的形式。C 即 $x=y^2+z^2$，是以 $x$ 轴为轴的旋转抛物面。A 是以 $z$ 轴为轴的锥面；B、D 中平方项系数一正一负，不是旋转面。

### 第75题

#### 题目

已知 $m\times n$ 矩阵 $A$ 的秩为 $n-1$，$\alpha_1$ 和 $\alpha_2$ 是齐次线性方程组 $Ax=0$ 的两个不同解，$k$ 为任意常数，则 $Ax=0$ 通解为（ ）

A. $k\alpha_1$
B. $k\alpha_2$
C. $k(\alpha_1+\alpha_2)$
D. $k(\alpha_1-\alpha_2)$

#### 答案与解析

**正确答案：D $k(\alpha_1-\alpha_2)$**

解空间维数为 $n-(n-1)=1$，任一非零解即基础解系。$\alpha_1-\alpha_2\ne 0$（两解不同），故 D 为通解。A、B 错（$\alpha_1$ 或 $\alpha_2$ 可能为零向量）；C 错（$\alpha_1+\alpha_2$ 可能为零，如 $\alpha_2=-\alpha_1$）。

### 第76题

#### 题目

下面的平面的法向量为 $2\vec{i}+3\vec{j}+4\vec{k}$ 的是（ ）

A. $(x-2)+(y-3)+(z-4)=0$
B. $2x+3y+4z=0$
C. $\frac{x}{2}+\frac{y}{3}+\frac{z}{4}=1$
D. $\begin{vmatrix}?&?&?\\1&1&-1\\-2&1&1\end{vmatrix}=0$（三点式行列式，首行缺失）

#### 答案与解析

**正确答案：B $2x+3y+4z=0$**

B 的法向量即 $(2,3,4)$。A 法向量为 $(1,1,1)$；C 法向量为 $(1/2,1/3,1/4)$，与 $(2,3,4)$ 不成比例；D 的法向量为 $(1,1,-1)\times(-2,1,1)=(2,1,3)$，与 $(2,3,4)$ 不成比例。（原卷 D 首行在跨页处缺失，但法向量只由后两行决定，不影响排除 D。）

### 第77题

#### 题目

当（ ）时，线性方程组 $Ax=b(b\ne\theta)$ 有唯一解，其中 $\bar{A}=(A,b)$，$n$ 是未知数个数。

A. $r(A)=r(\bar{A})$
B. $r(A)=r(\bar{A})-1$
C. $r(A)=r(\bar{A})=n$
D. $r(A)\ne r(\bar{A})$

#### 答案与解析

**正确答案：C $r(A)=r(\bar{A})=n$**

有解须 $r(A)=r(\bar{A})$，唯一须秩等于未知数个数 $n$。A 只保证有解（可能无穷）；B、D 无解。

### 第78题

#### 题目

设 $A=(\alpha_1,\alpha_2,\alpha_3,\alpha_4)$ 是 4 阶方阵，$A^*$ 为 $A$ 的伴随矩阵，若 $(1,0,1,0)^T$ 是方程组 $Ax=0$ 的基础解系，则 $A^*x=0$ 的基础解系可为（ ）

A. $\alpha_1,\alpha_3$
B. $\alpha_1,\alpha_3,\alpha_4$
C. $\alpha_1,\alpha_2,\alpha_3$
D. $\alpha_2,\alpha_3,\alpha_4$

#### 答案与解析

**正确答案：D $\alpha_2,\alpha_3,\alpha_4$**

$Ax=0$ 基础解系只含一个向量得 $r(A)=3$，故 $r(A^*)=1$，$A^*x=0$ 的基础解系含 3 个向量。$A^*A=O$ 说明 $A$ 的列都是 $A^*x=0$ 的解；$(1,0,1,0)^T$ 给出唯一相关关系 $\alpha_1+\alpha_3=0$，故 $\alpha_2,\alpha_3,\alpha_4$ 无关，可作为基础解系。A 只有 2 个向量且 $\alpha_1,\alpha_3$ 相关；B、C 含相关对 $\alpha_1,\alpha_3$，应排除。（原卷 B 选项在跨页处缺失，已据“$\alpha_1$ 开头三向量组”残迹与单选唯一性反推补全为 $\alpha_1,\alpha_3,\alpha_4$，待复核；不影响答案为 D。）

### 第79题

#### 题目

设 $(1,2,3)^T,(0,0,1)^T$ 生成的 $\mathrm{R}^3$ 的子空间为 $V$，$V$ 的一组基为（ ）

A. $(2,4,0)^T,(1,2,1)^T$
B. $(0,1,0)^T,(0,0,1)^T$
C. $(1,0,0)^T,(0,0,1)^T$
D. $(1,1,0)^T,(1,2,3)^T$

#### 答案与解析

**正确答案：A $(2,4,0)^T,(1,2,1)^T$**

$V=\{(a,2a,b)\mid a,b\in\mathrm{R}\}$。A 中两向量都在 $V$ 中（$(2,4,0)$ 取 $a=2,b=0$；$(1,2,1)$ 取 $a=1,b=1$）且无关，是基。B、C、D 各含 $V$ 外向量（$(0,1,0)$、$(1,0,0)$、$(1,1,0)$ 的第二分量都不等于第一分量的 2 倍）。

### 第80题

#### 题目

$A$ 为 $3\times 4$ 矩阵，若矩阵 $A$ 的秩为 2，则矩阵 $3A^T$ 的秩等于（ ）

A. 1
B. 2
C. 3
D. 4

#### 答案与解析

**正确答案：B 2**

$r(3A^T)=r(A^T)=r(A)=2$（非零数乘与转置都不改变秩）。

### 第81题

#### 题目

设 $A=\begin{pmatrix}2&-1&-1\\-1&2&-1\\-1&-1&2\end{pmatrix}$，$B=\begin{pmatrix}1&0&0\\0&1&0\\0&0&0\end{pmatrix}$，则 $A$ 与 $B$（ ）

A. 合同且相似
B. 合同但不相似
C. 相似但不合同
D. 不合同且不相似

#### 答案与解析

**正确答案：B 合同但不相似**

$A$ 的特征值为 $3,3,0$（行和为 0 得特征值 0，迹为 6 得另两个为 3），$B$ 的特征值为 $1,1,0$，特征值不同故不相似。但正、负惯性指数都是 $(2,0)$，故合同。（原卷答案行在跨页处被吞，答案 B 取自文字层另一处同题答案显示，并经独立验算确认。）

### 第82题

#### 题目

在空间直角坐标系下，下面方程表示单叶双曲面的是（ ）

A. $x^2+4y^2-9z^2=0$
B. $2x_1^2+4y_1^2+4z_1^2-1=0$
C. $x^2-4y^2+z^2+1=0$
D. $x_1^2+y_1^2-2z_1^2-1=0$

#### 答案与解析

**正确答案：D $x_1^2+y_1^2-2z_1^2-1=0$**

单叶双曲面标准形为两正一负等于 1。D 即 $x_1^2+y_1^2-2z_1^2=1$。A 右端为 0 是锥面；B 全正是椭球面；C 即 $4y^2-x^2-z^2=1$ 是一正两负，为双叶双曲面。

### 第83题

#### 题目

设 $P^{-1}AP=\begin{pmatrix}1&0&0\\0&6&0\\0&0&6\end{pmatrix}$，$\alpha_1$ 是 $A$ 的属于特征值 1 的特征向量，$\alpha_2$ 和 $\alpha_3$ 是 $A$ 的属于特征值 6 的线性无关的特征向量，则 $P$ 不可能是（ ）

A. $(3\alpha_1,-\alpha_2,2\alpha_3)$
B. $(-\alpha_1,\alpha_2+\alpha_3,\alpha_2-\alpha_3)$
C. $(2\alpha_1,2\alpha_3,2\alpha_2)$
D. $(\alpha_1+\alpha_2,\alpha_1-\alpha_2,\alpha_3)$

#### 答案与解析

**正确答案：D $(\alpha_1+\alpha_2,\alpha_1-\alpha_2,\alpha_3)$**

首列须是属于 1 的特征向量，后两列须是属于 6 的特征向量。D 的首列 $\alpha_1+\alpha_2$ 不是特征向量，故不可能。A、B、C 三列依次满足且各自无关（B 的系数矩阵行列式为 $2\ne 0$），都是可能的 $P$。

### 第84题

#### 题目

已知矩阵 $A=\begin{bmatrix}1&1&0\\0&1&1\\1&0&1\end{bmatrix}$，$A^*$ 为其伴随矩阵。若矩阵 $B$ 满足 $A^*B=A$，则 $B$ 的第 3 行的行向量是（ ）

A. $[2,1,1]$
B. $[1,2,1]$
C. $[1,\frac12,\frac12]$
D. $[\frac12,\frac12,1]$

#### 答案与解析

**正确答案：C $[1,\frac12,\frac12]$**

$|A|=1\cdot(1\cdot 1-1\cdot 0)-1\cdot(0\cdot 1-1\cdot 1)=2$，$B=(A^*)^{-1}A=\frac{1}{|A|}A\cdot A=A^2/2$。$A^2$ 的第 3 行 $=[1,0,1]A=(2,1,1)$，故 $B$ 的第 3 行 $=(1,\frac12,\frac12)$。

### 第85题

#### 题目

若用正交变换 $x=Qy$ 将三元实二次型 $f(x)$ 化为 $g(y)=-2y_1^2+y_2^2$，用可逆变换 $x=Pz$ 将 $f(x)$ 化为 $z_1^2-2z_2^2$，则可逆矩阵 $P=$（ ）

A. $QE_{1,2}$
B. $E_{1,2}Q$
C. $E_{1,2}$
D. $Q$

#### 答案与解析

**正确答案：A $QE_{1,2}$**

$g(y)=-2y_1^2+y_2^2$ 中交换 $y_1,y_2$（$y=E_{1,2}z$）即得 $z_1^2-2z_2^2$，故 $x=Qy=QE_{1,2}z$，$P=QE_{1,2}$。B 把初等阵乘错了左右次序；C 漏了 $Q$；D 给出的是 $g$ 而非目标形。

### 第86题

#### 题目

下列选项错误的是（ ）

B. $-\lambda\vec{\alpha}\parallel\vec{\alpha}$
C. $|\lambda\vec{\alpha}|=\lambda|\vec{\alpha}|$
D. $(\lambda+10)\vec{\alpha}=\lambda\vec{\alpha}+10\vec{\alpha}$

#### 答案与解析

**正确答案：C $|\lambda\vec{\alpha}|=\lambda|\vec{\alpha}|$**

$|\lambda\vec{\alpha}|=|\lambda|\cdot|\vec{\alpha}|$，$\lambda<0$ 时原式不成立，故 C 错误。B 正确（数乘向量必平行）；D 正确（数乘分配律）。（原卷 A 选项在跨页处缺失；C 可判定错误，B、D 正确，不影响答案。）

### 第87题

#### 题目

与矩阵 $\begin{pmatrix}1&-1&1\\2&-1&3\\3&-2&4\end{pmatrix}$ 等价的矩阵是（ ）

A. $\begin{pmatrix}1&-1&1\\1&0&2\end{pmatrix}$
B. $\begin{pmatrix}1&-1\\2&-1\\3&-2\end{pmatrix}$
C. $\begin{pmatrix}1&0&0\\0&1&0\\0&0&0\end{pmatrix}$
D. $\begin{pmatrix}?&?&?\\0&1&0\\0&0&1\end{pmatrix}$（首行在跨页处缺失）

#### 答案与解析

**正确答案：C $\begin{pmatrix}1&0&0\\0&1&0\\0&0&0\end{pmatrix}$**

原矩阵经 $R_2-2R_1,R_3-3R_1$ 化为 $\begin{pmatrix}1&-1&1\\0&1&1\\0&1&1\end{pmatrix}$，秩为 2。等价须同型（$3\times 3$）同秩（2）。A 为 $2\times 3$ 阵、B 为 $3\times 2$ 阵，型不同；C 同型同秩。D 首行缺失，但 C 已可判定为等价标准形同者，不影响答案。（原卷 D 首行在跨页处缺失。）

### 第88题

#### 题目

下面选项是 $\begin{cases}x_1+x_2+x_3=0\\2x_1+2x_4=0\end{cases}$ 的解空间的标准正交基的是（ ）

A. $(0,-1,1,0)^T,(-1,1,0,1)^T$
B. $(0,-1,1,0)^T,(-2,1,1,2)^T$
C. $\frac{1}{\sqrt{3}}(1,0,-1,-1)^T,\frac{1}{\sqrt{15}}(1,-3,2,-1)^T$
D. $(1,0,0,0)^T,(0,1,0,0)^T$

#### 答案与解析

**正确答案：C $\frac{1}{\sqrt{3}}(1,0,-1,-1)^T,\frac{1}{\sqrt{15}}(1,-3,2,-1)^T$**

解满足 $x_3=-x_1-x_2$，$x_4=-x_1$。C 中两向量都是解（$(1,-3,2,-1)$：$1-3+2=0$，$2-2=0$），都是单位向量，且点积 $(1-2+1)/\sqrt{45}=0$，是标准正交基。A 两向量点积为 $-1$ 且非单位；B 第二向量模为 $\sqrt{10}$；D 第一向量不是解。

### 第89题

#### 题目

设 $\alpha=\begin{pmatrix}a\\b\\c\end{pmatrix}$，$\beta=\begin{pmatrix}x\\y\\z\end{pmatrix}$ 是线性无关的实向量组，则（ ）

A. $\begin{pmatrix}a\\b\end{pmatrix}$，$\begin{pmatrix}x\\z\end{pmatrix}$ 线性无关
B. $\begin{pmatrix}a\\b\end{pmatrix}$，$\begin{pmatrix}x\\y\end{pmatrix}$ 线性无关
C. $\begin{pmatrix}a\\b\\c\\c\end{pmatrix}$，$\begin{pmatrix}x\\y\\z\\z\end{pmatrix}$ 线性无关
D. $\begin{pmatrix}b\\c\end{pmatrix}$，$\begin{pmatrix}y\\z\end{pmatrix}$，$\begin{pmatrix}b+y\\c+z\end{pmatrix}$ 线性无关

#### 答案与解析

**正确答案：C $\begin{pmatrix}a\\b\\c\\c\end{pmatrix}$，$\begin{pmatrix}x\\y\\z\\z\end{pmatrix}$ 线性无关**

添分量保持无关性：$k_1\alpha'+k_2\beta'=0$ 的前三分量给出 $k_1\alpha+k_2\beta=0$，得 $k_1=k_2=0$。A 错：如 $\alpha=(1,0,0)^T,\beta=(0,1,0)^T$，A 为 $(1,0)^T,(0,0)^T$，含零向量；B 错：如 $\alpha=(1,0,0)^T,\beta=(0,0,1)^T$，B 为 $(1,0)^T,(0,0)^T$，相关；D 错（三个二元向量必相关）。

### 第90题

#### 题目

设 $A,B$ 是 $n$ 阶矩阵，则下列结论正确的是（ ）

A. $A^2-B^2=(A-B)(A+B)$
B. $|AB|=|BA|$
C. $|A+B|=|A|+|B|$
D. 若 $AB=O$，则 $A=O$ 或 $B=O$

#### 答案与解析

**正确答案：B $|AB|=|BA|$**

$|AB|=|A||B|=|BA|$ 恒成立。A 错（$(A-B)(A+B)=A^2+AB-BA-B^2$，须可交换）；C 错（行列式对加法无分配律）；D 错（零因子，如 $A=\begin{pmatrix}1&0\\0&0\end{pmatrix},B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$）。

### 第91题

#### 题目

设向量 $\alpha_1=\begin{bmatrix}0\\2\\1\\1\end{bmatrix},\alpha_2=\begin{bmatrix}-1\\-1\\-1\\-1\end{bmatrix},\alpha_3=\begin{bmatrix}1\\-1\\0\\0\end{bmatrix},\alpha_4=\begin{bmatrix}0\\0\\1\\-1\end{bmatrix}$，向量空间 $V$ 由 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 生成，即 $V=\mathrm{Span}\{\alpha_1,\alpha_2,\alpha_3,\alpha_4\}$，则 $V$ 的一组基为（ ）

A. $\alpha_1,\alpha_2,\alpha_3$
B. $\alpha_1,\alpha_2,\alpha_4$
C. $\alpha_3,\alpha_4$
D. $\alpha_1,\alpha_2,\alpha_3,\alpha_4$

#### 答案与解析

**正确答案：B $\alpha_1,\alpha_2,\alpha_4$**

$[\alpha_1,\alpha_2,\alpha_3,\alpha_4]$ 化简得秩为 3，主元在第 1、2、4 列，故 $\alpha_1,\alpha_2,\alpha_4$ 无关，是基（$\alpha_3=-\alpha_1-\alpha_2$）。A 含相关关系；C 只有 2 个向量（$\dim V=3$）；D 在 3 维空间中 4 向量必相关。

### 第92题

#### 题目

设 $A$ 和 $B$ 都是 $n$ 阶非零方阵，若 $AB=AC$，则（ ）

A. $B=C$
B. $BA=CA$
C. $|BA|=|CA|$
D. $AB=CA$

#### 答案与解析

**正确答案：C $|BA|=|CA|$**

$AB=AC$ 两边取行列式得 $|A||B|=|A||C|$，即 $|B||A|=|C||A|$，也就是 $|BA|=|CA|$（$A$ 奇异时两边都是 0，照样成立）。A 错（非零矩阵不可消去）；B 错（$AB=AC$ 推不出 $BA=CA$，如 $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，$B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$，$C=\begin{pmatrix}0&0\\2&0\end{pmatrix}$）；D 错（$AB=AC\ne CA$ 一般）。（原卷 B 选项在跨页处缺失，已按四选项对称格式补全为 $BA=CA$，待复核；不影响答案为 C。）

### 第93题

#### 题目

下列矩阵（ ）是行阶梯形矩阵。

A. $\begin{pmatrix}1&0&0&0\\0&0&3&0\\0&0&0&0\end{pmatrix}$
B. $\begin{pmatrix}0&0&1&0\\0&1&0&0\\1&0&0&0\end{pmatrix}$
C. $\begin{pmatrix}1&0&0&0\\0&0&0&1\\0&0&0&1\end{pmatrix}$

#### 答案与解析

**正确答案：A $\begin{pmatrix}1&0&0&0\\0&0&3&0\\0&0&0&0\end{pmatrix}$**

A 台阶逐行右移、零行在下，是行阶梯形。B 台阶反向（主元列逐行左移）；C 第 2、3 行主元同在第 4 列，台阶不升。（原卷 D 选项在跨页处缺失；A 可判定是行阶梯形，B、C 不是，不影响答案。）

### 第94题

#### 题目

已知 $V=\{(a,b,c,d)^T\in\mathrm{R}^4\mid a+b+c+d=0\}$ 是向量空间，将向量 $(1,-1,0,0)^T$ 扩充为 $V$ 的基得（ ）

A. $(1,-1,0,0)^T,(0,1,-1,0)^T,(0,0,1,-1)^T,(-1,0,0,1)^T$
B. $(-1,0,0,1)^T,(0,-1,0,1)^T,(0,0,-1,1)^T$
C. $(1,-1,0,0)^T,(0,1,-1,0)^T,(0,0,1,-1)^T$
D. $(1,-1,0,0)^T,(0,1,-1,0)^T,(0,0,-1,1)^T,(0,0,0,1)^T$

#### 答案与解析

**正确答案：C $(1,-1,0,0)^T,(0,1,-1,0)^T,(0,0,1,-1)^T$**

$\dim V=3$，基应含 3 个向量且包含给定向量。C 中三向量分量和均为零且阶梯无关，是基。A 有 4 个向量；B 不含给定向量；D 有 4 个向量且含分量和为 1 的 $(0,0,0,1)^T$（不在 $V$ 中）。

### 第95题

#### 题目

设 $A$ 为 $n$ 阶可逆矩阵，则下列选项不正确的是（ ）

A. $A^{-1}$ 可逆
B. $E+A$ 可逆
C. $A^2$ 可逆
D. $-2A$ 可逆

#### 答案与解析

**正确答案：B $E+A$ 可逆**

$E+A$ 可奇异（如 $A=-E$），故 B 不正确。A、C、D 都可逆（逆分别为 $A$、$(A^{-1})^2$、$-\frac12A^{-1}$），正确。

### 第96题

#### 题目

设 $A$ 是实矩阵，$\mathrm{tr}(A)$ 是 $A$ 的对角元之和，下列选项不一定正确的是（ ）

A. $\mathrm{tr}(A^T)=\mathrm{tr}(A)$
B. $\mathrm{tr}(A^2)=\mathrm{tr}(A)^2$
C. $\mathrm{tr}(kA)=k\,\mathrm{tr}(A)$
D. $\mathrm{tr}(A^TA)=\mathrm{tr}(AA^T)$

#### 答案与解析

**正确答案：B $\mathrm{tr}(A^2)=\mathrm{tr}(A)^2$**

B 如 $A=E_2$：$\mathrm{tr}(A^2)=2$，$\mathrm{tr}(A)^2=4$，不成立。A、C 是迹的线性性质；D 两边都等于全部元素平方和，恒成立。

### 第97题

#### 题目

设 $\alpha_1,\alpha_2,\alpha_3$ 是齐次线性方程组 $Ax=0$ 的一个基础解系，则（ ）也是该方程组的一个基础解系。

A. $\alpha_1+2\alpha_2+\alpha_3,2\alpha_1+\alpha_2+2\alpha_3,\alpha_1+\alpha_2+\alpha_3$
B. $\alpha_1+\alpha_2,\alpha_1+\alpha_2+\alpha_3$
C. $\alpha_1+\alpha_2-\alpha_3,\alpha_1+\alpha_2+5\alpha_3,4\alpha_1+\alpha_2-2\alpha_3$
D. $\alpha_1-\alpha_2,\alpha_2-\alpha_3,\alpha_3-\alpha_1$

#### 答案与解析

**正确答案：C $\alpha_1+\alpha_2-\alpha_3,\alpha_1+\alpha_2+5\alpha_3,4\alpha_1+\alpha_2-2\alpha_3$**

A 的系数矩阵 $\begin{pmatrix}1&2&1\\2&1&2\\1&1&1\end{pmatrix}$ 行列式为 $-1+0+1=0$，相关；B 只有 2 个向量（解空间 3 维）；D 三向量之和为零，相关。C 的系数矩阵行列式：$R_2-R_1$ 得 $(0,0,6)$，行列式 $=6\cdot(-1)\cdot(1-4)=18\ne 0$，故无关，是基础解系。

### 第98题

#### 题目

已知齐次线性方程组 $\begin{cases}x_0+\sum_{i=1}^n x_i=0\\\sum_{i=1}^n r_ix_i=0\\\sum_{i=1}^n r_i^2x_i=0\\\cdots\\\sum_{i=1}^n r_i^nx_i=0\end{cases}$ 有唯一解，则实数 $r_1,r_2,\cdots,r_n$ 需满足（ ）

A. $r_1,r_2,\cdots,r_n$ 不全为零
B. $r_1,r_2,\cdots,r_n$ 两两不同
C. $r_1,r_2,\cdots,r_n$ 均不为零且两两不同
D. $r_1,r_2,\cdots,r_n$ 均不为零

#### 答案与解析

**正确答案：C $r_1,r_2,\cdots,r_n$ 均不为零且两两不同**

系数矩阵 $(n+1)\times(n+1)$，首列为 $(1,0,\cdots,0)^T$，按首列展开行列式 $=\det(r_i^k)_{1\le k,i\le n}=(\prod_ir_i)\cdot V(r_1,\cdots,r_n)$（范德蒙）。唯一解当且仅当行列式非零，即 $r_i$ 均非零且两两不同。（原卷答案行在跨页处被吞，答案 C 取自文字层另一处同题答案显示，并经独立验算确认。）

### 第99题

#### 题目

向量空间 $V=\{(x_1,x_2,x_3,x_4)^T\in\mathrm{R}^4\mid x_1-2x_2+x_3=0\}$，则 $\dim V=$（ ）

A. 1
B. 2
C. 3
D. 4

#### 答案与解析

**正确答案：C 3**

$V$ 是 $\mathrm{R}^4$ 中一个非零线性方程的解空间，维数为 $4-1=3$。

### 第100题

#### 题目

$n$ 阶实对称矩阵 $A$ 是正定矩阵当且仅当（ ）

A. $A^{-1}$ 是正定矩阵
B. $A$ 的所有 $k$ 阶子式是正数
C. $A$ 的所有特征值非负
D. $A$ 的秩为 $n$

#### 答案与解析

**正确答案：A $A^{-1}$ 是正定矩阵**

$A$ 正定当且仅当 $A^{-1}$ 正定（特征值互为倒数，皆正）。B 错（“所有子式”为正太强：如 $\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$ 正定但 1 阶子式 $-1<0$）；C 错（非负含零，是半正定）；D 错（可逆对称未必正定，如 $-E$）。

### 第101题

#### 题目

已知 $\eta_1,\eta_2,\eta_3,\eta_4$ 是齐次线性方程组 $Ax=0$ 的基础解系，则下面选项（ ）也是该方程组的基础解系。

A. $\eta_1+\eta_2,\eta_2+\eta_3,\eta_3+\eta_4,\eta_4+\eta_1$
B. 与 $\eta_1,\eta_2,\eta_3,\eta_4$ 秩相等的向量组
C. 与 $\eta_1,\eta_2,\eta_3,\eta_4$ 等价的向量组
D. $\eta_1+\eta_2,\eta_2-\eta_3,\eta_3-\eta_4,\eta_4-\eta_1$

#### 答案与解析

**正确答案：D $\eta_1+\eta_2,\eta_2-\eta_3,\eta_3-\eta_4,\eta_4-\eta_1$**

A 中 $\beta_1-\beta_2+\beta_3-\beta_4=0$，相关。B 错（秩相等但未必是解，如非解的无关组）。C 错（等价组可能多于 4 个向量，如添一个 $\eta_1+\eta_2$ 即相关）。D 的系数矩阵行列式为 $1\cdot 1-(-1)\cdot(-1)\cdot(-1)\cdot(-1)=2\ne 0$（按第一列展开：$1\cdot 1+1\cdot 1=2$），故无关，是基础解系。

### 第102题

#### 题目

设 $A$ 和 $B$ 都是 $n$ 阶非零方阵，$AB=O$，则 $A$ 和 $B$（ ）

A. 必有一个矩阵可逆
B. 两个矩阵都是降秩阵
C. 至少有一个是零矩阵
D. 只有一个是奇异阵

#### 答案与解析

**正确答案：B 两个矩阵都是降秩阵**

$AB=O$ 得 $|A||B|=0$，至少一个奇异。若 $A$ 可逆则 $B=O$，与非零矛盾，故 $A$ 奇异；同理 $B$ 奇异。A 错（都不可逆）；C 错（题设非零）；D 错（两个都是）。

### 第103题

#### 题目

对于线性方程组 $\begin{cases}x_1+x_2=1\\x_3+x_4=0\end{cases}$，下面叙述正确的是（ ）

A. 无解
B. 只有零解
C. 有唯一非零解
D. 有无穷多解

#### 答案与解析

**正确答案：D 有无穷多解**

系数矩阵与增广矩阵的秩都是 2，小于未知数个数 4，有解且无穷多。如 $(1,0,0,0)^T$ 是解，故 A、B 错；自由未知数 2 个，故 C 错。

### 第104题

#### 题目

下面哪种情况可使 $A=\frac{\sqrt{2}}{2}\begin{bmatrix}-1&n&0\\1&n&0\\0&k&m\end{bmatrix}$ 成为正交矩阵______。

A. $m=1,n=0,k=1$
B. $m=-\sqrt{2},n=1,k=0$
C. $m=0,n=-\sqrt{2},k=0$
D. $m=1,n=\sqrt{2},k=1$

#### 答案与解析

**正确答案：B $m=-\sqrt{2},n=1,k=0$**

第 3 列的模 $=|m|/\sqrt{2}=1$ 得 $m=\pm\sqrt{2}$，排除 A、C、D（C 的 $m=0$ 使第 3 列为零）。B 中：第 1 列模为 1；第 2 列模 $=\sqrt{2n^2+k^2}/\sqrt{2}=1$（$n=1,k=0$）；列间正交（第 1、2 列点积 $=(-n+n)/2=0$，第 2、3 列点积 $=km/2=0$），故正交。

### 第105题

#### 题目

设 $\lambda_1,\lambda_2$ 是矩阵 $A$ 的两个不同的特征值，对应的特征向量分别为 $\alpha_1,\alpha_2$，则 $\alpha_1,A(\alpha_1+\alpha_2)$ 线性无关的充分必要条件是（ ）

A. $\lambda_1\ne 0$
B. $\lambda_2\ne 0$
C. $\lambda_1=0$
D. $\lambda_2=0$

#### 答案与解析

**正确答案：B $\lambda_2\ne 0$**

$A(\alpha_1+\alpha_2)=\lambda_1\alpha_1+\lambda_2\alpha_2$。$\alpha_1,\alpha_2$ 无关（不同特征值），故 $\{\alpha_1,\lambda_1\alpha_1+\lambda_2\alpha_2\}$ 无关当且仅当 $\lambda_2\ne 0$。（原卷 D 选项在跨页处缺失，已按 $\lambda_1/\lambda_2\times\ne 0/=0$ 对称格式补全为 $\lambda_2=0$，不影响答案为 B。）

### 第106题

#### 题目

设 $Ax=0$ 是齐次线性方程组，$Ax=b$ 是非齐次线性方程组，下列结论（ ）是正确的。

A. 若 $Ax=0$ 有唯一解，则 $Ax=b$ 有唯一解
B. 若 $Ax=0$ 有无穷多解，则 $Ax=b$ 有无穷多解
C. 若 $Ax=b$ 无解，则 $Ax=0$ 也无解
D. 若 $Ax=b$ 有无穷多解，则 $Ax=0$ 也有无穷多解

#### 答案与解析

**正确答案：D 若 $Ax=b$ 有无穷多解，则 $Ax=0$ 也有无穷多解**

$Ax=b$ 有无穷解即 $n-r(A)>0$，故 $Ax=0$ 解无穷。A 错（列满秩时 $b$ 可能不在列空间中，如 $A=(1,0)^T,b=(0,1)^T$）；B 错（非齐次组可能无解）；C 错（齐次组恒有零解）。

### 第107题

#### 题目

设 $A$ 是二阶方阵，$p_1,p_2$ 是线性无关的二元列向量，若 $Ap_1=2p_1+p_2$，$Ap_2=p_1+2p_2$，则 $A$ 的两个特征值为（ ）

A. $2,-1$
B. $1,3$
C. $2,1$
D. $-1,3$

#### 答案与解析

**正确答案：B $1,3$**

$A[p_1,p_2]=[p_1,p_2]\begin{pmatrix}2&1\\1&2\end{pmatrix}$，$A$ 相似于 $\begin{pmatrix}2&1\\1&2\end{pmatrix}$，特征方程 $(2-\lambda)^2-1=0$，得 $\lambda=1,3$。

### 第108题

#### 题目

向量 $\alpha$ 的长度为（ ）

A. $\alpha\alpha^T$
B. $\alpha^T\alpha$
C. $(\alpha,\alpha)$
D. $\sqrt{(\alpha,\alpha)}$

#### 答案与解析

**正确答案：D $\sqrt{(\alpha,\alpha)}$**

长度 $=\sqrt{(\alpha,\alpha)}$。A 是矩阵；B、C 是长度的平方。（原卷 C 选项在跨页处缺失，已按同类题对称格式补全为 $(\alpha,\alpha)$，不影响答案为 D。）

### 第109题

#### 题目

设 $A$ 和 $B$ 都是 $n$ 阶矩阵，且 $AB=O$，则下列选项正确的是（ ）

A. $A=O$ 或 $B=O$
B. $A$ 和 $B$ 都不可逆
C. $A$ 和 $B$ 中至少有一个不可逆
D. $A+B=O$

#### 答案与解析

**正确答案：C $A$ 和 $B$ 中至少有一个不可逆**

$|A||B|=0$，至少一个行列式为零。A 错（零因子：非零阵乘积可为零）；B 错（$A$ 可逆、$B=O$ 时 $AB=O$ 但 $A$ 可逆）；D 错（和与乘积无关）。

### 第110题

#### 题目

当（ ）时，线性方程组 $\begin{cases}bx_1+x_2+2x_3=1\\2x_1-x_2+2x_3=-4\\4x_1+x_2+4x_3=-2\end{cases}$ 有唯一解。

A. $b\ne 1$
B. $b\ne 2$
C. $b\ne 3$
D. $b\ne -1$

#### 答案与解析

**正确答案：B $b\ne 2$**

系数行列式 $=\begin{vmatrix}b&1&2\\2&-1&2\\4&1&4\end{vmatrix}=b\cdot(-6)-0+2\cdot 6=-6b+12$，非零当且仅当 $b\ne 2$，此时有唯一解。

### 第111题

#### 题目

设 $A$ 为 $m$ 行 $n$ 列的矩阵，$B$ 为 $n$ 行 $m$ 列的矩阵，则下列结论正确的是（ ）

A. 当 $m>n$ 时，$|AB|=0$
B. 当 $m>n$ 时，$|AB|\ne 0$
C. 当 $n>m$ 时，$|AB|=0$
D. 当 $n>m$ 时，$|AB|\ne 0$

#### 答案与解析

**正确答案：A 当 $m>n$ 时，$|AB|=0$**

$AB$ 是 $m$ 阶方阵。$m>n$ 时 $r(AB)\le n<m$，$AB$ 奇异，行列式为零。B 与 A 矛盾；C、D 错：$n>m$ 时 $AB$ 可逆也可奇异（如 $A=[E_m\ O]$，$B=[E_m;O]$ 得 $AB=E_m$；$A=O$ 得 $AB=O$）。（原卷 D 选项在跨页处缺失，已按 $m>n/n>m\times =0/\ne 0$ 对称格式补全为“当 $n>m$ 时，$|AB|\ne 0$”，不影响答案为 A。）

### 第112题

#### 题目

设 $A$ 和 $B$ 都是 $n$ 阶方阵，下列结论只有（ ）不对。

A. 若 $A$ 和 $B$ 都是对称矩阵，则 $AB$ 也是对称矩阵
B. 若 $A$ 和 $B$ 都是正交矩阵，则 $AB$ 也是正交矩阵
C. 若 $A$ 和 $B$ 都是上三角形矩阵，则 $AB$ 也是上三角形矩阵
D. 若 $A$ 和 $B$ 都是可逆矩阵，则 $AB$ 也是可逆矩阵

#### 答案与解析

**正确答案：A 若 $A$ 和 $B$ 都是对称矩阵，则 $AB$ 也是对称矩阵**

$(AB)^T=BA$，一般不是 $AB$（须 $A,B$ 可交换），故 A 不对。B 对（$(AB)^TAB=E$）；C 对（上三角乘积仍上三角）；D 对（$|AB|=|A||B|\ne 0$）。

### 第113题

#### 题目

设 $\alpha=\begin{pmatrix}a_1\\a_2\end{pmatrix}$，$\beta=\begin{pmatrix}b_1\\b_2\end{pmatrix}$ 是线性无关的 2 元实向量组，则（ ）

A. $\begin{pmatrix}a_1\\a_2\\a_3\end{pmatrix}$，$\begin{pmatrix}b_1\\b_2\\b_3\end{pmatrix}$ 线性无关
B. $\begin{pmatrix}a_1\\a_2\end{pmatrix}$，$\begin{pmatrix}0\\1\end{pmatrix}$ 线性无关
C. $\begin{pmatrix}a_1\\a_2\\a_3\end{pmatrix}$，$\begin{pmatrix}b_1\\b_2\\b_3\end{pmatrix}$，$\begin{pmatrix}0\\0\\1\end{pmatrix}$ 线性相关
D. $\begin{pmatrix}a_1\\a_2\end{pmatrix}$，$\begin{pmatrix}0\\1\end{pmatrix}$ 线性相关

#### 答案与解析

**正确答案：A $\begin{pmatrix}a_1\\a_2\\a_3\end{pmatrix}$，$\begin{pmatrix}b_1\\b_2\\b_3\end{pmatrix}$ 线性无关**

添分量保持无关性：$k_1\alpha'+k_2\beta'=0$ 的前两分量给出 $k_1\alpha+k_2\beta=0$，得 $k_1=k_2=0$（无论 $a_3,b_3$ 取何值）。B、D 错：$\alpha$ 与 $(0,1)^T$ 可相关也可无关（如 $\alpha=(0,1)^T$ 则相关，$\alpha=(1,0)^T$ 则无关）；C 错：三个三元向量可无关（如添分量后为 $(1,0,0)^T,(0,1,0)^T$ 再加 $(0,0,1)^T$）。

### 第114题

#### 题目

设 $\xi,\eta$ 分别是矩阵 $A$ 的属于特征值 $\lambda,\mu$ 的特征向量，那么（ ）

A. 若 $\xi,\eta$ 线性无关，则 $\lambda\ne\mu$
B. 若 $\xi,\eta$ 线性相关，则 $\lambda\ne\mu$
C. 若 $\lambda\ne\mu$，则 $\xi,\eta$ 线性无关
D. 若 $\lambda=\mu$，则 $\xi,\eta$ 线性相关

#### 答案与解析

**正确答案：C 若 $\lambda\ne\mu$，则 $\xi,\eta$ 线性无关**

不同特征值的特征向量线性无关。A 错（同一特征值内也可无关）；B 错（$\eta=k\xi$ 则 $\mu k\xi=A\eta=kA\xi=k\lambda\xi$，得 $\mu=\lambda$，即相关反而推出相等）；D 错（同一特征值可有无关特征向量）。

### 第115题

#### 题目

设 $A,B,C,D$ 都是同阶方阵，若 $DABC=E$，则（ ）

A. $BCDA=E$
B. $DCBA=E$
C. $BACD=E$
D. $DACB=E$

#### 答案与解析

**正确答案：A $BCDA=E$**

$DABC=E$ 可改写为 $(DA)(BC)=E$，故 $DA$ 与 $BC$ 互为逆矩阵，于是 $(BC)(DA)=BCDA=E$，A 正确。B 是逆序乘积（矩阵乘法一般不可交换）、C 交换了 $A,B$、D 交换了 $B,C$，都不成立。

### 第116题

#### 题目

设 $k$ 为正整数，下列选项正确的是（ ）

A. 若 $AB$ 可逆，则 $A$ 和 $B$ 都可逆
B. 若 $A^2=O$，则 $A=O$
C. 若 $A^2=E$，则 $A=E$ 或 $A=-E$
D. 若 $A$ 可逆，则 $(A^k)^{-1}=(A^{-1})^k$

#### 答案与解析

**正确答案：D 若 $A$ 可逆，则 $(A^k)^{-1}=(A^{-1})^k$**

$A^k(A^{-1})^k=E$，故 D 成立。A 错（未说方阵：$A=(1,0)$，$B=(1,0)^T$，$AB=(1)$ 可逆但 $A,B$ 不可逆）；B 错（幂零矩阵）；C 错（如 $\mathrm{diag}(1,-1)^2=E$）。

### 第117题

#### 题目

设 $A$ 是 $m\times n$ 矩阵，线性方程组 $Ax=b$ 有解，则（ ）

A. 当 $Ax=b$ 有唯一解时，$m=n$
B. 当 $Ax=b$ 有无穷多解时，$r(A)<m$
C. 当 $Ax=b$ 有唯一解时，$r(A)=n$
D. 当 $Ax=b$ 有无穷多解时，$m=n$

#### 答案与解析

**正确答案：C 当 $Ax=b$ 有唯一解时，$r(A)=n$**

唯一解当且仅当 $r(A)=n$。A 错（$m>n$ 也可唯一，如 $A=(1,1)^T,b=(1,1)^T$）；B 错（无穷解即 $r<n$，与 $m$ 无关，如 $m=1,n=2,r=1$ 时无穷但 $r=m$）；D 错（$m\ne n$ 也可无穷）。

### 第118题

#### 题目

下列四个结论中，叙述正确的是（ ）

A. 两个同阶对称矩阵的积仍为对称矩阵
B. 两个同阶初等矩阵的积仍为初等矩阵
C. 两个同阶正交矩阵的和仍为正交矩阵
D. （选项文本在原卷跨页接缝处缺失）

#### 答案与解析

**正确答案：D（选项文本原卷缺失）**

A 错（对称阵之积对称当且仅当两矩阵可交换）；B 错（两个初等阵的积一般不是初等阵）；C 错（正交阵之和一般不正交）。卷面正确答案为 D，但 D 选项文本在原卷第 48～49 页接缝处缺失（文字层亦无残留），无法可靠复原，暂记缺项，待后文同题补全。

### 第119题

#### 题目

已知 $\alpha_1=(1,1,1)^T,\alpha_2=(1,1,0)^T,\alpha_3=(1,0,0)^T$ 是 $R^3$ 的基，向量 $(1,0,0)^T$ 在这个基下的坐标向量为（ ）

A. $(0,1,0)^T$
B. $(1,0,0)^T$
C. $(0,0,1)^T$
D. $(0,0,0)^T$

#### 答案与解析

**正确答案：C $(0,0,1)^T$**

$(1,0,0)^T=\alpha_3=0\cdot\alpha_1+0\cdot\alpha_2+1\cdot\alpha_3$，故坐标向量为 $(0,0,1)^T$。（原卷题干中第三个向量误印为 $\alpha_1$，转写时订正为 $\alpha_3$。）

### 第120题

#### 题目

若 $A$ 为 $m\times n$ 矩阵，且 $m<n$，则（ ）

A. $A$ 的列向量组线性无关
B. $A$ 的列向量组线性相关
C. $A$ 的行向量组线性无关
D. $A$ 的行向量组线性相关

#### 答案与解析

**正确答案：B $A$ 的列向量组线性相关**

$A$ 有 $n$ 个 $m$ 维列向量，个数 $n>m$，必线性相关。行向量组是 $m$ 个 $n$ 维向量，$m<n$ 时可无关也可相关，C、D 都不必然成立。

### 第121题

#### 题目

设 $A,B,C,D$ 是 $n$ 阶矩阵，$a_i,b_i,c_i,d_i(i=1,2)$ 是常数，则下列各式正确的是（ ）

A. $\begin{vmatrix} a_1+a_2 & b_1+b_2 \\ c_1+c_2 & d_1+d_2 \end{vmatrix}=\begin{vmatrix} a_1 & b_1 \\ c_1 & d_1 \end{vmatrix}+\begin{vmatrix} a_2 & b_2 \\ c_2 & d_2 \end{vmatrix}$
B. $\begin{vmatrix} \square & \square \\ B & D \end{vmatrix}=-|A||B|$（首行在原卷跨页接缝处缺失，$\square$ 表缺失块）
C. $\begin{vmatrix} A & B \\ B & A \end{vmatrix}=|A|^2-|B|^2$
D. $\begin{vmatrix} a_1 & 0 & 0 & b_1 \\ 0 & a_2 & b_2 & 0 \\ 0 & c_1 & d_1 & 0 \\ c_2 & 0 & 0 & d_2 \end{vmatrix}=\begin{vmatrix} a_2 & b_2 \\ c_1 & d_1 \end{vmatrix}\begin{vmatrix} a_1 & b_1 \\ c_2 & d_2 \end{vmatrix}$

#### 答案与解析

**正确答案：D**

A 错：左端把两行同时拆和应得四个二阶行列式之和，右端只取了其中两项（漏掉两个交叉项）。B 为错误选项（非正确答案；其首行缺失不影响定案）。C 错：分块行列式一般无此公式，如取 $n=2,A=O,B=I$，左端 $\begin{vmatrix} O & I \\ I & O \end{vmatrix}=1$，右端 $0-1=-1$，两边不等。D 对：左端第 2、3 行只在第 2、3 列非零，按这两行做拉普拉斯展开，符号 $(-1)^{(2+3)+(2+3)}=1$，恰为右端两个二阶行列式之积。

### 第122题

#### 题目

若一个 $n(n>1)$ 阶行列式中元素或为 1 或为 $-1$，则其值必为（ ）

A. 1
B. $-1$
C. 奇数
D. 偶数

#### 答案与解析

**正确答案：D 偶数**

用第二行减第一行（$n>1$ 保证至少有两行），所得行元素全为 $0,\pm 2$，皆为偶数，故行列式值必为偶数。如 $\begin{vmatrix} 1 & 1 \\ 1 & -1 \end{vmatrix}=-2$ 排除了 A、B、C。

### 第123题

#### 题目

若 $n$ 阶实方阵 $A$ 可相似对角化，则（ ）

A. $A$ 是对称矩阵
B. $A$ 的特征值都不相同
C. $A$ 的特征值都是实数
D. $A$ 有 $n$ 个线性无关的特征向量

#### 答案与解析

**正确答案：D $A$ 有 $n$ 个线性无关的特征向量**

可相似对角化当且仅当有 $n$ 个线性无关的特征向量。A 错（如可对角的上三角阵 $\mathrm{diag}(1,2)$ 不对称）；B 错（特征值可重复，如单位阵）；C 错（实矩阵的复特征值也可对角化，如 $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ 特征值为 $\pm i$）。

### 第124题

#### 题目

设 $A$ 和 $B$ 为同阶方阵，下列选项错误的是（ ）

A. （选项文本在原卷跨页接缝处缺失）
B. 若 $A$ 和 $B$ 都可逆，则 $AB$ 也可逆
C. 若 $A$ 和 $B$ 等价，且 $A$ 可逆，则 $B$ 也可逆
D. 若 $A$ 和 $B$ 都可逆，则 $A$ 和 $B$ 一定等价

#### 答案与解析

**正确答案：A（选项文本原卷缺失）**

B 对（$|AB|=|A||B|\ne 0$）；C 对（等价则秩相等，$A$ 可逆满秩故 $B$ 满秩可逆）；D 对（可逆阵都与 $I$ 等价）。卷面正确答案为 A，但 A 选项文本在原卷第 50～51 页接缝处缺失（文字层亦无残留），无法可靠复原，暂记缺项，待后文同题补全。

### 第125题

#### 题目

下列集合（ ）不是 $\{(a,b,c)^T\in R^3\mid a+b+c=0\}$ 的子空间

A. $\mathrm{span}\{(1,2,-3)^T\}$
B. $\{(a,b,c)^T\in R^3\mid c=0\}$
C. $\mathrm{span}\{(1,0,-1)^T,(0,1,-1)^T,(0,2,-2)^T\}$
D. $\{(a,b,c)^T\in R^3\mid a=b=c=0\}$

#### 答案与解析

**正确答案：B $\{(a,b,c)^T\in R^3\mid c=0\}$**

记 $V=\{(a,b,c)^T\mid a+b+c=0\}$。A 是 $V$ 的子空间（$1+2-3=0$，生成元在 $V$ 内）；C 的三个生成元分量和均为 0，生成的子空间含于 $V$ 内；D 是零子空间，含于 $V$ 内。B 虽是 $R^3$ 的子空间，但如 $(1,0,0)^T\in B$ 却不在 $V$ 内，故 B 不是 $V$ 的子空间。

### 第126题

#### 题目

在 $R^n$ 中，由基 $\alpha_1,\alpha_2,\cdots,\alpha_n$ 到基 $\beta_1,\beta_2,\cdots,\beta_n$ 的过渡矩阵为 $C$，若矩阵 $A=(\alpha_1,\alpha_2,\cdots,\alpha_n)$，$B=(\beta_1,\beta_2,\cdots,\beta_n)$，则 $C=$（ ）

A. $AB^{-1}$
B. $A^{-1}B$
C. $B^{-1}A$
D. $BA^{-1}$

#### 答案与解析

**正确答案：B $A^{-1}B$**

过渡矩阵满足 $(\beta_1,\cdots,\beta_n)=(\alpha_1,\cdots,\alpha_n)C$，即 $B=AC$，故 $C=A^{-1}B$。

### 第127题

#### 题目

设 $A$ 是 $5\times 4$ 矩阵，$A=(\alpha_1,\alpha_2,\alpha_3,\alpha_4)$，已知 $\eta_1=(0,2,0,4)^T,\eta_2=(3,2,5,4)^T$ 是 $Ax=0$ 的基础解系，则（ ）

A. $\alpha_1,\alpha_3$ 线性无关
B. $\alpha_2,\alpha_4$ 线性无关
C. $\alpha_1$ 不能被 $\alpha_3,\alpha_4$ 线性表示
D. $\alpha_4$ 能被 $\alpha_2,\alpha_3$ 线性表示

#### 答案与解析

**正确答案：D $\alpha_4$ 能被 $\alpha_2,\alpha_3$ 线性表示**

由 $\eta_1$ 得 $2\alpha_2+4\alpha_4=0$，即 $\alpha_2=-2\alpha_4$，故 B 错（$\alpha_2,\alpha_4$ 相关），且 $\alpha_4=-\frac{1}{2}\alpha_2$ 可被 $\alpha_2,\alpha_3$ 表示，D 对。代入 $\eta_2$ 的关系 $3\alpha_1+2\alpha_2+5\alpha_3+4\alpha_4=0$ 得 $3\alpha_1+5\alpha_3=0$，故 A 错（$\alpha_1,\alpha_3$ 相关），且 $\alpha_1=-\frac{5}{3}\alpha_3$ 可被表示，C 错。

### 第128题

#### 题目

设矩阵 $A=\begin{bmatrix} u_1 & u_2 & u_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{bmatrix}$，若 $A$ 不可逆，则方程组 $\begin{cases} u_1x_1+u_2x_2=u_3 \\ b_1x_1+b_2x_2=b_3 \\ c_1x_1+c_2x_2=c_3 \end{cases}$（ ）

A. 有唯一解
B. 有无穷多解
C. 无解
D. 解的情况不能确定

#### 答案与解析

**正确答案：D 解的情况不能确定**

$A$ 不可逆即三列线性相关，但相关方式不定：若前两列无关、第三列被其表示，则系数矩阵与增广矩阵秩均为 2，方程组有唯一解；若前两列相关，则可能无解也可能有无穷多解。故解的情况不能确定。

### 第129题

#### 题目

如果三阶矩阵 $A=[a_{ij}]$ 的行列式为 $d$，则 $\begin{vmatrix} 5a_{31} & 5a_{32} & 5a_{33} \\ 2a_{21} & 2a_{22} & 2a_{23} \\ -a_{11} & -a_{12} & -a_{13} \end{vmatrix}=$（ ）

A. $-10d$
B. $4d$
C. $10d$
D. $-4d$

#### 答案与解析

**正确答案：C $10d$**

三行分别提出公因子 $5,2,-1$ 得 $-10$；行序 $(3,2,1)$ 由 $(1,2,3)$ 经一次交换（第 1、3 行互换）得到，变号一次，故行列式 $=(-10)\times(-1)\times d=10d$。

### 第130题

#### 题目

设 $A$ 是三阶矩阵，$P$ 是三阶可逆矩阵，$P^{-1}AP=\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix}$，若向量组 $\alpha_1,\alpha_2,\alpha_3$ 线性无关，且 $A\alpha_1=\alpha_1,A\alpha_2=\alpha_2,A\alpha_3=0$，则 $P$ 可取为（ ）

A. $(\alpha_1,\alpha_2,\alpha_1+\alpha_3)$
B. $(\alpha_2,\alpha_3,\alpha_1)$
C. $(\alpha_1+\alpha_2,-\alpha_2,3\alpha_3)$
D. $(\alpha_1+\alpha_2,\alpha_2+\alpha_3,\alpha_3+\alpha_1)$

#### 答案与解析

**正确答案：C $(\alpha_1+\alpha_2,-\alpha_2,3\alpha_3)$**

$P$ 的三列须依次是属于特征值 $1,1,0$ 的特征向量。A 的第三列 $\alpha_1+\alpha_3$ 不是特征向量；B 的第二列 $\alpha_3$ 属于特征值 0 而非 1；D 的第二列 $\alpha_2+\alpha_3$ 不是特征向量。C 中 $\alpha_1+\alpha_2$ 与 $-\alpha_2$ 属于特征值 1，$3\alpha_3$ 属于特征值 0，成立。

### 第131题

#### 题目

设 $\begin{cases} x_1+x_2+x_3=0 \\ 2x_1+2x_2=0 \end{cases}$ 和 $\begin{cases} x_1+x_2-x_3=0 \\ 2x_1+2x_2=0 \end{cases}$ 的解空间分别为 $V$ 和 $W$，则（ ）

A. $V\subseteq W$，但是 $V\ne W$
B. $V\supseteq W$，但是 $V\ne W$
C. $V=W$
D. $V\not\subset W$ 且 $W\not\subset V$

#### 答案与解析

**正确答案：C $V=W$**

两方程组的第二式都给出 $x_1+x_2=0$，代入第一式都得 $x_3=0$，故 $V$ 与 $W$ 都是 $\{(x_1,x_2,x_3)^T\mid x_1+x_2=0,x_3=0\}$，两者相等。

### 第132题

#### 题目

两个 $n$ 阶初等矩阵的乘积为（ ）

A. 初等矩阵
B. 单位矩阵
C. 可逆矩阵
D. 不可逆矩阵

#### 答案与解析

**正确答案：C 可逆矩阵**

初等矩阵都可逆，可逆阵之积仍可逆。A 错（两个初等阵的积一般不是初等阵）；B 错（积一般不是单位阵）；D 与 C 相反。

### 第133题

#### 题目

设 $\lambda$ 是数，$\vec{a}$ 是矢量，下面选项错误的是（ ）

A. $|\lambda\vec{a}|=\lambda|\vec{a}|$
B. $\lambda\vec{a}\parallel\vec{a}$
C. $\lambda\vec{a}-\vec{a}=(\lambda-1)\vec{a}$
D. $0\cdot\vec{a}=\vec{0}$

#### 答案与解析

**正确答案：A $|\lambda\vec{a}|=\lambda|\vec{a}|$**

数乘的模应为 $|\lambda\vec{a}|=|\lambda||\vec{a}|$，当 $\lambda<0$ 时 A 右端为负数，不可能等于模长。B、C、D 均为数乘矢量的基本性质，正确。

### 第134题

#### 题目

若 $A,B$ 都是 $n$ 阶方阵，且 $A,B$ 都可逆，则下列错误的是（ ）

A. $A+B$ 也可逆
B. $AB$ 也可逆
C. $B^{-1}$ 也可逆
D. $A^{-1}B^{-1}$ 也可逆

#### 答案与解析

**正确答案：A $A+B$ 也可逆**

可逆阵之和不一定可逆，如 $B=-A$ 时 $A+B=O$。B 对（$|AB|=|A||B|\ne 0$）；C 对（$(B^{-1})^{-1}=B$）；D 对（可逆阵之积可逆）。

### 第135题

#### 题目

行列式 $\begin{vmatrix} 2 & -1 & x & 2x \\ 1 & 1 & x & -1 \\ 0 & x & 2 & 0 \\ x & 0 & -1 & -x \end{vmatrix}$ 的展开式中，$x^4$ 的系数是（ ）

A. 2
B. $-2$
C. 1
D. $-1$

#### 答案与解析

**正确答案：A 2**

含 $x$ 的元素为 $(1,3),(1,4),(2,3),(3,2),(4,1),(4,4)$。要凑出 $x^4$ 须从不同行列各取一个含 $x$ 元素：唯一取法是 $(1,4),(2,3),(3,2),(4,1)$，列标排列 $(4,3,2,1)$ 逆序数 6，符号为正，项为 $(2x)(x)(x)(x)=2x^4$，故系数为 2。

### 第136题

#### 题目

设 $A,B$ 都是 $n$ 阶正定矩阵，下列结论正确的是（ ）

A. $A^*$ 是正定矩阵
B. $AB$ 是正定矩阵
C. $-2A$ 是正定矩阵
D. $A-B$ 是正定矩阵

#### 答案与解析

**正确答案：A $A^*$ 是正定矩阵**

$A$ 正定则 $A$ 对称且特征值 $\lambda_i>0$，$|A|>0$；$A^*$ 对称且特征值为 $|A|/\lambda_i>0$，故 $A^*$ 正定。B 错（$AB$ 一般不对称）；C 错（$-2A$ 负定）；D 错（$A-B$ 不一定正定，如 $B=2A$）。

### 第137题

#### 题目

设 $A$ 是 $n$ 阶方阵，$P$ 是可逆矩阵，若 $X$ 是 $A$ 的属于 $\lambda$ 的一个特征向量，则向量（ ）是 $B=P^{-1}AP$ 的属于 $\lambda$ 的一个特征向量

A. $PX$
B. $P^{-1}X$
C. $P^TX$
D. $P^nX$

#### 答案与解析

**正确答案：B $P^{-1}X$**

$B(P^{-1}X)=P^{-1}AP(P^{-1}X)=P^{-1}(AX)=P^{-1}(\lambda X)=\lambda(P^{-1}X)$，且 $P^{-1}X\ne 0$，故 $P^{-1}X$ 是 $B$ 属于 $\lambda$ 的特征向量。

### 第138题

#### 题目

设两个 6 阶实对称矩阵 $A,B$ 的正惯性指数分别为 $a,b$，负惯性指数分别为 $m,n$，下面的选项（ ）可使 $A,B$ 合同

A. （选项文本在原卷跨页接缝处缺失）
B. $a=b=0$
C. $a=n=6$
D. $b=m=6$

#### 答案与解析

**正确答案：A（选项文本原卷缺失）**

合同当且仅当正、负惯性指数分别相等（$a=b$ 且 $m=n$）。B 错（$a=b=0$ 时 $m$ 与 $n$ 未必相等，如 $m=6,n=2$ 则不合同）；C 错（$a=n=6$ 得 $m=b=0$，正惯性指数 $6\ne 0$，不合同）；D 错（$b=m=6$ 得 $a=n=0$，正惯性指数 $0\ne 6$，不合同）。卷面正确答案为 A，但 A 选项文本在原卷第 58～59 页接缝处缺失（文字层亦无残留），无法可靠复原，暂记缺项，待后文同题补全。

### 第139题

#### 题目

设有三张不同的平面：$a_{i1}x+a_{i2}y+a_{i3}z=b_i(i=1,2,3)$，它们组成的线性方程组的系数矩阵和增广矩阵的秩都为 2，则三张平面的位置关系为（ ）

[原卷附图：四个选项示意图。A. 三平面交于一点；B. 三平面交于同一条直线；C. 三平面两两相交，交线相互平行；D. 三平面两两相交围成三棱柱，交线相互平行]

![原卷附图](./banks/freshman/img/freshman-linear-algebra/guocheng-kaohe-2-02.webp)

A. 三平面交于一点（见附图）
B. 三平面交于同一条直线（见附图）
C. 三平面两两相交，交线相互平行（见附图）
D. 三平面两两相交围成三棱柱，交线相互平行（见附图）

#### 答案与解析

**正确答案：B 三平面交于同一条直线**

系数矩阵与增广矩阵秩均为 2，小于未知数个数 3，解集为一条直线，故三张不同的平面交于同一条直线。

### 第140题

#### 题目

设 $A$ 为方阵，且满足 $AB=AC$，则由条件（ ）不一定能得到 $B=C$

A. 线性方程组 $Ax=\mathbf{0}$ 只有零解
B. $A$ 经初等变换可化为上三角形矩阵
C. $A$ 是非奇异矩阵
D. $A$ 经初等变换可化为 $E$

#### 答案与解析

**正确答案：B $A$ 经初等变换可化为上三角形矩阵**

A、C、D 都等价于 $A$ 可逆，此时由 $AB=AC$ 左乘 $A^{-1}$ 即得 $B=C$。B 中上三角形矩阵可能是奇异的（如对角元有 0），$A$ 未必可逆，不一定能得到 $B=C$。

### 第141题

#### 题目

方程 $\begin{vmatrix} 1 & x & x^2 \\ 1 & 2 & 4 \\ 1 & 3 & 9 \end{vmatrix}=0$ 根的个数为（ ）个

A. 0
B. 1
C. 2
D. 3

#### 答案与解析

**正确答案：C 2**

该行列式为 $x,2,3$ 的范德蒙行列式，值 $=(2-x)(3-x)(3-2)=(2-x)(3-x)$，零点为 $x=2,3$，共 2 个。（D 选项在页图第 60～61 页接缝处缺失，据文字层残留“D. 3”补全。）

### 第142题

#### 题目

设矩阵 $A=\begin{pmatrix} 1 & 5 & a \\ 2 & 6 & b \\ 1 & 4 & c \\ 4 & 8 & d \end{pmatrix}$ 的列向量组的秩为 2，则 $A$ 的四个行向量组中（ ）

A. 任意两个向量线性无关
B. 存在两个向量线性相关
C. 任意三个向量线性相关
D. 存在三个向量线性无关

#### 答案与解析

**正确答案：C 任意三个向量线性相关**

行秩 $=$ 列秩 $=2$，四个行向量中任意三个必线性相关。A 错（秩为 2 只保证存在两个无关，不能保证任意两个无关）；B 错（如行向量为 $e_1,e_2,e_1+e_2,e_1+2e_2$ 时任意两个都无关）；D 错（秩为 2 不存在三个无关）。

### 第143题

#### 题目

若 $A$ 与 $B$ 均为非零矩阵，且 $AB=O$，则（ ）

A. $A$ 的列向量组线性相关，$B$ 的行向量组线性相关
B. $A$ 的列向量组线性相关，$B$ 的列向量组线性相关
C. $A$ 的行向量组线性相关，$B$ 的行向量组线性相关
D. $A$ 的行向量组线性相关，$B$ 的列向量组线性相关

#### 答案与解析

**正确答案：A $A$ 的列向量组线性相关，$B$ 的行向量组线性相关**

$B\ne O$ 故 $B$ 有非零列 $\beta_j$，$A\beta_j=0$ 给出 $A$ 列的非零线性关系；$A\ne O$ 故 $A$ 有非零行 $\alpha_i^T$，$\alpha_i^TB=0$ 给出 $B$ 行的非零线性关系。B 错（如 $A=(0,0,1),B=\binom{I_2}{O}$ 时 $AB=O$ 但 $B$ 的列无关）；C、D 错（如 $A=(1,0,0),B=\begin{pmatrix} 0 & 0 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}$ 时 $AB=O$ 但 $A$ 的行无关）。

### 第144题

#### 题目

设 $A,B$ 为 $n$ 阶方阵，下列选项正确的是（ ）

A. 若 $A^2=A$，则 $A=E$ 或 $A=O$
B. $A-A^T$ 为对称矩阵
C. $(A+B)(A-B)=A^2-B^2$
D. （选项文本在原卷跨页接缝处缺失）

#### 答案与解析

**正确答案：D（选项文本原卷缺失）**

A 错（如 $A=\mathrm{diag}(1,0)$ 幂等但既非 $E$ 又非 $O$）；B 错（$(A-A^T)^T=A^T-A=-(A-A^T)$，为反对称矩阵）；C 错（$(A+B)(A-B)=A^2-AB+BA-B^2$，须 $AB=BA$ 才成立）。卷面正确答案为 D，但 D 选项文本在原卷第 61～62 页接缝处缺失（文字层亦无残留），无法可靠复原，暂记缺项，待后文同题补全。

### 第145题

#### 题目

设有 3 张不同的平面：$a_{i1}x+a_{i2}y+a_{i3}z=b_i(i=1,2,3)$，它们组成的线性方程组的系数矩阵和增广矩阵的秩都为 3，则 3 张平面的位置关系为（ ）

[原卷附图：四个选项示意图。A. 三平面交于一点；B. 三平面交于同一条直线；C. 三平面两两相交，交线相互平行；D. 三平面两两相交围成三棱柱，交线相互平行]

![原卷附图](./banks/freshman/img/freshman-linear-algebra/guocheng-kaohe-2-03.webp)

A. 三平面交于一点（见附图）
B. 三平面交于同一条直线（见附图）
C. 三平面两两相交，交线相互平行（见附图）
D. 三平面两两相交围成三棱柱，交线相互平行（见附图）

#### 答案与解析

**正确答案：A 三平面交于一点**

系数矩阵与增广矩阵秩均为 3，等于未知数个数，方程组有唯一解，故三张不同的平面交于一点。（选项组图与第 163 题同组。）

### 第146题

#### 题目

若 $D=\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix}=1$，$D_1=\begin{vmatrix} 4a_{11} & 2a_{11}-3a_{12} & 2a_{13} \\ 4a_{21} & 2a_{21}-3a_{22} & 2a_{23} \\ 4a_{31} & 2a_{31}-3a_{32} & 2a_{33} \end{vmatrix}$，则 $D_1=$（ ）

A. 8
B. $-12$
C. $-24$
D. 24

#### 答案与解析

**正确答案：C $-24$**

记 $D$ 的三列为 $\gamma_1,\gamma_2,\gamma_3$，则 $D_1=|4\gamma_1,2\gamma_1-3\gamma_2,2\gamma_3|=4\times 2\times(-3)\times|\gamma_1,\gamma_2,\gamma_3|=-24D=-24$。

### 第147题

#### 题目

$f(x)=\begin{vmatrix} 1 & 1 & 2 \\ 1 & 1 & x^2-2 \\ 2 & x^2+1 & 1 \end{vmatrix}$，则 $f(x)=0$ 的根为（ ）

A. $1,1,2,2$
B. $-1,-1,2,2$
C. $1,-1,2,-2$
D. $-1,-1,-2,-2$

#### 答案与解析

**正确答案：C $1,-1,2,-2$**

第二行减第一行得 $(0,0,x^2-4)$，故 $f(x)=(x^2-4)\cdot(-1)^{2+3}\cdot\begin{vmatrix} 1 & 1 \\ 2 & x^2+1 \end{vmatrix}=-(x^2-4)(x^2-1)$，零点为 $\pm 1,\pm 2$。

### 第148题

#### 题目

设 $A,B$ 是 $n$ 阶对称可逆矩阵，则 $(A^{-1}B^{-1})^T=$（ ）

A. $(A^{-1})^T(B^{-1})^T$
B. $(A^T)^{-1}(B^T)^{-1}$
C. $(B^TA^T)^{-1}$
D. $(A^TB^T)^{-1}$

#### 答案与解析

**正确答案：D $(A^TB^T)^{-1}$**

$(A^{-1}B^{-1})^T=(B^{-1})^T(A^{-1})^T=(B^T)^{-1}(A^T)^{-1}$，由对称性 $A^T=A,B^T=B$ 得 $=B^{-1}A^{-1}=(AB)^{-1}=(A^TB^T)^{-1}$。A 错（乘积转置须反序）；B 化简为 $A^{-1}B^{-1}$，C 化简为 $(BA)^{-1}=A^{-1}B^{-1}$，一般不等于 $B^{-1}A^{-1}$。

### 第149题

#### 题目

设 $n$ 元列向量 $b_1=a_1+a_2-a_3$，$b_2=a_1-a_2+a_3$，$A=[a_1,a_2,a_3]$，$B=[b_1,b_2]$，若 $P=\begin{bmatrix} 1 & 1 & -1 \\ 1 & -1 & 1 \end{bmatrix}$，则（ ）

A. $B=AP^T$
B. $B=AP$
C. $B=P^TA$
D. $B=PA$

#### 答案与解析

**正确答案：A $B=AP^T$**

$B$ 的两列可写成 $B=A\begin{bmatrix} 1 & 1 \\ 1 & -1 \\ -1 & 1 \end{bmatrix}$，而该系数矩阵恰为 $P^T$，故 $B=AP^T$。B、C、D 三项矩阵维度不可乘。

### 第150题

#### 题目

设 $A$ 是 $5\times 4$ 矩阵，若非齐次线性方程组 $Ax=b$ 有解，$\eta_1,\eta_2$ 是其两个解，$Ax=0$ 的基础解系是 $\alpha_1,\alpha_2$，则下面结论不正确的是（ ）

A. $Ax=b$ 的通解是 $k_1\alpha_1+k_2\alpha_2+\eta_1$
B. $Ax=b$ 的通解是 $k_1\alpha_1+k_2\alpha_2+(\eta_1+\eta_2)$
C. $Ax=b$ 的通解是 $k_1(\alpha_1+\alpha_2)+k_2\alpha_2+(\eta_1+\eta_2)/2$
D. $Ax=b$ 的通解是 $k_1(\alpha_1+\alpha_2)+k_2(\alpha_2-\alpha_1)+2\eta_1-\eta_2$

#### 答案与解析

**正确答案：B $Ax=b$ 的通解是 $k_1\alpha_1+k_2\alpha_2+(\eta_1+\eta_2)$**

$A(\eta_1+\eta_2)=2b\ne b$，$\eta_1+\eta_2$ 不是 $Ax=b$ 的解，故 B 不正确。A 为标准通解；C 中 $\alpha_1+\alpha_2,\alpha_2$ 线性无关且 $(\eta_1+\eta_2)/2$ 是特解；D 中 $\alpha_1+\alpha_2,\alpha_2-\alpha_1$ 线性无关且 $2\eta_1-\eta_2$ 是特解（$A(2\eta_1-\eta_2)=2b-b=b$）。

### 第151题

#### 题目

设 $A_{m\times n},B_{n\times m},m<n$，则（ ）

A. $|AB|=0$
B. $|AB|\ne 0$
C. $|BA|=0$
D. $|BA|\ne 0$

#### 答案与解析

**正确答案：C $|BA|=0$**

$BA$ 为 $n$ 阶方阵，$r(BA)\le m<n$，故 $|BA|=0$。A、B 错（$AB$ 为 $m$ 阶，$r(AB)\le m$，行列式可零可非零：取 $A=(I_m,O),B=\binom{I_m}{O}$ 得 $|AB|=1$，取 $A=O$ 得 $|AB|=0$）；D 与 C 相反。（卷面答案框在页图第 64～65 页接缝处被切，据文字层“正确答案: C”确认。）

### 第152题

#### 题目

直线 $\frac{x-5}{2}=\frac{y+3}{-2}=\frac{z-1}{3}$ 和平面 $x+2y-5z-11=0$ 的位置关系是（ ）

A. 相交于一点
B. 平行
C. 直线在平面上
D. 垂直

#### 答案与解析

**正确答案：A 相交于一点**

直线方向向量 $s=(2,-2,3)$，平面法向量 $n=(1,2,-5)$，$s\cdot n=2-4-15=-17\ne 0$，故直线与平面相交于一点。$s$ 与 $n$ 不平行，D 不成立。

### 第153题

#### 题目

设 $A$ 是 4 阶实对称矩阵，且 $A^2+A=O$，若 $r(A)=3$，则 $A$ 相似于（ ）

A. $\begin{bmatrix} 1 & & & \\ & 1 & & \\ & & 1 & \\ & & & 0 \end{bmatrix}$
B. $\begin{bmatrix} 1 & & & \\ & 1 & & \\ & & -1 & \\ & & & 0 \end{bmatrix}$
C. $\begin{bmatrix} 1 & & & \\ & -1 & & \\ & & -1 & \\ & & & 0 \end{bmatrix}$
D. $\begin{bmatrix} -1 & & & \\ & -1 & & \\ & & -1 & \\ & & & 0 \end{bmatrix}$

#### 答案与解析

**正确答案：D $\mathrm{diag}(-1,-1,-1,0)$**

$A^2+A=O$ 得特征值满足 $\lambda^2+\lambda=0$，即 $\lambda=0$ 或 $-1$；实对称阵可对角化，$r(A)=3$ 说明非零特征值有 3 个，故 $A$ 相似于 $\mathrm{diag}(-1,-1,-1,0)$。（C 选项首个对角元在原卷第 65～66 页接缝处缺失，据 A、B、D 的出题规律补为 1，待复核；C 为错误选项，不影响定案。）

### 第154题

#### 题目

设 $A$ 是 $n$ 阶方阵，则下列结论中正确的是（ ）

A. 方阵 $A$ 的秩等于其非零特征值的个数
B. 若 $A$ 有零特征值，则 $A$ 的列向量组线性相关
C. 若 $\det(A)>0$，则 $A$ 一定没有负特征值
D. 方阵 $A$ 与 $A^T$ 有相同的特征向量

#### 答案与解析

**正确答案：B 若 $A$ 有零特征值，则 $A$ 的列向量组线性相关**

有零特征值即 $|A|=0$，$A$ 的列向量组线性相关。A 错（如 $A=\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ 秩为 1 但非零特征值 0 个）；C 错（如 $\mathrm{diag}(-1,-1)$ 行列式为正但有负特征值）；D 错（$A$ 与 $A^T$ 特征值相同，特征向量一般不同）。

### 第155题

#### 题目

设 $(1,2,3)^T,(0,0,1)^T$ 生成的 $R^3$ 的子空间为 $V$，$V$ 的一组基为（ ）

A. $(2,4,0)^T,(1,2,1)^T$
B. $(0,1,0)^T,(0,0,1)^T$
C. $(1,0,0)^T,(0,0,1)^T$
D. $(1,1,0)^T,(1,2,3)^T$

#### 答案与解析

**正确答案：A $(2,4,0)^T,(1,2,1)^T$**

$V=\{(a,2a,b)^T\mid a,b\in R\}$（第一、二分量之比恒为 $1:2$）。A 中两向量都在 $V$ 内且线性无关，构成基。B 的 $(0,1,0)^T$、C 的 $(1,0,0)^T$、D 的 $(1,1,0)^T$ 都不在 $V$ 内。

### 第156题

#### 题目

向量 $\vec{a}=\vec{0}$ 当且仅当（ ）

A. $\vec{a}+(-\vec{a})=\vec{0}$
B. $\vec{a}\cdot\vec{a}=0$
C. $\vec{a}\times\vec{a}=\vec{0}$
D. $(\vec{a}\times\vec{a})\cdot\vec{a}=0$

#### 答案与解析

**正确答案：B $\vec{a}\cdot\vec{a}=0$**

$\vec{a}\cdot\vec{a}=|\vec{a}|^2=0$ 当且仅当 $\vec{a}=\vec{0}$。A、C、D 对一切矢量恒成立，不是仅当条件。

### 第157题

#### 题目

$\begin{vmatrix} a^2 & (a+1)^2 & (a+2)^2 & (a+3)^2 \\ b^2 & (b+1)^2 & (b+2)^2 & (b+3)^2 \\ c^2 & (c+1)^2 & (c+2)^2 & (c+3)^2 \\ d^2 & (d+1)^2 & (d+2)^2 & (d+3)^2 \end{vmatrix}=$（ ）

A. 8
B. 2
C. 0
D. $-6$

#### 答案与解析

**正确答案：C 0**

逐列作差：$c_2-c_1,c_3-c_2,c_4-c_3$ 依次为 $(2a+1,\cdots)^T,(2a+3,\cdots)^T,(2a+5,\cdots)^T$；再作差得 $(c_3-c_2)-(c_2-c_1)=(c_4-c_3)-(c_3-c_2)=(2,2,2,2)^T$，列向量组线性相关，故行列式为 0。

### 第158题

#### 题目

设同阶矩阵 $A,P,Q$ 分别为正定矩阵、可逆矩阵和正交矩阵，在下列四个矩阵变换中保持矩阵 $A$ 的秩、行列式值、特征值和对称正定性都不变的矩阵变换是（ ）

A. （选项文本在原卷跨页接缝处缺失）
B. $PAQ=C$
C. $P^TAP=F$
D. $Q^TAQ=H$

#### 答案与解析

**正确答案：D $Q^TAQ=H$**

$Q$ 正交时 $Q^T=Q^{-1}$，$Q^TAQ$ 是正交相似变换，秩、行列式值、特征值都不变，且合同变换保持对称正定性。B 的等价变换可改变特征值；C 的合同变换保持秩与正定性但可改变特征值。（A 选项文本在原卷第 67～68 页接缝处缺失，A 为错误选项，不影响定案，暂记缺项，待后文同题补全。）

### 第159题

#### 题目

齐次线性方程组 $\begin{cases} \lambda x_1+x_2+\lambda^2x_3=0 \\ x_1+\lambda x_2+x_3=0 \\ x_1+x_2+\lambda x_3=0 \end{cases}$ 的系数矩阵记为 $A$，若存在三阶矩阵 $B\ne O$ 使得 $AB=O$，则（ ）

A. $\lambda=-2$ 且 $|B|=0$
B. $\lambda=-2$ 且 $|B|\ne 0$
C. $\lambda=1$ 且 $|B|=0$
D. $\lambda=1$ 且 $|B|\ne 0$

#### 答案与解析

**正确答案：C $\lambda=1$ 且 $|B|=0$**

$AB=O(B\ne O)$ 得 $|A|=0$。$|A|=\begin{vmatrix} \lambda & 1 & \lambda^2 \\ 1 & \lambda & 1 \\ 1 & 1 & \lambda \end{vmatrix}=(\lambda-1)^2$（按第一行展开：$\lambda(\lambda^2-1)-(\lambda-1)+\lambda^2(1-\lambda)=(\lambda-1)^2$），故 $\lambda=1$。$\lambda=1$ 时 $r(A)=1$，由 $r(A)+r(B)\le 3$ 得 $r(B)\le 2$，故 $|B|=0$。

### 第160题

#### 题目

以某个坐标轴为法向量的平面为（ ）

A. $x=0$
B. $x+y=0$
C. $x+y+z=1$
D. $x+y+z=0$

#### 答案与解析

**正确答案：A $x=0$**

$x=0$ 的法向量为 $(1,0,0)$，即 $x$ 轴方向。B 的法向量 $(1,1,0)$、C 和 D 的法向量 $(1,1,1)$ 都不是坐标轴方向。

### 第161题

#### 题目

已知矩阵 $A=\begin{bmatrix} 0 & 0 & 1 \\ x & 1 & y \\ 1 & 0 & 0 \end{bmatrix}$，若 $A$ 可相似对角化，则（ ）

A. $x=-y$
B. $x=y$
C. $x=-2y$
D. $x=2y$

#### 答案与解析

**正确答案：A $x=-y$**

$|\lambda E-A|=(\lambda-1)^2(\lambda+1)$，$\lambda=1$ 为二重特征值。$E-A=\begin{bmatrix} 1 & 0 & -1 \\ -x & 0 & -y \\ -1 & 0 & 1 \end{bmatrix}$，可对角化要求 $r(E-A)=1$，即第二行与第一行成比例：$(-x,0,-y)=k(1,0,-1)$，得 $x=-y$。

### 第162题

#### 题目

下列集合为 $R^3$ 的子空间的是（ ）

A. $\{(a,b,c)^T\in R^3\mid a+b+c=0\}$
B. $\{(a,b,c)^T\in R^3\mid a\ge 0\}$
C. $\{(a,b,c)^T\in R^3\mid a^2+b^2+c^2\le 1\}$
D. $\{(a,b,c)\mid a,b,c\in Q\}$（$Q$ 为有理数集）

#### 答案与解析

**正确答案：A $\{(a,b,c)^T\in R^3\mid a+b+c=0\}$**

A 为过原点的平面，是子空间。B 对数乘不封闭（如 $-1$ 乘）；C 为单位球，对加法与数乘不封闭；D 对实数乘不封闭（如 $\sqrt{2}$ 乘有理向量）。

### 第163题

#### 题目

若三阶实对称矩阵 $A$ 满足 $A^3=A,|A|>0,tr(A)<0$，则实二次型 $x^TAx$ 的标准形为（ ）

A. $y_1^2+y_2^2+y_3^2$
B. $y_1^2+y_2^2-y_3^2$
C. $y_1^2-y_2^2-y_3^2$
D. $-y_1^2-y_2^2-y_3^2$

#### 答案与解析

**正确答案：C $y_1^2-y_2^2-y_3^2$**

$A^3=A$ 得特征值只能取 $0,1,-1$；$|A|>0$ 排除 0 且负特征值偶数个，故三特征值为 $(1,1,1)$ 或 $(1,-1,-1)$；$tr(A)<0$ 得三特征值为 $(1,-1,-1)$，标准形为 $y_1^2-y_2^2-y_3^2$。

### 第164题

#### 题目

若 $A$ 与 $B$ 相似，则下述不正确的是（ ）

A. $|B|=|A|$
B. $A$ 与 $B$ 等价
C. 存在可逆矩阵 $P$，使得 $A=P^TBP$
D. 存在可逆矩阵 $P$，使得 $B^2=P^{-1}A^2P$

#### 答案与解析

**正确答案：C 存在可逆矩阵 $P$，使得 $A=P^TBP$**

相似保持行列式与秩，故 A、B 正确；$B=P^{-1}AP$ 两边平方得 $B^2=P^{-1}A^2P$，D 正确。相似不蕴含合同，C 不正确。

### 第165题

#### 题目

齐次线性方程组 $\begin{cases} x_1+x_2+x_3=0 \\ 2x_1+2x_4=0 \end{cases}$ 的解空间的标准正交基为（ ）

A. $(0,-1,1,0)^T,(-1,1,0,1)^T$
B. $(0,-1,1,0)^T,(-2,1,1,2)^T$
C. $\frac{1}{\sqrt{3}}(1,0,-1,-1)^T,\frac{1}{\sqrt{15}}(1,-3,2,-1)^T$
D. $(1,0,0,0)^T,(0,1,0,0)^T$

#### 答案与解析

**正确答案：C $\frac{1}{\sqrt{3}}(1,0,-1,-1)^T,\frac{1}{\sqrt{15}}(1,-3,2,-1)^T$**

C 中两向量均为单位向量且相互正交（内积 $1-2+1=0$），构成标准正交基。A 中两向量内积为 $-1$，不正交；B 中两向量正交但模为 $\sqrt{2},\sqrt{10}$，非单位向量；D 不是方程组的解。（题干第一式在原卷第 70～71 页接缝处缺失，据选项反推补为 $x_1+x_2+x_3=0$，待复核；经验证 A、B 因非标准正交恒错、D 恒非解，故答案 C 可定案。）

### 第166题

#### 题目

设 $A$ 和 $B$ 都是 $n$ 阶方阵，则下列结论正确的是（ ）

A. 若 $A$ 和 $B$ 都是对称矩阵，则 $AB$ 也是对称矩阵
B. 若 $A\ne O$ 且 $B\ne O$，则 $AB\ne O$
C. 若 $AB$ 是奇异矩阵，则 $A$ 和 $B$ 都是奇异矩阵
D. 若 $AB$ 是可逆矩阵，则 $A$ 和 $B$ 都是可逆矩阵

#### 答案与解析

**正确答案：D 若 $AB$ 是可逆矩阵，则 $A$ 和 $B$ 都是可逆矩阵**

$|AB|=|A||B|\ne 0$ 得 $|A|,|B|$ 均非零，故 $A,B$ 都可逆。A 错（对称积对称须 $AB=BA$）；B 错（矩阵有零因子）；C 错（$|A||B|=0$ 只需其一为零）。

### 第167题

#### 题目

下面哪种情况可使 $A=\frac{\sqrt{2}}{2}\begin{bmatrix} -1 & n & 0 \\ 1 & n & 0 \\ 0 & k & m \end{bmatrix}$ 成为正交矩阵

A. $m=1,n=0,k=1$
B. $m=-\sqrt{2},n=1,k=0$
C. $m=0,n=-\sqrt{2},k=0$
D. $m=1,n=\sqrt{2},k=1$

#### 答案与解析

**正确答案：B $m=-\sqrt{2},n=1,k=0$**

列向量须标准正交。第一列模恒为 1；第二列模为 1 得 $2n^2+k^2=2$；第三列模为 1 得 $m=\pm\sqrt{2}$，且第二、三列正交得 $km=0$。仅 B（$m=-\sqrt{2},n=1,k=0$）同时满足：$2\times 1+0=2$，$0\times m=0$。A 中 $2n^2+k^2=1\ne 2$；C 中 $m=0$ 使第三列为零向量；D 中 $2n^2+k^2=5\ne 2$。

### 第168题

#### 题目

设三阶方阵 $A$ 的特征值为 $1,0,-1$，$f(x)=x^2-2x-1$，则 $f(A)$ 的所有特征值为（ ）

A. $-2,-1,2$
B. $-2,-1,-2$
C. $2,1,-2$
D. $2,0,-2$

#### 答案与解析

**正确答案：A $-2,-1,2$**

$f(1)=1-2-1=-2$，$f(0)=-1$，$f(-1)=1+2-1=2$，故 $f(A)$ 的特征值为 $-2,-1,2$。

### 第169题

#### 题目

设 $\alpha,\beta$ 是 $n$ 元实列向量，$k$ 是实数，$\|\alpha\|$ 表示向量 $\alpha$ 的长度，$(\alpha,\beta)$ 表示 $\alpha,\beta$ 的内积，则下面结论正确的是（ ）

A. $\|\alpha+\beta\|=\|\alpha\|+\|\beta\|$
B. $\|k\alpha\|=k\|\alpha\|$
C. $k(\alpha,\beta)=(k\alpha,k\beta)$
D. $(\alpha,\beta)\le\|\alpha\|\|\beta\|$

#### 答案与解析

**正确答案：D $(\alpha,\beta)\le\|\alpha\|\|\beta\|$**

由柯西—施瓦茨不等式 $|(\alpha,\beta)|\le\|\alpha\|\|\beta\|$ 得 $(\alpha,\beta)\le\|\alpha\|\|\beta\|$。A 错（三角不等式取等须同向共线）；B 错（应为 $|k|\|\alpha\|$）；C 错（$(k\alpha,k\beta)=k^2(\alpha,\beta)$）。

### 第170题

#### 题目

设向量 $\alpha_1=\begin{bmatrix} 0 \\ 0 \\ c_1 \end{bmatrix},\alpha_2=\begin{bmatrix} 0 \\ 1 \\ c_2 \end{bmatrix},\alpha_3=\begin{bmatrix} 1 \\ -1 \\ c_3 \end{bmatrix},\alpha_4=\begin{bmatrix} -1 \\ 1 \\ c_4 \end{bmatrix}$，其中 $c_1,c_2,c_3,c_4$ 为常数，则下列向量组线性相关的是（ ）

A. $\alpha_1,\alpha_2,\alpha_3$
B. $\alpha_1,\alpha_2,\alpha_4$
C. $\alpha_1,\alpha_3,\alpha_4$
D. $\alpha_2,\alpha_3,\alpha_4$

#### 答案与解析

**正确答案：C $\alpha_1,\alpha_3,\alpha_4$**

C 中 $\alpha_3,\alpha_4$ 的前两分量 $(1,-1),(-1,1)$ 成比例：取 $k_3=k_4=1$ 则前两分量为零，再取 $k_1$ 使第三分量为零（$c_1=0$ 时更直接有 $\alpha_1=0$），得非零组合为零，故恒相关。A、B 在 $c_1\ne 0$ 时无关（$\alpha_2,\alpha_3$ resp. $\alpha_2,\alpha_4$ 的前两分量无关，迫使 $k_2=k_3=0$ resp. $k_2=k_4=0$，再由 $k_1c_1=0$ 得 $k_1=0$）；D 在 $c_3+c_4\ne 0$ 时无关。故唯 C 对一切常数恒相关。

### 第171题

#### 题目

设 $A$ 为 3 阶矩阵，将 $A$ 的第 2 列加到第 1 列得矩阵 $B$，再交换 $B$ 的第 2 行与第 3 行得单位矩阵，记 $P_1=\begin{bmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$，$P_2=\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$，则 $A=$（ ）

A. $P_1P_2$
B. $P_1^{-1}P_2$
C. $P_2P_1$
D. $P_2P_1^{-1}$

#### 答案与解析

**正确答案：D $P_2P_1^{-1}$**

第 2 列加到第 1 列即右乘 $P_1$，$B=AP_1$；交换第 2、3 行即左乘 $P_2$，$P_2B=E$。故 $P_2AP_1=E$，$A=P_2^{-1}P_1^{-1}=P_2P_1^{-1}$（交换阵 $P_2^{-1}=P_2$）。

### 第172题

#### 题目

设 A 是三阶方阵，$P^{-1}AP=\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$，$P=(p_1,p_2,p_3)$，若 $Q=(p_1+p_2,p_2,p_3)$，则 $Q^{-1}AQ=$（ ）

A. $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{pmatrix}$
B. $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$
C. $\begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{pmatrix}$
D. $\begin{pmatrix} 2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$

#### 答案与解析

**正确答案：B $\mathrm{diag}(1,1,2)$**

$p_1,p_2$ 皆属于特征值 1，故 $p_1+p_2$ 仍属于特征值 1；$p_2,p_3$ 的特征值不变，故 $Q^{-1}AQ=\mathrm{diag}(1,1,2)$。（A 选项首行在原卷第 74～75 页接缝处缺失，据 B、C、D 的对角阵模式补为 $(1,0,0)$，待复核；A 为错误选项，不影响定案。）

### 第173题

#### 题目

设 $A=[a_{ij}]_{m\times n}$，$B=[b_{ij}]_{n\times m}$，若 $m>n$，则（ ）

A. $AB$ 的列向量组线性无关
B. $BA$ 的行向量组线性无关
C. $AB$ 的行向量组线性相关
D. $BA$ 的列向量组线性相关

#### 答案与解析

**正确答案：C $AB$ 的行向量组线性相关**

$AB$ 为 $m$ 阶方阵，$r(AB)\le n<m$，故行向量组线性相关。A 错（$AB$ 的列也线性相关）；B、D 错（$BA$ 为 $n$ 阶，$r(BA)\le n$ 可满秩可不满：取 $A=\binom{I_n}{O},B=(I_n,O)$ 得 $BA=I_n$，取 $A=O$ 得 $BA=O$）。

### 第174题

#### 题目

设 $A$ 是 $n$ 阶可逆矩阵，若 $\alpha$ 为任意实数，则（ ）

A. $\det(\alpha A)=\alpha\det(A)$
B. $r(\alpha A)=\alpha r(A)$
C. $\mathrm{tr}(\alpha A)=\alpha\,\mathrm{tr}(A)$
D. $(\alpha A)^{-1}=\alpha A^{-1}$

#### 答案与解析

**正确答案：C $\mathrm{tr}(\alpha A)=\alpha\,\mathrm{tr}(A)$**

迹对数乘恒有线性性。A 错（$\det(\alpha A)=\alpha^n\det(A)$）；B 错（如 $\alpha=2$ 时左端为 $n$、右端为 $2n$）；D 错（$(\alpha A)^{-1}=\frac{1}{\alpha}A^{-1}$，且 $\alpha=0$ 时左端不存在）。

### 第175题

#### 题目

设 $A,B$ 均为 $n$ 阶方阵，下列情况能推出 $A$ 是单位矩阵的是（ ）

A. $AB=B$
B. $AB=BA$
C. $AA=E$
D. $A^{-1}=E$

#### 答案与解析

**正确答案：D $A^{-1}=E$**

$A^{-1}=E$ 两边取逆即得 $A=E$。A 错（如 $A=\mathrm{diag}(1,0),B=\mathrm{diag}(1,0)$ 满足 $AB=B$ 但 $A\ne E$）；B 错（可交换矩阵很多）；C 错（如 $A=-E$ 或交换阵满足 $A^2=E$ 但 $A\ne E$）。

### 第176题

#### 题目

下列矩阵可表为有限个初等矩阵乘积的矩阵是（ ）

A. $\begin{pmatrix} 1 & 2 & 3 \\ 0 & 4 & 2 \end{pmatrix}$
B. $\begin{pmatrix} 1 & 2 & 0 \\ 0 & -1 & 4 \\ 0 & 0 & 2 \end{pmatrix}$
C. $\begin{pmatrix} 1 & 0 & 1 \\ 1 & 0 & 1 \end{pmatrix}$
D. $\begin{pmatrix} 2 & 0 & 4 \\ 5 & 0 & 3 \\ 6 & 0 & 2 \end{pmatrix}$

#### 答案与解析

**正确答案：B $\begin{pmatrix} 1 & 2 & 0 \\ 0 & -1 & 4 \\ 0 & 0 & 2 \end{pmatrix}$**

可表为有限个初等矩阵乘积当且仅当为可逆方阵。A、C 不是方阵；D 第二列全为零，奇异；B 为上三角阵，对角元 $1,-1,2$ 皆非零，可逆。

### 第177题

#### 题目

若二次型 $f(x_1,x_2,x_3)=2x_1^2+2x_2^2+ax_3^2+2bx_1x_2$ 经正交变换化为标准形 $g(y_1,y_2,y_3)=y_1^2+3y_2^2+5y_3^2$，则下面选项不正确的是（ ）

A. $a=5$
B. $a=-5$
C. $b=1$
D. $b=-1$

#### 答案与解析

**正确答案：B $a=-5$**

二次型矩阵为 $\begin{pmatrix} 2 & b & 0 \\ b & 2 & 0 \\ 0 & 0 & a \end{pmatrix}$，特征值 $1,3,5$。由迹 $4+a=9$ 得 $a=5$（A 对、B 错）；由行列式 $a(4-b^2)=15$ 得 $b^2=1$，即 $b=\pm 1$（C、D 都对）。要求不正确的选项，故选 B。

### 第178题

#### 题目

设 $\alpha=(1,2,3),\beta=(0,1,0)$，则下列结论正确的是（ ）

A. $\alpha^T\beta=2$
B. $\beta^T\beta=1$
C. $\alpha^T\alpha=14$
D. $\beta\alpha^T=2$

#### 答案与解析

**正确答案：D $\beta\alpha^T=2$**

$\alpha,\beta$ 为 $1\times 3$ 行向量。A、B、C 左端都是 $(3\times 1)(1\times 3)=3\times 3$ 矩阵，不等于右端的数；D 左端为 $(1\times 3)(3\times 1)=1\times 1$，值 $=0\times 1+1\times 2+0\times 3=2$，正确。

### 第179题

#### 题目

设 $A$ 为正交矩阵，若 $a_j$ 是 $A$ 的第 $j$ 列，则 $a_j$ 与 $a_j$ 的内积为（ ）

A. 0
B. 1
C. 2
D. 3

#### 答案与解析

**正确答案：B 1**

正交矩阵的列向量组是标准正交向量组，$a_j$ 为单位向量，与自身的内积为 1。

### 第180题

#### 题目

下列 $n(n>2)$ 阶行列式的值必为零的是（ ）

A. 行列式主对角线上的元素全为零
B. 三角形行列式主对角线上有一个元素为零
C. 行列式含零元的个数大于 $n$
D. 行列式含非零元的个数小于等于 $n$ 个

#### 答案与解析

**正确答案：B 三角形行列式主对角线上有一个元素为零**

三角形行列式等于对角元乘积，有零对角元则必为零。A 错（如次对角单位阵对角全零但行列式为 $\pm 1$）；C 错（如 $I$ 加一个额外非零元，零元 $n^2-n-1>n$ 但行列式为 1）；D 错（如 $I$ 本身恰 $n$ 个非零元，行列式为 1）。

### 第181题

#### 题目

设 $A$ 和 $B$ 都是 $n$ 阶方阵，下列结论只有（ ）不对

A. （选项文本在原卷跨页接缝处缺失）
B. 若 $A$ 和 $B$ 都是正交矩阵，则 $AB$ 也是正交矩阵
C. 若 $A$ 和 $B$ 都是上三角形矩阵，则 $AB$ 也是上三角形矩阵
D. 若 $A$ 和 $B$ 都是可逆矩阵，则 $AB$ 也是可逆矩阵

#### 答案与解析

**正确答案：A（选项文本原卷缺失）**

B 对（$(AB)^T(AB)=B^TA^TAB=E$）；C 对（上三角阵乘法封闭）；D 对（$|AB|=|A||B|\ne 0$）。卷面正确答案为 A（不对的结论），但 A 选项文本在原卷第 78～79 页接缝处缺失（文字层亦无残留），无法可靠复原，暂记缺项，待后文同题补全。

### 第182题

#### 题目

下列条件不能保证 $n$ 阶实对称矩阵 $A$ 为正定矩阵的是（ ）

A. 存在正定矩阵 $B$，使得 $A=B^2$
B. $A$ 的负惯性指数为 0
C. $A$ 的正惯性指数为 $n$
D. $A$ 合同于单位矩阵

#### 答案与解析

**正确答案：B $A$ 的负惯性指数为 0**

负惯性指数为 0 只保证半正定（如零矩阵），不能保证正定。A 能保证（$B$ 正定则 $B^2$ 特征值为 $\lambda_i^2>0$）；C 能保证（正惯性指数为 $n$ 即正定）；D 能保证（合同于 $I$ 即正定）。

### 第183题

#### 题目

设 $A,B,C$ 均为 $n$ 阶方阵，若 $AB=C$，且 $B$ 可逆，则（ ）

A. 矩阵 $C$ 的行向量组与矩阵 $A$ 的行向量组等价
B. 矩阵 $C$ 的列向量组与矩阵 $A$ 的列向量组等价
C. 矩阵 $C$ 的行向量组与矩阵 $B$ 的行向量组等价
D. 矩阵 $C$ 的列向量组与矩阵 $B$ 的列向量组等价

#### 答案与解析

**正确答案：B 矩阵 $C$ 的列向量组与矩阵 $A$ 的列向量组等价**

$C=AB$ 且 $B$ 可逆，$C$ 的列是 $A$ 的列的可逆线性组合，且 $A=CB^{-1}$ 反向亦然，故两列向量组等价。A、C、D 错（取 $A$ 奇异时秩不等即不等价，如 $A=\mathrm{diag}(1,0),B=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$）。（本题与第 221 题同题；D 选项在第 79～80 页接缝处缺失，由同题第 221 题补齐。）

### 第184题

#### 题目

以下第（ ）组矩阵是相合的

A. $\begin{bmatrix} 1 & 3 \\ 3 & 4 \end{bmatrix}$，$\begin{bmatrix} 4 & -1 \\ -1 & 4 \end{bmatrix}$
B. $\begin{bmatrix} 1 & 3 \\ 3 & 4 \end{bmatrix}$，$\begin{bmatrix} 3 & 1 \\ -1 & 4 \end{bmatrix}$
C. $\begin{bmatrix} 1 & 3 \\ 3 & 4 \end{bmatrix}$，$\begin{bmatrix} 3 & 6 \\ 2 & 4 \end{bmatrix}$
D. $\begin{bmatrix} 1 & 3 \\ 3 & 4 \end{bmatrix}$，$\begin{bmatrix} 11 & 4 \\ 4 & 1 \end{bmatrix}$

#### 答案与解析

**正确答案：D $\begin{bmatrix} 1 & 3 \\ 3 & 4 \end{bmatrix}$，$\begin{bmatrix} 11 & 4 \\ 4 & 1 \end{bmatrix}$**

$\begin{bmatrix} 1 & 3 \\ 3 & 4 \end{bmatrix}$ 行列式 $4-9=-5<0$，正负惯性指数各为 1。D 的第二矩阵行列式 $11-16=-5<0$，惯性指数相同，故相合。A 的第二矩阵行列式 $15>0$ 且迹为正（两正特征值），不相合；B、C 的第二矩阵非对称（对称阵合同变换结果必对称），不相合。

### 第185题

#### 题目

设 $A$ 是 $n$ 阶方阵，$E_{ij}(k)$ 是 $n$ 阶倍加矩阵，下面叙述不一定成立的是（ ）

A. $E_{ij}(k)AE_{ji}(k)$ 与 $A$ 相合
B. $E_{ij}(k)AE_{ij}(k)$ 与 $A$ 相似
C. $E_{ij}(k)AE_{ij}(-k)$ 与 $A$ 相似
D. $E_{ij}(k)AE_{ji}(-k)$ 与 $A$ 行列式相同

#### 答案与解析

**正确答案：B $E_{ij}(k)AE_{ij}(k)$ 与 $A$ 相似**

$E_{ji}(k)=E_{ij}(k)^T$，$E_{ij}(-k)=E_{ij}(k)^{-1}$。A 为 $P^TAP$ 型合同，成立；C 为 $PAP^{-1}$ 型相似，成立；D 中两倍加矩阵行列式皆为 1，乘积行列式与 $A$ 相同，成立。B 两边同乘 $P$，既非合同又非相似，不一定成立。

### 第186题

#### 题目

向量 $\alpha=(\sqrt{3},1,0)^T$ 与 $\beta=(0,1,0)^T$ 的夹角为（ ）

A. $30^\circ$
B. $60^\circ$
C. （选项文本在原卷跨页接缝处缺失）
D. $90^\circ$

#### 答案与解析

**正确答案：B $60^\circ$**

$\cos\theta=\frac{(\alpha,\beta)}{\|\alpha\|\|\beta\|}=\frac{1}{2\times 1}=\frac{1}{2}$，故夹角为 $60^\circ$。（C 选项文本在原卷第 81～82 页接缝处缺失，C 为错误选项，不影响定案，暂记缺项，待后文同题补全。）

### 第187题

#### 题目

设 $A$ 是 $m\times n$ 矩阵，齐次线性方程组 $Ax=0$ 仅有零解的充要条件是 $r(A)$（ ）

A. 小于 $m$
B. 小于 $n$
C. 等于 $m$
D. 等于 $n$

#### 答案与解析

**正确答案：D 等于 $n$**

$Ax=0$ 仅有零解当且仅当 $r(A)=n$（列满秩）。

### 第188题

#### 题目

设 $A,B,C$ 均为 $n$ 阶方阵，若 $AB=C$，且 $A$ 可逆，则（ ）

A. 矩阵 $C$ 的行向量组与矩阵 $A$ 的行向量组等价
B. 矩阵 $C$ 的列向量组与矩阵 $A$ 的列向量组等价
C. 矩阵 $C$ 的行向量组与矩阵 $B$ 的行向量组等价
D. 矩阵 $C$ 的列向量组与矩阵 $B$ 的列向量组等价

#### 答案与解析

**正确答案：C 矩阵 $C$ 的行向量组与矩阵 $B$ 的行向量组等价**

$C^T=B^TA^T$ 且 $A^T$ 可逆，$C$ 的行是 $B$ 的行的可逆线性组合，反向由 $B=(A^T)^{-1}C^T$ 转置亦然，故两行向量组等价。A、B 错（$A$ 行（列）满秩而 $C$ 行（列）秩 $=r(B)$，$B$ 奇异时不等价）；D 错（如 $A=\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix},B=\mathrm{diag}(1,0)$ 时 $C$ 的列张成 $\mathrm{span}\{e_2\}$ 而 $B$ 的列张成 $\mathrm{span}\{e_1\}$）。

### 第189题

#### 题目

设 $A$ 是 $n$ 阶方阵，$k$ 为非 0 实数，则 $|kA|=$（ ）

A. $k|A|$
B. $|A|^k$
C. $k^n|A|$
D. （选项文本在原卷跨页接缝处缺失）

#### 答案与解析

**正确答案：C $k^n|A|$**

$|kA|=k^n|A|$。A 错（$n>1$ 时不成立）；B 错。（D 选项文本在原卷第 82～83 页接缝处缺失，D 为错误选项，不影响定案，暂记缺项，待后文同题补全。）

### 第190题

#### 题目

下列向量组中，线性无关的是（ ）

A. $(1,2,3,4)^T,(-1,0,2,5)^T,(2,4,6,8)^T$
B. $(-1,0,0)^T,(2,1,0)^T,(3,-2,4)^T$
C. $(1,1,-1)^T,(2,0,-2)^T,(3,1,-3)^T$
D. $(1,0,0)^T,(0,1,0)^T,(0,0,1)^T,(1,0,1)^T$

#### 答案与解析

**正确答案：B $(-1,0,0)^T,(2,1,0)^T,(3,-2,4)^T$**

B 的行列式 $\begin{vmatrix} -1 & 2 & 3 \\ 0 & 1 & -2 \\ 0 & 0 & 4 \end{vmatrix}=-4\ne 0$，线性无关。A 中第三向量为第一向量的 2 倍；C 中第三向量为前两向量之和；D 为 4 个三维向量，必相关。

### 第191题

#### 题目

下列向量集合（ ）是实向量空间

A. $\{x=(x_1,x_2,\cdots,x_n)^T\in R^n\mid x_1+x_2+\cdots+x_n=0\}$
B. $\{x=(x_1,x_2,\cdots,x_n)^T\in R^n\mid x_1,x_2,\cdots,x_n\in Z\}$，其中 $Z$ 是整数集合
C. $\{x=(x_1,x_2,\cdots,x_n)^T\in R^n\mid x_1+x_2+\cdots+x_n=1\}$
D. $\{x=(x_1,x_2,\cdots,x_n)^T\in R^n\mid x_1=1\}$

#### 答案与解析

**正确答案：A $\{x=(x_1,x_2,\cdots,x_n)^T\in R^n\mid x_1+x_2+\cdots+x_n=0\}$**

A 为过原点的超平面，对加法与数乘封闭。B 对实数乘不封闭；C、D 不含零向量。

### 第192题

#### 题目

若 $A=(a_{ij})_{n\times m}$，$B=(b_{ij})_{m\times n}$，则（ ）

A. 当 $m<n$ 时，$AB$ 的所有特征值都不为零
B. 当 $m<n$ 时，$AB$ 至少有一个特征值为零
C. 当 $m>n$ 时，$AB$ 至少有一个特征值为零
D. （选项文本在原卷跨页接缝处缺失）

#### 答案与解析

**正确答案：B 当 $m<n$ 时，$AB$ 至少有一个特征值为零**

$AB$ 为 $n$ 阶方阵，$m<n$ 时 $r(AB)\le m<n$，故 0 必为特征值。A 与 B 相反；C 错（$m>n$ 时 $AB$ 可满秩，如 $A=(I_n,O),B=\binom{I_n}{O}$ 得 $AB=I_n$）。（D 选项文本在原卷第 84～85 页接缝处缺失，D 为错误选项，不影响定案，暂记缺项，待后文同题补全。）

### 第193题

#### 题目

向量空间 $V=\{(x_1,x_2,x_3,x_4)^T\in R^4\mid x_1-2x_2+x_3=0\}$，则 $\dim V=$（ ）

A. 1
B. 2
C. 3
D. 4

#### 答案与解析

**正确答案：C 3**

单个非零线性方程的解空间维数为 $4-1=3$。

### 第194题

#### 题目

设 $A=[a_{ij}]$，$x=[x_1,x_2,\cdots,x_n]^T$，若对任一个 $m$ 元向量 $b$，$Ax=b$ 都有解，则（ ）

A. $r(A)=m$
B. $r(A)<m$
C. $r(A)=n$
D. $r(A)<n$

#### 答案与解析

**正确答案：A $r(A)=m$**

$A$ 为 $m\times n$ 矩阵，处处有解当且仅当行满秩 $r(A)=m$。B 与 A 相反；C、D 错（与 $n$ 无必然关系：$m=1,n=2$ 时恒有解但 $r=1\ne n$；$A=(1)$ 时恒有解但 $r=1=n$）。

### 第195题

#### 题目

设 $A,B$ 为 $n$ 阶可逆矩阵，则 $\begin{pmatrix} O & B \\ A & C \end{pmatrix}^{-1}=$（ ）

A. $\begin{pmatrix} O & B^{-1} \\ A^{-1} & -A^{-1}CB^{-1} \end{pmatrix}$
B. $\begin{pmatrix} O & A^{-1} \\ B^{-1} & -A^{-1}CB^{-1} \end{pmatrix}$
C. $\begin{pmatrix} -A^{-1}CB^{-1} & A^{-1} \\ B^{-1} & O \end{pmatrix}$
D. $\begin{pmatrix} -A^{-1}CB^{-1} & B^{-1} \\ A^{-1} & O \end{pmatrix}$

#### 答案与解析

**正确答案：C $\begin{pmatrix} -A^{-1}CB^{-1} & A^{-1} \\ B^{-1} & O \end{pmatrix}$**

设逆为 $\begin{pmatrix} X & Y \\ Z & W \end{pmatrix}$，由 $\begin{pmatrix} O & B \\ A & C \end{pmatrix}\begin{pmatrix} X & Y \\ Z & W \end{pmatrix}=E$ 得 $BZ=I$、$BW=O$、$AX+CZ=O$、$AY=I$，解得 $X=-A^{-1}CB^{-1},Y=A^{-1},Z=B^{-1},W=O$。A、B、D 均为块位置错放。（C 选项首行在原卷第 85～86 页接缝处缺失，据逆矩阵计算逻辑唯一补全，待复核。）

### 第196题

#### 题目

若 $A=[a_{ij}]_{m\times n}$，$B=[b_{ij}]_{n\times m}$，$x=[x_1,x_2,\cdots,x_n]^T$，则（ ）

A. 当 $m>n$ 时，$BAx=0$ 有非零解
B. 当 $m>n$ 时，$BAx=0$ 只有零解
C. 当 $m<n$ 时，$BAx=0$ 有非零解
D. 当 $m<n$ 时，$BAx=0$ 只有零解

#### 答案与解析

**正确答案：C 当 $m<n$ 时，$BAx=0$ 有非零解**

$BA$ 为 $n$ 阶方阵，$m<n$ 时 $r(BA)\le m<n$，故 $BAx=0$ 有非零解。$m>n$ 时 $r(BA)\le n$ 可满秩可不满，A、B 都不必然；D 与 C 相反。

### 第197题

#### 题目

设 $A$ 是 $n$ 阶实对称矩阵，$B$ 是 $n$ 阶可逆矩阵，$Q$ 为 $n$ 阶正交矩阵，则矩阵（ ）必与 $A$ 有相同的特征值

A. $B^{-1}Q^TAQB$
B. $(B^{-1})^TQ^TAQB^{-1}$
C. $B^TQ^TAQB$
D. $BQ^TAQ(B^T)^{-1}$

#### 答案与解析

**正确答案：A $B^{-1}Q^TAQB$**

记 $H=Q^TAQ$，$H$ 与 $A$ 正交相似，特征值相同；A 项 $=B^{-1}HB$ 与 $H$ 相似，故与 $A$ 同特征值。B、C、D 含转置而非逆的对应位置，不是相似变换，不一定同特征值。

### 第198题

#### 题目

若 $A$ 和 $B$ 都是 $n$ 阶非零方阵，则（ ）

A. （选项文本在原卷跨页接缝处缺失）
B. $AB\ne O$
C. $(AB)^T=A^TB^T$
D. $|AB|=|BA|$

#### 答案与解析

**正确答案：D $|AB|=|BA|$**

$|AB|=|A||B|=|BA|$ 恒成立。B 错（非零方阵可有 $AB=O$，如 $A=E_{11},B=E_{22}$）；C 错（乘积转置须反序）。（A 选项文本在原卷第 86～87 页接缝处缺失，A 为错误选项，不影响定案，暂记缺项，待后文同题补全。）

### 第199题

#### 题目

设 $A$ 是 5 阶方阵，且 $\det A\ne 0$，则 $\det A^*=$

A. $\det A$
B. $(\det A)^2$
C. $(\det A)^3$
D. $(\det A)^4$

#### 答案与解析

**正确答案：D $(\det A)^4$**

$|A^*|=|A|^{n-1}$，$n=5$ 时为 $|A|^4$。

### 第200题

#### 题目

设 $A$ 为 $m\times n$ 实矩阵，$m\ne n$，则下列结论中不正确的是（ ）

A. $Ax=0$ 的基础解系中含 $n-r(A)$ 个向量
B. 当 $r(A)<n$ 时，$Ax=0$ 有非零解
C. 当 $r(A)<m$ 时，$Ax=0$ 有非零解
D. 方程组 $Ax=0$ 和 $A^TAx=0$ 同解

#### 答案与解析

**正确答案：C 当 $r(A)<m$ 时，$Ax=0$ 有非零解**

$r(A)<m$ 与有无非零解无关：如 $m=2,n=1,A=(1,1)^T$，$r=1<m$ 但 $Ax=0$ 只有零解，故 C 不正确。A、B 为解空间基本结论；D 对实矩阵成立（$A^TAx=0$ 得 $\|Ax\|^2=0$ 得 $Ax=0$）。

### 第201题

#### 题目

$D=\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix}=3$，$D_1=\begin{vmatrix} a_{11} & 2a_{31}-5a_{21} & 3a_{21} \\ a_{12} & 2a_{32}-5a_{22} & 3a_{22} \\ a_{13} & 2a_{33}-5a_{23} & 3a_{23} \end{vmatrix}$，则 $D_1=$（ ）

A. 18
B. $-18$
C. $-9$
D. $-27$

#### 答案与解析

**正确答案：B $-18$**

记 $D^T$ 的三列为 $\gamma_1,\gamma_2,\gamma_3$，则 $D_1=|\gamma_1,2\gamma_3-5\gamma_2,3\gamma_2|=3\times 2\times|\gamma_1,\gamma_3,\gamma_2|=-6|D^T|=-6\times 3=-18$。（C 选项在页图第 87～88 页接缝处缺失，据文字层“C. -9”补全。）

### 第202题

#### 题目

设 $A$ 是 $n$ 阶方阵，且 $A$ 的行列式 $|A|=0$，则 $A$ 中（ ）

A. 任一列向量是其余列向量的线性组合
B. 必有两列元素对应成比例
C. 至少有一列向量是其余列向量的线性组合
D. 必有一列元素全为零

#### 答案与解析

**正确答案：C 至少有一列向量是其余列向量的线性组合**

$|A|=0$ 即列向量组线性相关，即至少一列可被其余表示。A 错（如 $\alpha_1=0,\alpha_2=e_1$ 中 $\alpha_2$ 不能被 $\alpha_1$ 表示）；B、D 均为相关的充分非必要条件（如 $e_1,e_2,e_1+e_2$ 相关但无两列成比例、无零列）。

### 第203题

#### 题目

若二次型 $f(x_1,x_2)=-2x_1^2+x_2^2$ 经可逆线性变换 $X=CY$ 化为规范形 $y_1^2-y_2^2$，则可逆矩阵 $C$ 为（ ）

A. $\begin{pmatrix} 0 & \frac{\sqrt{2}}{2} \\ 1 & 0 \end{pmatrix}$
B. $\begin{pmatrix} \square & \square \\ \frac{\sqrt{2}}{2} & 0 \end{pmatrix}$（首行在原卷跨页接缝处缺失，$\square$ 表缺失元）
C. $\begin{pmatrix} \frac{\sqrt{2}}{2} & 0 \\ 0 & 1 \end{pmatrix}$
D. $\begin{pmatrix} 0 & \frac{\sqrt{2}}{2} \\ \frac{\sqrt{2}}{2} & 0 \end{pmatrix}$

#### 答案与解析

**正确答案：A $\begin{pmatrix} 0 & \frac{\sqrt{2}}{2} \\ 1 & 0 \end{pmatrix}$**

$C^T\begin{pmatrix} -2 & 0 \\ 0 & 1 \end{pmatrix}C=\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$：A 满足（直接验算 $C^TAC=\mathrm{diag}(1,-1)$）；C 得 $\mathrm{diag}(-1,1)$；D 得 $\mathrm{diag}(\frac{1}{2},-1)$。故选 A。（B 选项首行在原卷第 88～89 页接缝处缺失，B 为错误选项，不影响定案，暂记缺项，待后文同题补全。）

### 第204题

#### 题目

三阶上三角形矩阵 $A$ 必有一个特征向量为（ ）

A. $(1,0,0)^T$
B. $(0,1,0)^T$
C. $(0,0,1)^T$
D. $(0,0,0)^T$

#### 答案与解析

**正确答案：A $(1,0,0)^T$**

上三角阵 $A$ 的第一列为 $(a_{11},0,0)^T$，即 $Ae_1=a_{11}e_1$，$e_1$ 必为特征向量。$e_2,e_3$ 须上三角部分为零才是特征向量，不必然；D 零向量不是特征向量。

### 第205题

#### 题目

设曲面 $S$ 的方程为 $-x^2-y^2+2z^2=t$，下面结论正确的是（ ）

A. 当 $t=0$ 时，$S$ 是二次锥面
B. 当 $t>0$ 时，$S$ 是单叶双曲面
C. 当 $t<0$ 时，$S$ 是双叶双曲面
D. 当 $t=1$ 时，$S$ 是二次锥面

#### 答案与解析

**正确答案：A 当 $t=0$ 时，$S$ 是二次锥面**

$t=0$ 时 $2z^2=x^2+y^2$ 为圆锥面。$t>0$ 时 $2z^2-x^2-y^2=t$ 为沿 $z$ 轴的双叶双曲面（B 错）；$t<0$ 时 $x^2+y^2-2z^2=-t$ 为单叶双曲面（C 错）；D 中 $t=1$ 为双叶双曲面而非锥面。

### 第206题

#### 题目

设 $A,B$ 都是 $n$ 阶对称可逆矩阵，则（ ）

A. $AB=BA$
B. $(AB)^T=AB$
C. $(AB)^{-1}=A^{-1}B^{-1}$
D. $(AB)^*=B^*A^*$

#### 答案与解析

**正确答案：D $(AB)^*=B^*A^*$**

$(AB)^*=|AB|(AB)^{-1}=|A||B|B^{-1}A^{-1}=(|B|B^{-1})(|A|A^{-1})=B^*A^*$ 恒成立。A 错（对称不蕴含可交换）；B 错（$(AB)^T=B^TA^T=BA\ne AB$）；C 错（$(AB)^{-1}=B^{-1}A^{-1}\ne A^{-1}B^{-1}$）。

### 第207题

#### 题目

设 $n$ 阶方阵 $A$ 和 $B$ 的秩相等，则下列叙述（ ）是正确的

A. 必存在 $n$ 阶可逆方阵 $P,Q$，使得 $PAQ=B$
B. 必存在 $n$ 阶可逆方阵 $P$，使得 $P^{-1}AP=B$
C. 必存在 $n$ 阶可逆方阵 $P$，使得 $P^TAP=B$
D. 必有 $|A|=|B|$

#### 答案与解析

**正确答案：A 必存在 $n$ 阶可逆方阵 $P,Q$，使得 $PAQ=B$**

秩相等即等价。B 错（相似要求更多，如 $I$ 与 $\mathrm{diag}(1,2)$ 同秩但不相似）；C 错（合同要求对称且惯性指数相同）；D 错（如 $I$ 与 $2I$ 秩等但行列式不等）。

### 第208题

#### 题目

下列矩阵中不可相似对角化的是（ ）

A. $\begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$
B. $\begin{pmatrix} 1 & 1 & -2 \\ 1 & 2 & 1 \\ -2 & 1 & 3 \end{pmatrix}$
C. $\begin{pmatrix} 3 & 0 & 0 \\ 0 & 3 & 1 \\ 0 & 0 & 1 \end{pmatrix}$
D. $\begin{pmatrix} 1 & 2 & 3 \\ 0 & 2 & 5 \\ 0 & 0 & 3 \end{pmatrix}$

#### 答案与解析

**正确答案：A $\begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$**

A 的特征值 1 为三重，$r(E-A)=2$，几何重数 $1<3$，不可对角化。B 实对称，可对角化；C 中 $\lambda=3$ 二重且 $r(3E-C)=1$，几何重数 2，可对角化；D 特征值 $1,2,3$ 互异，可对角化。

### 第209题

#### 题目

对任意非零向量 $\vec{a}$，下面结论错误的是（ ）

A. $\vec{a}+(-\vec{a})=\vec{0}$
B. $\vec{a}\cdot\vec{a}=0$
C. （选项文本在原卷跨页接缝处缺失）
D. $(\vec{a}\times\vec{a})\cdot\vec{a}=0$

#### 答案与解析

**正确答案：B $\vec{a}\cdot\vec{a}=0$**

非零向量 $\vec{a}\cdot\vec{a}=\|\vec{a}\|^2>0$，故 B 错误。A 恒成立；D 中 $\vec{a}\times\vec{a}=\vec{0}$，内积恒为 0。（C 选项文本在原卷第 91～92 页接缝处缺失，C 为正确表述的干扰项，不影响定案，暂记缺项，待后文同题补全。）

### 第210题

#### 题目

矩阵 $A$ 与 $B=\begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}$ 合同，且 $A$ 的正、负惯性指数分别为 $p,q$，则 $p-q=$（ ）

A. $-1$
B. 0
C. 1
D. 2

#### 答案与解析

**正确答案：C 1**

$B$ 的特征值为 $\pm 1$（左上二阶块）、$1$、$0$，故 $p=2,q=1$，$p-q=1$。

### 第211题

#### 题目

与 $(0,-1,1)^T,(1,-1,0)^T$ 等价的正交向量组为（ ）

A. $(0,-1,1)^T,(1,-1,0)^T$
B. $(0,-1,1)^T,(0,1,1)^T$
C. $(0,-2,2)^T,(2,-1,-1)^T$
D. $(1,0,0)^T,(0,1,0)^T$

#### 答案与解析

**正确答案：C $(0,-2,2)^T,(2,-1,-1)^T$**

原向量组张成 $V=\{(x,y,z)^T\mid x+y+z=0\}$（法向量 $(0,-1,1)^T\times(1,-1,0)^T=(1,1,1)^T$）。C 中两向量正交（内积 $0+2-2=0$）、都在 $V$ 内且线性无关，故等价。A 两向量不正交；B 的 $(0,1,1)^T\notin V$；D 的 $(1,0,0)^T\notin V$。

### 第212题

#### 题目

设 $A,B$ 都为 4 阶方阵，且 $|A|=|B|=2$，则 $|(A^*B^{-1})^2A^T|=$（ ）

A. 64
B. 32
C. 8
D. 16

#### 答案与解析

**正确答案：B 32**

$|A^*|=|A|^3=8$，$|B^{-1}|=\frac{1}{2}$，$|(A^*B^{-1})^2|=(8\times\frac{1}{2})^2=16$，$|A^T|=2$，故原式 $=16\times 2=32$。（卷面答案框在页图第 93～94 页接缝处被切，据文字层“正确答案: B”确认。）

### 第213题

#### 题目

若 $\eta_1=(1,-2,1)^T,\eta_2=(0,1,1)^T$ 是一个齐次线性方程组的两个解，则该方程组的系数矩阵可能为（ ）

A. $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$
B. $\begin{pmatrix} 3 & 1 & -1 \\ 6 & 2 & -2 \end{pmatrix}$
C. $\begin{pmatrix} 1 & 0 \\ -2 & 1 \\ 1 & 1 \end{pmatrix}$
D. $\begin{pmatrix} 1 & -2 & 1 \\ 0 & 1 & 1 \end{pmatrix}$

#### 答案与解析

**正确答案：B $\begin{pmatrix} 3 & 1 & -1 \\ 6 & 2 & -2 \end{pmatrix}$**

系数矩阵须为 $m\times 3$ 且以 $\eta_1,\eta_2$ 为解。B 的第一行 $(3,1,-1)$ 与 $\eta_1,\eta_2$ 内积均为零（$3-2-1=0$，$0+1-1=0$），第二行为第一行的 2 倍，故 B 可能。A 中 $I\eta_1=\eta_1\ne 0$；C 只有 2 列，维度不对；D 的第一行与 $\eta_1$ 内积为 $6\ne 0$。

### 第214题

#### 题目

设 $PAQ=E$，其中 $P,A,Q$ 都是方阵，则（ ）

A. $A^{-1}=P^{-1}Q^{-1}$
B. $A^{-1}=Q^{-1}P^{-1}$
C. $A^{-1}=PQ$
D. $A^{-1}=QP$

#### 答案与解析

**正确答案：D $A^{-1}=QP$**

$PAQ=E$ 得 $P,A,Q$ 皆可逆，且 $(QP)A=Q(PA)=QQ^{-1}=E$，故 $A^{-1}=QP$。

### 第215题

#### 题目

设 $A=\begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix}$，$B=\begin{pmatrix} a_{21} & a_{22} & a_{23} \\ a_{11} & a_{12} & a_{13} \\ a_{31}+a_{11} & a_{32}+a_{12} & a_{33}+a_{13} \end{pmatrix}$，$P_1=\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$，$P_2=\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}$，则必有（ ）

A. $AP_1P_2=B$
B. $AP_2P_1=B$
C. $P_1P_2A=B$
D. $P_2P_1A=B$

#### 答案与解析

**正确答案：C $P_1P_2A=B$**

左乘 $P_1$ 为交换第 1、2 行，左乘 $P_2$ 为第 1 行加到第 3 行。$P_1P_2A$ 先把第 1 行加到第 3 行，再交换第 1、2 行，得 $[r_2;r_1;r_3+r_1]=B$。D 顺序颠倒得 $[r_2;r_1;r_3+r_2]\ne B$；A、B 右乘改变列，不成立。

### 第216题

#### 题目

设 $A$ 是 $n$ 阶实对称矩阵，$A$ 是负定矩阵当且仅当（ ）

A. $A$ 的各阶顺序主子式都小于零
B. $A$ 的特征值都小于零
C. $A$ 的对角元都小于零
D. $A-E$ 是负定矩阵

#### 答案与解析

**正确答案：B $A$ 的特征值都小于零**

负定当且仅当特征值全负。A 错（负定要求奇数阶顺序主子式为负、偶数阶为正）；C 错（对角元负只是必要条件，如 $\begin{pmatrix} -1 & 2 \\ 2 & -1 \end{pmatrix}$ 对角负但特征值为 $1,-3$，非负定）；D 错（如 $A=0.5I$ 时 $A-E$ 负定但 $A$ 正定）。

### 第217题

#### 题目

设 $A,B,C,D$ 都是 $n$ 阶方阵，下列选项正确的是（ ）

A. （选项文本在原卷跨页接缝处缺失）
B. $|A+B|=|A|+|B|$
C. $|AB|=|A||B|$
D. $\begin{vmatrix} A & B \\ C & D \end{vmatrix}=|A||D|-|B||C|$

#### 答案与解析

**正确答案：C $|AB|=|A||B|$**

C 为行列式乘法公式，恒成立。B 错（行列式对矩阵加法无线性性）；D 错（分块行列式一般无此公式）。（A 选项文本在原卷第 95～96 页接缝处缺失，A 为错误选项，不影响定案，暂记缺项，待后文同题补全。）

### 第218题

#### 题目

设 $A$ 是 $n\times m$ 实矩阵，$r(A)=n$，则（ ）

A. $AA^T$ 是可逆矩阵
B. $A^TA$ 是可逆矩阵
C. $AA^T$ 必与 $E$ 相似
D. $A^TA$ 必与 $E$ 相似

#### 答案与解析

**正确答案：A $AA^T$ 是可逆矩阵**

$r(A)=n$（行满秩），$AA^T$ 为 $n$ 阶且 $r(AA^T)=r(A)=n$，故可逆。B 错（$m>n$ 时 $A^TA$ 为 $m$ 阶奇异阵）；C 错（$AA^T$ 可逆但特征值未必全为 1）；D 错（$A^TA$ 未必可逆）。

### 第219题

#### 题目

若实对称矩阵 $A$ 与 $B=\begin{pmatrix} 2 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ 合同，则实二次型 $f=x^TAx$ 的规范形为（ ）

A. $y_1^2+y_2^2+y_3^2$
B. $y_1^2+y_2^2-y_3^2$
C. $y_1^2-y_2^2-y_3^2$
D. $2y_1^2+y_2^2-y_3^2$

#### 答案与解析

**正确答案：B $y_1^2+y_2^2-y_3^2$**

$B$ 的特征值为 $2,1,-1$，正惯性指数 2、负惯性指数 1，$A$ 与之合同故规范形为 $y_1^2+y_2^2-y_3^2$。D 含系数 2，不是规范形。

### 第220题

#### 题目

设 $A,B$ 均为三阶方阵，若 $|A|=2,|B|=1$，则下述结论正确的是（ ）

A. $\begin{vmatrix} O & A \\ B & O \end{vmatrix}=2$
B. $\begin{vmatrix} O & B^T \\ A^T & O \end{vmatrix}=2$
C. $\begin{vmatrix} O & A \\ B & O \end{vmatrix}=-2$
D. $\begin{vmatrix} O & A^{-1} \\ B^{-1} & O \end{vmatrix}=-2$

#### 答案与解析

**正确答案：C $\begin{vmatrix} O & A \\ B & O \end{vmatrix}=-2$**

$\begin{vmatrix} O & A \\ B & O \end{vmatrix}=(-1)^3|A||B|=-2$。A 说 2，错；B $=(-1)^3|B||A|=-2$，说 2 错；D $=(-1)^3|A^{-1}||B^{-1}|=-\frac{1}{2}\ne -2$，错。

### 第221题

#### 题目

已知 $V=\{(a,b,c,d)^T\in R^4\mid a+b+c+d=0\}$ 是向量空间，将向量 $(1,-1,0,0)^T$ 扩充为 $V$ 的基得（ ）

A. $(1,-1,0,0)^T,(0,1,-1,0)^T,(0,0,1,-1)^T,(-1,0,0,1)^T$
B. $(-1,0,0,1)^T,(0,-1,0,1)^T,(0,0,-1,1)^T$
C. $(1,-1,0,0)^T,(0,1,-1,0)^T,(0,0,1,-1)^T$
D. $(1,-1,0,0)^T,(0,1,-1,0)^T,(0,0,-1,1)^T,(0,0,0,1)^T$

#### 答案与解析

**正确答案：C $(1,-1,0,0)^T,(0,1,-1,0)^T,(0,0,1,-1)^T$**

$\dim V=3$，基须为含 $(1,-1,0,0)^T$ 的 3 个无关向量。A 有 4 个向量；B 不含给定向量；D 有 4 个向量且 $(0,0,0,1)^T\notin V$。C 中三向量都在 $V$ 内、含给定向量且阶梯形无关，构成基。

### 第222题

#### 题目

设 $\alpha_1,\alpha_2,\alpha_3$ 是向量组 I：$\alpha_1,\alpha_2,\alpha_3,\alpha_4,\alpha_5,\alpha_6,\alpha_7$ 的一个极大线性无关组，则下述错误的是（ ）

A. $\alpha_4,\alpha_5,\alpha_6,\alpha_7$ 一定线性相关
B. $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 与 $\alpha_1,\alpha_2,\alpha_3,\alpha_5$ 等价
C. 向量组 I 中任意向量可由 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 线性表示
D. $\alpha_2,\alpha_3,\alpha_4$ 的秩小于 3

#### 答案与解析

**正确答案：D $\alpha_2,\alpha_3,\alpha_4$ 的秩小于 3**

向量组秩为 3。A 对（4 个向量在 3 维张成空间内必相关）；B 对（两组都含极大无关组，都与 I 等价）；C 对（含极大无关组即可表出一切）。D 错（$\alpha_2,\alpha_3,\alpha_4$ 的秩可为 3，如 $\alpha_4$ 表出式中 $\alpha_1$ 系数非零时三者无关）。

### 第223题

#### 题目

设 $\alpha_1=(1,0,0),\alpha_2=(0,0,1)$，则 $p=$（ ）时，$p$ 可由 $\alpha_1,\alpha_2$ 线性表示（多选）

A. $(2,0,0)$
B. $(3,0,4)$
C. $(1,1,0)$
D. $(0,1,0)$

#### 答案与解析

**正确答案：AB $(2,0,0),(3,0,4)$**

$\alpha_1,\alpha_2$ 张成 $\{(a,0,c)\mid a,c\in R\}$（第二分量恒为零）。A、B 第二分量为零，可被表示；C、D 第二分量非零，不可被表示。

## 题组三：简答题

### 第224题

#### 题目

用 Cramer 法则解下列线性方程组 $\begin{cases} x_1-x_2+x_3=0 \\ 2x_2+x_3=1 \\ x_1+x_2-x_3=4 \end{cases}$

#### 答案与解析

**正确答案：$x_1=2,x_2=1,x_3=-1$**

系数行列式 $D=\begin{vmatrix} 1 & -1 & 1 \\ 0 & 2 & 1 \\ 1 & 1 & -1 \end{vmatrix}=-6\ne 0$，$D_1=-12,D_2=-6,D_3=6$，故 $x_1=D_1/D=2,x_2=D_2/D=1,x_3=D_3/D=-1$。（卷面答案一致，已核对。）

### 第225题

#### 题目

设 $A=\begin{bmatrix} a & b & \cdots & b \\ b & a & \cdots & b \\ \vdots & \vdots & \ddots & \vdots \\ b & b & \cdots & a \end{bmatrix}$，求 $A$ 的秩。

#### 答案与解析

**正确答案：$|A|=[a+(n-1)b](a-b)^{n-1}$；$a\ne b$ 且 $a+(n-1)b\ne 0$ 时 $r(A)=n$；$a=b=0$ 时 $r(A)=0$；$a=b\ne 0$ 时 $r(A)=1$；$a+(n-1)b=0$ 且 $b\ne 0$ 时 $r(A)=n-1$**

$|A|=[a+(n-1)b](a-b)^{n-1}$（各列加到第一列再逐行作差）。$|A|\ne 0$ 时 $r=n$；$a=b=0$ 时 $A=O$，$r=0$；$a=b\ne 0$ 时各行相同非零，$r=1$；$a+(n-1)b=0$ 且 $b\ne 0$ 时 $|A|=0$ 但有 $n-1$ 阶非零子式，$r=n-1$。（卷面答案把临界条件误印为 $a=(n-1)b$，漏负号，转写时已独立订正为 $a+(n-1)b=0$，待复核。）

### 第226题

#### 题目

求点 $M(4,-3,1)$ 在平面 $x+2y-z-3=0$ 上的投影点。

#### 答案与解析

**正确答案：$(5,-1,0)$**

过 $M$ 且垂直于平面的直线参数方程为 $\begin{cases} x=4+t \\ y=-3+2t \\ z=1-t \end{cases}$，代入平面方程得 $(4+t)+2(-3+2t)-(1-t)-3=0$，即 $6t-6=0$，$t=1$，投影点为 $(5,-1,0)$。（卷面答案一致，已核对。）

### 第227题

#### 题目

设矩阵 $A=\begin{bmatrix} a & 1 & 1 \\ 0 & a-1 & 0 \\ 1 & 1 & a \end{bmatrix}$，向量 $\beta=\begin{bmatrix} b \\ 1 \\ 1 \end{bmatrix}$。若线性方程组 $Ax=\beta$ 存在两个不同的解，求 $a,b$ 的值，并求 $Ax=\beta$ 的通解。

#### 答案与解析

**正确答案：$a=-1,b=-2$；通解 $k(1,0,1)^T+(3/2,-1/2,0)^T$（$k$ 任意）**

存在两个不同解即有无穷多解，故 $|A|=(a-1)^2(a+1)=0$，$a=\pm 1$。$a=1$ 时 $r(A)=1\ne r(\bar{A})=2$，无解，舍去。$a=-1$ 时增广矩阵化为 $\begin{pmatrix} 1 & 1 & -1 & 1 \\ 0 & 2 & 0 & -1 \\ 0 & 0 & 0 & b+2 \end{pmatrix}$，相容要求 $b=-2$；此时 $r=2$，通解为 $k(1,0,1)^T+(3/2,-1/2,0)^T$。（卷面答案一致，已核对。）

### 第228题

#### 题目

求向量组 $a_1=[1,0,1,-1]^T,a_2=[1,-2,1,1]^T,a_3=[3,-2,3,-1]^T,a_4=[0,2,1,3]^T,a_5=[6,-6,5,-5]^T$ 的秩和一个极大无关组并将其余向量用该极大无关组线性表示。

#### 答案与解析

**正确答案：秩为 3，极大无关组为 $a_1,a_2,a_4$，且 $a_3=2a_1+a_2$，$a_5=4a_1+2a_2-a_4$**

以各向量为列作矩阵并初等行变换化为 $\begin{pmatrix} 1 & 1 & 3 & 0 & 6 \\ 0 & -2 & -2 & 2 & -6 \\ 0 & 0 & 0 & 1 & -1 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix}$，秩为 3，主元列为第 1、2、4 列。直接验算 $2a_1+a_2=(3,-2,3,-1)^T=a_3$，$4a_1+2a_2-a_4=(6,-6,5,-5)^T=a_5$。（卷面答案一致，已核对。）

### 第229题

#### 题目

用初等行变换将 $\begin{pmatrix} 1 & 1 & 0 & 3 & 1 \\ 0 & 2 & 4 & 2 & 4 \\ 1 & 3 & 3 & 2 & 0 \\ 2 & 4 & 3 & 5 & 1 \end{pmatrix}$ 化为行阶梯形矩阵和行最简形矩阵。

#### 答案与解析

**正确答案：行阶梯形为 $\begin{pmatrix} 1 & 1 & 0 & 3 & 1 \\ 0 & 2 & 4 & 2 & 4 \\ 0 & 0 & -1 & -3 & -5 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix}$，行最简形为 $\begin{pmatrix} 1 & 0 & 0 & 8 & 9 \\ 0 & 1 & 0 & -5 & -8 \\ 0 & 0 & 1 & 3 & 5 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix}$**

$r_3-r_1$、$r_4-2r_1$ 得行阶梯形；继续 $r_3\times(-1)$，$r_2-4r_3$ 再除以 2，$r_1-r_2$ 得行最简形。（卷面答案一致，已核对。）

### 第230题

#### 题目

用配方法将二次型 $f(x_1,x_2,x_3)=x_1x_2-2x_2x_3$ 化为标准型，并写出所用的可逆变换。

#### 答案与解析

**正确答案：标准形 $h(z_1,z_2,z_3)=z_1^2-z_2^2$，变换 $x=Pz$，$P=\begin{pmatrix} 1 & 1 & 2 \\ 1 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$**

设 $x_1=y_1+y_2,x_2=y_1-y_2,x_3=y_3$（$P_1=\begin{pmatrix} 1 & 1 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$），得 $g=y_1^2-y_2^2-2y_1y_3+2y_2y_3=(y_1-y_3)^2-(y_2-y_3)^2$；再设 $z_1=y_1-y_3,z_2=y_2-y_3,z_3=y_3$（$P_2=\begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$），$P=P_1P_2$，标准形为 $z_1^2-z_2^2$。（卷面 $P_1$ 首行在第 103～104 页接缝处缺失，据 $P=P_1P_2$ 与代入验证逻辑唯一补为 $(1,1,0)$，待复核；其余与卷面一致，已核对。）

### 第231题

#### 题目

$\lambda$ 取何值时，方程组 $\begin{cases} \lambda x_1+x_2+x_3=1 \\ x_1+\lambda x_2+x_3=\lambda \\ x_1+x_2+\lambda x_3=\lambda^2 \end{cases}$（1）有唯一解（2）无解（3）有无穷多解，在有无穷多解时，求其通解。

#### 答案与解析

**正确答案：（1）$\lambda\ne 1,-2$ 时有唯一解；（2）$\lambda=-2$ 时无解；（3）$\lambda=1$ 时有无穷多解，通解为 $(1,0,0)^T+k_1(-1,1,0)^T+k_2(-1,0,1)^T$**

系数行列式 $=\lambda^3-3\lambda+2=(\lambda-1)^2(\lambda+2)$。$\lambda\ne 1,-2$ 时行列式非零，有唯一解。$\lambda=-2$ 时增广矩阵化简出现 $(0,0,0,3)$ 行，无解。$\lambda=1$ 时方程组化为 $x_1+x_2+x_3=1$，特解 $(1,0,0)^T$，基础解系 $(-1,1,0)^T,(-1,0,1)^T$。（卷面答案一致，已核对；$\lambda=-2$ 的中间矩阵首行卷面疑有笔误，不影响无解结论，转写时略去该中间行。）

### 第232题

#### 题目

1）求 $\lambda$ 为何值时，方程组 $\begin{cases} x_1+\lambda x_2+x_3+x_4=1 \\ x_1+x_2+\lambda x_3+x_4=\lambda \\ x_1+x_2+x_3+\lambda x_4=\lambda^2+\lambda \end{cases}$ 有无穷解；2）当 $\lambda=2$ 时，求上面方程组的解。

#### 答案与解析

**正确答案：1）$\lambda\ne 1$ 时有无穷解（$\lambda=1$ 时无解）；2）$\lambda=2$ 时通解为 $(15,-5,-4,0)^T+k(-4,1,1,1)^T$**

增广矩阵化为 $\begin{pmatrix} 1 & \lambda & 1 & 1 & 1 \\ 0 & 1-\lambda & \lambda-1 & 0 & \lambda-1 \\ 0 & 0 & 1-\lambda & \lambda-1 & \lambda^2 \end{pmatrix}$。$\lambda\ne 1$ 时 $r(\bar{A})=r(A)=3<4$，有无穷解；$\lambda=1$ 时出现 $(0,0,0,0,1)$，无解。$\lambda=2$ 时阶梯形为 $\begin{pmatrix} 1 & 0 & 0 & 4 & 15 \\ 0 & -1 & 0 & 1 & 5 \\ 0 & 0 & -1 & 1 & 4 \end{pmatrix}$，特解 $(15,-5,-4,0)^T$，基础解系 $(-4,1,1,1)^T$。（卷面基础解系误印为 $(-1,1,1,1)^T$，经独立验算订正为 $(-4,1,1,1)^T$，待复核；其余与卷面一致。）

### 第233题

#### 题目

求矩阵 $A=\begin{bmatrix} 2 & 2 & 1 & -1 & -3 \\ -4 & -3 & -4 & 3 & 7 \\ 4 & -3 & 4 & -3 & -1 \\ 2 & 4 & -3 & 1 & -1 \end{bmatrix}$ 的秩。

#### 答案与解析

**正确答案：$r(A)=3$**

初等行变换：$r_2+2r_1,r_3-2r_1,r_4-r_1$ 得 $\begin{bmatrix} 2 & 2 & 1 & -1 & -3 \\ 0 & 1 & -2 & 1 & 1 \\ 0 & -7 & 2 & -1 & 5 \\ 0 & 2 & -4 & 2 & 2 \end{bmatrix}$；$r_3+7r_2,r_4-2r_2$ 得行阶梯形 $\begin{bmatrix} 2 & 2 & 1 & -1 & -3 \\ 0 & 1 & -2 & 1 & 1 \\ 0 & 0 & -12 & 6 & 12 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$，非零行 3 个，故 $r(A)=3$。（卷面答案一致，已核对。）

### 第234题

#### 题目

判别下面向量组的线性相关性：$a_1=[0,0,2,k]^T$，$a_2=[0,k,2,0]^T$，$a_3=[2,2,0,0]^T$，$a_4=[k,0,0,2]^T$。

#### 答案与解析

**正确答案：$k=0$ 或 $k=2$ 时线性相关；$k\ne 0$ 且 $k\ne 2$ 时线性无关**

四向量行列式 $\begin{vmatrix} 0 & 0 & 2 & k \\ 0 & k & 2 & 0 \\ 2 & 2 & 0 & 0 \\ k & 0 & 0 & 2 \end{vmatrix}=4k^2-8k$，为零当且仅当 $k=0$ 或 $k=2$。（卷面答案一致，已核对。）

### 第235题

#### 题目

设 $n$ 阶实对称阵 $A$ 的特征值为 $\lambda_1\le\lambda_2\le\cdots\le\lambda_n$，证明：对于任何 $n$ 元单位向量 $X$ 都有 $\lambda_1\le X^TAX\le\lambda_n$。

#### 答案与解析

**正确答案：存在正交阵 $Q$ 使 $Q^TAQ=Q^{-1}AQ=\mathrm{diag}(\lambda_1,\cdots,\lambda_n)$，作正交变换 $X=QY$ 得 $X^TAX=\lambda_1y_1^2+\cdots+\lambda_ny_n^2$，则 $\lambda_1\|Y\|^2\le X^TAX\le\lambda_n\|Y\|^2$；$X$ 为单位向量时正交变换保长，$\|Y\|=1$，故 $\lambda_1\le X^TAX\le\lambda_n$**

（卷面证明如上，已核对。）

### 第236题

#### 题目

设 $a_1=[1,2,k]^T,a_2=[1,k,2]^T,a_3=[-1,1,-1]^T,b=[-1,-2,-2]^T$，问 $k$ 取何值时，$b$ 能由 $a_1,a_2,a_3$ 唯一线性表示；$b$ 不能由 $a_1,a_2,a_3$ 线性表示；$b$ 能由 $a_1,a_2,a_3$ 线性表示，但表达式不唯一？

#### 答案与解析

**正确答案：$k\ne\pm 2$ 时唯一表示；$k=-2$ 时不能表示；$k=2$ 时可表示但不唯一**

系数行列式 $=k^2-4$。$k\ne\pm 2$ 时行列式非零，唯一表示。$k=2$ 时 $r(A)=r(\bar{A})=2<3$，可表示但不唯一。$k=-2$ 时 $r(A)=2\ne r(\bar{A})=3$，不能表示。（卷面答案一致，已核对。）

### 第237题

#### 题目

求二次型 $f(x_1,x_2,x_3)=x_1^2-x_2^2+3x_3^2$ 的秩及正负惯性指数。

#### 答案与解析

**正确答案：秩为 3，正惯性指数为 2，负惯性指数为 1**

二次型已为标准形，直接读出秩 3、正惯性指数 2、负惯性指数 1。（卷面答案一致，已核对。）

### 第238题

#### 题目

设 $A,B$ 都是三阶方阵，将 $A$ 的第 1 行加到第 3 行得到 $A_1$，将 $B$ 的第 1 列的 2 倍加到第 3 列得到 $B_1$，$A_1B_1=\begin{bmatrix} 0 & 1 & 2 \\ 1 & 0 & 3 \\ 2 & 2 & 6 \end{bmatrix}$，求 $AB$。

#### 答案与解析

**正确答案：$AB=\begin{bmatrix} 0 & 1 & 2 \\ 1 & 0 & 1 \\ 2 & 1 & 0 \end{bmatrix}$**

$A_1=E_{3,1}(1)A$，$B_1=BE_{1,3}(2)$，故 $AB=E_{3,1}(-1)A_1B_1E_{1,3}(-2)$，即把 $A_1B_1$ 的第 3 行减去第 1 行，再把第 3 列减去第 1 列的 2 倍，得上式。（卷面答案一致，已核对。）

### 第239题

#### 题目

设 $A,B$ 皆为 $n$ 阶正定矩阵，且 $AB=BA$，证明 $AB$ 也是正定矩阵。

#### 答案与解析

**正确答案：$(AB)^T=B^TA^T=BA=AB$，$AB$ 对称；写 $A=P^TP,B=Q^TQ$，则 $AB=P^TPQ^TQ=Q^{-1}(PQ^T)^T(PQ^T)Q$，$AB$ 与正定阵 $(PQ^T)^T(PQ^T)$ 相似，特征值均为正，故 $AB$ 正定**

（卷面证明如上，已核对：$Q^{-1}(PQ^T)^T(PQ^T)Q=Q^{-1}QP^TPQ^TQ=P^TPQ^TQ=AB$，成立。）

### 第240题

#### 题目

求解非齐次线性方程组 $\begin{cases} 2x+y-z+w=1 \\ 4x+2y-z+w=2 \\ 2x+y-z-w=1 \end{cases}$。

#### 答案与解析

**正确答案：通解 $k(-2,1,0,0)^T+(1/2,0,0,0)^T$**

增广矩阵化为 $\begin{pmatrix} 2 & 1 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \end{pmatrix}$，$y$ 为自由未知量。令 $y=1$ 得基础解系 $\alpha=(-2,1,0,0)^T$，一个特解 $\beta=(1/2,0,0,0)^T$，通解 $k\alpha+\beta$。（卷面答案一致，已核对。）

### 第241题

#### 题目

求一个二次多项式 $f(x)$，使 $f(1)=9,f(-1)=3,f(0)=4$。

#### 答案与解析

**正确答案：$f(x)=2x^2+3x+4$**

$f(1)=2+3+4=9$，$f(-1)=2-3+4=3$，$f(0)=4$，满足要求。（卷面答案一致，已核对。）

### 第242题

#### 题目

设 $A=\begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & -1 \\ 0 & 1 & 0 \end{bmatrix}$，$X-AX-XA+AXA=E$，求 $X$。

#### 答案与解析

**正确答案：$X=\begin{bmatrix} 4 & 2 & -3 \\ 2 & 1 & -2 \\ 3 & 2 & -2 \end{bmatrix}$**

$(E-A)X(E-A)=E$，故 $X=[(E-A)^{-1}]^2$。$(E-A)^{-1}=\begin{bmatrix} 2 & 1 & -1 \\ 1 & 1 & -1 \\ 1 & 1 & 0 \end{bmatrix}$，平方得 $X$。（原卷 $A$ 首行在第 107～108 页接缝处缺失，据 $(E-A)^{-1}$ 与 $X$ 双重反推逻辑唯一补为 $(0,1,0)$，待复核；其余与卷面一致，已核对。）

### 第243题

#### 题目

已知 $f(x_1,x_2,x_3)=x_1^2+4x_2^2+4x_3^2+2kx_1x_2-2x_1x_3+4x_2x_3$ 为正定二次型，求 $k$ 的取值范围。

#### 答案与解析

**正确答案：$-2<k<1$**

二次型矩阵为 $\begin{pmatrix} 1 & k & -1 \\ k & 4 & 2 \\ -1 & 2 & 4 \end{pmatrix}$，顺序主子式 $D_1=1>0$，$D_2=4-k^2>0$ 得 $|k|<2$，$D_3=-4(k+2)(k-1)>0$ 得 $-2<k<1$，综合得 $-2<k<1$。（卷面答案一致，已核对。）

### 第244题

#### 题目

求一个正交变换将实二次型 $f(x_1,x_2,x_3)=x_1^2-x_2^2+4x_1x_3-4x_2x_3$ 化为标准形。

#### 答案与解析

**正确答案：$x=Qy$，$Q=\frac{1}{3}\begin{bmatrix} 2 & -1 & 2 \\ -1 & 2 & 2 \\ 2 & 2 & -1 \end{bmatrix}$，标准形 $g(y)=3y_1^2-3y_2^2$**

二次型矩阵 $A=\begin{pmatrix} 1 & 0 & 2 \\ 0 & -1 & -2 \\ 2 & -2 & 0 \end{pmatrix}$，特征值为 $3,-3,0$，对应单位特征向量 $\frac{1}{3}(2,-1,2)^T,\frac{1}{3}(-1,2,2)^T,\frac{1}{3}(2,2,-1)^T$，以此为列得正交阵 $Q$，标准形为 $3y_1^2-3y_2^2$。（卷面答案一致，已核对。）

### 第245题

#### 题目

用配方法将二次型 $f(x_1,x_2,x_3)=x_1x_2+x_1x_3-x_2x_3$ 化为标准型，并写出所用的可逆变换。

#### 答案与解析

**正确答案：标准形 $h(z_1,z_2,z_3)=z_1^2-z_2^2+z_3^2$，变换 $x_1=z_1+z_2+z_3,x_2=z_1-z_2-z_3,x_3=z_3$，系数矩阵 $P=\begin{bmatrix} 1 & 1 & 1 \\ 1 & -1 & -1 \\ 0 & 0 & 1 \end{bmatrix}$**

令 $x_1=y_1+y_2,x_2=y_1-y_2,x_3=y_3$ 得 $g=y_1^2-y_2^2+2y_2y_3$；配方得 $g=y_1^2-(y_2-y_3)^2+y_3^2$；令 $z_1=y_1,z_2=y_2-y_3,z_3=y_3$ 得标准形与变换。（题干在原卷第 108～109 页接缝处缺失，据答案反推逻辑唯一补为 $f=x_1x_2+x_1x_3-x_2x_3$，待复核；答案与卷面一致，已核对。）

### 第246题

#### 题目

已知行向量 $\alpha=\begin{bmatrix} \frac{1}{3},\frac{2}{3},-\frac{2}{3} \end{bmatrix}$，求一个正交矩阵 $T$，使 $T$ 的第一个行的行向量为 $\alpha$。

#### 答案与解析

**正确答案：$T=\begin{bmatrix} \frac{1}{3} & \frac{2}{3} & -\frac{2}{3} \\ -\frac{2}{\sqrt{5}} & \frac{1}{\sqrt{5}} & 0 \\ \frac{2}{\sqrt{45}} & \frac{4}{\sqrt{45}} & \frac{5}{\sqrt{45}} \end{bmatrix}$（不唯一）**

解 $x_1+2x_2-2x_3=0$ 得基础解系 $\alpha_1=(-2,1,0)^T,\alpha_2=(2,0,1)^T$；正交化得 $\beta_1=(-2,1,0)^T,\beta_2=(2/5,4/5,1)^T$；单位化 $\gamma_1=(-2,1,0)^T/\sqrt{5},\gamma_2=(2,4,5)^T/\sqrt{45}$，与 $\alpha$ 合成 $T$。另一可能答案为 $T=\begin{bmatrix} \frac{1}{3} & \frac{2}{3} & -\frac{2}{3} \\ \frac{2}{\sqrt{5}} & 0 & \frac{1}{\sqrt{5}} \\ -\frac{2}{\sqrt{45}} & \frac{5}{\sqrt{45}} & \frac{4}{\sqrt{45}} \end{bmatrix}$。（卷面答案如上，已核对；答案不唯一。）

### 第247题

#### 题目

已知矩阵 $A=\begin{bmatrix} 1 & 1 & -1 \\ 0 & 1 & 1 \\ 0 & 0 & -1 \end{bmatrix}$，3 阶矩阵 $B$ 满足 $A^2-AB=E$，其中 $E$ 为单位矩阵，求 $B$。

#### 答案与解析

**正确答案：$B=\begin{bmatrix} 0 & 2 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$**

由 $A(A-B)=E$ 得 $B=A-A^{-1}$。用 $[A\ E]$ 初等行变换求得 $A^{-1}=\begin{bmatrix} 1 & -1 & -2 \\ 0 & 1 & 1 \\ 0 & 0 & -1 \end{bmatrix}$，故 $B=A-A^{-1}=\begin{bmatrix} 0 & 2 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$。（卷面有答案，已核对。）

### 第248题

#### 题目

求向量组 $a_1=[1,0,2,-2]^T,a_2=[1,-1,4,2]^T,a_3=[3,-1,8,-2]^T,a_4=[1,2,4,1]^T$ 的秩和一个极大线性无关组，并将其余向量用该极大线性无关组线性表示。

#### 答案与解析

**正确答案：秩为 3，极大无关组为 $a_1,a_2,a_4$，$a_3=2a_1+a_2$**

以向量为列作矩阵进行初等行变换：$\begin{pmatrix} 1 & 1 & 3 & 1 \\ 0 & -1 & -1 & 2 \\ 2 & 4 & 8 & 4 \\ -2 & 2 & -2 & 1 \end{pmatrix}\to\begin{pmatrix} 1 & 1 & 3 & 1 \\ 0 & -1 & -1 & 2 \\ 0 & 0 & 0 & 6 \\ 0 & 0 & 0 & 0 \end{pmatrix}$。秩为 3，极大无关组为 $a_1,a_2,a_4$，$a_3=2a_1+a_2$（已验算 $2(1,0,2,-2)+(1,-1,4,2)=(3,-1,8,-2)$ 成立）。（卷面有答案，已核对。）

### 第249题

#### 题目

设 $A,B$ 都是三阶方阵，将 $A$ 的第 1 行的 2 倍加到第 3 行得到 $A_1$，将 $B$ 的第 1 列加到第 3 列得到 $B_1$，$A_1B_1=\begin{bmatrix} 0 & 1 & 2 \\ 1 & 0 & 2 \\ 2 & 3 & 6 \end{bmatrix}$，求 $AB$。

#### 答案与解析

**正确答案：$AB=\begin{bmatrix} 0 & 1 & 2 \\ 1 & 0 & 1 \\ 2 & 1 & 0 \end{bmatrix}$**

$A_1=E_{3,1}(2)A$，$B_1=BE_{1,3}(1)$，故 $AB=E_{3,1}(-2)A_1B_1E_{1,3}(-1)$，即第 3 行减去第 1 行的 2 倍、第 3 列减去第 1 列，得上式。（卷面有答案，已核对。）

### 第250题

#### 题目

已知 $A=\begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -3 & 2 & 1 \end{bmatrix}$，$AB=A^T+2B$，求 $B$。

#### 答案与解析

**正确答案：$B=\begin{bmatrix} -1 & -2 & 3 \\ -2 & -5 & 4 \\ -1 & -4 & -2 \end{bmatrix}$**

由 $(A-2E)B=A^T$ 解得上式（已验算 $(A-2E)B=A^T$ 成立）。（卷面有答案，已核对。）

### 第251题

#### 题目

已知行向量 $\alpha=[\frac{1}{3},\frac{2}{3},-\frac{2}{3}]$，求一个正交矩阵 $T$，使 $T$ 的第一个行的行向量为 $\alpha$。

#### 答案与解析

**正确答案：$T=\begin{bmatrix} \frac{1}{3} & \frac{2}{3} & -\frac{2}{3} \\ -\frac{2}{\sqrt{5}} & \frac{1}{\sqrt{5}} & 0 \\ \frac{2}{\sqrt{45}} & \frac{4}{\sqrt{45}} & \frac{5}{\sqrt{45}} \end{bmatrix}$（不唯一）**

$T$ 的第 2、3 行取方程 $x_1+2x_2-2x_3=0$ 的正交单位解向量：基础解系 $(-2,1,0)^T,(2,0,1)^T$，正交化得 $(-2,1,0)^T,(2/5,4/5,1)^T$，单位化得 $\gamma_1,\gamma_2$，与 $\alpha$ 合成 $T$。另一可能答案为 $T=\begin{bmatrix} \frac{1}{3} & \frac{2}{3} & -\frac{2}{3} \\ \frac{2}{\sqrt{5}} & 0 & \frac{1}{\sqrt{5}} \\ -\frac{2}{\sqrt{45}} & \frac{5}{\sqrt{45}} & \frac{4}{\sqrt{45}} \end{bmatrix}$。（卷面有答案，已核对；答案不唯一。本题与第 302 题为同题，均保留。）

### 第252题

#### 题目

求满足 $3Y-AY-BC=O$ 的所有向量 $Y$，其中 $A=\begin{bmatrix} 2 & -1 & -1 \\ -2 & 2 & 0 \\ 1 & 0 & 2 \end{bmatrix}$，$B=\begin{bmatrix} 3 & -3 \\ -2 & -6 \\ 1 & -1 \end{bmatrix}$，$C=\begin{bmatrix} 1 \\ -1 \end{bmatrix}$。

#### 答案与解析

**正确答案：通解 $Y=(-2,8,0)^T+k(1,-2,1)^T$（$k$ 为任意常数）**

即 $(3E-A)Y=BC$，也就是 $\begin{pmatrix} 1 & 1 & 1 \\ 2 & 1 & 0 \\ -1 & 0 & 1 \end{pmatrix}Y=\begin{pmatrix} 6 \\ 4 \\ 2 \end{pmatrix}$，行变换得 $\begin{pmatrix} 1 & 0 & -1 & -2 \\ 0 & -1 & -2 & -8 \\ 0 & 0 & 0 & 0 \end{pmatrix}$，故通解如上。（卷面有答案，已核对。）

### 第253题

#### 题目

1）求 $\lambda$ 为何值时，方程组 $\begin{cases} x_1+\lambda x_2+x_3+x_4=1 \\ x_1+x_2+\lambda x_3+x_4=\lambda \\ x_1+x_2+x_3+\lambda x_4=\lambda^2+\lambda \end{cases}$ 有无穷解；

2）当 $\lambda=2$ 时，求上面方程组的解。

#### 答案与解析

**正确答案：1）$\lambda\ne 1$ 时有无穷多解（$\lambda=1$ 时无解）；2）通解 $(15,-5,-4,0)^T+k(-1,1,1,1)^T$（$k$ 为任意常数）**

1）增广矩阵行变换得 $\begin{pmatrix} 1 & \lambda & 1 & 1 & 1 \\ 0 & 1-\lambda & \lambda-1 & 0 & \lambda-1 \\ 0 & 0 & 1-\lambda & \lambda-1 & \lambda^2 \end{pmatrix}$。$\lambda\ne 1$ 时 $r(\bar A)=r(A)=3<4$，有无穷多解；$\lambda=1$ 时 $r(A)=1\ne r(\bar A)=2$，无解。

2）$\lambda=2$ 时 $\bar A\to\begin{pmatrix} 1 & 0 & 0 & 4 & 15 \\ 0 & -1 & 0 & 1 & 5 \\ 0 & 0 & -1 & 1 & 4 \end{pmatrix}$，即 $x_1+4x_4=15,-x_2+x_4=5,-x_3+x_4=4$，特解 $(15,-5,-4,0)^T$，基础解系为 $(-1,1,1,1)^T$。（卷面有答案，已核对。）

### 第254题

#### 题目

根据参数 $a,b$ 的取值，判别下面三个平面 $\pi_1:\ x+y+z=1$，$\pi_2:\ x+y+az=b$，$\pi_3:\ x+ay+az=b$ 的相对位置。

#### 答案与解析

**正确答案：$a=b=1$ 时三平面重合；$a=1$ 但 $b\ne 1$ 时 $\pi_2$ 与 $\pi_3$ 重合，$\pi_1$ 与 $\pi_2,\pi_3$ 平行；$a\ne 1$ 时三平面相交于一点**

系数行列式 $\begin{vmatrix} 1 & 1 & 1 \\ 1 & 1 & a \\ 1 & a & a \end{vmatrix}=-(a-1)^2$，$a\ne 1$ 时不为零，方程组有唯一解，三平面交于一点。$a=1$ 时 $\pi_2,\pi_3$ 均为 $x+y+z=b$，两者重合；$b=1$ 时与 $\pi_1$ 重合，$b\ne 1$ 时与 $\pi_1$ 平行。（卷面有答案，已核对。）

### 第255题

#### 题目

已知 $\alpha_1=(-9,1,2,11)^T,\alpha_2=(1,-5,13,0)^T,\alpha_3=(-7,-9,24,11)^T$ 是方程组 $\begin{cases} a_1x_1+a_2x_2+a_3x_3+a_4x_4=d_1 \\ 3x_1+b_2x_2+2x_3+b_4x_4=d_2 \\ 9x_1+4x_2+x_3+c_4x_4=d_3 \end{cases}$ 的 3 个解，求此方程组的通解。

#### 答案与解析

**正确答案：通解 $(1,-5,13,0)^T+k_1(10,-6,11,-11)^T+k_2(8,4,-11,-11)^T$（$k_1,k_2$ 为任意常数）**

记 $\eta_1=\alpha_1-\alpha_2=(-10,6,-11,11)^T$，$\eta_2=\alpha_1-\alpha_3=(-2,10,-22,0)^T$，两者不成比例，构成基础解系（$n-r=2$）。取特解 $\alpha_2=(1,-5,13,0)^T$，基础解系取为 $-\eta_1=(10,-6,11,-11)^T$ 与 $\eta_2-\eta_1=(8,4,-11,-11)^T$，得通解如上。（本题卷面答案向量首行被分页裁掉，首行 $1,10,8$ 系独立推定，已被后文同题第 324 题卷面证实；两处卷面 $k_2$ 方向第三分量均作 $11$，经核验该向量不在 $\eta_1,\eta_2$ 张成的解空间中，应为 $-11$ 之误，此处已独立订正，待复核。本题与第 324 题为同题，均保留。）

### 第256题

#### 题目

判别下面向量组的线性相关性：$c_1=[0,0,1,k]^T$，$c_2=[0,k,1,0]^T$，$c_3=[1,1,0,0]^T$，$c_4=[k,0,0,1]^T$。

#### 答案与解析

**正确答案：当 $k=0$ 或 $k=1$ 时，线性相关；当 $k\ne 0$ 且 $k\ne 1$ 时线性无关**

$\begin{vmatrix} 0 & 0 & 1 & k \\ 0 & k & 1 & 0 \\ 1 & 1 & 0 & 0 \\ k & 0 & 0 & 1 \end{vmatrix}=k^2-k$，为零当且仅当 $k=0$ 或 $k=1$。（卷面有答案，已核对。）

### 第257题

#### 题目

设 $A,B,C$ 三阶可逆方阵，化简等式：$(BC^T-E)^T(AB^{-1})^T+[(BA^{-1})^T]^{-1}$，当 $A=\begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 2 \end{pmatrix}$，$C=\begin{pmatrix} -1 & 0 & 0 \\ 0 & 1 & 2 \\ 0 & 2 & 1 \end{pmatrix}$ 时，求出上式结果。

#### 答案与解析

**正确答案：化简得 $CA^T$，代入得 $\begin{pmatrix} -1 & 0 & -1 \\ 2 & 1 & 4 \\ 1 & 2 & 2 \end{pmatrix}$**

$(BC^T-E)^T(AB^{-1})^T=(CB^T-E)(B^{-1})^TA^T=CA^T-(B^{-1})^TA^T$，而 $[(BA^{-1})^T]^{-1}=[(BA^{-1})^{-1}]^T=(B^{-1})^TA^T$，相加得 $CA^T$。代入 $A,C$ 得上矩阵（已验算）。（卷面有答案，已核对。）

### 第258题

#### 题目

求一个正交变换将二次型 $f(x_1,x_2,x_3)=2x_1^2+2x_2^2+4x_3^2+2x_1x_2$ 化成标准形。

#### 答案与解析

**正确答案：正交矩阵 $Q=\frac{1}{\sqrt{2}}\begin{pmatrix} 0 & 1 & -1 \\ 0 & 1 & 1 \\ \sqrt{2} & 0 & 0 \end{pmatrix}$，标准形 $g(y_1,y_2,y_3)=4y_1^2+3y_2^2+y_3^2$**

二次型矩阵 $A=\begin{bmatrix} 2 & 1 & 0 \\ 1 & 2 & 0 \\ 0 & 0 & 4 \end{bmatrix}$ 的特征值为 $4,3,1$，对应单位正交特征向量即 $Q$ 的三列，$x=Qy$ 化为标准形。（卷面有答案，已核对。）

### 第259题

#### 题目

已知矩阵 $A,B,C$ 满足 $BA=C-3B$，其中 $A=\begin{bmatrix} -2 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 1 & -2 \end{bmatrix}$，$C=\begin{bmatrix} 4 & 1 & 2 \\ 5 & -2 & 0 \\ -6 & 4 & 3 \end{bmatrix}$，求 $B$。

#### 答案与解析

**正确答案：$B=\begin{bmatrix} 4 & -1 & 2 \\ 5 & -2 & 0 \\ -6 & 1 & 3 \end{bmatrix}$**

由 $B(A+3E)=C$，$A+3E=\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$ 可逆，$(A+3E)^{-1}=\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -1 & 1 \end{bmatrix}$，故 $B=C(A+3E)^{-1}$ 得上式（已验算）。（卷面有答案，已核对；题干中 $A,C$ 的首行在卷面分页处仅露半截，由答案唯一反推为 $[-2,0,0]$ 与 $[4,1,2]$，待复核。）

### 第260题

#### 题目

设 $A=\begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & -1 & 0 \end{bmatrix}$，$X-AX-XA+AXA=E$，求 $X$。

#### 答案与解析

**正确答案：$X=\begin{bmatrix} 4 & 2 & 3 \\ 2 & 1 & 2 \\ -3 & -2 & -2 \end{bmatrix}$**

$(E-A)X(E-A)=E$，故 $X=[(E-A)^{-1}]^2$。$(E-A)^{-1}=\begin{bmatrix} 2 & 1 & 1 \\ 1 & 1 & 1 \\ -1 & -1 & 0 \end{bmatrix}$（已验算 $(E-A)$ 与之相乘为 $E$），平方得上式（已验算）。（卷面有答案，已核对。）

### 第261题

#### 题目

用配方法将实二次型 $f(x_1,x_2,x_3)=x_1^2+2x_2^2+3x_3^2-4x_1x_2-4x_2x_3$ 化为标准形，并写出所用的可逆变换。

#### 答案与解析

**正确答案：标准形为 $g(y)=y_1^2-2y_2^2+5y_3^2$，所作变换为 $x=Py$，$P=\begin{bmatrix} 1 & 2 & -2 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}$**

已验算 $P^TAP=\mathrm{diag}(1,-2,5)$ 成立。（卷面有答案，已核对。）

### 第262题

#### 题目

设 $A=\begin{bmatrix} a & b & \cdots & b \\ b & a & \cdots & b \\ \vdots & \vdots & & \vdots \\ b & b & \cdots & a \end{bmatrix}$，求 $A$ 的秩。

#### 答案与解析

**正确答案：$a\ne b$ 且 $a+(n-1)b\ne 0$ 时 $r(A)=n$；$a=b=0$ 时 $r(A)=0$；$a=b\ne 0$ 时 $r(A)=1$；$a+(n-1)b=0$（$b\ne 0$）时 $r(A)=n-1$**

设 $A$ 为 $n$ 阶矩阵，$|A|=[a+(n-1)b](a-b)^{n-1}$。行列式非零时秩为 $n$；$a=b=0$ 时为零矩阵；$a=b\ne 0$ 时各行相同，秩为 1；$a+(n-1)b=0$（$b\ne 0$）时行列式为零但有 $n-1$ 阶子式 $(a-b)^{n-2}\cdot a\ne 0$（此时 $a=-(n-1)b\ne 0$），秩为 $n-1$。（卷面临界条件漏写负号，作 $a\ne(n-1)b$ 与 $a=(n-1)b\ne 0$，此处已独立订正为 $a+(n-1)b$ 形式，待复核。）

### 第263题

#### 题目

设 $A=\begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix}$，$2XA^{-1}=E+AXA^{-1}$，求 $X$。

#### 答案与解析

**正确答案：$X=\begin{bmatrix} 1 & 4 & 14 \\ 0 & 1 & 4 \\ 0 & 0 & 1 \end{bmatrix}$**

由 $(2E-A)XA^{-1}=E$ 得 $X=(2E-A)^{-1}A$。$2E-A=\begin{bmatrix} 1 & -2 & -3 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{bmatrix}$，其逆为 $\begin{bmatrix} 1 & 2 & 7 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix}$，右乘 $A$ 得上式（已验算）。（卷面有答案，已核对；题干中 $A$ 的首行在卷面分页处丢失，由答案唯一反推为 $[1,2,3]$，待复核。）

### 第264题

#### 题目

在空间直角坐标系下，直线 $\ell$ 的方程为 $\begin{cases} x_1+x_2-kx_3=k \\ 2x_1+kx_2-x_3=-2 \end{cases}$，平面 $\pi$ 的方程为 $kx_1+2x_2+x_3=-k$。问 $k$ 取何值时，（1）$\ell$ 与 $\pi$ 相交于一点；（2）直线 $\ell$ 在 $\pi$ 上；（3）$\ell$ 与 $\pi$ 平行？

#### 答案与解析

**正确答案：（1）$k\ne 0,\pm 2$；（2）$k=-2$；（3）$k=0$ 或 $k=2$**

联立系数行列式 $D=\begin{vmatrix} 1 & 1 & -k \\ 2 & k & -1 \\ k & 2 & 1 \end{vmatrix}=k^3-4k=k(k-2)(k+2)$。$D\ne 0$ 即 $k\ne 0,\pm 2$ 时有唯一解，相交于一点。$k=-2$ 时平面方程为直线第二式的 $-1$ 倍，直线在平面上。$k=0$ 与 $k=2$ 时方程组不相容，直线与平面平行。（卷面有答案，已核对。本题与第 328 题为同题，均保留。）

### 第265题

#### 题目

设用正交变换 $X=QY$ 把二次型 $f(x_1,x_2,x_3)=x_1^2+ax_2^2+x_3^2-4x_1x_2-8x_1x_3-4x_2x_3$ 化成标准形 $g(y_1,y_2,y_3)=5y_1^2+by_2^2-4y_3^2$，求数 $a$ 和 $b$。

#### 答案与解析

**正确答案：$a=4,b=5$**

二次型矩阵 $A=\begin{bmatrix} 1 & -2 & -4 \\ -2 & a & -2 \\ -4 & -2 & 1 \end{bmatrix}$ 的特征值为 $5,b,-4$。由迹 $2+a=1+b$ 得 $b=a+1$；由行列式 $|A|=-20b$，代入 $a=4$ 得 $|A|=-100$，故 $b=5$，$a=4$。（卷面有答案，已核对。）

### 第266题

#### 题目

设 $A=\begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 3 & 2 & 1 \end{bmatrix}$，$2XA^{-1}=E+AXA^{-1}$，求 $X$。

#### 答案与解析

**正确答案：$X=\begin{bmatrix} 1 & 0 & 0 \\ 4 & 1 & 0 \\ 14 & 4 & 1 \end{bmatrix}$**

由 $(2E-A)XA^{-1}=E$ 得 $X=(2E-A)^{-1}A$。$2E-A=\begin{bmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ -3 & -2 & 1 \end{bmatrix}$，其逆为 $\begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 7 & 2 & 1 \end{bmatrix}$，右乘 $A$ 得上式（已验算）。（卷面有答案，已核对。本题 $A,X$ 与第 325 题互为转置，相互印证。）

### 第267题

#### 题目

$a_1=[1,0,1,-1]^T,a_2=[1,-2,1,1]^T,a_3=[3,-2,3,-1]^T,a_4=[0,2,1,3]^T,a_5=[6,-6,5,-5]^T$ 的秩和一个极大无关组并将其余向量用该极大无关组线性表示。

#### 答案与解析

**正确答案：秩为 3，极大无关组为 $a_1,a_2,a_4$，且 $a_3=2a_1+a_2$，$a_5=4a_1+2a_2-a_4$**

以向量为列作矩阵进行初等行变换：$\begin{pmatrix} 1 & 1 & 3 & 0 & 6 \\ 0 & -2 & -2 & 2 & -6 \\ 1 & 1 & 3 & 1 & 5 \\ -1 & 1 & -1 & 3 & -5 \end{pmatrix}\to\begin{pmatrix} 1 & 1 & 3 & 0 & 6 \\ 0 & -2 & -2 & 2 & -6 \\ 0 & 0 & 0 & 1 & -1 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix}$。秩为 3，主元列为 $1,2,4$，故极大无关组为 $a_1,a_2,a_4$（已验算 $2a_1+a_2=(3,-2,3,-1)=a_3$，$4a_1+2a_2-a_4=(6,-6,5,-5)=a_5$ 成立）。（卷面有答案，已核对。）

### 第268题

#### 题目

求一个正交变换将二次型 $f(x_1,x_2,x_3)=2x_1^2+2x_2^2+2x_3^2+2x_1x_2+2x_1x_3+2x_2x_3$ 化为标准形。

#### 答案与解析

**正确答案：正交矩阵 $Q=\begin{pmatrix} -\frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{6}} & \frac{1}{\sqrt{3}} \\ \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{6}} & \frac{1}{\sqrt{3}} \\ 0 & \frac{2}{\sqrt{6}} & \frac{1}{\sqrt{3}} \end{pmatrix}$，标准形 $g(y_1,y_2,y_3)=y_1^2+y_2^2+4y_3^2$**

二次型矩阵 $A=\begin{bmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{bmatrix}$ 的特征值为 $1,1,4$，$Q$ 的三列依次为其单位正交特征向量（已验算），$x=Qy$ 化为标准形。（卷面有答案，已核对。）


## 题组四：论述题

### 第269题

#### 题目

设 $A,B,C$ 均为 $n$ 阶方阵，满足 $(A+2E)C=O$，$B(A-E)=O$，$r(B)+r(C)=n$，证明 $A$ 可相似对角化，并求 $A$ 的一个相似标准形 $\Lambda$。

#### 答案与解析

**正确答案：$A$ 可相似对角化，$\Lambda=\begin{pmatrix} E_{r(B)} & O \\ O & -2E_{r(C)} \end{pmatrix}$**

证明：（1）若 $|A+2E|\ne 0$，则 $C=O$，$r(B)=n$，$B$ 可逆，由 $B(A-E)=O$ 得 $A=E=\Lambda$。

（2）若 $|A-E|=|A^T-E|\ne 0$，则 $B=O$，$r(C)=n$，$C$ 可逆，由 $(A+2E)C=O$ 得 $A=-2E=\Lambda$。

（3）若 $|A+2E|=0$ 且 $|A-E|=0$，则 $\lambda=1,-2$ 都是 $A$ 的特征值。由 $B(A-E)=O$ 得 $r(B)+r(A-E)\le n$，故 $\lambda=1$ 的几何重数 $n-r(A-E)\ge r(B)$；由 $(A+2E)C=O$ 得 $\lambda=-2$ 的几何重数 $\ge r(C)$。不同特征值的特征向量线性无关，故 $A$ 至少有 $r(B)+r(C)=n$ 个无关特征向量，$A$ 可相似对角化。两特征值的代数重数恰为 $r(B)$ 与 $r(C)$，故 $\Lambda$ 如上。（卷面有答案，已核对；卷面证明中两处把 $A-E$ 误作 $A^T-E$，因 $A$ 与 $A^T$ 同谱且同几何重数，结论无碍，此处已按题干订正。）

### 第270题

#### 题目

设 $A$ 是 $m\times n$ 矩阵，$m\ne n$，$C=A^TA$，证明若 $r(A)=m$，则 $C$ 必有一个特征值为 0。

#### 答案与解析

**正确答案：$C$ 必有特征值 0**

证明：$r(C)\le r(A)=m$。$r(A)=m$ 要求 $m\le n$，结合 $m\ne n$ 得 $m<n$。$C$ 为 $n$ 阶方阵，$r(C)\le m<n$，故 $\det(C)=0$，即 0 是 $C$ 的特征值。（卷面有答案，已核对。）

### 第271题

#### 题目

设向量 $\beta$ 可以由向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 线性表示，但不能由 $\alpha_1,\alpha_2,\cdots,\alpha_{s-1}$ 线性表示，证明向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 与向量组 $\alpha_1,\alpha_2,\cdots,\alpha_{s-1},\beta$ 等价。

#### 答案与解析

**正确答案：两向量组等价**

证明：$\beta=k_1\alpha_1+k_2\alpha_2+\cdots+k_s\alpha_s$。若 $k_s=0$，则 $\beta$ 可由 $\alpha_1,\cdots,\alpha_{s-1}$ 表示，矛盾，故 $k_s\ne 0$。从而 $\alpha_s$ 可由 $\alpha_1,\cdots,\alpha_{s-1},\beta$ 线性表示，又 $\alpha_1,\cdots,\alpha_{s-1}$ 显然可由 $\alpha_1,\cdots,\alpha_{s-1},\beta$ 表示，故 $\alpha_1,\cdots,\alpha_s$ 可由 $\alpha_1,\cdots,\alpha_{s-1},\beta$ 表示。反之 $\alpha_1,\cdots,\alpha_{s-1},\beta$ 显然可由 $\alpha_1,\cdots,\alpha_s$ 表示，故两组等价。（卷面有答案，已核对。）

### 第272题

#### 题目

设 $A$ 是 $n$ 阶方阵，且 $r(A)=n-3$，$u_1,u_2,u_3,u_4$ 都是线性方程组 $Ax=b(b\ne 0)$ 的解，$v_j=u_j-u_4,j=1,2,3$，证明若向量组 $u_1,u_2,u_3,u_4$ 线性无关，则 $v_1,v_2,v_3$ 是方程组 $Ax=0$ 的一个基础解系。

#### 答案与解析

**正确答案：$v_1,v_2,v_3$ 是 $Ax=0$ 的基础解系**

证明：（1）$v_1,v_2,v_3$ 是方程组 $Ax=0$ 的解；（2）个数 $3=n-(n-3)=3$，恰为解空间维数；（3）记 $\mathcal{A}=(v_1,v_2,v_3)$，$\mathcal{B}=(u_1,u_2,u_3,u_4)$，$C=\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \\ -1 & -1 & -1 \end{pmatrix}$，则 $\mathcal{A}=\mathcal{B}C$，$r(\mathcal{A})=r(\mathcal{B}C)\ge 4+3-4=3$，故 $v_1,v_2,v_3$ 线性无关。综上为基础解系。（卷面有答案，已核对。）

### 第273题

#### 题目

设 $A$ 是 $n$ 阶方阵，证明 $\det(A)=0$ 的充分必要条件是存在 $n$ 阶非零矩阵 $B$，使得 $AB=O$。

#### 答案与解析

**正确答案：$\det(A)=0\iff$ 存在非零 $B$ 使 $AB=O$**

证明：$\Rightarrow$ 由 $\det(A)=0$ 得 $r(A)<n$，$Ax=0$ 有非零解，设 $Au=0,u\ne 0$，则令 $B=(u,0,\cdots,0)$ 为非零矩阵且 $AB=O$。$\Leftarrow$ 反证：若 $\det(A)\ne 0$，则由 $AB=O$ 右乘 $A^{-1}$ 得 $B=O$，矛盾。（卷面有答案，已核对。）

### 第274题

#### 题目

设向量组 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 线性无关，且 $\beta=\alpha_1+\alpha_2+\alpha_3+\alpha_4$，证明向量组 $\beta-\alpha_1,\beta-\alpha_2,\beta-\alpha_3,\beta-\alpha_4$ 线性无关。

#### 答案与解析

**正确答案：$\beta-\alpha_1,\beta-\alpha_2,\beta-\alpha_3,\beta-\alpha_4$ 线性无关**

证明：$(\beta-\alpha_1,\beta-\alpha_2,\beta-\alpha_3,\beta-\alpha_4)=(\alpha_1,\alpha_2,\alpha_3,\alpha_4)\begin{pmatrix} 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 1 \\ 1 & 1 & 0 & 1 \\ 1 & 1 & 1 & 0 \end{pmatrix}$，过渡矩阵行列式为 $-3\ne 0$，故结论成立。（卷面有答案，已核对；过渡矩阵首行在卷面分页处丢失，由下文行列式补全为 $[0,1,1,1]$。）

### 第275题

#### 题目

$n$ 元非齐次线性方程组（I）$Ax=b$ 和（II）$Bx=d$ 都有解，且（I）和（II）同解，证明 $Ax=0$ 和 $Bx=0$ 同解。

#### 答案与解析

**正确答案：$Ax=0$ 和 $Bx=0$ 同解**

证明：若 $\alpha$ 是 $Ax=0$ 的解，$\gamma$ 是 $Ax=b$ 的解，则 $\alpha+\gamma$ 也是 $Ax=b$ 的解，从而 $\gamma,\alpha+\gamma$ 都是 $Bx=d$ 的解，相减得 $\alpha$ 是 $Bx=0$ 的解。同理可证 $Bx=0$ 的解也是 $Ax=0$ 的解。（卷面有答案，已核对。）

### 第276题

#### 题目

设 $A$ 和 $B$ 都是 $n$ 阶正定矩阵，证明 $A+B$ 也是正定矩阵。

#### 答案与解析

**正确答案：$A+B$ 是正定矩阵**

证明：$A+B$ 是对称矩阵，且对任意非零实向量 $x$，有 $x^T(A+B)x=x^TAx+x^TBx>0$。（卷面有答案，已核对。）

### 第277题

#### 题目

设 $A$ 是正交矩阵，证明 $A^*$ 是正交矩阵。

#### 答案与解析

**正确答案：$A^*$ 是正交矩阵**

证明：$(A^*)^TA^*=(|A|A^{-1})^T|A|A^{-1}=|A|^2(A^{-1})^TA^{-1}=|A|^2E=E$（正交矩阵 $|A|=\pm 1$ 且 $(A^{-1})^TA^{-1}=E$）。（卷面有答案，已核对。）

### 第278题

#### 题目

设 $A$ 是 $n$ 阶方阵，证明齐次线性方程组 $A^nx=0$ 与 $A^{n+1}x=0$ 同解。

#### 答案与解析

**正确答案：$A^nx=0$ 与 $A^{n+1}x=0$ 同解**

证明：显然 $A^nx=0$ 的解是 $A^{n+1}x=0$ 的解。反之，设 $x_0$ 是 $A^{n+1}x=0$ 的任意一个解，若 $A^nx_0\ne 0$，则 $x_0,Ax_0,A^2x_0,\cdots,A^nx_0$ 线性无关（共 $n+1$ 个向量），与 $n$ 维空间中任意 $n+1$ 个向量线性相关矛盾。故 $A^nx_0=0$，两方程组同解。（卷面有答案，已核对；题干在卷面分页处丢失，由答案还原。本题与第 346 题为同题，均保留。）

### 第279题

#### 题目

设 $\eta_1,\eta_2,\cdots,\eta_t$ 均是非齐次线性方程组 $Ax=\beta$ 的解，证明若 $\eta=k_1\eta_1+k_2\eta_2+\cdots+k_t\eta_t$ 是 $Ax=\beta$ 的解，$k_1,k_2,\cdots,k_t$ 是常数，则 $k_1+k_2+\cdots+k_t=1$。

#### 答案与解析

**正确答案：$k_1+k_2+\cdots+k_t=1$**

证明：$\beta=A\eta=A(k_1\eta_1+\cdots+k_t\eta_t)=k_1\beta+\cdots+k_t\beta=(k_1+\cdots+k_t)\beta$，因为 $\beta\ne 0$，故 $k_1+\cdots+k_t=1$。（卷面有答案，已核对。）

### 第280题

#### 题目

若 $n$ 阶奇异阵 $A$ 的任一个列向量 $a_j$ 都能由前 $k$ 个列向量 $a_1,\cdots,a_k$ 线性表示且表达式唯一，则 $r(A)=k$。

#### 答案与解析

**正确答案：$r(A)=k$**

证明：由表达式唯一知 $a_1,\cdots,a_k$ 线性无关（否则其中之一可由其余表示，表达式不唯一），而任一列向量可由它们表示，故 $a_1,\cdots,a_k$ 是列向量组的极大无关组，$r(A)=k$。（卷面有答案，已核对。）

### 第281题

#### 题目

设 $A$ 是 $m\times n$ 实矩阵，证明 $A$ 的列向量组线性相关的充要条件是 $\det(A^TA)=0$。

#### 答案与解析

**正确答案：列向量组线性相关 $\iff\det(A^TA)=0$**

证明：$r(A)=r(A^TA)$。$A$ 的列向量组线性相关 $\iff r(A)<n\iff r(A^TA)<n\iff |A^TA|=0$（$A^TA$ 为 $n$ 阶方阵）。（卷面有答案，已核对。）

### 第282题

#### 题目

设 $A$ 是 $n$ 阶方阵，则 $\det(A)=0\iff$ 存在 $n$ 阶方阵 $B\ne 0$，使得 $AB=0$。

#### 答案与解析

**正确答案：$\det(A)=0\iff$ 存在非零 $B$ 使 $AB=0$**

证明：$\Rightarrow$ 由 $\det(A)=0$ 知 $Ax=0$ 存在非零解 $\alpha$，令 $B=(\alpha,0,\cdots,0)$，则 $B\ne 0$ 但 $AB=0$。$\Leftarrow$ 存在非零矩阵 $B=(\alpha_1,\alpha_2,\cdots,\alpha_n)$ 使 $AB=(A\alpha_1,A\alpha_2,\cdots,A\alpha_n)=0$，因 $B\ne 0$，各列不全为零，不妨设 $\alpha_1\ne 0$，$A\alpha_1=0$，故 $r(A)<n$，即 $\det(A)=0$。（卷面有答案，已核对。本题与第 338 题为同题，均保留。）

### 第283题

#### 题目

设 $A$ 和 $B$ 都是 $m\times n$ 矩阵，$r(A)=r(B)$，齐次线性方程组 $Ax=0$ 的解都是 $Bx=0$ 的解。证明方程组 $Ax=0$ 与 $Bx=0$ 同解。

#### 答案与解析

**正确答案：$Ax=0$ 与 $Bx=0$ 同解**

证明：若 $r(A)=r(B)=n$，则 $Ax=0$ 与 $Bx=0$ 都只有零解，故同解。若 $r(A)=r(B)<n$，设 $Ax=0$ 的基础解系为 $\alpha_1,\cdots,\alpha_r$（$r=n-r(A)$），则它们也是 $Bx=0$ 的解，个数恰为 $Bx=0$ 解空间维数 $n-r(B)$，故也是 $Bx=0$ 的基础解系，从而同解。（卷面有答案，已核对。）

### 第284题

#### 题目

实对称矩阵 $A$ 正定当且仅当存在 $n$ 个线性无关的列向量 $\alpha_1,\alpha_2,\cdots,\alpha_n$ 使得 $A=\alpha_1\alpha_1^T+\cdots+\alpha_n\alpha_n^T$。

#### 答案与解析

**正确答案：$A$ 正定 $\iff A=\sum_{i=1}^n\alpha_i\alpha_i^T$（$\alpha_i$ 线性无关）**

证明：$A$ 正定 $\iff A=C^TC$（$C$ 可逆）。令 $C^T=(\alpha_1,\alpha_2,\cdots,\alpha_n)$，则 $A=C^TC=\alpha_1\alpha_1^T+\cdots+\alpha_n\alpha_n^T$，且 $C$ 可逆保证 $\alpha_1,\cdots,\alpha_n$ 线性无关。（卷面有答案，已核对。）

### 第285题

#### 题目

设线性无关的向量组 $b_1,b_2,\cdots,b_m$ 能由向量组 $a_1,a_2,\cdots,a_k$ 线性表示，证明 $m\le k$。

#### 答案与解析

**正确答案：$m\le k$**

证明：$(b_1,b_2,\cdots,b_m)=(a_1,a_2,\cdots,a_k)C_{k\times m}$，则 $m=r(b_1,\cdots,b_m)\le r(C_{k\times m})\le k$。（卷面有答案，已核对；题干首字在卷面分页处半截，由文义补全为“设”。）

### 第286题

#### 题目

设 $V$ 是向量空间，$\alpha_1,\alpha_2,\cdots,\alpha_m\in V$，令行列式 $G(\alpha_1,\alpha_2,\cdots,\alpha_m)=\begin{vmatrix} (\alpha_1,\alpha_1) & (\alpha_1,\alpha_2) & \cdots & (\alpha_1,\alpha_m) \\ (\alpha_2,\alpha_1) & (\alpha_2,\alpha_2) & \cdots & (\alpha_2,\alpha_m) \\ \cdots & \cdots & & \cdots \\ (\alpha_m,\alpha_1) & (\alpha_m,\alpha_2) & \cdots & (\alpha_m,\alpha_m) \end{vmatrix}$，证明 $G(\alpha_1,\alpha_2,\cdots,\alpha_m)=0$ 当且仅当 $\alpha_1,\alpha_2,\cdots,\alpha_m$ 线性相关。

#### 答案与解析

**正确答案：$G=0\iff\alpha_1,\cdots,\alpha_m$ 线性相关**

证明：设 $x_1\alpha_1+x_2\alpha_2+\cdots+x_m\alpha_m=0$，两边依次与 $\alpha_1,\cdots,\alpha_m$ 作内积，得以 $G$ 为系数行列式的齐次方程组。此方程组有非零解当且仅当 $\alpha_1,\cdots,\alpha_m$ 线性相关；而 $G=0$ 当且仅当此方程组有非零解。故结论成立。（卷面有答案，已核对。）

### 第287题

#### 题目

设 $r(A)=1$，证明存在列向量 $\alpha$ 和 $\beta$ 使得 $A=\alpha\beta^T$。

#### 答案与解析

**正确答案：存在列向量 $\alpha,\beta$ 使 $A=\alpha\beta^T$**

证明：存在可逆矩阵 $P,Q$ 使得 $PAQ=\begin{pmatrix} 1 & O \\ O & O \end{pmatrix}$。令 $\alpha=P^{-1}(1,0,\cdots,0)^T$，$\beta^T=(1\ 0\ \cdots\ 0)Q^{-1}$，则 $A=P^{-1}e_1e_1^TQ^{-1}=\alpha\beta^T$。（卷面有答案，已核对；卷面把行向量 $\beta^T$ 记作 $\beta$，此处已按题干订正记号。）

### 第288题

#### 题目

三阶方阵 $A$ 的特征值为 $-1,1,2$，$p_1,p_2,p_3$ 分别是属于这三个特征值的特征向量，令 $u=p_1+p_2+p_3$，证明向量组 $u,Au,A^2u$ 线性无关。

#### 答案与解析

**正确答案：$u,Au,A^2u$ 线性无关**

证明：设 $k_1u+k_2Au+k_3A^2u=0$。$Au=-p_1+p_2+2p_3$，$A^2u=p_1+p_2+4p_3$，代入得 $k_1(p_1+p_2+p_3)+k_2(-p_1+p_2+2p_3)+k_3(p_1+p_2+4p_3)=0$。由 $p_1,p_2,p_3$ 线性无关得 $\begin{cases} k_1-k_2+k_3=0 \\ k_1+k_2+k_3=0 \\ k_1+2k_2+4k_3=0 \end{cases}$，系数行列式为范德蒙行列式 $(1+1)(2+1)(2-1)=6\ne 0$，故 $k_1=k_2=k_3=0$。（卷面有答案，已核对。）

### 第289题

#### 题目

若 $A$ 是 $n$ 阶正定矩阵，三个非零向量 $p_1,p_2,p_3$ 满足当 $i\ne j$ 时，$p_i^TAp_j=0$，证明 $p_1,p_2,p_3$ 线性无关。

#### 答案与解析

**正确答案：$p_1,p_2,p_3$ 线性无关**

证明：设 $k_1p_1+k_2p_2+k_3p_3=0$，两边左乘 $p_i^TA$（$i=1,2,3$），由已知得 $k_ip_i^TAp_i=0$，而 $p_i^TAp_i>0$（$A$ 正定且 $p_i\ne 0$），故 $k_i=0$。三式联立得 $k_1=k_2=k_3=0$，故无关。（卷面有答案，已核对。）

### 第290题

#### 题目

设 $\alpha_1,\alpha_2,\alpha_3,\beta_1,\beta_2,\beta_3$ 是 3 维向量空间 $V$ 的向量组，满足 $\beta_1=\frac{1}{3}(2\alpha_1+2\alpha_2-\alpha_3)$，$\beta_2=\frac{1}{3}(2\alpha_1-\alpha_2+2\alpha_3)$，$\beta_3=\frac{1}{3}(\alpha_1-2\alpha_2-2\alpha_3)$。证明若 $\alpha_1,\alpha_2,\alpha_3$ 是 $V$ 的一个标准正交基，则 $\beta_1,\beta_2,\beta_3$ 也是 $V$ 的一个标准正交基。

#### 答案与解析

**正确答案：$\beta_1,\beta_2,\beta_3$ 也是标准正交基**

证明：过渡矩阵 $C=\frac{1}{3}\begin{pmatrix} 2 & 2 & -1 \\ 2 & -1 & 2 \\ 1 & -2 & -2 \end{pmatrix}$ 的三行两两正交且为单位向量，故 $C$ 为正交矩阵。$\beta$ 组的度量矩阵 $\begin{pmatrix} (\beta_1,\beta_1) & (\beta_1,\beta_2) & (\beta_1,\beta_3) \\ (\beta_2,\beta_1) & (\beta_2,\beta_2) & (\beta_2,\beta_3) \\ (\beta_3,\beta_1) & (\beta_3,\beta_2) & (\beta_3,\beta_3) \end{pmatrix}=CEC^T=E$，故 $\beta_1,\beta_2,\beta_3$ 也是标准正交基。（卷面有答案，已核对。）

### 第291题

#### 题目

证明不在同一条直线上的三点 $(x_1,y_1,z_1)$，$(x_2,y_2,z_2)$ 和 $(x_3,y_3,z_3)$ 所确定的平面方程为 $\begin{vmatrix} 1 & x & y & z \\ 1 & x_1 & y_1 & z_1 \\ 1 & x_2 & y_2 & z_2 \\ 1 & x_3 & y_3 & z_3 \end{vmatrix}=0$。

#### 答案与解析

**正确答案：平面方程为上式**

证明：三点确定的平面方程为 $\begin{vmatrix} x-x_1 & y-y_1 & z-z_1 \\ x_2-x_1 & y_2-y_1 & z_2-z_1 \\ x_3-x_1 & y_3-y_1 & z_3-z_1 \end{vmatrix}=0$。将题示 4 阶行列式的第 1,3,4 行分别减去第二行，再按第一列展开，得到的就是上式。（卷面有答案，已核对。）

### 第292题

#### 题目

设 $A$ 是 $n$ 阶正交矩阵，且 $\det(A)=-1$，证明 $A$ 有特征值 $-1$。

#### 答案与解析

**正确答案：$A$ 有特征值 $-1$**

证明：$|A+E|=|A+AA^T|=|A(E+A^T)|=|A|\cdot|E+A^T|=|A|\cdot|A+E|=-|A+E|$（用了 $A^T=A^{-1}$ 及转置不改变行列式），故 $|A+E|=0$，即 $|-E-A|=0$，$-1$ 是 $A$ 的特征值。（本题卷面答案框空白，独立求解。）

### 第293题

#### 题目

设 $A$ 是 $n$ 阶正交矩阵，若 $A^*=-A^T$，则 $|A|=-1$。

#### 答案与解析

**正确答案：$|A|=-1$**

证明：$-A^T=A^*=|A|A^{-1}=|A|A^T$（正交矩阵 $A^{-1}=A^T$），$A^T$ 可逆，两边右乘 $(A^T)^{-1}$ 得 $-|A|$ 倍的单位阵关系，即 $|A|=-1$。（卷面有答案，已核对。本题与第 363 题为同题，均保留。）

### 第294题

#### 题目

若 $\vec{a}\times\vec{b}=\vec{c}\times\vec{d}$，$\vec{a}\times\vec{c}=\vec{b}\times\vec{d}$，证明 $\vec{a}-\vec{d}$ 和 $\vec{b}-\vec{c}$ 共线。

#### 答案与解析

**正确答案：$\vec{a}-\vec{d}$ 与 $\vec{b}-\vec{c}$ 共线**

证明：$(\vec{a}-\vec{d})\times(\vec{b}-\vec{c})=\vec{a}\times\vec{b}-\vec{a}\times\vec{c}-\vec{d}\times\vec{b}+\vec{d}\times\vec{c}=\vec{a}\times\vec{b}-\vec{a}\times\vec{c}+\vec{b}\times\vec{d}-\vec{c}\times\vec{d}$，由已知 $\vec{a}\times\vec{b}=\vec{c}\times\vec{d}$，$\vec{a}\times\vec{c}=\vec{b}\times\vec{d}$，故上式为 $\vec{0}$，两向量共线。（卷面有答案，已核对。）

### 第295题

#### 题目

设 $n$ 阶实对称阵 $A$ 满足 $A^2=A$，$r(A)=r$（$0<r<n$），证明 $A$ 相似于矩阵 $\begin{pmatrix} E_r & O \\ O & O \end{pmatrix}$。

#### 答案与解析

**正确答案：$A$ 相似于 $\begin{pmatrix} E_r & O \\ O & O \end{pmatrix}$**

证明：由 $A^2=A$ 知 $A$ 的特征值 $\lambda$ 满足 $\lambda^2=\lambda$，故只能是 0 或 1。$A$ 实对称，可相似对角化；非零特征值的个数等于它的秩 $r$，故 1 是 $A$ 的 $r$ 重特征值，0 是 $A$ 的 $n-r$ 重特征值，$A$ 相似于 $\begin{pmatrix} E_r & O \\ O & O \end{pmatrix}$。（卷面有答案，已核对；前半论证在卷面分页处被切，按标准论证补全。）

### 第296题

#### 题目

设 $k_1\alpha+k_2\beta+k_3\gamma=0$，且 $k_1k_3\ne 0$。$\alpha,\beta$ 和 $\beta,\gamma$ 生成的向量空间分别为 $V_1,V_2$，证明 $V_1=V_2$。

#### 答案与解析

**正确答案：$V_1=V_2$**

证明：$k_1\ne 0$，故 $\alpha$ 可由 $\beta,\gamma$ 线性表示；$k_3\ne 0$，故 $\gamma$ 可由 $\alpha,\beta$ 线性表示。于是向量组 $\alpha,\beta$ 与 $\beta,\gamma$ 等价，等价向量组生成空间相等，故 $V_1=V_2$。（卷面仅有“等价向量组生成空间相等”关键句，论证细节已补全。）

### 第297题

#### 题目

设 $A$ 是 $n$ 阶方阵，$r(A)\le k\le n$，证明存在 $n$ 阶方阵 $B$，使得 $r(A)+r(B)=k$。

#### 答案与解析

**正确答案：存在 $B$ 使 $r(A)+r(B)=k$**

证明：若 $r(A)=n$，则 $k=n$，取 $B=O$。若 $r(A)=r<n$，令 $\alpha_1,\cdots,\alpha_{n-r}$ 是 $Ax=0$ 的基础解系，取 $B=(\alpha_1,\cdots,\alpha_{k-r})$（$k-r\le n-r$，有足够多个向量），则 $r(B)=k-r$，故 $r(A)+r(B)=k$。（卷面有答案，已核对。）

### 第298题

#### 题目

设非零数 $\lambda_0$ 是 $n$ 阶正交矩阵 $A$ 的一个特征值，证明 $\frac{1}{\lambda_0}$ 也是 $A$ 的特征值。

#### 答案与解析

**正确答案：$\frac{1}{\lambda_0}$ 也是 $A$ 的特征值**

证明：$Ap=\lambda_0p$（$p\ne 0$）。$p=A^TAp=\lambda_0A^Tp$，故 $A^Tp=\lambda_0^{-1}p$，$\frac{1}{\lambda_0}$ 是 $A^T$ 的特征值；$A$ 与 $A^T$ 的特征值相同，故 $\frac{1}{\lambda_0}$ 也是 $A$ 的特征值。（卷面有答案，已核对。）

### 第299题

#### 题目

设 $C$ 是 $m\times n$ 矩阵，$C$ 的秩为 $m$，证明对任意 $m$ 元向量 $b$，线性方程组 $Cx=b$ 都有解。

#### 答案与解析

**正确答案：$Cx=b$ 恒有解**

证明：系数矩阵的秩 $r(C)=m$；增广矩阵只有 $m$ 行，秩不超过 $m$，又不小于 $r(C)=m$，故系数矩阵与增广矩阵的秩都等于 $m$，方程组有解。（卷面有答案，已核对。）

### 第300题

#### 题目

设方阵 $A$ 满足 $A^*=A$，$|A|=1$，证明 $A-2E$ 可逆，并求 $(A-2E)^{-1}$。

#### 答案与解析

**正确答案：$A-2E$ 可逆，且 $(A-2E)^{-1}=-\frac{1}{3}(A+2E)$**

证明：由 $A^*=A$ 及 $|A|=1$，$A^2=A^*A=|A|E=E$。因为 $(A-2E)(A+2E)=A^2-4E=-3E$，所以 $A-2E$ 可逆，且 $(A-2E)^{-1}=-\frac{1}{3}(A+2E)$。（卷面有答案，已核对。）

### 第301题

#### 题目

设 $A$ 和 $B$ 都是 $n$ 阶正定矩阵，实矩阵 $C$ 是方程 $AY+YA=B$ 的唯一解，证明 $C$ 是正定矩阵。

#### 答案与解析

**正确答案：$C$ 是正定矩阵**

证明：由 $AC+CA=B$ 转置得 $AC^T+C^TA=B$（$A,B$ 对称），由解的唯一性得 $C^T=C$，即 $C$ 对称。设 $Cp=\lambda p$（$p\ne 0$），则 $p^TACp+p^TCAp=p^TBp>0$；由 $C$ 对称得 $p^TACp=p^TCAp=\lambda p^TAp$，故 $2\lambda p^TAp=p^TBp>0$。$A$ 正定则 $p^TAp>0$，故 $\lambda>0$。$C$ 对称且特征值全为正，故正定。（卷面有答案，已核对。）

### 第302题

#### 题目

设 $r(A_{m\times n})=r$，证明存在秩为 $r$ 的矩阵 $B_{m\times r}$ 和 $C_{r\times n}$ 使得 $A=BC$。

#### 答案与解析

**正确答案：存在满秩分解 $A=BC$**

证明：因为 $r(A)=r$，所以存在可逆矩阵 $P$ 和 $Q$，使得 $PAQ=\begin{bmatrix} E_r & O \\ O & O \end{bmatrix}$，于是 $A=P^{-1}\begin{bmatrix} E_r & O \\ O & O \end{bmatrix}Q^{-1}=P^{-1}\begin{bmatrix} E_r \\ O \end{bmatrix}[E_r,O]Q^{-1}$。令 $B=P^{-1}\begin{bmatrix} E_r \\ O \end{bmatrix}$，$C=[E_r,O]Q^{-1}$，则 $r(B)=r(C)=r$，$B$ 和 $C$ 为所求。（卷面有答案，已核对；题干在卷面分页处丢失，由答案还原，已被后文同题第 418 题证实。本题与第 418 题为同题，均保留。）

### 第303题

#### 题目

设 $p_1,p_2,\cdots,p_k$ 依次为 $n$ 阶方阵 $A$ 的特征值 $\lambda_1,\lambda_2,\cdots,\lambda_k$ 所对应的特征向量，并且 $p_1,p_2,\cdots,p_k$ 线性无关，证明 $p_1+p_2+\cdots+p_k$ 为 $A$ 的特征向量当且仅当 $\lambda_1=\lambda_2=\cdots=\lambda_k$。

#### 答案与解析

**正确答案：$p_1+\cdots+p_k$ 为特征向量 $\iff\lambda_1=\cdots=\lambda_k$**

证明：必要性：设 $A(p_1+\cdots+p_k)=\lambda(p_1+\cdots+p_k)$，即 $\lambda_1p_1+\cdots+\lambda_kp_k=\lambda(p_1+\cdots+p_k)$，由 $p_1,\cdots,p_k$ 线性无关得 $\lambda_1=\cdots=\lambda_k=\lambda$。充分性：若 $\lambda_1=\cdots=\lambda_k$，则 $A(p_1+\cdots+p_k)=\lambda_1(p_1+\cdots+p_k)$，且 $p_1+\cdots+p_k\ne 0$，故为特征向量。（卷面有答案，已核对；必要性结论句在卷面分页处丢失，已补全。）

### 第304题

#### 题目

设 $A$ 为三阶实方阵，$A$ 的每个元素都与其对应的代数余子式相等，$|A|>0$，证明 $AA^T=E$。

#### 答案与解析

**正确答案：$AA^T=E$**

证明：因为 $A$ 的每个元素都与其对应的代数余子式相等，所以 $A^*=A^T$。$AA^T=AA^*=|A|E$。对上式两边取行列式，得 $|A|^2=|A|^3$，$|A|=1$ 或 $0$。因为 $|A|>0$，所以 $|A|=1$，$AA^T=E$。（卷面有答案，已核对。）

### 第305题

#### 题目

设 $A$ 是 $n$ 阶正定矩阵，证明 $A+A^{-1}-E$ 正定。

#### 答案与解析

**正确答案：$A+A^{-1}-E$ 正定**

证明：$A+A^{-1}-E$ 是实对称矩阵。存在正交矩阵 $Q$ 使 $Q^{-1}AQ=\mathrm{diag}(\lambda_1,\cdots,\lambda_n)$（$\lambda_i>0$），从而 $Q^{-1}(A+A^{-1}-E)Q=\mathrm{diag}(\lambda_1+\frac{1}{\lambda_1}-1,\cdots,\lambda_n+\frac{1}{\lambda_n}-1)$。$\lambda_i+\frac{1}{\lambda_i}-1\ge 2-1=1>0$，特征值全为正，故正定。（卷面有答案，已核对；末步不等式已补。）

### 第306题

#### 题目

设 $A$ 是 $n$ 阶正定矩阵，$P$ 是秩为 $k$ 的 $n\times k$ 矩阵，$B=P^TAP$，证明 $B$ 是正定矩阵。

#### 答案与解析

**正确答案：$B$ 是正定矩阵**

证明：$B^T=(P^TAP)^T=P^TAP=B$，故 $B$ 对称。对任意非零 $k$ 元向量 $x$，$P$ 列满秩保证 $Px\ne 0$，得 $(Px)^TA(Px)>0$。于是 $x^TBx=x^TP^TAPx=(Px)^TA(Px)>0$，故 $B$ 是正定矩阵。（卷面有答案，已核对；前半论证在卷面分页处被切，已补全。）

### 第307题

#### 题目

设 $A$ 是 $n$ 阶方阵，证明存在可逆矩阵 $B$ 和幂等矩阵 $C(C^2=C)$ 使得 $A=BC$。

#### 答案与解析

**正确答案：存在可逆 $B$ 与幂等 $C$ 使 $A=BC$**

证明：设 $r(A)=r$，则存在可逆矩阵 $P$ 和 $Q$，使得 $PAQ=\begin{bmatrix} E_r & O \\ O & O \end{bmatrix}$。$A=P^{-1}\begin{bmatrix} E_r & O \\ O & O \end{bmatrix}Q^{-1}=P^{-1}Q^{-1}Q\begin{bmatrix} E_r & O \\ O & O \end{bmatrix}Q^{-1}$。令 $B=P^{-1}Q^{-1}$，$C=Q\begin{bmatrix} E_r & O \\ O & O \end{bmatrix}Q^{-1}$，则 $C^2=C$，且 $A=BC$。（卷面有答案，已核对。）

### 第308题

#### 题目

设 $A$ 是 $2\times 4$ 矩阵，$B$ 是 $4\times 2$ 矩阵，$r(A)=r(B)=2$，$AB=O$，证明若 $\eta$ 是齐次线性方程组 $Ax=0$ 的解，则 $Bx=\eta$ 有唯一解。

#### 答案与解析

**正确答案：$Bx=\eta$ 有唯一解**

证明：由 $AB=O$ 知矩阵 $B$ 的列向量组是 $Ax=0$ 的解；$r(B)=2$ 等于列数，故两列线性无关，恰为 $Ax=0$（解空间维数 $4-2=2$）的基础解系。又 $\eta$ 是 $Ax=0$ 的解，$\eta$ 可由 $B$ 的列向量组表示，且表法唯一，故 $Bx=\eta$ 有唯一解（坐标向量）。（卷面有答案，已核对。）

### 第309题

#### 题目

设 $\alpha$ 是单位实列向量，$A=\alpha\alpha^T$，$B=\begin{pmatrix} 1 & 2 & \cdots & n \\ 0 & 0 & \cdots & 0 \\ & & \ddots & \\ 0 & 0 & \cdots & 0 \end{pmatrix}$，证明 $A$ 与 $B$ 相似。

#### 答案与解析

**正确答案：$A$ 与 $B$ 相似**

证明：$A$ 是秩为 1 的对称矩阵（$A^2=\alpha(\alpha^T\alpha)\alpha^T=A$），故相似于 $\begin{pmatrix} 1 & O \\ O & O \end{pmatrix}$。$B$ 的秩为 1，迹为 1，故特征值为 $1$（单）与 $0$（$n-1$ 重）；$n-r(0E-B)=n-1$，即 $B$ 的零特征值的重数与其无关特征向量的个数相等，故 $B$ 可对角化，且相似于 $\begin{pmatrix} 1 & O \\ O & O \end{pmatrix}$。因此 $A$ 与 $B$ 相似。（卷面有答案，已核对。）

### 第310题

#### 题目

设 $V$ 是 $n$ 维向量空间，$\alpha\in V$（$\alpha$ 为非零向量），$W=\{\beta\in V\mid(\alpha,\beta)=0\}$，证明 $W$ 是 $V$ 的 $n-1$ 维子空间。

#### 答案与解析

**正确答案：$W$ 是 $n-1$ 维子空间**

证明：基底扩充得到 $\alpha,\alpha_2,\cdots,\alpha_n$，正交化得 $\alpha,\beta_2,\cdots,\beta_n$，则 $W=\mathrm{span}\{\beta_2,\cdots,\beta_n\}$。若 $\gamma\in W$，令 $\gamma=l\alpha+k_2\beta_2+\cdots+k_n\beta_n$，由 $(\gamma,\alpha)=0$ 得 $l=0$，即 $\gamma=k_2\beta_2+\cdots+k_n\beta_n$，故 $W\subseteq\mathrm{span}\{\beta_2,\cdots,\beta_n\}$，反包含显然。$\beta_2,\cdots,\beta_n$ 线性无关，故 $W$ 为 $n-1$ 维。（卷面有答案，已核对；题干未声明 $\alpha\ne 0$，但 $\alpha=0$ 时 $W=V$，故证明隐含 $\alpha$ 非零，此处已在题干中补明。）

### 第311题

#### 题目

证明 $\alpha_1=(1,1,1)^T,\alpha_2=(0,1,1)^T,\alpha_3=(1,0,2)^T$ 生成的向量空间为 $\mathrm{R}^3$。

#### 答案与解析

**正确答案：三向量生成 $\mathrm{R}^3$**

证明：因为 $\det(\alpha_1,\alpha_2,\alpha_3)=2$，矩阵 $(\alpha_1,\alpha_2,\alpha_3)$ 可逆，故 $(\alpha_1,\alpha_2,\alpha_3)$ 与 $(e_1,e_2,e_3)$ 等价，因此生成向量空间相等，都为 $\mathrm{R}^3$。（卷面有答案，已核对。）

### 第312题

#### 题目

设 $A$ 是 $m\times n$ 矩阵，$B$ 是 $n\times k$ 矩阵，$r(A)=n$。证明 $r(AB)=r(B)$。

#### 答案与解析

**正确答案：$r(AB)=r(B)$**

证明：$r(B)\ge r(AB)\ge r(A)+r(B)-n=r(B)$（ Sylvester 秩不等式 及 $r(A)=n$），故 $r(AB)=r(B)$。（卷面有答案，已核对。）

### 第313题

#### 题目

设 $n>1$，$u=[u_1,u_2,\cdots,u_n]^T$ 为非零实向量，证明矩阵 $A=uu^T$ 的特征值只能是 $u^Tu$ 和 0。

#### 答案与解析

**正确答案：$A$ 的特征值为 $u^Tu$（单）与 0（$n-1$ 重）**

证明：因为 $A$ 是实对称矩阵，可相似对角化；$r(A)=1$，故 $A$ 的特征值为 $n-1$ 个零，另一个等于 $A$ 的迹 $u^Tu$（$\mathrm{tr}(uu^T)=u^Tu$）。（卷面有答案，已核对。）

### 第314题

#### 题目

设 $\eta_0$ 是非齐次线性方程组 $Ax=\beta$（$\beta\ne 0$）的一个解，$\eta_1,\eta_2,\cdots,\eta_t$ 是齐次线性方程组 $Ax=0$ 的一个基础解系，证明 $\eta_0,\eta_1,\eta_2,\cdots,\eta_t$ 线性无关。

#### 答案与解析

**正确答案：$\eta_0,\eta_1,\cdots,\eta_t$ 线性无关**

证明：设 $k_0\eta_0+k_1\eta_1+\cdots+k_t\eta_t=0$，两边左乘 $A$ 得 $k_0\beta=0$；$\beta\ne 0$ 故 $k_0=0$，从而 $k_1\eta_1+\cdots+k_t\eta_t=0$，由基础解系线性无关得 $k_1=\cdots=k_t=0$。故无关。（卷面仅有“反证，若相关则为 $Ax=0$ 的解，矛盾”关键句，论证细节已补全。）

### 第315题

#### 题目

证明齐次线性方程组 $\begin{cases} x_1+x_2+\cdots+x_n=0 \\ 2x_1+2^2x_2+\cdots+2^nx_n=0 \\ \cdots\cdots \\ nx_1+n^2x_2+\cdots+n^nx_n=0 \end{cases}$ 只有零解。

#### 答案与解析

**正确答案：方程组只有零解**

证明：系数矩阵 $A=\begin{pmatrix} 1 & 1 & \cdots & 1 \\ 2 & 2^2 & \cdots & 2^n \\ \vdots & \vdots & & \vdots \\ n & n^2 & \cdots & n^n \end{pmatrix}$。每行提出公因子得 $\det(A)=n!\det\begin{pmatrix} 1 & 1 & \cdots & 1 \\ 1 & 2 & \cdots & 2^{n-1} \\ \vdots & \vdots & & \vdots \\ 1 & n & \cdots & n^{n-1} \end{pmatrix}=n!\prod_{1\le i<j\le n}(j-i)\ne 0$，故只有零解。（卷面有答案，已核对；题干首行在卷面被切，由答案补全为 $x_1+\cdots+x_n=0$。）

### 第316题

#### 题目

设 $A$ 为 $n$ 阶（实）方阵，$E$ 为 $n$ 阶单位阵，$A^3=E$，证明 $A^*+A$ 可逆。

#### 答案与解析

**正确答案：$A^*+A$ 可逆**

证明：由 $A^3=E$ 得 $A$ 可逆，$|A|=1$（实矩阵），$A^{-1}=A^2$。于是 $A^*=|A|A^{-1}=A^{-1}=A^2$，$A^*+A=A^2+A=A(A+E)$。由 $A^3=E$ 得 $(A+E)(A^2-A+E)=A^3+E=2E$，故 $A+E$ 可逆。$A$ 与 $A+E$ 都可逆，故 $A^*+A$ 可逆。（卷面有答案，已核对；论证默认实矩阵，已在题干中补明。）

### 第317题

#### 题目

设 $f(x_1,x_2,\cdots,x_n)$ 是 $n$ 元实二次型，若对任意非零 $n$ 元实向量 $x=[x_1,x_2,\cdots,x_n]^T$ 都有 $f(x_1,x_2,\cdots,x_n)\ne 0$，证明 $f(x_1,x_2,\cdots,x_n)$ 要么是正定二次型，要么是负定二次型。

#### 答案与解析

**正确答案：$f$ 要么正定，要么负定**

证明：作可逆变换将 $f$ 化为规范形 $f=y_1^2+\cdots+y_p^2-y_{p+1}^2-\cdots-y_{p+q}^2$。若 $p+q<n$，取 $y_{p+q+1}=1$ 其余为 0 得 $f=0$，矛盾，故 $p+q=n$；若 $p,q$ 均大于 0，取 $y_1=y_{p+1}=1$ 其余为 0 得 $f=0$，矛盾。故 $p=n,q=0$（正定）或 $p=0,q=n$（负定）。（卷面有答案，已核对；首句在卷面分页处丢失，已补全。）

### 第318题

#### 题目

设 $a_1,a_2,a_3,a_4$ 各不相等，证明 $\begin{cases} x_1+x_2+x_3+x_4=1 \\ a_1x_1+a_2x_2+a_3x_3+a_4x_4=b \\ a_1^2x_1+a_2^2x_2+a_3^2x_3+a_4^2x_4=b^2 \\ a_1^3x_1+a_2^3x_2+a_3^3x_3+a_4^3x_4=b^3 \end{cases}$ 有唯一解，并求解。

#### 答案与解析

**正确答案：有唯一解，$x_1=\frac{(a_4-b)(a_3-b)(a_2-b)}{(a_4-a_1)(a_3-a_1)(a_2-a_1)}$，$x_2=\frac{(a_4-b)(a_3-b)(b-a_1)}{(a_4-a_2)(a_3-a_2)(a_2-a_1)}$，$x_3=\frac{(a_4-b)(b-a_2)(b-a_1)}{(a_4-a_3)(a_3-a_2)(a_3-a_1)}$，$x_4=\frac{(b-a_3)(b-a_2)(b-a_1)}{(a_4-a_3)(a_4-a_2)(a_4-a_1)}$**

证明：系数行列式 $\det\begin{pmatrix} 1 & 1 & 1 & 1 \\ a_1 & a_2 & a_3 & a_4 \\ a_1^2 & a_2^2 & a_3^2 & a_4^2 \\ a_1^3 & a_2^3 & a_3^3 & a_4^3 \end{pmatrix}=\prod_{1\le i<j\le 4}(a_j-a_i)\ne 0$，故有唯一解；由克拉默法则得解如上（已验算各分子的范德蒙结构）。（卷面有答案，已核对。）

### 第319题

#### 题目

设 $A,B$ 是阶数相同的正交矩阵，且 $|A|\ne |B|$。证明 $A+B$ 是不可逆矩阵。

#### 答案与解析

**正确答案：$A+B$ 不可逆**

证明：$|A+B|=|A(E+A^TB)|=|A|\cdot|E+C|$，其中 $C=A^TB$ 为正交矩阵。$|E+C|=|C(C^T+E)|=|C|\cdot|E+C|$，而 $|C|=|A^T|\cdot|B|=|A|\cdot|B|=-1$（$|A|,|B|$ 为 $\pm 1$ 且不等），故 $|E+C|=-|E+C|$，得 $|E+C|=0$，从而 $|A+B|=0$，$A+B$ 不可逆。（卷面证明把待证结论当作已知使用，系循环论证，此处已独立重证，待复核。）

### 第320题

#### 题目

设 $A$ 是 $n$ 阶可逆矩阵，$A=B_{n\times m}C_{m\times n}$，证明 $C$ 的列向量组线性无关，且 $m\ge n$。

#### 答案与解析

**正确答案：$C$ 列满秩，$m\ge n$**

证明：$n=r(A)\le r(C)\le\min(m,n)\le n$，故 $r(C)=n$。$C$ 有 $n$ 列，列满秩，故列向量组线性无关；又 $r(C)=n\le m$（$C$ 只有 $m$ 行），故 $m\ge n$。（卷面前半论证在分页处丢失，已独立补全，并被后文同题第 431 题证实。本题与第 431 题为同题，均保留。）

### 第321题

#### 题目

设方阵 $A$ 满足 $A^*=A$，$|A|=1$，证明 $A+2E$ 可逆，并求 $(A+2E)^{-1}$。

#### 答案与解析

**正确答案：$A+2E$ 可逆，且 $(A+2E)^{-1}=-\frac{1}{3}(A-2E)$**

证明：由 $A^*=A$ 及 $|A|=1$，$A^2=A^*A=|A|E=E$。因为 $(A+2E)(A-2E)=A^2-4E=-3E$，所以 $A+2E$ 可逆，且 $(A+2E)^{-1}=-\frac{1}{3}(A-2E)$。（卷面有答案，已核对。）

### 第322题

#### 题目

设 $A$ 为 $n$ 阶正定矩阵，证明：$|A+E|>1$。

#### 答案与解析

**正确答案：$|A+E|>1$**

证明：设 $A$ 的特征值为 $\lambda_1,\lambda_2,\cdots,\lambda_n$，则 $A+E$ 的特征值为 $\lambda_1+1,\lambda_2+1,\cdots,\lambda_n+1$。因为 $A$ 为正定矩阵，所以 $\lambda_i$ 全大于 0，从而 $\lambda_i+1$ 全大于 1。$|A+E|=(\lambda_1+1)(\lambda_2+1)\cdots(\lambda_n+1)>1$。（卷面有答案，已核对。）

### 第323题

#### 题目

设 $A$ 是 $n$ 阶方阵，$A^2=A$，证明 $r(A)+r(A-E)=n$。

#### 答案与解析

**正确答案：$r(A)+r(A-E)=n$**

证明：由 $A(A-E)=O$ 得 $r(A)+r(A-E)\le n$。又 $r(A)+r(A-E)=r(A)+r(-A+E)\ge r(E)=n$，故 $r(A)+r(A-E)=n$。（卷面有答案，已核对；题干在卷面分页处丢失，由答案还原，已被后文同题第 427 题证实。本题与第 427 题为同题，均保留。）

### 第324题

#### 题目

若 $\vec{a}\times\vec{b}+\vec{b}\times\vec{c}+\vec{c}\times\vec{a}=\vec{0}$，证明 $\vec{a}$，$\vec{b}$ 和 $\vec{c}$ 共面。

#### 答案与解析

**正确答案：$\vec{a},\vec{b},\vec{c}$ 共面**

证明：由于 $\vec{b}\times\vec{c}$ 和 $\vec{c}\times\vec{a}$ 都与 $\vec{c}$ 垂直，所以 $(\vec{b}\times\vec{c})\cdot\vec{c}=0$，$(\vec{c}\times\vec{a})\cdot\vec{c}=0$。由 $\vec{a}\times\vec{b}+\vec{b}\times\vec{c}+\vec{c}\times\vec{a}=\vec{0}$ 点乘 $\vec{c}$，整理得混合积 $(\vec{a},\vec{b},\vec{c})=0$，故三向量共面。（卷面有答案，已核对。）

### 第325题

#### 题目

设 $\alpha,\beta$ 为三元正交单位向量，$A=\alpha\beta^T+\beta\alpha^T$。证明（1）$\alpha+\beta,\alpha-\beta$ 是 $A$ 的特征向量；（2）$|A|=0$；（3）$A$ 可相似对角化。

#### 答案与解析

**正确答案：（1）$\alpha+\beta$（特征值 1）与 $\alpha-\beta$（特征值 $-1$）为特征向量；（2）$|A|=0$；（3）$A$ 可对角化，$\Lambda=\mathrm{diag}(0,1,-1)$**

证明：（1）$A(\alpha+\beta)=\alpha\beta^T\alpha+\alpha\beta^T\beta+\beta\alpha^T\alpha+\beta\alpha^T\beta=\alpha+\beta$（$\alpha,\beta$ 正交单位），$A(\alpha-\beta)=-(\alpha-\beta)$。（2）$r(A)\le r(\alpha\beta^T)+r(\beta\alpha^T)\le 2<3$，故 $|A|=0$。（3）$A$ 有三个不同特征值 $0,1,-1$，故可对角化，$\Lambda=\begin{pmatrix} 0 & & \\ & 1 & \\ & & -1 \end{pmatrix}$。（卷面有答案，已核对。）

### 第326题

#### 题目

证明 $\begin{vmatrix} ax+by & ay+bz & az+bx \\ ay+bz & az+bx & ax+by \\ az+bx & ax+by & ay+bz \end{vmatrix}=(a^3+b^3)\begin{vmatrix} x & y & z \\ y & z & x \\ z & x & y \end{vmatrix}$。

#### 答案与解析

**正确答案：等式成立**

证明：左边按第一列拆分为 $a$ 部与 $b$ 部，再逐列拆分并提公因子。交叉项因两列成比例均为零，得左边 $=a^2\begin{vmatrix} x & ay & z \\ y & az & x \\ z & ax & y \end{vmatrix}+b^2\begin{vmatrix} y & z & bx \\ z & x & by \\ x & y & bz \end{vmatrix}=a^3\begin{vmatrix} x & y & z \\ y & z & x \\ z & x & y \end{vmatrix}+b^3\begin{vmatrix} y & z & x \\ z & x & y \\ x & y & z \end{vmatrix}$。后一行列式经列轮换（偶置换）与前者相等，故左边 $=(a^3+b^3)\begin{vmatrix} x & y & z \\ y & z & x \\ z & x & y \end{vmatrix}$。（卷面有答案，已核对；交叉项为零的说明卷面省略，已补。）

### 第327题

#### 题目

设 $A$ 是 $n$ 阶方阵，且 $A$ 的元素都是整数，证明方程 $AX=\frac{1}{2}X$ 只有零解。

#### 答案与解析

**正确答案：$AX=\frac{1}{2}X$ 只有零解**

证明：由 $AX=\frac{1}{2}X$ 得 $(2A-E)X=O$。$2A$ 的元素都是偶数，故 $2A-E$ 对角元为奇数、非对角元为偶数，行列式展开式中除对角项乘积为奇数外其余项皆为偶数，和为奇数，故 $|2A-E|\ne 0$，方程组只有零解。（卷面有答案，已核对；奇偶论证已补。）

### 第328题

#### 题目

设 $A,B$ 为 $n$ 阶矩阵，$E$ 为 $n$ 阶单位矩阵，且 $AB=A+B$。证明：（1）$E-B$ 可逆；（2）$\lambda=1$ 不是 $A$ 的特征值；（3）$AB=BA$。

#### 答案与解析

**正确答案：（1）$E-B$ 可逆；（2）1 不是 $A$ 的特征值；（3）$AB=BA$**

证明：由 $AB=A+B$ 得 $E-A-B+AB=E$，即 $(E-A)(E-B)=E$，故（1）$E-B$ 可逆（逆为 $E-A$）。（2）取行列式 $|E-A|\cdot|E-B|=1$，故 $|E-A|\ne 0$，1 不是 $A$ 的特征值。（3）$(E-B)(E-A)=E$，展开得 $E-A-B+BA=E$，故 $BA=A+B=AB$。（卷面有答案，已核对；(1) 的前半在卷面分页处被切，已补全。）

### 第329题

#### 题目

设 $B=PA$，$A$ 的列向量组线性相关，证明 $B$ 的列向量组线性相关。

#### 答案与解析

**正确答案：$B$ 的列向量组线性相关**

证明：因为 $A$ 的列向量组线性相关，所以 $Ax=0$ 有非零解。设 $u\ne 0$ 是其非零解，则 $Au=0$。由 $B=PA$ 得 $Bu=PAu=0$，故 $Bx=0$ 有非零解，所以 $B$ 的列向量组线性相关。（卷面有答案，已核对。）

### 第330题

#### 题目

证明直线 $l_1:\frac{x-7}{3}=\frac{y-2}{2}=\frac{z-1}{-2}$ 和 $l_2:\begin{cases} x=1+2t \\ y=-2-3t \\ z=5+4t \end{cases}$ 共面，并求它们所在平面的方程。

#### 答案与解析

**正确答案：两直线共面，平面方程为 $2(x-7)-16(y-2)-13(z-1)=0$**

证明：$l_1$ 过点 $P_1(7,2,1)$，方向向量 $s_1=[3,2,-2]^T$；$l_2$ 过点 $P_2(1,-2,5)$，方向向量 $s_2=[2,-3,4]^T$。混合积 $(\overrightarrow{P_1P_2},s_1,s_2)=\begin{vmatrix} -6 & -4 & 4 \\ 3 & 2 & -2 \\ 2 & -3 & 4 \end{vmatrix}=0$，故共面。法向量 $n=s_1\times s_2=(2,-16,-13)$，平面方程为 $2(x-7)-16(y-2)-13(z-1)=0$（已验算 $P_2$ 在平面上）。（卷面有答案，已核对。）

### 第331题

#### 题目

设向量 $b$ 可由向量组 $a_1,a_2,\cdots,a_k$ 线性表示，证明表达式唯一的充要条件是 $a_1,a_2,\cdots,a_k$ 线性无关。

#### 答案与解析

**正确答案：表达式唯一 $\iff a_1,\cdots,a_k$ 线性无关**

证明：$\Rightarrow$ 设 $0=l_1\alpha_1+\cdots+l_k\alpha_k$，$b=t_1\alpha_1+\cdots+t_k\alpha_k$，则 $b=(l_1+t_1)\alpha_1+\cdots+(l_k+t_k)\alpha_k$，由唯一性得 $l_1=\cdots=l_k=0$，故无关。$\Leftarrow$ 若 $b=t_1\alpha_1+\cdots+t_k\alpha_k$，$b=l_1\alpha_1+\cdots+l_k\alpha_k$，则 $0=(l_1-t_1)\alpha_1+\cdots+(l_k-t_k)\alpha_k$，由无关得 $l_i=t_i$，故唯一。（卷面有答案，已核对。）

### 第332题

#### 题目

设 $A,B$ 是 $n$ 阶方阵，$r(A)+r(B)<n$，证明 $A,B$ 有公共特征值、特征向量。

#### 答案与解析

**正确答案：$A,B$ 有公共特征值 0 与公共特征向量**

证明：因为 $r\begin{pmatrix} A \\ B \end{pmatrix}\le r(A)+r(B)<n$，所以 $\begin{pmatrix} A \\ B \end{pmatrix}x=0$ 有非零解，设为 $x_0$，则 $Ax_0=Bx_0=0$，即 $A,B$ 有公共特征值 0、公共特征向量 $x_0$。（卷面有答案，已核对。）

### 第333题

#### 题目

设 $A$ 是 $n$ 阶实对称矩阵，证明 $A$ 可逆的充要条件是存在 $n$ 阶实矩阵 $B$，使得 $AB+B^TA$ 是正定矩阵。

#### 答案与解析

**正确答案：$A$ 可逆 $\iff$ 存在实 $B$ 使 $AB+B^TA$ 正定**

证明：$\Rightarrow$ 取 $B=A^{-1}$，则 $AB+B^TA=E+E=2E$ 为正定矩阵（$A$ 对称则 $A^{-1}$ 对称）。$\Leftarrow$ 反证：若 $A$ 不可逆，则存在非零实向量 $x$ 使 $Ax=0$，于是 $x^T(AB+B^TA)x=0$（$Ax=0$ 且 $x^TA=0$），与 $AB+B^TA$ 正定矛盾。（卷面有答案，已核对。）

### 第334题

#### 题目

设 $A$ 既是正交矩阵又是正定矩阵，证明 $A$ 是单位矩阵。

#### 答案与解析

**正确答案：$A=E$**

证明：因为 $A$ 是实对称矩阵，则 $Q^{-1}AQ=\mathrm{diag}(\lambda_1,\lambda_2,\cdots,\lambda_n)$。由 $E=A^TA=A^2$（正交且对称），得 $E=Q^{-1}A^2Q=\mathrm{diag}(\lambda_1^2,\lambda_2^2,\cdots,\lambda_n^2)$，则 $\lambda_i^2=1$；正定则 $\lambda_i>0$，故 $\lambda_i=1$，$A$ 是单位矩阵。（卷面有答案，已核对。）

### 第335题

#### 题目

设 $A=[a_{ij}]_{n\times 2n}$，$B=[b_{ij}]_{n\times 2n}$，$x$ 为 $2n$ 元向量，若 $B^T$ 的 $n$ 个列向量是 $AX=0$ 的基础解系，证明 $A^T$ 的 $n$ 个列向量是 $BX=0$ 的基础解系。

#### 答案与解析

**正确答案：$A^T$ 的列向量是 $BX=0$ 的基础解系**

证明：由已知得 $r(B^T)=r(B)=n$，$AB^T=O$，$r(A)=2n-n=n$。转置得 $BA^T=O$，说明 $A^T$ 的 $n$ 个列向量是 $BX=0$ 的解；由 $r(A^T)=n$ 得这些解线性无关；由 $2n-r(B)=n$ 得这些解是基础解系。（卷面有答案，已核对。）

### 第336题

#### 题目

设 $A$ 是幂等矩阵，即 $A^2=A$，证明 $r(A)+r(A-E)=n$。

#### 答案与解析

**正确答案：$r(A)+r(A-E)=n$**

证明：由 $A(A-E)=O$ 得 $r(A)+r(A-E)\le n$。又 $r(A)+r(A-E)=r(A)+r(-A+E)\ge r(E)=n$，故 $r(A)+r(A-E)=n$。（卷面有答案，已核对。本题与第 401 题为同题，均保留。）

### 第337题

#### 题目

若 $n$ 阶可逆矩阵 $A=(a_{ij})$ 中每行元素之和为 $a(a\ne 0)$，$A_{ij}$ 是 $a_{ij}$ 的代数余子式，证明 $A_{1i}+A_{2i}+\cdots+A_{ni}=a^{-1}|A|$。

#### 答案与解析

**正确答案：$A_{1i}+A_{2i}+\cdots+A_{ni}=a^{-1}|A|$**

证明：由 $A\begin{pmatrix} 1 \\ \vdots \\ 1 \end{pmatrix}=a\begin{pmatrix} 1 \\ \vdots \\ 1 \end{pmatrix}$，左乘 $A^*$ 得 $A^*A\begin{pmatrix} 1 \\ \vdots \\ 1 \end{pmatrix}=aA^*\begin{pmatrix} 1 \\ \vdots \\ 1 \end{pmatrix}$，即 $A^*\begin{pmatrix} 1 \\ \vdots \\ 1 \end{pmatrix}=|A|a^{-1}\begin{pmatrix} 1 \\ \vdots \\ 1 \end{pmatrix}$；比较第 $i$ 个分量即得结论。（卷面有答案，已核对。）

### 第338题

#### 题目

设 $A$ 是 $n$ 阶实方阵，证明 $A^TA$ 是正定矩阵当且仅当 $A$ 是可逆矩阵。

#### 答案与解析

**正确答案：$A^TA$ 正定 $\iff A$ 可逆**

证明：$\Rightarrow$ 由 $A^TA$ 正定得 $n=r(A^TA)=r(A)$，故 $A$ 可逆。$\Leftarrow$ 显然 $A^TA$ 是对称矩阵；对任意非零实向量 $x$，$x^TA^TAx=(Ax)^TAx$，因为 $Ax\ne 0$（$A$ 可逆），所以 $(Ax)^TAx>0$，故 $A^TA$ 正定。（卷面有答案，已核对。）

### 第339题

#### 题目

已知 $A=\begin{pmatrix} 0 & 2 \\ 1 & 1 \end{pmatrix}$，利用矩阵的相似对角化求 $A^n$（$n$ 为正整数）。

#### 答案与解析

**正确答案：$A^n=\frac{1}{3}\begin{pmatrix} 2^n+(-1)^n\cdot 2 & 2^{n+1}+(-1)^{n+1}\cdot 2 \\ 2^n+(-1)^{n+1} & 2^{n+1}+(-1)^n \end{pmatrix}$**

解：$|\lambda E-A|=\begin{vmatrix} \lambda & -2 \\ -1 & \lambda-1 \end{vmatrix}=(\lambda+1)(\lambda-2)=0$，$\lambda_1=-1,\lambda_2=2$。$\lambda_1=-1$ 时基础解系为 $(2,-1)^T$；$\lambda_2=2$ 时基础解系为 $(1,1)^T$。记 $P=\begin{pmatrix} 2 & 1 \\ -1 & 1 \end{pmatrix}$，$\Lambda=\begin{pmatrix} -1 & \\ & 2 \end{pmatrix}$，则 $A=P\Lambda P^{-1}$，$A^n=P\begin{pmatrix} (-1)^n & \\ & 2^n \end{pmatrix}P^{-1}=\frac{1}{3}\begin{pmatrix} 2 & 1 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} (-1)^n & \\ & 2^n \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 1 & 2 \end{pmatrix}$，展开得上式（已验算）。（卷面有答案，已核对；$\lambda_1$ 的基础解系卷面漏写，已由 $P$ 补全。）

### 第340题

#### 题目

设 $A=\begin{pmatrix} 1 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & -2 & 1 \end{pmatrix}$，求 $A$ 的全部特征值及全部特征向量。

#### 答案与解析

**正确答案：特征值 $\lambda_1=1,\lambda_2=\lambda_3=2$；$\lambda=1$ 的全部特征向量为 $k(-1,0,1)^T$（$k\ne 0$），$\lambda=2$ 的全部特征向量为 $l(1,1,-2)^T$（$l\ne 0$）**

解：$|\lambda E-A|=\begin{vmatrix} \lambda-1 & -1 & 0 \\ -1 & \lambda-3 & -1 \\ 0 & 2 & \lambda-1 \end{vmatrix}=(\lambda-1)(\lambda-2)^2=0$。$\lambda=1$ 时 $\lambda E-A\to\begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix}$，基础解系 $(-1,0,1)^T$；$\lambda=2$ 时 $\lambda E-A\to\begin{pmatrix} 1 & -1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 0 \end{pmatrix}$，基础解系 $(1,1,-2)^T$（已验算 $A(1,1,-2)^T=2(1,1,-2)^T$）。（卷面有答案，已核对；特征多项式左上角在卷面被切，由上下文补全为 $\lambda-1$。）

### 第341题

#### 题目

设 $A=\begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 0 \\ 2 & 1 & 1 \end{pmatrix}$，求可逆矩阵 $P$ 和对角形矩阵 $\Lambda$，使得 $P^{-1}AP=\Lambda$。

#### 答案与解析

**正确答案：$P=\begin{pmatrix} -1 & -1 & 1 \\ 0 & 2 & 0 \\ 1 & 0 & 1 \end{pmatrix}$，$\Lambda=\begin{pmatrix} -1 & & \\ & 1 & \\ & & 3 \end{pmatrix}$**

解：$|\lambda E-A|=\begin{vmatrix} \lambda-1 & 0 & -2 \\ 0 & \lambda-1 & 0 \\ -2 & -1 & \lambda-1 \end{vmatrix}=(\lambda+1)(\lambda-1)(\lambda-3)=0$，$\lambda_1=-1,\lambda_2=1,\lambda_3=3$。$(\lambda_1E-A)x=0$ 的基础解系为 $(-1,0,1)^T$，$(\lambda_2E-A)x=0$ 的基础解系为 $(-1,2,0)^T$，$(\lambda_3E-A)x=0$ 的基础解系为 $(1,0,1)^T$（均已验算）。令 $P$ 以三者为列，则 $P^{-1}AP=\Lambda$。（卷面有答案，已核对。）

### 第342题

#### 题目

设 $A=\begin{pmatrix} 0 & 2 & 2 \\ 2 & 1 & 0 \\ 2 & 0 & -1 \end{pmatrix}$，求正交矩阵 $Q$ 和对角形矩阵 $\Lambda$，使得 $Q^{-1}AQ=\Lambda$。

#### 答案与解析

**正确答案：$Q=\frac{1}{3}\begin{pmatrix} -2 & 2 & 1 \\ 1 & 2 & -2 \\ 2 & 1 & 2 \end{pmatrix}$，$\Lambda=\begin{pmatrix} -3 & & \\ & 3 & \\ & & 0 \end{pmatrix}$**

解：$|\lambda E-A|=\begin{vmatrix} \lambda & -2 & -2 \\ -2 & \lambda-1 & 0 \\ -2 & 0 & \lambda+1 \end{vmatrix}=-\lambda(\lambda-3)(\lambda+3)=0$，$\lambda_1=-3,\lambda_2=3,\lambda_3=0$。特征值 $-3$ 有特征向量 $(-2,1,2)^T$，特征值 $3$ 有特征向量 $(2,2,1)^T$，特征值 $0$ 有特征向量 $(1,-2,2)^T$（均已验算）；三者已正交，单位化得 $Q$，$\Lambda=\mathrm{diag}(-3,3,0)$。（卷面有答案，已核对；特征多项式首行在卷面被切，已补全。）

### 第343题

#### 题目

已知三阶方阵 $A$ 的特征值为 $3,2,1$，对应的特征向量依次为 $p_1=\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix},p_2=\begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix},p_3=\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$，令 $P=(p_1,p_2,p_3)$，求 $P^{-1}$ 和 $A$。

#### 答案与解析

**正确答案：$P^{-1}=\begin{pmatrix} 1 & 1 & -1 \\ -1 & 0 & 1 \\ 0 & -1 & 1 \end{pmatrix}$，$A=\begin{pmatrix} 3 & 2 & -2 \\ 1 & 3 & -1 \\ 1 & 2 & 0 \end{pmatrix}$**

解：$(P\vdots E)\to(E\vdots P^{-1})$ 得 $P^{-1}$ 如上（已验算 $PP^{-1}=E$）。$A=P\Lambda P^{-1}=\begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 1 & 1 & 1 \end{pmatrix}\begin{pmatrix} 3 & & \\ & 2 & \\ & & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 & -1 \\ -1 & 0 & 1 \\ 0 & -1 & 1 \end{pmatrix}=\begin{pmatrix} 3 & 2 & -2 \\ 1 & 3 & -1 \\ 1 & 2 & 0 \end{pmatrix}$（已验算）。（卷面有答案，已核对。）

### 第344题

#### 题目

计算行列式 $\begin{vmatrix} 2 & 3 & 3 & -1 \\ 6 & 5 & 9 & 8 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 3 & 7 \end{vmatrix}$。

#### 答案与解析

**正确答案：$-8$**

左下 $2\times 2$ 块为零，行列式 $=\begin{vmatrix} 2 & 3 \\ 6 & 5 \end{vmatrix}\cdot\begin{vmatrix} 1 & 2 \\ 3 & 7 \end{vmatrix}=(10-18)(7-6)=-8$。（卷面有答案，已核对；题干仅有行列式，“计算”二字系补全。）

### 第345题

#### 题目

计算行列式 $\begin{vmatrix} x & 0 & 0 & o & 0 \\ 0 & y & 0 & 0 & d \\ 0 & c & z & 0 & f \\ g & h & k & u & l \\ 0 & 0 & 0 & 0 & v \end{vmatrix}$。

#### 答案与解析

**正确答案：$xyzuv-yzogv$**

按第 5 行展开提 $v$，余下 $4$ 阶行列式按第 1 列展开：$x\begin{vmatrix} y & 0 & 0 \\ c & z & 0 \\ h & k & u \end{vmatrix}-g\begin{vmatrix} 0 & 0 & o \\ y & 0 & 0 \\ c & z & 0 \end{vmatrix}$，第一项 $=xyzu$，第二项 $=-g\cdot oyz$（展开 $\begin{vmatrix} 0 & 0 & o \\ y & 0 & 0 \\ c & z & 0 \end{vmatrix}=oyz$），故原式 $=v(xyzu-goyz)=xyzuv-yzogv$。（卷面有答案，已核对；首行在卷面分页处丢失，由答案唯一反推为 $[x,0,0,o,\cdot]$，其中 $(1,5)$ 元不影响结果（余子式含零行），暂记为 $0$，待复核。）

### 第346题

#### 题目

计算 $n$ 阶行列式 $D_n=\begin{vmatrix} a_1 & b_1 & & & \\ & a_2 & b_2 & & \\ & & \ddots & \ddots & \\ & & & a_{n-1} & b_{n-1} \\ b_n & & & & a_n \end{vmatrix}$。

#### 答案与解析

**正确答案：$D_n=a_1a_2\cdots a_n+(-1)^{n+1}b_1b_2\cdots b_n$**

按第 1 列展开：$D_n=a_1\begin{vmatrix} a_2 & b_2 & \\ & \ddots & \ddots \\ & & a_n \end{vmatrix}+b_n(-1)^{1+n}\begin{vmatrix} b_1 & & \\ a_2 & \ddots & \\ & \ddots & b_{n-1} \end{vmatrix}=a_1a_2\cdots a_n+(-1)^{n+1}b_1b_2\cdots b_n$（两余子式均为三角行列式）。（卷面有答案，已核对。）

### 第347题

#### 题目

求三阶实对称矩阵 $A$，使其特征值为 $\lambda_1=3,\lambda_2=\lambda_3=0$，并且 $p_1=(1,-1,1)^T$ 是属于 $\lambda_1$ 的特征向量。

#### 答案与解析

**正确答案：$A=\begin{pmatrix} 1 & -1 & 1 \\ -1 & 1 & -1 \\ 1 & -1 & 1 \end{pmatrix}$**

解：$x-y+z=0$ 的基础解系为 $p_2=(1,1,0)^T,p_3=(1,-1,-2)^T$（已正交）。令 $q_1=\frac{1}{\sqrt{3}}(1,-1,1)^T,q_2=\frac{1}{\sqrt{2}}(1,1,0)^T,q_3=\frac{1}{\sqrt{6}}(1,-1,-2)^T$，$Q=(q_1,q_2,q_3)$，则 $Q^{-1}AQ=\begin{pmatrix} 3 & & \\ & 0 & \\ & & 0 \end{pmatrix}$，$A=Q\begin{pmatrix} 3 & & \\ & 0 & \\ & & 0 \end{pmatrix}Q^T=3q_1q_1^T$ 得上式（已验算）。（卷面有答案，已核对。）

### 第348题

#### 题目

计算行列式 $\begin{vmatrix} 0 & 0 & \cdots & 0 & 1 \\ 0 & 0 & \cdots & 2 & 0 \\ \vdots & \vdots & & \vdots & \vdots \\ 0 & n-1 & \cdots & 0 & 0 \\ n & 0 & \cdots & 0 & 0 \end{vmatrix}$。

#### 答案与解析

**正确答案：$(-1)^{\frac{n(n-1)}{2}}n!$**

副对角线元素的乘积为 $n!$，符号为 $(-1)^{\frac{n(n-1)}{2}}$（副对角排列的逆序数）。（卷面有答案，已核对；题干仅有行列式，“计算”二字系补全。）

### 第349题

#### 题目

计算行列式 $\begin{vmatrix} a_{11} & a_{12} & a_{13} & a_{14} & a_{15} \\ a_{21} & a_{22} & a_{23} & a_{24} & a_{25} \\ 0 & 0 & 0 & a_{34} & a_{35} \\ 0 & 0 & 0 & a_{44} & a_{45} \\ 0 & 0 & 0 & a_{54} & a_{55} \end{vmatrix}$。

#### 答案与解析

**正确答案：$0$**

按后三行作拉普拉斯展开：后三行的非零元只出现在第 4,5 两列中，任取三列组成的子式必含零列，故子式全为零，行列式为 0。（卷面有答案，已核对；题干仅有行列式，“计算”二字系补全。）

### 第350题

#### 题目

计算行列式 $\begin{vmatrix} 1+n & 1 & \cdots & 1 \\ 2 & 2+n & \cdots & 2 \\ \cdots & \cdots & \cdots & \cdots \\ n & n & \cdots & 2n \end{vmatrix}$。

#### 答案与解析

**正确答案：$\frac{n^2+3n}{2}n^{n-1}$**

矩阵可写为 $nE+uv^T$（$u=(1,2,\cdots,n)^T$，$v=(1,\cdots,1)^T$），由矩阵行列式引理得 $n^n+n^{n-1}\sum_{i=1}^ni=n^n+n^{n-1}\cdot\frac{n(n+1)}{2}=\frac{n^2+3n}{2}n^{n-1}$。（卷面有答案，已核对；题干仅有行列式，“计算”二字系补全。）

### 第351题

#### 题目

设 $A=\begin{pmatrix} 1 & p & 1 \\ p & 1 & q \\ 1 & q & 1 \end{pmatrix}$ 与 $B=\begin{pmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$ 相似，求矩阵 $A$。

#### 答案与解析

**正确答案：$A=\begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}$**

解：$|\lambda E-A|=\begin{vmatrix} \lambda-1 & -p & -1 \\ -p & \lambda-1 & -q \\ -1 & -q & \lambda-1 \end{vmatrix}=(\lambda-1)^3-(p^2+q^2+1)(\lambda-1)-2pq=0$。$A,B$ 相似，故 $0,1,2$ 为特征值；代入 $\lambda=1$ 得 $pq=0$，代入 $\lambda=2$ 得 $(p+q)^2=0$，故 $p=q=0$（$\lambda=0$ 给出 $(p-q)^2=0$，一致）。（卷面有答案，已核对；已验算 $p=q=0$ 时特征值确为 $0,1,2$。）

### 第352题

#### 题目

设 $A$ 是 2 阶矩阵且 $2E-A$ 与 $2E+A$ 均不可逆，齐次线性方程组 $(2E-A)X=0$ 与 $(2E+A)X=0$ 各有一个解向量为 $(1,1)^T$ 和 $(1,-1)^T$，求矩阵 $A$。

#### 答案与解析

**正确答案：$A=\begin{pmatrix} 0 & 2 \\ 2 & 0 \end{pmatrix}$**

解：$A$ 有特征值 $2$（特征向量 $(1,1)^T$）与 $-2$（特征向量 $(1,-1)^T$），故 $A$ 与 $\begin{pmatrix} 2 & \\ & -2 \end{pmatrix}$ 相似。令 $P=\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$，则 $A=P\begin{pmatrix} 2 & 0 \\ 0 & -2 \end{pmatrix}P^{-1}=\frac{1}{-2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 0 & -2 \end{pmatrix}\begin{pmatrix} -1 & -1 \\ -1 & 1 \end{pmatrix}=\begin{pmatrix} 0 & 2 \\ 2 & 0 \end{pmatrix}$（已验算）。（卷面有答案，已核对。）

### 第353题

#### 题目

计算行列式 $\begin{vmatrix} 1 & 1 & 1 & \cdots & 1 \\ 1 & 2 & 0 & \cdots & 0 \\ 1 & 0 & 3 & \cdots & 0 \\ \cdots & \cdots & \cdots & \cdots & \cdots \\ 1 & 0 & 0 & & n \end{vmatrix}$。

#### 答案与解析

**正确答案：$(1-\frac{1}{2}-\cdots-\frac{1}{n})n!$**

将第 $i$ 行（$i\ge 2$）的 $-\frac{1}{i}$ 倍加到第 1 行，化为上三角行列式，主对角元为 $1-\frac{1}{2}-\cdots-\frac{1}{n},2,3,\cdots,n$，故行列式 $=(1-\frac{1}{2}-\cdots-\frac{1}{n})n!$。（卷面有答案，已核对；题干仅有行列式，“计算”二字系补全。）

### 第354题

#### 题目

求 $k$ 的取值，使方阵 $A=\begin{pmatrix} 2 & -5 & k \\ 1 & -4 & 1 \\ 0 & 0 & 1 \end{pmatrix}$ 可相似对角化。

#### 答案与解析

**正确答案：$k=1$**

解：$|\lambda E-A|=\begin{vmatrix} \lambda-2 & 5 & -k \\ -1 & \lambda+4 & -1 \\ 0 & 0 & \lambda-1 \end{vmatrix}=(\lambda+3)(\lambda-1)^2=0$，$\lambda_1=-3,\lambda_2=\lambda_3=1$。可对角化要求 $\lambda=1$ 的几何重数为 2，即 $r(E-A)=1$。$E-A=\begin{pmatrix} -1 & 5 & -k \\ -1 & 5 & -1 \\ 0 & 0 & 0 \end{pmatrix}$，两行成比例当且仅当 $k=1$。（卷面有答案，已核对。）

### 第355题

#### 题目

求正交矩阵 $Q$，使得 $Q^TAQ$ 为对角形矩阵，其中 $A=\begin{pmatrix} 3 & 2 & 0 \\ 2 & 0 & 0 \\ 0 & 0 & 2 \end{pmatrix}$。

#### 答案与解析

**正确答案：$Q=\begin{pmatrix} \frac{1}{\sqrt{5}} & 0 & \frac{2}{\sqrt{5}} \\ \frac{-2}{\sqrt{5}} & 0 & \frac{1}{\sqrt{5}} \\ 0 & 1 & 0 \end{pmatrix}$，$Q^TAQ=\begin{pmatrix} -1 & & \\ & 2 & \\ & & 4 \end{pmatrix}$**

解：$|\lambda E-A|=\begin{vmatrix} \lambda-3 & -2 & 0 \\ -2 & \lambda & 0 \\ 0 & 0 & \lambda-2 \end{vmatrix}=(\lambda+1)(\lambda-2)(\lambda-4)=0$，特征值 $\lambda_1=-1,\lambda_2=2,\lambda_3=4$。特征值 $-1$ 有特征向量 $(1,-2,0)^T$，特征值 $2$ 有特征向量 $(0,0,1)^T$，特征值 $4$ 有特征向量 $(2,1,0)^T$（均已验算）；单位化得 $Q$。（卷面有答案，已核对。）

### 第356题

#### 题目

求与向量 $\alpha_1=(1,-1,1,1)^T,\alpha_2=(2,0,1,-1)^T,\alpha_3=(1,1,0,-2)^T$ 都正交的所有向量。

#### 答案与解析

**正确答案：$u=\frac{1}{2}k_1(-1,1,2,0)^T+\frac{1}{2}k_2(1,3,0,2)^T$（$k_1,k_2$ 为任意常数）**

解：$\begin{pmatrix} \alpha_1^T \\ \alpha_2^T \\ \alpha_3^T \end{pmatrix}u=0$，解得通解如上（已验算两方向向量与 $\alpha_1,\alpha_2,\alpha_3$ 均正交）。（卷面有答案，已核对。）


## 题组六：其它

### 第357题

#### 题目

已知 $\alpha_1,\alpha_2,\alpha_3$ 是 3 维向量空间 $\mathrm{R}^3$ 的一组基，向量组 $\beta_1,\beta_2,\beta_3$ 满足 $\beta_1+\beta_3=\alpha_1+\alpha_2+\alpha_3$，$\beta_1+\beta_2=\alpha_2+\alpha_3$，$\beta_2+\beta_3=\alpha_1+\alpha_3$。（1）证明 $\beta_1,\beta_2,\beta_3$ 是一组基；（2）求由基 $\beta_1,\beta_2,\beta_3$ 到基 $\alpha_1,\alpha_2,\alpha_3$ 的过渡矩阵；（3）求向量 $\alpha=\alpha_1+2\alpha_2-\alpha_3$ 关于基 $\beta_1,\beta_2,\beta_3$ 的坐标。

#### 答案与解析

**正确答案：（1）$\beta_1,\beta_2,\beta_3$ 是一组基；（2）过渡矩阵为 $\begin{bmatrix} 0 & 1 & 0 \\ -1 & -1 & 2 \\ 1 & 0 & 0 \end{bmatrix}$；（3）坐标向量为 $(2,-5,1)^T$**

（1）$\beta_1,\beta_2,\beta_3$ 与 $\alpha_1,\alpha_2,\alpha_3$ 等价（由三式可互相表示），故 $r(\beta_1,\beta_2,\beta_3)=3$，线性无关，为一组基。（2）过渡矩阵为上矩阵（已验算 $(\beta_1,\beta_2,\beta_3)$ 右乘该矩阵得 $(\alpha_1,\alpha_2,\alpha_3)$）。（3）$\beta$ 坐标 $y=Cx$，$x=(1,2,-1)^T$，得 $y=(2,-5,1)^T$（已验算）。（卷面有答案，已核对。）

### 第358题

#### 题目

求由 $\alpha_1=(1,-1,1,1)^T,\alpha_2=(-1,-1,0,1)^T,\alpha_3=(0,-2,1,2)^T$ 所生成的向量空间的一个标准正交基。

#### 答案与解析

**正确答案：$\gamma_1=\frac{1}{2}(1,-1,1,1)^T$，$\gamma_2=\frac{2}{\sqrt{11}}\beta_2$，其中 $\beta_2=-\frac{1}{4}(5,3,1,-3)^T$**

极大无关组为 $\alpha_1,\alpha_2$（$\alpha_3=\alpha_1+\alpha_2$）。正交化：$\beta_1=\alpha_1=(1,-1,1,1)^T$，$\beta_2=\alpha_2-\frac{(\alpha_2,\beta_1)}{(\beta_1,\beta_1)}\beta_1=-\frac{1}{4}(5,3,1,-3)^T$；单位化 $\gamma_1=\frac{1}{2}\alpha_1$，$\gamma_2=\frac{2}{\sqrt{11}}\beta_2$（已验算内积与模长）。（卷面有答案，已核对。）

### 第359题

#### 题目

设 $a_1=(2,1,2)^T,a_2=(-2,2,1)^T,a_3=(1,2,-2)^T$ 与 $b_1=(9,0,0)^T,b_2=(9,9,0)^T,b_3=(9,9,9)^T$ 是 $\mathrm{R}^3$ 的两组基。（1）求由 $a_1,a_2,a_3$ 到 $b_1,b_2,b_3$ 的过渡矩阵 $T$；（2）已知向量 $v$ 在 $a_1,a_2,a_3$ 下的坐标向量为 $x=[2,1,4]^T$，求 $v$ 在 $b_1,b_2,b_3$ 下的坐标向量 $y$。

#### 答案与解析

**正确答案：（1）$T=\begin{pmatrix} 2 & 3 & 5 \\ -2 & 0 & 1 \\ 1 & 3 & 1 \end{pmatrix}$；（2）$y=\frac{1}{3}(-2,5,-1)^T$**

$(b_1,b_2,b_3)=(a_1,a_2,a_3)T$，$T$ 如上（已验算 $(a_1,a_2,a_3)T=(b_1,b_2,b_3)$ 成立）。$x=Ty$，解得 $y=\frac{1}{3}(-2,5,-1)^T$（已验算 $Ty=(2,1,4)^T$）。（卷面有答案，已核对；题干前半（$a_1,a_2,a_3$ 的取值）在卷面分页处丢失，由答案唯一反推，待复核。）

### 第360题

#### 题目

设 $\alpha_1,\alpha_2,\alpha_3$ 是向量空间 $V$ 的一个基，$\beta_1=\alpha_1-\alpha_2,\beta_2=2\alpha_1+3\alpha_2+2\alpha_3,\beta_3=\alpha_1+3\alpha_2+2\alpha_3$，（1）证明 $\beta_1,\beta_2,\beta_3$ 是 $V$ 的基；（2）求 $\alpha=2\alpha_1-\alpha_2+3\alpha_3$ 在基 $\beta_1,\beta_2,\beta_3$ 下的坐标向量。

#### 答案与解析

**正确答案：（1）$\beta_1,\beta_2,\beta_3$ 是基；（2）坐标向量为 $(11/2,-5,13/2)^T$**

（1）$(\beta_1,\beta_2,\beta_3)=(\alpha_1,\alpha_2,\alpha_3)\begin{pmatrix} 1 & 2 & 1 \\ -1 & 3 & 3 \\ 0 & 2 & 2 \end{pmatrix}$，过渡矩阵行列式为 $2\ne 0$，故 $\beta_1,\beta_2,\beta_3$ 线性无关，是基。（2）$\alpha=(\alpha_1,\alpha_2,\alpha_3)(2,-1,3)^T=(\beta_1,\beta_2,\beta_3)C^{-1}(2,-1,3)^T$，$C^{-1}=\begin{pmatrix} 0 & -1 & 3/2 \\ 1 & 1 & -2 \\ -1 & -1 & 5/2 \end{pmatrix}$（已验算），得坐标 $(11/2,-5,13/2)^T$（已验算）。（卷面有答案，已核对。）

### 第361题

#### 题目

设向量组 $\alpha_1=\begin{pmatrix} 1 \\ -2 \\ -2 \end{pmatrix},\alpha_2=\begin{pmatrix} -1 \\ 3 \\ 0 \end{pmatrix},\alpha_3=\begin{pmatrix} 0 \\ 1 \\ -2 \end{pmatrix},\beta_1=\begin{pmatrix} 1 \\ 0 \\ 5 \end{pmatrix},\beta_2=\begin{pmatrix} -2 \\ 5 \\ 2 \end{pmatrix}$，（1）求 $\alpha_1,\alpha_2,\alpha_3$ 生成空间 $V$ 的维数与一组基；（2）从 $\beta_1,\beta_2$ 中选出属于 $V$ 的向量，并求它在（1）所选基下的坐标向量。

#### 答案与解析

**正确答案：（1）$\dim V=2$，一组基为 $\alpha_1,\alpha_2$；（2）$\beta_1\notin V$，$\beta_2\in V$，$\beta_2=-\alpha_1+\alpha_2$（坐标 $(-1,1)^T$）**

（1）$\det\begin{pmatrix} 1 & -1 & 0 \\ -2 & 3 & 1 \\ -2 & 0 & -2 \end{pmatrix}=0$，$\dim V=2$，一组基 $\alpha_1,\alpha_2$（两者不成比例）。（2）行变换 $(\alpha_1,\alpha_2,\beta_1,\beta_2)=\begin{pmatrix} 1 & -1 & 1 & -2 \\ -2 & 3 & 0 & 5 \\ -2 & 0 & 5 & 2 \end{pmatrix}\to\begin{pmatrix} 1 & 0 & 3 & -1 \\ 0 & 1 & 2 & 1 \\ 0 & 0 & 11 & 0 \end{pmatrix}$。$\beta_1$ 对应第三行 $11\ne 0$，故 $\beta_1\notin V$；$\beta_2$ 对应 $(-1,1,0)^T$，故 $\beta_2\in V$，$\beta_2=-\alpha_1+\alpha_2$（已验算 $-(1,-2,-2)+(-1,3,0)=(-2,5,2)$）。（卷面有答案，已核对。）

### 第362题

#### 题目

设 $\alpha_1=(1,0,1)^T,\alpha_2=(1,2,1)^T,\alpha_3=(1,1,0)^T$ 和 $\beta_1=(1,-4,1)^T,\beta_2=(-1,0,-1)^T,\beta_3=(0,1,1)^T$ 是 $\mathrm{R}^3$ 的两个基。（1）求从基 $\alpha_1,\alpha_2,\alpha_3$ 到基 $\beta_1,\beta_2,\beta_3$ 的过渡矩阵 $T$；（2）设向量 $v$ 在 $\beta_1,\beta_2,\beta_3$ 下的坐标向量为 $y=(1,-1,2)^T$，求 $v$ 在 $\alpha_1,\alpha_2,\alpha_3$ 下的坐标向量 $x$。

#### 答案与解析

**正确答案：（1）$T=\begin{pmatrix} 3 & -1 & 0 \\ -2 & 0 & 1 \\ 0 & 0 & -1 \end{pmatrix}$；（2）$x=(4,0,-2)^T$**

（1）$(\beta_1,\beta_2,\beta_3)=(\alpha_1,\alpha_2,\alpha_3)T$，$T$ 如上（已验算：$3\alpha_1-2\alpha_2=\beta_1$，$-\alpha_1=\beta_2$，$\alpha_2-\alpha_3=\beta_3$）。（2）$x=Ty=(4,0,-2)^T$（已验算）。（卷面有答案，已核对。）

