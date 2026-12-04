# homework

> 来源：`作业题汇总.pdf`（共23页，45题；第一章3题与6.4题干据卷面解答补全，6.32无题干无内容未收录）

## 题组一：作业题汇总第一章

### 第1题

#### 题目

每次跳一级或两级台阶，求跳到第 $n$ 级台阶的跳法数 $F(n)$ 的递推式。

#### 答案与解析

**正确答案：$F(n)=1\ (n=0,1)$；$F(n)=F(n-1)+F(n-2)\ (n\ge 2)$**

跳到第 $n$ 级只有两种情况：从第 $n-1$ 级跳一步，或从第 $n-2$ 级跳两步，故跳法数等于两者之和，即 $F(n)=F(n-1)+F(n-2)$（$n\ge 2$），初值 $F(0)=F(1)=1$。

### 第2题

#### 题目

$n$ 个圆最多可将平面划分成多少个区域？给出递推式并求解证明。

#### 答案与解析

**正确答案：$T_n=2+n(n-1)$（$n\ge 1$）；递推式为 $T_n=T_{n-1}+2(n-1)$（$T_1=2$）**

每增加一个圆，它与每个已存在的圆都相交，最多与每个圆有 $2$ 个交点，而所增加的区域正好与增加的交点数目相同，故 $T_n=T_{n-1}+2(n-1)$，$T_1=2$。展开得 $T_n=T_1+2(1+\cdots+(n-1))=2+n(n-1)$。归纳证明：$n=1,2,3$ 时 $T_1=2$、$T_2=4$、$T_3=8$ 均满足；设 $n=k-1$ 时 $T_{k-1}=2+(k-2)(k-1)$ 成立，则 $T_k=T_{k-1}+2(k-1)=2+(k-1)k$ 成立，证毕。

### 第3题

#### 题目

设 $n$ 个人的下标为 $0\sim(n-1)$，从 $0$ 开始报数，报到 $(m-1)$ 的退出，剩下的人继续从 $0$ 开始报数。设 $f(n,m)$ 表示 $n$ 个人报数最终胜利者的下标，求 $f(n,m)$ 的递推公式并说明推导过程。

#### 答案与解析

**正确答案：$f(n,m)=0\ (n=1)$；$f(n,m)=(f(n-1,m)+m)\bmod n\ (n\ge 2)$**

第一轮中 $n$ 个人下标为 $0,1,\cdots,n-1$，去掉第一个出局者后，下一个人作为第二轮的开始；把第二轮每个人的下标向前移动 $m$ 位：上一轮下标 $x$ 与本轮 $n-1$ 个人下标 $g(x)$ 的映射关系为 $g(x)=(x-m)\bmod n$。已知 $n-1$ 个人的胜利者下标 $x$ 后逆推，$n$ 个人的胜利者下标为 $(x+m)\bmod n$，即 $f(n,m)=(f(n-1,m)+m)\bmod n$，$f(1,m)=0$。

## 题组二：作业题汇总第二章

### 第4题

#### 题目

将和式 $\sum_{0\le k\le 5}a_k$ 与 $\sum_{0\le k^2\le 5}a_{k^2}$ 完全写开以证实你对记号 $\sum$ 的理解（注意，第二个和式有一点棘手）。

#### 答案与解析

**正确答案：$\sum_{0\le k\le 5}a_k=a_0+a_1+a_2+a_3+a_4+a_5$；$\sum_{0\le k^2\le 5}a_{k^2}=a_4+a_1+a_0+a_1+a_4$**

第一个和式 $k$ 取 $0,1,\cdots,5$，展开为 $a_0+a_1+a_2+a_3+a_4+a_5$。第二个和式中 $k$ 取遍满足 $0\le k^2\le 5$ 的全部整数，即 $k=-2,-1,0,1,2$（注意 $k$ 可取负值），对应项为 $a_4+a_1+a_0+a_1+a_4$。

### 第5题

#### 题目

将三重和式 $\sum_{1\le i<j<k\le 4}a_{ijk}$ 表示成三个重叠的和式（用三个 $\sum$）：先对 $k$，再对 $j$，再对 $i$ 求和。

#### 答案与解析

**正确答案：$\sum_{i=1}^{2}\sum_{j=i+1}^{3}\sum_{k=j+1}^{4}a_{ijk}=((a_{123}+a_{124})+a_{134})+a_{234}$**

由 $1\le i<j<k\le 4$，$i$ 至多取到 $2$，$j$ 取 $i+1$ 到 $3$，$k$ 取 $j+1$ 到 $4$，故三重和为 $\sum_{i=1}^{2}\sum_{j=i+1}^{3}\sum_{k=j+1}^{4}a_{ijk}$，完全展开得 $((a_{123}+a_{124})+a_{134})+a_{234}$。

### 第6题

#### 题目

将三重和式 $\sum_{1\le i<j<k\le 4}a_{ijk}$ 表示成三个重叠的和式（用三个 $\sum$）：先对 $i$，再对 $j$，再对 $k$ 求和。

#### 答案与解析

**正确答案：$\sum_{k=3}^{4}\sum_{j=2}^{k-1}\sum_{i=1}^{j-1}a_{ijk}=a_{123}+(a_{124}+(a_{134}+a_{234}))$**

由 $1\le i<j<k\le 4$，$k$ 至少取 $3$，$j$ 取 $2$ 到 $k-1$，$i$ 取 $1$ 到 $j-1$，故三重和为 $\sum_{k=3}^{4}\sum_{j=2}^{k-1}\sum_{i=1}^{j-1}a_{ijk}$，完全展开得 $a_{123}+(a_{124}+(a_{134}+a_{234}))$。

### 第7题

#### 题目

作为 $j$ 和 $n$ 的函数，$\sum_k[1\le j\le k\le n]$ 的值是什么？

#### 答案与解析

**正确答案：$[1\le j\le n](n-j+1)$**

