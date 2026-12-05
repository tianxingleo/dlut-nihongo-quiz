# ch2b-exercise

> 来源：`ppt_2025_张旭/2-b_2-3和2-4节习题.pdf`（共 20 页，16 题；原卷题号为1–7、9–17，无第8题）

## 题组一：2-3和2-4节行列式计算习题

### 第1题

#### 题目

原1题。计算 $n$ 阶行列式 $\begin{vmatrix}0&1&\cdots&1&1\\1&0&\cdots&1&1\\\vdots&\vdots&&\vdots&\vdots\\1&1&\cdots&0&1\\1&1&\cdots&1&0\end{vmatrix}$（对角元为0，其余为1）。

#### 答案与解析

**正确答案：$(-1)^{n-1}(n-1)$**

按各行（列）元素和相等的方法计算：各行元素和均为 $n-1$，把第2至第 $n$ 列都加到第1列，提出公因子 $n-1$，再作 $r_i-r_1$（$i=2,\cdots,n$）化为上三角（主对角元为 $1,-1,\cdots,-1$），得 $(n-1)(-1)^{n-1}$。（卷面仅提示方法，无最终答案；答案独立求解。）

### 第2题

#### 题目

原2题。计算 $\begin{vmatrix}4&3&2&1\\3&3&2&1\\2&2&2&1\\1&1&1&1\end{vmatrix}$。

#### 答案与解析

**正确答案：$1$**

作 $c_1-c_2$、$c_2-c_3$、$c_3-c_4$ 化为上三角 $\begin{vmatrix}1&1&1&1\\0&1&1&1\\0&0&1&1\\0&0&0&1\end{vmatrix}$，主对角元全为1，故值为1。（卷面有答案，已核对。）

### 第3题

#### 题目

原3题。计算 $D_n=\begin{vmatrix}1&2&2&\cdots&2\\2&2&2&\cdots&2\\2&2&3&\cdots&2\\\vdots&\vdots&\vdots&&\vdots\\2&2&2&\cdots&n\end{vmatrix}$。

#### 答案与解析

**正确答案：$-2(n-2)!$**

从第2行开始每行减去第1行，得 $\begin{vmatrix}1&2&2&\cdots&2\\1&0&0&\cdots&0\\1&0&1&\cdots&0\\\vdots&\vdots&\vdots&\ddots&\vdots\\1&0&0&\cdots&n-2\end{vmatrix}$；按第2行展开得 $-\begin{vmatrix}2&2&\cdots&2\\0&1&\cdots&0\\\vdots&&\ddots&\\0&\cdots&&n-2\end{vmatrix}=-2(n-2)!$。（卷面有答案，已核对。）

### 第4题

#### 题目

原4题。计算 $\begin{vmatrix}0&a&a&a&a\\a&b&a&a&a\\a&a&b&a&a\\a&a&a&b&a\\a&a&a&a&b\end{vmatrix}$。

#### 答案与解析

**正确答案：$4a^2(a-b)^3$**

第2、3、4、5行分别减去第1行，得箭形行列式 $\begin{vmatrix}0&a&a&a&a\\a&b-a&0&0&0\\a&0&b-a&0&0\\a&0&0&b-a&0\\a&0&0&0&b-a\end{vmatrix}$，展开得 $-4a^2(b-a)^3=4a^2(a-b)^3$。（卷面有答案，已核对。）

### 第5题

#### 题目

原5题。计算 $\begin{vmatrix}1&1&\cdots&1\\x_1+1&x_2+1&\cdots&x_n+1\\x_1^2+x_1&x_2^2+x_2&\cdots&x_n^2+x_n\\\vdots&\vdots&&\vdots\\x_1^{n-1}+x_1^{n-2}&x_2^{n-1}+x_2^{n-2}&\cdots&x_n^{n-1}+x_n^{n-2}\end{vmatrix}$。

#### 答案与解析

**正确答案：$\prod_{1\le i<j\le n}(x_j-x_i)$**

