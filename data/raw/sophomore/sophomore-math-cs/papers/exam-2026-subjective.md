# exam-2026-subjective

> 来源：`2026年(2024级)计算机数学基础期末试题(主观题部分).pdf`（2026年1月7日，共6题；选择题暂缺）

## 题组一：2026年期末主观题

### 第1题

#### 题目

求和：$\sum_{0\le k\le n}\dfrac{(-1)^k k}{4k^2-1}$。

#### 答案与解析

**正确答案：$\dfrac{1}{4}\left(\dfrac{(-1)^n}{2n+1}-1\right)$**

$k=0$ 的项为 $0$，故只需对 $1\le k\le n$ 求和。部分分式分解 $\dfrac{k}{4k^2-1}=\dfrac{1}{4}\left(\dfrac{1}{2k-1}+\dfrac{1}{2k+1}\right)$，于是原式 $=\dfrac{1}{4}\sum_{1\le k\le n}\dfrac{(-1)^k}{2k-1}+\dfrac{1}{4}\sum_{1\le k\le n}\dfrac{(-1)^k}{2k+1}$。第二个和式换元（$k\mapsto k-1$）化为 $-\dfrac{1}{4}\sum_{2\le k\le n+1}\dfrac{(-1)^k}{2k-1}$，与第一个和式中 $2\le k\le n$ 的项逐项相消，只剩 $k=1$ 项 $-1$ 与 $k=n+1$ 项 $-\dfrac{(-1)^{n+1}}{2n+1}$，即原式 $=\dfrac{1}{4}\left(\dfrac{(-1)^n}{2n+1}-1\right)$。

### 第2题

#### 题目

抛硬币，正反各有 $1/2$ 概率，一共抛 $n$ 次。设正面朝上的次数为 $X$，使用切比雪夫不等式来证明：$P(X\ge\dfrac{3}{4}n)\le\dfrac{4}{n}$。（切比雪夫不等式：$P(|X-\mu|\ge\epsilon)\le\dfrac{\sigma^2}{\epsilon^2}$）

#### 答案与解析

**正确答案：不等式成立；要点为 $X\sim B(n,1/2)$，$\mu=n/2$，$\sigma^2=n/4$，把单侧事件放缩为双侧偏差后套用切比雪夫不等式**

$X$ 服从二项分布 $B(n,1/2)$，均值 $\mu=n/2$，方差 $\sigma^2=n/4$。事件 $\{X\ge 3n/4\}$ 蕴含 $\{|X-\mu|\ge n/4\}$，故 $P(X\ge \frac{3}{4}n)\le P(|X-\mu|\ge n/4)\le\dfrac{n/4}{(n/4)^2}=\dfrac{4}{n}$，得证。

### 第3题

#### 题目

计算：$\sum_{0\le k\le n}\left\lceil\dfrac{k}{3}\right\rceil x^k$（$0<x<1$）。

#### 答案与解析

**正确答案：记 $m=\left\lceil\dfrac{n}{3}\right\rceil$，则原式 $=(1+x+x^2)\cdot\dfrac{x-mx^{3m-2}+(m-1)x^{3m+1}}{(1-x^3)^2}+m\,x^{3m-2}\cdot\dfrac{1-x^{\,n-3m+3}}{1-x}$**

$\left\lceil\dfrac{k}{3}\right\rceil$ 取值 $j\ge 1$ 当且仅当 $k\in\{3j-2,3j-1,3j\}$（$k=0$ 时值为 $0$）。记 $m=\lceil n/3\rceil$，则 $j=1,\cdots,m-1$ 为完整组，每组贡献 $j(x^{3j-2}+x^{3j-1}+x^{3j})$，最后一组贡献 $m\sum_{k=3m-2}^{n}x^k$。完整组部分 $=(1+x+x^2)\sum_{j=1}^{m-1}jx^{3j-2}$，利用 $\sum_{j=1}^{t}jz^j=\dfrac{z-(t+1)z^{t+1}+tz^{t+2}}{(1-z)^2}$（$z=x^3$）得 $(1+x+x^2)\cdot\dfrac{x-mx^{3m-2}+(m-1)x^{3m+1}}{(1-x^3)^2}$；尾组为等比数列求和 $m\,x^{3m-2}\cdot\dfrac{1-x^{n-3m+3}}{1-x}$。两部分相加即得封闭解（$m\le 1$ 时第一部分自动为 $0$，公式对一切 $n\ge 0$ 成立）。