该和式统计满足 $1\le j\le k\le n$ 的 $k$ 的个数：$k$ 取 $j,j+1,\cdots,n$，共 $n-j+1$ 个。因子 $[1\le j\le n]$ 是必需的，因为当 $j<1$ 或 $j>n$ 时值取 $0$。

### 第8题

#### 题目

分部求和的一般法则等价于 $\sum_{0\le k<n}(a_{k+1}-a_k)b_k=a_nb_n-a_0b_0-\sum_{0\le k<n}a_{k+1}(b_{k+1}-b_k)$（$n\ge 0$）。利用分配律、结合律和交换律直接证明这个公式。

#### 答案与解析

**正确答案：公式成立；把左边拆成两项，对第二项换元并补出边界项 $a_nb_n-a_0b_0$**

左边 $=\sum_{0\le k<n}a_{k+1}b_k-\sum_{0\le k<n}a_kb_k$。第二项换元（下标加 $1$）化为 $\sum_{0\le k+1<n}a_{k+1}b_{k+1}$，再改写求和范围为 $-1\le k<n-1$，补出 $k=-1$ 与 $k=n$ 的边界项得 $\sum_{0\le k<n}a_{k+1}b_{k+1}-a_nb_n+a_0b_0$。代回即得左边 $=a_nb_n-a_0b_0-\sum_{0\le k<n}a_{k+1}(b_{k+1}-b_k)$，得证。

### 第9题

#### 题目

将 $\sum_{k=1}^{n}k2^k$ 重新改写成多重和式 $\sum_{1\le j\le k\le n}2^k$ 的形式来对它进行计算。

#### 答案与解析

**正确答案：$n2^{n+1}-(2^{n+1}-2)$**

$1\le k\le n$ 可以改写为 $k=\sum_{1\le j\le k}1$，于是 $\sum_{k=1}^{n}k2^k=\sum_{1\le j\le k\le n}2^k=\sum_{1\le j\le n}\sum_{j\le k\le n}2^k=\sum_{1\le j\le n}(2^{n+1}-2^j)=n2^{n+1}-(2^{n+1}-2)$（用到等比数列求和公式）。

### 第10题

#### 题目

利用求和因子来求解递归式：$T_0=5$；$2T_n=nT_{n-1}+3\times n!$，$n>0$。

#### 答案与解析

**正确答案：$T_n=n!(2^{1-n}+3)$**

由公式 $s_n=\dfrac{a_{n-1}a_{n-2}\cdots a_1}{b_nb_{n-1}\cdots b_2}$，令 $s_n=\dfrac{2^{n-1}}{n!}$，乘在等式两侧得 $\dfrac{2^nT_n}{n!}=\dfrac{2^{n-1}T_{n-1}}{(n-1)!}+3\cdot 2^{n-1}$。设 $S_n=\dfrac{2^nT_n}{n!}$，则 $S_0=5$，$S_n=S_{n-1}+3\cdot 2^{n-1}$，故 $S_n=S_0+\sum_{1\le k\le n}3\cdot 2^{k-1}$，代入展开得 $T_n=n!(2^{1-n}+3)$。

### 第11题

#### 题目

记号 $\prod_{k\in K}a_k$ 表示对所有 $k\in K$ 取 $a_k$ 的乘积。为简单起见，假设仅对有限多个 $k$ 有 $a_k\ne 1$，因此不必定义无穷乘积。记号 $\prod$ 满足的法则中，有哪些与对 $\sum$ 成立的分配律、结合律以及交换律相类似？

#### 答案与解析