类似于范德蒙行列式，自上而下按顺序进行倍加行变换 $r_2-r_1,r_3-r_2,\cdots,r_n-r_{n-1}$（每步用已更新的上一行）：第2行化为 $x_1,\cdots,x_n$，第3行 $(x_i^2+x_i)-x_i=x_i^2$，依此类推化为范德蒙行列式 $\begin{vmatrix}1&1&\cdots&1\\x_1&x_2&\cdots&x_n\\\vdots&&&\vdots\\x_1^{n-1}&x_2^{n-1}&\cdots&x_n^{n-1}\end{vmatrix}=\prod_{1\le i<j\le n}(x_j-x_i)$。（卷面化到范德蒙形，最终乘积公式独立补全。）

### 第6题

#### 题目

原6题。若 $A=(a_{ij})_{n\times n}$（$n>1$）的对角元都是 $a$，非对角元除 $a_{1n}=a_{n1}=1$ 外都是0，则 $\det(A)=a^{n-2}(a^2-1)$。

#### 答案与解析

**正确答案：$\det(A)=a^{n-2}(a^2-1)$**

解法一：$|A|=\begin{vmatrix}a&0&\cdots&1\\0&a&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\1&0&\cdots&a\end{vmatrix}$，按第一列直接展开得 $a$ 乘 $(n-1)$ 阶对角阵行列式加 $(-1)^{n+1}$ 乘余子式，后者再按第1行展开得 $(-1)^{2n+1}a^{n-2}$，合计 $a^n-a^{n-2}=a^{n-2}(a^2-1)$。解法二：按第二列直接展开得 $n-1$ 阶同形行列式，继续按第二列展开得 $n-2$ 阶，依此类推得 $a^{n-2}\begin{vmatrix}a&1\\1&a\end{vmatrix}=a^{n-2}(a^2-1)$。（卷面有两种解法，已核对。）

### 第7题

#### 题目

原7题。证明 $\begin{vmatrix}a_0&-1&0&\cdots&0&0\\a_1&x&-1&\cdots&0&0\\\vdots&\vdots&\vdots&&\vdots&\vdots\\a_{n-2}&0&0&\cdots&x&-1\\a_{n-1}&0&0&\cdots&0&x\end{vmatrix}=a_0x^{n-1}+a_1x^{n-2}+\cdots+a_{n-1}$（第一列为 $a_0,\cdots,a_{n-1}$，$(1,2)$ 元为 $-1$，第2至 $n$ 行主对角元为 $x$、上次对角元为 $-1$，其余为0）。

#### 答案与解析

**正确答案：逐行展开（解法一）或倍加列变换化简后按第1列展开（解法二），均得右端多项式**

解法一：按第一行直接展开，$D=a_0x^{n-1}+$（$n-1$ 阶同形行列式）；继续按第一行展开，依次得 $a_1x^{n-2},a_2x^{n-3},\cdots$，最后 $\begin{vmatrix}a_{n-2}&-1\\a_{n-1}&x\end{vmatrix}=a_{n-2}x+a_{n-1}$，合计即右端。解法二：用倍加列变换 $c_1+a_0c_2$，$c_1+(a_1+a_0x)c_3$，$\cdots$，$c_1+(a_{n-2}+\cdots+a_0x^{n-2})c_n$ 将第1列中 $a_0,a_1,\cdots,a_{n-2}$ 化为0，第1列只剩末元 $a_{n-1}+\cdots+a_0x^{n-1}$，按第1列展开得 $(-1)^{n+1}(a_{n-1}+\cdots+a_0x^{n-1})(-1)^{n-1}=a_0x^{n-1}+\cdots+a_{n-1}$。（卷面有两种解法，已核对。）

### 第8题

#### 题目

原9题。计算 $n+1$ 阶行列式 $\begin{vmatrix}a^n&(a-1)^n&\cdots&(a-n)^n\\a^{n-1}&(a-1)^{n-1}&\cdots&(a-n)^{n-1}\\\vdots&\vdots&&\vdots\\a&(a-1)&\cdots&(a-n)\\1&1&\cdots&1\end{vmatrix}$。

#### 答案与解析

**正确答案：$\prod_{k=1}^{n}k!$**

依次对调行（共 $n(n+1)/2$ 次）化为范德蒙形的转置，再依次对调列（共 $n(n+1)/2$ 次）化为标准范德蒙 $\begin{vmatrix}1&1&\cdots&1\\(a-n)&(a-n+1)&\cdots&a\\\vdots&&&\vdots\\(a-n)^n&(a-n+1)^n&\cdots&a^n\end{vmatrix}$，符号 $(-1)^{2\cdot n(n+1)/2}=1$，值为 $\prod_{0\le i<j\le n}(j-i)=\prod_{k=1}^{n}k!$。（卷面有答案，已核对。）