### 第4题

#### 题目

通过使用扰动法对 $\sum_{0\le k\le n}kH_k$ 求和，来求 $\sum_{0\le k\le n}H_k$ 的封闭解。

#### 答案与解析

**正确答案：$\sum_{0\le k\le n}H_k=(n+1)H_n-n$**

记 $T_n=\sum_{0\le k\le n}kH_k$，考虑 $T_{n+1}$ 的两种写法。掐尾项得 $T_{n+1}=(n+1)H_{n+1}+T_n$；掐首项（$k=0$ 的项为 $0$）并移项得 $T_{n+1}=\sum_{0\le k\le n}(k+1)H_{k+1}=\sum_{0\le k\le n}kH_{k+1}+\sum_{0\le k\le n}H_{k+1}$。由 $H_{k+1}=H_k+\dfrac{1}{k+1}$，上式 $=T_n+\sum_{0\le k\le n}\dfrac{k}{k+1}+S_{n+1}$，其中 $S_{n+1}=\sum_{0\le k\le n+1}H_k$（因 $H_0=0$），而 $\sum_{0\le k\le n}\dfrac{k}{k+1}=(n+1)-H_{n+1}$。联立得 $(n+1)H_{n+1}=(n+1)-H_{n+1}+S_{n+1}$，即 $S_{n+1}=(n+2)H_{n+1}-(n+1)$，亦即 $\sum_{0\le k\le n}H_k=(n+1)H_n-n$。

### 第5题

#### 题目

使用数学归纳法证明：$x^{\overline{n}}=\sum_{k=0}^{n}\left[{n\atop k}\right]x^k$。

#### 答案与解析

**正确答案：恒等式成立；对 $n$ 归纳，利用 $x^{\overline{n+1}}=x^{\overline{n}}(x+n)$ 与第一类斯特林数递推式**

$n=0$ 时两边均为 $1$。假设 $n$ 时成立，则 $x^{\overline{n+1}}=x^{\overline{n}}(x+n)=\sum_k\left[{n\atop k}\right]x^{k+1}+n\sum_k\left[{n\atop k}\right]x^k=\sum_k\left[{n\atop k-1}\right]x^k+\sum_k n\left[{n\atop k}\right]x^k=\sum_k\left(\left[{n\atop k-1}\right]+n\left[{n\atop k}\right]\right)x^k$。由第一类斯特林数基本递推式 $\left[{n+1\atop k}\right]=n\left[{n\atop k}\right]+\left[{n\atop k-1}\right]$，即得 $x^{\overline{n+1}}=\sum_k\left[{n+1\atop k}\right]x^k$，归纳成立，证毕。

### 第6题

#### 题目

根据如下两已知式：① $\binom{r}{k}=(-1)^k\binom{k-r-1}{k}$　② $\sum_{k\le n}\binom{r+k}{k}=\binom{r+n+1}{n}$，证明：$\sum_{k\le n}(-1)^k\binom{r}{k}=(-1)^n\binom{r-1}{n}$。

#### 答案与解析

**正确答案：恒等式成立；两边用上求反公式化为同一上求和**

对左边每项用已知式①：$(-1)^k\binom{r}{k}=(-1)^k(-1)^k\binom{k-r-1}{k}=\binom{k+(-r-1)}{k}$，再用已知式②（取 $r'=-r-1$）得左边 $=\binom{-r-1+n+1}{n}=\binom{n-r}{n}$。对右边用①：$(-1)^n\binom{r-1}{n}=(-1)^n(-1)^n\binom{n-r}{n}=\binom{n-r}{n}$。两边相等，得证。