**正确答案：$\prod_{k\in K}a_k^c=(\prod_{k\in K}a_k)^c$；$\prod_{k\in K}a_kb_k=\prod_{k\in K}a_k\prod_{k\in K}b_k$；$\prod_{k\in K}a_k=\prod_{p(k)\in K}a_{p(k)}$；$\prod_{k\in K,j\in J}a_{j,k}=\prod_{k\in K}\prod_{j\in J}a_{j,k}$；$\prod_{k\in K}a_k=\prod_k a_k^{[k\in K]}$；$\prod_{k\in K}c=c^{\#K}$（$\#K$ 表示集合 $K$ 中元素的个数）**

乘积记号满足与求和记号平行的六条法则：幂的分配（对应常数因子提出）、乘积拆分（对应分配律）、重标号（对应变量替换）、多重乘积交换次序（对应交换律）、艾弗森括号嵌入指标集、常数连乘为幂（指数为指标集基数）。

### 第12题

#### 题目

计算和式 $\sum_{k=1}^{n}(-1)^k k/(4k^2-1)$。

#### 答案与解析

**正确答案：$\dfrac{1}{4}\left(\dfrac{(-1)^n}{2n+1}-1\right)$**

部分分式分解 $\dfrac{k}{4k^2-1}=\dfrac{1}{4}\left(\dfrac{1}{2k-1}+\dfrac{1}{2k+1}\right)$，原式 $=\dfrac{1}{4}\sum_{1\le k\le n}\dfrac{(-1)^k}{2k-1}+\dfrac{1}{4}\sum_{1\le k\le n}\dfrac{(-1)^k}{2k+1}$。第二个和式换元化为 $-\dfrac{1}{4}\sum_{2\le k\le n+1}\dfrac{(-1)^k}{2k-1}$，与第一个和式中 $2\le k\le n$ 的项逐项相消，只剩 $k=1$ 项与 $k=n+1$ 项，得 $\dfrac{1}{4}\left(\dfrac{(-1)^n}{2n+1}-1\right)$。

### 第13题

#### 题目

玩 Cribbage 纸牌游戏的人早就知道 $15=7+8=4+5+6=1+2+3+4+5$。求出将 $1050$ 表示成连贯的正整数之和的方法数（将它自身的表示“$1050$”算作是一种方法，于是，将 $15$ 表示成相连的正整数之和就有四种而不是三种方法。附带指出，了解 Cribbage 纸牌游戏的规则对这个问题没有帮助。）

#### 答案与解析

**正确答案：$12$ 种**

观察能分成 $n$ 个连续数相加的数的特点：最小的是 $1+2+\cdots+n=\sum_{1\le c\le n}c$，而 $\min+n$ 可分成 $2+3+\cdots+(n+1)$，故一般形式为 $\min+kn$（$k=0,1,\cdots$）。于是方法数 $=\sum_{n\ge 1}\sum_{k\ge 0}\left[1050=\dfrac{(1+n)n}{2}+nk\right]=\sum_{n\ge 1}\sum_{k\ge 0}[2100=(n+2k+1)n]$。可见当 $2100$ 被一个奇数和一个偶数相乘时断言成立；若 $a=\prod_{p\in P}p^{n_p}$（$P$ 为互不相同的质数集），则 $a$ 有 $\prod_{p>2}(n_p+1)$ 种连续整数相加的形式。因为 $1050=3^1\cdot 5^2\cdot 7^1\cdot 2$，所以有 $(1+1)(2+1)(1+1)=12$ 种写法。

## 题组三：作业题汇总第三章

### 第14题

#### 题目

我们在第 1 章分析约瑟夫问题时，将任意一个正整数 $n$ 表示成了 $n=2^m+l$ 的形式，其中 $0\le l<2^m$。请利用底括号或者顶括号，给出 $m$ 和 $l$ 表示成为 $n$ 的函数的显式公式。

#### 答案与解析

**正确答案：$m=\lfloor\log_2 n\rfloor$；$l=n-2^m=n-2^{\lfloor\log_2 n\rfloor}$**

由 $2^m\le n<2^{m+1}$ 取对数得 $m=\lfloor\log_2 n\rfloor$，进而 $l=n-2^m=n-2^{\lfloor\log_2 n\rfloor}$。

### 第15题

#### 题目

与一个给定实数 $x$ 距离最近的整数的公式是什么？在对等的情形下，$x$ 恰好在两个整数的中间位置，请给出一个表达式，它（a）往上舍入成整数，即舍成 $\lceil x\rceil$。

#### 答案与解析

**正确答案：$\lfloor x+0.5\rfloor$**

假设 $x$ 位于 $n$ 和 $n+1$ 之间。当 $x=n+0.5$ 时离 $x$ 最近的整数为 $n+1$；当 $x\in[n,n+0.5)$ 时为 $n$；当 $x\in[n+0.5,n+1]$ 时为 $n+1$。因此将 $x$ 加上 $0.5$ 再向下取整，即 $\lfloor x+0.5\rfloor$。

### 第16题

#### 题目

与一个给定实数 $x$ 距离最近的整数的公式是什么？在对等的情形下，$x$ 恰好在两个整数的中间位置，请给出一个表达式，它（b）向下舍入成整数，即舍成 $\lfloor x\rfloor$。

#### 答案与解析

**正确答案：$\lceil x-0.5\rceil$**

假设 $x$ 位于 $n$ 和 $n+1$ 之间。当 $x=n+0.5$ 时离 $x$ 最近的整数为 $n$；当 $x\in[n,n+0.5]$ 时为 $n$；当 $x\in(n+0.5,n+1]$ 时为 $n+1$。因此将 $x$ 减去 $0.5$ 再向上取整，即 $\lceil x-0.5\rceil$。

### 第17题

#### 题目

当 $m$ 和 $n$ 是正整数，且 $\alpha$ 是大于 $n$ 的无理数时，计算 $\left\lfloor\dfrac{\lfloor m\alpha\rfloor n}{\alpha}\right\rfloor$。

#### 答案与解析

**正确答案：$mn-1$**

$\lfloor m\alpha\rfloor=m\alpha-\{m\alpha\}$，其中 $\{m\alpha\}$ 为小数部分，故原式 $=\left\lfloor\dfrac{(m\alpha-\{m\alpha\})n}{\alpha}\right\rfloor=\left\lfloor mn-\dfrac{\{m\alpha\}n}{\alpha}\right\rfloor$。$mn$ 为整数可提出：原式 $=mn+\left\lfloor-\dfrac{\{m\alpha\}n}{\alpha}\right\rfloor$。因为 $0<\{m\alpha\}<1$、$0<n/\alpha<1$，故 $0<\dfrac{\{m\alpha\}n}{\alpha}<1$，由上下取整的反射性质与下取整定义得原式 $=mn-\left\lfloor\dfrac{\{m\alpha\}n}{\alpha}\right\rfloor=mn-1$。

### 第18题

#### 题目

当 $n$ 是正整数时，求使得 $\lfloor nx\rfloor=n\lfloor x\rfloor$ 成立的必要充分条件（你的条件应该包含 $\{x\}$）。

#### 答案与解析

**正确答案：$\{x\}<1/n$**

令 $x=\lfloor x\rfloor+\{x\}$，则 $\lfloor nx\rfloor=\lfloor n\lfloor x\rfloor+n\{x\}\rfloor=n\lfloor x\rfloor+\lfloor n\{x\}\rfloor$（$n\lfloor x\rfloor$ 为整数）。欲使等式成立则 $\lfloor n\{x\}\rfloor=0$，即 $0\le n\{x\}<1$，故 $\{x\}<1/n$ 为充要条件。

### 第19题

#### 题目

解递归式：$X_n=n$（$0\le n<m$）；$X_n=X_{n-m}+1$（$n\ge m$）。

#### 答案与解析

**正确答案：$X_n=n\bmod m+\lfloor n/m\rfloor$**

列出部分 $X_n$ 的值：$n=0,1,\cdots,m-1$ 时 $X_n=0,1,\cdots,m-1$；$n=m,m+1,\cdots,2m-1$ 时 $X_n=1,2,\cdots,m$；$n=2m,2m+1,\cdots,3m-1$ 时 $X_n=2,3,\cdots,m+1$。由此发现规律并写出表达式 $X_n=n\bmod m+\lfloor n/m\rfloor$。

### 第20题

#### 题目

证明，表达式 $\left\lceil\dfrac{2x+1}{2}\right\rceil-\left\lceil\dfrac{2x+1}{4}\right\rceil+\left\lfloor\dfrac{2x+1}{4}\right\rfloor$ 总是等于 $\lfloor x\rfloor$ 或者 $\lceil x\rceil$。每一种情形在何时会出现？

#### 答案与解析

**正确答案：$\{x\}<0.5$、或（$\lfloor x\rfloor$ 为偶数且 $\{x\}=0.5$）时等于 $\lfloor x\rfloor$；$\{x\}>0.5$、或（$\lceil x\rceil$ 为偶数且 $\{x\}=0.5$）时等于 $\lceil x\rceil$**

原式 $=\left\lceil x+\dfrac{1}{2}\right\rceil-\left(\left\lceil\dfrac{2x+1}{4}\right\rceil-\left\lfloor\dfrac{2x+1}{4}\right\rfloor\right)$。当 $\dfrac{2x+1}{4}$ 为整数（即 $\lfloor x\rfloor$ 为奇数且 $\{x\}=0.5$）时，后一项为 $0$，原式 $=\left\lceil x+\dfrac{1}{2}\right\rceil=\lceil x\rceil$；当它不是整数时，后一项为 $1$，原式 $=\left\lceil x+\dfrac{1}{2}\right\rceil-1$，$\{x\}\le 0.5$ 时为 $\lfloor x\rfloor$，$\{x\}>0.5$ 时为 $\lceil x\rceil$。综合得：$\{x\}<0.5$ 或（$\lfloor x\rfloor$ 为偶数且 $\{x\}=0.5$）时等于 $\lfloor x\rfloor$；$\{x\}>0.5$ 或（$\lceil x\rceil$ 为偶数且 $\{x\}=0.5$）时等于 $\lceil x\rceil$（$\lfloor x\rfloor$ 为偶数也可写成 $\lceil x\rceil$ 为奇数）。

### 第21题

#### 题目

给出正文中提及的证明细节：当 $\alpha<\beta$ 时，开区间 $(\alpha,\beta)$ 恰好包含 $\lceil\beta\rceil-\lfloor\alpha\rfloor-1$ 个整数。为使证明正确，为什么 $\alpha=\beta$ 的情形必须排除在外？

#### 答案与解析

**正确答案：$\alpha$ 和 $\beta$ 是任意实数且 $\alpha<\beta$ 时整数 $n$ 的个数为 $\lceil\beta\rceil-\lfloor\alpha\rfloor-1$；$\alpha=\beta$ 时公式给出 $-1$ 而实际为 $0$ 个，故须排除**

$\alpha$ 和 $\beta$ 是任意实数且 $\alpha<\beta$，当 $n$ 是整数时，有 $\alpha<n<\beta\iff\lfloor\alpha\rfloor<n<\lceil\beta\rceil$，因此 $n$ 的个数为 $\lceil\beta\rceil-\lfloor\alpha\rfloor-1$。若 $\alpha=\beta$，则 $\lceil\beta\rceil-\lfloor\alpha\rfloor-1=-1$，而事实上此时的开区间内没有整数，因此将 $\alpha=\beta$ 排除在外。

### 第22题

#### 题目

证明，对所有整数 $n$ 和所有正整数 $m$ 有 $\left\lceil\dfrac{n}{m}\right\rceil=\left\lfloor\dfrac{n+m-1}{m}\right\rfloor$。（这个恒等式给出了另一种将顶与底相互转化的方法，它用不到反射律（3.4）。）

#### 答案与解析

**正确答案：恒等式成立；设 $n=qm+r$ 分别展开两边即得**

设 $n=qm+r$，$r=n\bmod m$，则 $\left\lceil\dfrac{n}{m}\right\rceil=q+\left\lceil\dfrac{r}{m}\right\rceil$，$\left\lfloor\dfrac{n+m-1}{m}\right\rfloor=q+1+\left\lfloor\dfrac{r-1}{m}\right\rfloor$。因为 $r$ 是整数并且 $0\le r<m$，所以 $\left\lceil\dfrac{r}{m}\right\rceil=1+\left\lfloor\dfrac{r-1}{m}\right\rfloor$，故 $\left\lceil\dfrac{n}{m}\right\rceil=\left\lfloor\dfrac{n+m-1}{m}\right\rfloor$。

### 第23题

#### 题目

当 $x>0$ 时，求闭区间 $[\alpha..\beta]$ 中 $x$ 的所有倍数之和。

#### 答案与解析

**正确答案：$\dfrac{x}{2}\left(\left(\left\lfloor\dfrac{\beta}{x}\right\rfloor\right)^2-\left(\left\lceil\dfrac{\alpha}{x}\right\rceil\right)^2+\left\lfloor\dfrac{\beta}{x}\right\rfloor+\left\lceil\dfrac{\alpha}{x}\right\rceil\right)$**

$\sum_k kx[\alpha\le kx\le\beta]=x\sum_k k[\alpha/x\le k\le\beta/x]$。根据不等式法则，$\alpha/x\le k\iff\lceil\alpha/x\rceil\le k$，$k\le\beta/x\iff k\le\lfloor\beta/x\rfloor$，问题转换为整数 $k$ 的计数求和：原式 $=x\sum_k k[\lceil\alpha/x\rceil\le k\le\lfloor\beta/x\rfloor]=\dfrac{x}{2}\left(\left(\left\lfloor\dfrac{\beta}{x}\right\rfloor\right)^2-\left(\left\lceil\dfrac{\alpha}{x}\right\rceil\right)^2+\left\lfloor\dfrac{\beta}{x}\right\rfloor+\left\lceil\dfrac{\alpha}{x}\right\rceil\right)$。其中 $x\left\lceil\dfrac{\alpha}{x}\right\rceil$ 代表闭区间中首个 $x$ 的倍数，$x\left\lfloor\dfrac{\beta}{x}\right\rfloor$ 代表最后一个 $x$ 的倍数。

### 第24题

#### 题目

计算和式 $S_n=\sum_{k\ge 1}\left\lfloor n/2^k+\dfrac{1}{2}\right\rfloor$ 以及 $T_n=\sum_{k\ge 1}2^k\left\lfloor n/2^k+\dfrac{1}{2}\right\rfloor^2$。

#### 答案与解析

**正确答案：$S_n=n$；$T_n=n(n+1)$**

考察差分。$S_n-S_{n-1}=\sum_{k\ge 1}\left(\left\lfloor n/2^k+1/2\right\rfloor-\left\lfloor(n-1)/2^k+1/2\right\rfloor\right)$，其中第 $k$ 项为 $1$ 当且仅当 $n\equiv 2^{k-1}\pmod{2^k}$，即 $n$ 的 $2$ 进赋值恰为 $k-1$；每个 $n\ge 1$ 恰有一个这样的 $k$，故 $S_n-S_{n-1}=1$，由 $S_0=0$ 得 $S_n=n$。同理 $T_n-T_{n-1}$ 中仅 $k=v_2(n)+1$ 的项非零：设 $n=2^rs$（$s$ 为奇数），该项从 $\left\lfloor(s+1)/2\right\rfloor-1$ 跳到 $\left\lfloor(s+1)/2\right\rfloor$，平方差为 $s$，乘以 $2^{r+1}$ 得 $2^{r+1}s=2n$，故 $T_n-T_{n-1}=2n$，由 $T_0=0$ 得 $T_n=n(n+1)$。

### 第25题

#### 题目

证明序列 $1,2,2,3,3,3,4,4,4,4,5,5,5,5,5,\cdots$ 的第 $n$ 个元素是 $\left\lfloor\sqrt{2n}+\dfrac{1}{2}\right\rfloor$。（这个序列恰好包含 $m$ 个 $m$。）

#### 答案与解析

**正确答案：恒等式成立；值为 $k$ 的子序列下标 $n$ 满足 $\dfrac{1}{2}k(k-1)<n\le\dfrac{1}{2}k(k-1)+k$，等价变形即得 $k=\left\lfloor\sqrt{2n}+\dfrac{1}{2}\right\rfloor$**

值为 $k$ 的子序列下标 $n$ 应满足 $\dfrac{1}{2}k(k-1)<n\le\dfrac{1}{2}k(k-1)+k$，即 $k(k-1)<2n\le k(k+1)$，即 $\left(k-\dfrac{1}{2}\right)^2<2n\le\left(k+\dfrac{1}{2}\right)^2$，即 $k<\sqrt{2n}+\dfrac{1}{2}\le k+1$，因此 $k=\left\lfloor\sqrt{2n}+\dfrac{1}{2}\right\rfloor$。

## 题组四：作业题汇总第五章

### 第26题

#### 题目

当 $n$ 是给定正整数时，$k$ 的哪一个值使得 $\binom{n}{k}$ 最大？并证明你的结论。

#### 答案与解析

**正确答案：当 $k=\lfloor n/2\rfloor$ 和 $k=\lceil n/2\rceil$ 时 $\binom{n}{k}$ 取得最大值**

当 $k\le\lfloor n/2\rfloor$ 时，$\binom{n}{k+1}/\binom{n}{k}=(n-k)/(k+1)\ge 1$；当 $k\ge\lceil n/2\rceil$ 时，比值 $\le 1$。因此 $\binom{n}{k}$ 先递增后递减，在 $k=\lfloor n/2\rfloor$ 和 $k=\lceil n/2\rceil$ 时取得最大值。

### 第27题

#### 题目

证明 $\binom{n-1}{k-1}\binom{n}{k+1}\binom{n+1}{k}=\binom{n-1}{k}\binom{n}{k-1}\binom{n+1}{k+1}$。

#### 答案与解析

**正确答案：等式成立；两边分子相同、分母相同**

（1）等式两边分子相同，为 $(n-1)!n!(n+1)!$；（2）等式左边分母为 $(k-1)!(n-k)!(k+1)!(n-k-1)!k!(n+1-k)!$；（3）等式右边分母为 $k!(n-1-k)!(k-1)!(n-k+1)!(k+1)!(n-k)!$，与左边逐项对应相等（$n-k-1=n-1-k$，$n+1-k=n-k+1$）。因此等式成立。

### 第28题

#### 题目

通过上求反公式计算 $\binom{-1}{k}$。

#### 答案与解析

**正确答案：$(-1)^k[k\ge 0]$**

由上求反公式 $\binom{-1}{k}=(-1)^k\binom{k-(-1)-1}{k}=(-1)^k\binom{k}{k}=(-1)^k[k\ge 0]$。

### 第29题

#### 题目

计算 $\sum_{k\le n}\binom{n}{k}2^{k-n}$ 的结果（1）固定 $n$，对 $k$ 求和。

#### 答案与解析

**正确答案：$2^{-n}3^n[n\ge 0]$**

$\sum_{k\le n}\binom{n}{k}2^{k-n}=2^{-n}\sum_{k\le n}\binom{n}{k}2^k=2^{-n}(1+2)^n[n\ge 0]=2^{-n}3^n[n\ge 0]$（二项式定理）。

### 第30题

#### 题目

计算 $\sum_{k\le n}\binom{n}{k}2^{k-n}$ 的结果（2）固定 $k$，对 $n$ 求和。

#### 答案与解析

**正确答案：$2^{k+1}[k\ge 0]$**

$\sum_{k\le n}\binom{n}{k}2^{k-n}=[k\ge 0]\sum_{k\le n}\binom{n}{n-k}\left(\dfrac{1}{2}\right)^{n-k}=[k\ge 0]\sum_{0\le n}\binom{n+k}{n}\left(\dfrac{1}{2}\right)^n=[k\ge 0]\sum_{0\le n}\binom{-k-1}{n}\left(-\dfrac{1}{2}\right)^n=(1-1/2)^{-k-1}[k\ge 0]=2^{k+1}[k\ge 0]$。或者由母函数公式 $\dfrac{z^n}{(1-z)^{n+1}}=\sum_{k\ge 0}\binom{k}{n}z^k$，得 $[k\ge 0]\sum_{0\le n}\binom{n}{k}\left(\dfrac{1}{2}\right)^n=\dfrac{(1/2)^k}{(1-1/2)^{k+1}}=2$，故原式 $=2^{k+1}[k\ge 0]$。

### 第31题

#### 题目

应用 Vandermonde 公式 $\sum_k\binom{r}{m+k}\binom{s}{n-k}=\binom{r+s}{m+n}$（整数 $m,n$）和上求反公式来证明（1）$\sum_{k\le l}\binom{l-k}{m}\binom{s}{k-n}(-1)^k=(-1)^{l+m}\binom{s-m-1}{l-m-n}$，实数 $s$，整数 $m,n,l\ge 0$。

#### 答案与解析

**正确答案：恒等式成立；对第一项用对称性与上求反，再用 Vandermonde 公式合并**

$\sum_{k\le l}\binom{l-k}{m}\binom{s}{k-n}(-1)^k=\sum_{k\le l}\binom{l-k}{l-k-m}\binom{s}{k-n}(-1)^k=\sum_{k\le l}\binom{-m-1}{l-k-m}\binom{s}{k-n}(-1)^{l-k-m}(-1)^k=(-1)^{l-m}\sum_{k\le l}\binom{-m-1}{l-k-m}\binom{s}{k-n}=(-1)^{l+m}\sum_{k\le l}\binom{-m-1}{(l-m)-k}\binom{s}{-n+k}=(-1)^{l+m}\binom{s-m-1}{l-m-n}$，最后一步即 Vandermonde 公式，得证。

### 第32题

#### 题目

应用 Vandermonde 公式 $\sum_k\binom{r}{m+k}\binom{s}{n-k}=\binom{r+s}{m+n}$（整数 $m,n$）和上求反公式来证明（2）$\sum_{0\le k\le l}\binom{l-k}{m}\binom{k+q}{n}=\binom{l+q+1}{m+n+1}$，整数 $l,m\ge 0$，整数 $n\ge q\ge 0$。

#### 答案与解析

**正确答案：恒等式成立；在（1）中令 $s=-q-n-1$，注意 $k<0$ 的项为 $0$ 可先把求和限于 $k\ge 0$**

在（1）中令 $s=-q-n-1$，则 $\binom{s}{k-n}=\binom{-q-n-1}{k-n}$。$k<0$ 时下指标 $k-n<0$ 使该项为 $0$，故可把求和限于 $0\le k\le l$；此时 $k+q\ge 0$，上求反与对称性给出 $\binom{-q-n-1}{k-n}(-1)^k=\binom{k+q}{k-n}(-1)^n=\binom{k+q}{q+n}(-1)^n$，于是（1）左边 $=(-1)^n\sum_{0\le k\le l}\binom{l-k}{m}\binom{k+q}{q+n}$。同时（1）右边 $=(-1)^{l+m}\binom{-q-n-m-2}{l-m-n}=(-1)^{l+m}(-1)^{l-m-n}\binom{l+q+1}{l-m-n}=(-1)^n\binom{l+q+1}{m+n+q+1}$。约去 $(-1)^n$ 并记 $n'=q+n$，即得 $\sum_{0\le k\le l}\binom{l-k}{m}\binom{k+q}{n'}=\binom{l+q+1}{m+n'+1}$，得证。

### 第33题

#### 题目

证明阶乘幂也有类似的二项式定理，即（1）$(x+y)^{\underline{n}}=\sum_k\binom{n}{k}x^{\underline{k}}y^{\underline{n-k}}$。

#### 答案与解析

**正确答案：恒等式成立；把下降幂写成阶梯乘积后对二项式系数用 Vandermonde 卷积**

$(x+y)^{\underline{n}}=(x+y)(x+y-1)\cdots(x+y-n+1)=n!\binom{x+y}{n}=n!\sum_k\binom{x}{k}\binom{y}{n-k}=\sum_k\dfrac{n!}{k!(n-k)!}x^{\underline{k}}y^{\underline{n-k}}=\sum_k\binom{n}{k}x^{\underline{k}}y^{\underline{n-k}}$，得证。

### 第34题

#### 题目

证明阶乘幂也有类似的二项式定理，即（2）$(x+y)^{\overline{n}}=\sum_k\binom{n}{k}x^{\overline{k}}y^{\overline{n-k}}$。

#### 答案与解析

**正确答案：恒等式成立；利用 $x^{\overline{k}}=(-1)^k(-x)^{\underline{k}}$ 化为下降幂情形**

因为 $x^{\overline{k}}=(-1)^k(-x)^{\underline{k}}$，所以 $(x+y)^{\overline{n}}=(-1)^n(-x-y)^{\underline{n}}=(-1)^n\sum_k\binom{n}{k}(-x)^{\underline{k}}(-y)^{\underline{n-k}}=\sum_k\binom{n}{k}(-1)^k(-x)^{\underline{k}}(-1)^{n-k}(-y)^{\underline{n-k}}=\sum_k\binom{n}{k}x^{\overline{k}}y^{\overline{n-k}}$，得证。

### 第35题

#### 题目

给定整数 $n\ge 0$，计算 $\sum_{k=0}^{n}\binom{n}{k}/\left\lceil\dfrac{k+1}{2}\right\rceil$。

#### 答案与解析

**正确答案：$\dfrac{2^{n+2}-2}{n+2}$**

按 $k$ 的奇偶拆分：原式 $=\sum_{k\ge 0}\binom{n}{2k}/(k+1)+\sum_{k\ge 0}\binom{n}{2k+1}/(k+1)=\sum_{k\ge 0}\left[\binom{n}{2k}+\binom{n}{2k+1}\right]/(k+1)=\sum_{k\ge 0}\binom{n+1}{2k+1}/(k+1)$。由吸收恒等式 $\binom{n+1}{2k+1}=\binom{n+2}{2k+2}\dfrac{2k+2}{n+2}$，原式 $=\dfrac{2}{n+2}\sum_{k\ge 0}\binom{n+2}{2k+2}=\dfrac{2}{n+2}\left(\sum_{k\ge 0}\binom{n+2}{2k}-1\right)=\dfrac{2}{n+2}(2^{n+1}-1)=\dfrac{2^{n+2}-2}{n+2}$。

### 第36题

#### 题目

作为 $m$ 的函数，计算 $\sum_{0\le j\le k}\binom{-1}{j-\lfloor\sqrt{k-j}\rfloor}\binom{j}{m}\dfrac{1}{2^j}$。

#### 答案与解析

**正确答案：$4(m+1)$**

令 $t=\lfloor\sqrt{k-j}\rfloor$，则当 $j$ 固定时，具有相同 $t$ 值的 $k$ 有 $(t+1)^2-t^2=2t+1$ 个；$t>j$ 的项因下指标为负而为 $0$，因此原式 $=\sum_{0\le t\le j}\binom{-1}{j-t}\binom{j}{m}\dfrac{2t+1}{2^j}=\sum_{0\le t\le j}(-1)^{j-t}\binom{j}{m}\dfrac{2t+1}{2^j}$。因为 $\sum_{0\le t\le j}(-1)^{j-t}(2t+1)=j+1$，所以原式 $=\sum_{0\le j}\binom{j}{m}\dfrac{j+1}{2^j}=(m+1)\sum_{0\le j}\binom{j+1}{m+1}\dfrac{1}{2^j}=2(m+1)\sum_{0\le j}\binom{j+1}{m+1}\dfrac{1}{2^{j+1}}=2(m+1)\sum_{0\le j}\binom{j}{m+1}\dfrac{1}{2^j}$。根据母函数公式 $\dfrac{z^n}{(1-z)^{n+1}}=\sum_{k\ge 0}\binom{k}{n}z^k$，内层和 $=\dfrac{(1/2)^{m+1}}{(1-1/2)^{m+2}}=2$，因此原式 $=4(m+1)$。

## 题组五：作业题汇总第六章

### 第37题

#### 题目

$\{1,2,3,4\}$ 恰好有两个轮换的 $\left[{4\atop 2}\right]=11$ 个排列是什么？（轮换的形式出现在（6.4）中，而我们所需要的是 $2314$ 这样的非轮换形式。）

#### 答案与解析

**正确答案：$2314$，$2431$，$3241$，$1342$，$3124$，$4132$，$4213$，$1423$，$2143$，$3412$，$4321$**

把轮换形式转为非轮换形式：如 $[1,2,3],[4]$ 中 $1$ 后面是 $2$、$2$ 后面是 $3$、$3$ 后面是 $1$、$4$ 后面是 $4$，所以转为 $2314$。$4$ 元置换中恰有两个轮换的 $11$ 个（$8$ 个 $3+1$ 型、$3$ 个 $2+2$ 型）按此规则依次为 $2314$，$2431$，$3241$，$1342$，$3124$，$4132$，$4213$，$1423$，$2143$，$3412$，$4321$。

### 第38题

#### 题目

从一个有 $n$ 个元素的集合到一个有 $m$ 个元素的集合有 $m^n$ 个函数，其中有多少个恰好取 $k$ 个不同的函数值？

#### 答案与解析

**正确答案：$\left\{{n\atop k}\right\}m^{\underline{k}}$**

题目中刚好覆盖 $k$ 个不同的函数值意思是 $n$ 个自变量对应刚好 $k$ 个不同函数值，也就是有 $m-k$ 个元素没有对应的自变量。函数允许多对一、不许一对多：先把 $n$ 个元素分成 $k$ 组，然后每一组对应 $m$ 中的一个元素。将 $n$ 个元素的集合分成 $k$ 个非空子集的方法数为 $\left\{{n\atop k}\right\}$；从 $m$ 个元素的集合中选出 $k$ 个并排列的方法数为 $\binom{m}{k}\cdot k!=m^{\underline{k}}$。因此共有 $\left\{{n\atop k}\right\}m^{\underline{k}}$ 个。

### 第39题

#### 题目

将 $1+\dfrac{1}{3}+\dfrac{1}{5}+\cdots+\dfrac{1}{2n+1}$ 化为调和数的表达式。

#### 答案与解析

**正确答案：$H_{2n+1}-\dfrac{1}{2}H_n$**

$H_n=\dfrac{1}{1}+\dfrac{1}{2}+\cdots+\dfrac{1}{n}=\sum_{k=1}^{n}\dfrac{1}{k}$，故 $\dfrac{1}{2}H_n=\dfrac{1}{2}+\dfrac{1}{4}+\cdots+\dfrac{1}{2n}=\sum_{k=1}^{n}\dfrac{1}{2k}$。从 $H_{2n+1}$ 中减去全部偶数项即得全部奇数项，原式 $=H_{2n+1}-\dfrac{1}{2}H_n$。

### 第40题

#### 题目

求出 $\sum_{k=1}^{n}H_k^{(2)}$ 的封闭形式。

#### 答案与解析

**正确答案：$(n+1)H_n^{(2)}-H_n$**

$H_n^{(2)}=\dfrac{1}{1^2}+\dfrac{1}{2^2}+\cdots+\dfrac{1}{n^2}=\sum_{k=1}^{n}\dfrac{1}{k^2}$，故 $\sum_{k=1}^{n}H_k^{(2)}=\sum_{k=1}^{n}\sum_{j=1}^{k}\dfrac{1}{j^2}=\sum_{j=1}^{n}\sum_{k=j}^{n}\dfrac{1}{j^2}=\sum_{j=1}^{n}\dfrac{n-j+1}{j^2}=(n+1)H_n^{(2)}-H_n$。

### 第41题

#### 题目

用 $n$ 和 $H_n$ 来表示 $\sum_{k=1}^{n}H_k^2$。

#### 答案与解析

**正确答案：$(n+1)H_n^2-(2n+1)H_n+2n$**

$\sum_{k=1}^{n}H_k^2=\sum_{k=1}^{n}\sum_{j=1}^{k}\dfrac{1}{j}H_k=\sum_{j=1}^{n}\sum_{k=j}^{n}\dfrac{1}{j}H_k$。由公式 $\sum_{0\le k\le n}H_k=nH_n-n$（注意 $H_0=0$，以及 $0\le k\le n$ 与 $1\le j\le n$ 的区别），内层和 $\sum_{k=j}^{n}H_k=(n+1)H_{n+1}-jH_j-n-1+j$，于是原式 $=\sum_{j=1}^{n}\dfrac{1}{j}((n+1)H_{n+1}-jH_j-n-1+j)=(n+1)H_{n+1}H_n-(n+1)H_{n+1}+(n+1)-(n+1)H_n+n=(n+1)H_n^2-(2n+1)H_n+2n$。

## 题组六：作业题汇总第八章

### 第42题

#### 题目

证明：如果两枚灌铅的骰子具有同样的概率分布，那么出现对子的概率总是至少等于 $\dfrac{1}{6}$。

#### 答案与解析

**正确答案：对子概率 $\sum_{i=1}^{6}p_i^2\ge\dfrac{1}{6}$；由切比雪夫和不等式即得**

假设两个筛子抛出点数的概率（他俩概率相同）从小到大排序都为 $p_1,p_2,p_3,p_4,p_5,p_6$，两个筛子抛出相同点数的概率为 $p_1^2+p_2^2+p_3^2+p_4^2+p_5^2+p_6^2$。根据第二章公式（书第 $38$ 页）$\left(\sum_{k=1}^{n}a_k\right)\left(\sum_{k=1}^{n}b_k\right)\le n\sum_{k=1}^{n}a_kb_k$（$a_1\le\cdots\le a_n$ 且 $b_1\le\cdots\le b_n$），得 $6(p_1^2+\cdots+p_6^2)\ge(p_1+\cdots+p_6)^2$，故 $p_1^2+\cdots+p_6^2\ge(p_1+\cdots+p_6)^2/6=1/6$，得证。

### 第43题

#### 题目

设 $A$ 和 $B$ 是满足 $A\cup B=\Omega$ 的事件，证明 $\Pr(\omega\in A\cap B)=\Pr(\omega\in A)\Pr(\omega\in B)-\Pr(\omega\notin A)\Pr(\omega\notin B)$。

#### 答案与解析

**正确答案：等式成立；令 $p,q,r$ 为三部分概率并利用 $p+q+r=1$ 化简**

令 $p$ 表示事件 $A$ 和事件 $B$ 同时发生的概率，$q$ 表示不出现事件 $A$ 的概率，$r$ 表示不出现事件 $B$ 的概率：$p=\Pr(\omega\in A\cap B)$，$q=\Pr(\omega\notin A)$，$r=\Pr(\omega\notin B)$，并且 $p+q+r=1$。原式转换为证明 $p=(p+r)(p+q)-qr$，右边 $=(p+r)(p+q)-qr=p^2+rp+pq+rq-qr=p(p+q+r)=p=$ 左边，原式得证。

### 第44题

#### 题目

如果对所有 $k\ge 0$ 有 $\Pr(X=k)=e^{-\mu}\mu^k/k!$，就说随机变量 $X$ 服从均值为 $\mu$ 的泊松分布。（a）这样一个随机变量的概率生成函数是什么？

#### 答案与解析

**正确答案：$G_X(z)=e^{\mu(z-1)}$**

泊松分布的概率函数为 $P(X=k)=\dfrac{e^{-\mu}}{k!}\mu^k$，故 $G_X(z)=\sum_{k=0}^{\infty}P(X=k)\cdot z^k=e^{-\mu}\sum_{k=0}^{\infty}\dfrac{\mu^k\cdot z^k}{k!}=e^{-\mu}\sum_{k=0}^{\infty}\dfrac{(\mu z)^k}{k!}=e^{-\mu}\cdot e^{\mu z}=e^{\mu(z-1)}$。

### 第45题

#### 题目

如果对所有 $k\ge 0$ 有 $\Pr(X=k)=e^{-\mu}\mu^k/k!$，就说随机变量 $X$ 服从均值为 $\mu$ 的泊松分布。（b）它的均值、方差以及其他累积量等于什么？

#### 答案与解析

**正确答案：均值为 $\mu$，方差为 $\mu$，各阶累积量均为 $\mu$**

由（a）概率生成函数 $G_X(z)=e^{\mu(z-1)}$，均值 $EX=G_X'(1)=\mu e^{\mu(z-1)}|_{z=1}=\mu$；$G_X''(1)=\mu^2$，方差 $VX=G_X''(1)+G_X'(1)-(G_X'(1))^2=\mu^2+\mu-\mu^2=\mu$。累积量母函数为 $\ln G_X(e^t)=\mu(e^t-1)=\mu\sum_{k\ge 1}t^k/k!$，故各阶累积量均为 $\mu$。