### 第9题

#### 题目

原10题。证明 $\begin{vmatrix}x_1&a&\cdots&a\\a&x_2&\cdots&a\\\vdots&&\ddots&\vdots\\a&\cdots&&x_n\end{vmatrix}=(1+\sum_{k=1}^{n}\frac{a}{x_k-a})\prod_{k=1}^{n}(x_k-a)$（设 $x_k\ne a$）。

#### 答案与解析

**正确答案：$r_i-r_1$ 化箭形，再 $c_1+\frac{x_1-a}{x_k-a}c_k$ 化上三角，整理即得右端**

作 $r_2-r_1,r_3-r_1,\cdots,r_n-r_1$ 可得箭形行列式；再作 $c_1+\frac{x_1-a}{x_2-a}c_2,\cdots,c_1+\frac{x_1-a}{x_n-a}c_n$ 化为上三角，主对角元为 $x_1+\sum_{k=2}^{n}\frac{x_1-a}{x_k-a}a,x_2-a,\cdots,x_n-a$；行列式 $=(x_1+\sum_{k=2}^{n}\frac{x_1-a}{x_k-a}a)\prod_{k=2}^{n}(x_k-a)$，括号内 $x_1=(x_1-a)+\frac{x_1-a}{x_1-a}a$，合并得 $(x_1-a)(1+\sum_{k=1}^{n}\frac{a}{x_k-a})\prod_{k=2}^{n}(x_k-a)=(1+\sum_{k=1}^{n}\frac{a}{x_k-a})\prod_{k=1}^{n}(x_k-a)$。（卷面有证明，已核对。）

### 第10题

#### 题目

原11题。计算分块行列式 $D=\begin{vmatrix}a_{11}&a_{12}&a_{13}&a_{14}&a_{15}\\a_{21}&a_{22}&a_{23}&a_{24}&a_{25}\\0&0&0&a_{34}&a_{35}\\0&0&0&a_{44}&a_{45}\\0&0&0&a_{54}&a_{55}\end{vmatrix}$。

#### 答案与解析

**正确答案：$0$**

正确分割得到分块上三角阵 $D=\begin{vmatrix}A&C\\O&B\end{vmatrix}$（取前3行、前3列为 $A$，则 $A$ 的第3行为零，左下 $2\times3$ 为零块），故 $D=|A||B|=0$。（卷面有答案，已核对。）

### 第11题

#### 题目

原12题。计算 $\begin{vmatrix}1&2&0&3&0\\0&1&0&4&0\\0&0&0&5&0\\7&11&6&5&7\\-1&8&1&8&1\end{vmatrix}$。

#### 答案与解析

**正确答案：$5$**

先对调第3、4列（变号）再分块，得 $-\begin{vmatrix}1&2&3&0&0\\0&1&4&0&0\\0&0&5&0&0\\7&11&5&6&7\\-1&8&8&1&1\end{vmatrix}$，为分块上三角阵：$-\begin{vmatrix}1&2&3\\0&1&4\\0&0&5\end{vmatrix}\begin{vmatrix}6&7\\1&1\end{vmatrix}=-5\cdot(6-7)=5$。（卷面仅化到分块形，无最终值；最终值独立求解。）

### 第12题

#### 题目

原13题。设 $A,B$ 分别为 $m,n$ 阶方阵，$C$ 为 $m\times n$ 型矩阵，$|A|=2$，$|B|=3$，则 $\begin{vmatrix}C&A\\B&O\end{vmatrix}=(\quad)$。

#### 答案与解析

**正确答案：$6(-1)^{mn}$**

这是 $m+n$ 阶行列式，用依次对调的方法把两列块交换（共 $mn$ 次相邻对调），得 $\begin{vmatrix}C&A\\B&O\end{vmatrix}=(-1)^{mn}\begin{vmatrix}A&C\\O&B\end{vmatrix}=(-1)^{mn}|A||B|=6(-1)^{mn}$。（卷面有公式，已代入数值核对。）

### 第13题

#### 题目

原14题。设 $A,B,C$ 分别为 $m,n,k$ 阶方阵，$|A|=2$，$|B|=5$，$|C|=6$，则 $\begin{vmatrix}O&O&C\\O&B&O\\A&O&O\end{vmatrix}=(\quad)$。

#### 答案与解析

**正确答案：$60(-1)^{mn+mk+nk}$**

这是 $m+n+k$ 阶行列式，用依次对调的方法：先把 $C$ 所在的 $k$ 列移到最左（$(m+n)k$ 次），化为 $\begin{vmatrix}C&O&O\\O&O&B\\O&A&O\end{vmatrix}$；再把 $B$、$A$ 列块交换（$mn$ 次），化为分块对角阵，得 $(-1)^{(m+n)k+mn}|C||B||A|=60(-1)^{mn+mk+nk}$。（卷面有公式，已代入数值核对。）

### 第14题

#### 题目

原15题。设三阶方阵 $A$ 的按列分块为 $A=[a_1,a_2,a_3]$，$|A|=2$，$B=[a_1+2a_2+3a_3,2a_1+2a_2+5a_3,a_1-a_2+2a_3]$，则满足 $B=AP$ 的三阶方阵 $P$ 和 $|B|$ 分别为（ ）。

#### 答案与解析

**正确答案：$P=\begin{pmatrix}1&2&1\\2&2&-1\\3&5&2\end{pmatrix}$，$|B|=-2$**

首先求 $P$ 矩阵：按分块矩阵的乘法考虑，$B$ 的各列是 $A$ 列向量组的线性组合，系数按列排成 $P=\begin{pmatrix}1&2&1\\2&2&-1\\3&5&2\end{pmatrix}$；$|B|=|AP|=|A||P|=2\cdot(-1)=-2$（其中 $|P|=9-14+4=-1$）。（卷面有答案，已核对。）

### 第15题

#### 题目

原16题。设 $A$ 是 $n$ 阶方阵，且 $AA^T=E$，$|A|<0$，证明：$|E+A|=0$。

#### 答案与解析

**正确答案：$|A|=-1$ 且 $|E+A|=|A||E+A|=-|E+A|$，故 $|E+A|=0$**

首先 $|AA^T|=|A||A^T|=|A|^2=|E|=1$，又因为 $|A|<0$，所以 $|A|=-1$。$|E+A|=|AA^T+A|=|A(A^T+E)|=|A(A^T+E^T)|=|A(A+E)^T|=|A||(A+E)^T|=|A||A+E|$，故 $|E+A|=|A||A+E|=-|A+E|$，所以 $|E+A|=0$。（卷面有证明，已核对。）

### 第16题

#### 题目

原17题。下面等式是否成立，成立的证明，不成立的举出反例：(1) $\begin{vmatrix}A&B\\B&A\end{vmatrix}=|A|^2-|B|^2$；(2) $\begin{vmatrix}A&B\\B&A\end{vmatrix}=|A+B|\cdot|A-B|$。

#### 答案与解析

**正确答案：(1) 不成立，反例 $A=E_2$，$B=\begin{pmatrix}0&1\\0&1\end{pmatrix}$；(2) 成立，作 $r_i+r_{i+n}$ 再 $c_{i+n}-c_i$ 化分块下三角即得**

(1) 错：取 $A=E_2$，$B=\begin{pmatrix}0&1\\0&1\end{pmatrix}$，左端4阶行列式按第1行展开：$a_{11}=1$ 的余子式 $M_{11}=\begin{vmatrix}1&0&1\\1&1&0\\1&0&1\end{vmatrix}=0$，$a_{14}=1$ 的余子式 $M_{14}=\begin{vmatrix}0&1&0\\0&1&1\\0&1&0\end{vmatrix}=0$（首列全零），其余两项为零，故左端为0，而右端 $|A|^2-|B|^2=1-0=1$，不等。(2) 对：作 $r_i+r_{i+n}$（$i=1,\cdots,n$）得 $\begin{vmatrix}A+B&B+A\\B&A\end{vmatrix}$，再作 $c_{i+n}-c_i$ 得 $\begin{vmatrix}A+B&O\\B&A-B\end{vmatrix}=|A+B|\cdot|A-B|$。（卷面有答案，已核对；(1) 左端为0的验算系补全。）
