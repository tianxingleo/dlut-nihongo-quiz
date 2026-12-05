# exam-2016-a

> 来源：`复变函数2016A.doc`（共 6 页、18 题；2016 年 7 月 22 日数学科学学院复变函数 A 卷闭卷试题，无卷面答案，答案均为独立求解）

## 题组一：填空（原卷一，每空 2 分）

### 第1题

#### 题目

$i^{1+i}=$ ______；$\ln(-1+i\sqrt{3})=$ ______。

#### 答案与解析

**正确答案：$i^{1+i}=e^{-(\pi/2+2k\pi)}[\cos(\pi/2+2k\pi)+i\sin(\pi/2+2k\pi)]$（$k\in\mathbb{Z}$，主值为 $ie^{-\pi/2}$）；$\ln(-1+i\sqrt{3})=\ln 2+\dfrac{2\pi i}{3}$**

$i^{1+i}=e^{(1+i)\mathrm{Log}\,i}=e^{(1+i)(i\pi/2+2k\pi i)}$，主值（$k=0$）为 $e^{-\pi/2+i\pi/2}=ie^{-\pi/2}$。$-1+i\sqrt3=2e^{i2\pi/3}$，主值对数为 $\ln 2+2\pi i/3$。

### 第2题

#### 题目

由 $|z-1|>4$ 确定的集合是否是单连通区域：______。

#### 答案与解析

**正确答案：不是**

该集合是圆盘 $|z-1|\le 4$ 的外部，中间有"洞"（例如圆周 $|z-1|=5$ 在集合内但其内部不完全属于集合），为复连通区域，不是单连通区域。

### 第3题

#### 题目

$\mathrm{Re}((1+i)^4)=$ ______，化简 $\dfrac{(\cos 5\theta+i\sin 5\theta)^2}{(\cos 2\theta-i\sin 2\theta)^4}=$ ______。

#### 答案与解析

**正确答案：$\mathrm{Re}((1+i)^4)=-4$；化简结果为 $\cos 18\theta+i\sin 18\theta$**

$(1+i)^2=2i$，$(1+i)^4=(2i)^2=-4$。分子 $=e^{i10\theta}$，分母 $=(e^{-i2\theta})^4=e^{-i8\theta}$，商 $=e^{i18\theta}$。

### 第4题

#### 题目

幂级数 $\displaystyle\sum_{n=0}^{\infty}\frac{1}{(1+2i)^n}z^n$ 的收敛半径为 ______，其在收敛圆内的和函数为 ______。

#### 答案与解析

**正确答案：收敛半径为 $\sqrt5$，和函数为 $\dfrac{1+2i}{1+2i-z}$**

$R=1/\lim|1/(1+2i)|=|1+2i|=\sqrt5$。收敛圆内为等比级数，和 $=1/[1-z/(1+2i)]=(1+2i)/(1+2i-z)$。

### 第5题

#### 题目

设函数 $f(z)=\dfrac{1}{(2+3z)(3-z)}$，则 $\mathrm{Res}[f(z),3]=$ ______，$\mathrm{Res}[f(z),\infty]=$ ______。

#### 答案与解析

**正确答案：$\mathrm{Res}[f(z),3]=-\dfrac{1}{11}$；$\mathrm{Res}[f(z),\infty]=0$**

$\mathrm{Res}(3)=\lim_{z\to 3}(z-3)f(z)=1/[(11)(-1)]=-1/11$。$(1/w^2)f(1/w)=1/[(2w+3)(3w-1)]$ 在 $w=0$ 处解析，留数为 $0$，故 $\mathrm{Res}[f,\infty]=0$（另 $\mathrm{Res}(-2/3)=1/11$，全部留数之和为零）。

### 第6题

#### 题目

求 $\displaystyle\oint_C z^2\,dz=$ ______，$\displaystyle\oint_C\frac{\cos z}{z^3}\,dz=$ ______，其中 $C:|z|=1$，正向。

#### 答案与解析

**正确答案：第一空为 $0$；第二空为 $-\pi i$**

$z^2$ 整函数，闭路积分为 $0$。$\cos z/z^3=z^{-3}-\frac12z^{-1}+\cdots$，留数为 $-1/2$，故积分 $=-\pi i$。

### 第7题

#### 题目

计算积分 $\displaystyle\int_1^{1+\frac{\pi}{2}i}\sin z\,dz=$ ______；解方程 $1+e^{-z}=0$ 的解为 ______。

#### 答案与解析

**正确答案：积分 $=\cos 1\cdot\left(1-\cosh\dfrac{\pi}{2}\right)+i\sin 1\sinh\dfrac{\pi}{2}$；方程解为 $z=(2k+1)\pi i$（$k\in\mathbb{Z}$）**

$\int\sin z\,dz=-\cos z$，积分 $=-\cos(1+\pi i/2)+\cos 1$；$\cos(1+\pi i/2)=\cos 1\cosh(\pi/2)-i\sin 1\sinh(\pi/2)$，整理即得上式。$e^{-z}=-1$ 得 $-z=(2k+1)\pi i$，即 $z=(2k+1)\pi i$（重编号）。

## 题组二：计算与简答题（原卷二，每题 6 分）

### 第8题

#### 题目

求 $\displaystyle\int_C \mathrm{Re}(z)\,dz$，其中 $C$ 为抛物线 $y=2x^2$ 上自点 $0$ 至点 $1+2i$ 的一段。

#### 答案与解析

**正确答案：$\dfrac12+\dfrac{4i}{3}$**

参数化 $x=t$、$y=2t^2$（$t:0\to 1$）：$z=t+2it^2$，$dz=(1+4it)dt$，$\mathrm{Re}(z)=t$，积分 $=\int_0^1t(1+4it)\,dt=1/2+4i/3$。

### 第9题

#### 题目

设 $f(z)=u+iv$ 是解析函数，且 $u=v^2$，证明：$f(z)$ 是常函数。

#### 答案与解析

**正确答案：由 $u=v^2$ 求偏导，结合柯西-黎曼方程得 $v_x=v_y=0$**

$u_x=2vv_x$，$u_y=2vv_y$。由柯西-黎曼方程 $v_y=u_x=2vv_x=-2v\cdot 2vv_y=-4v^2v_y$，即 $(1+4v^2)v_y=0$，故 $v_y=0$，进而 $u_x=0$、$v_x=-u_y=-2vv_y=0$。所有一阶偏导为零，故 $f$ 为常数。

### 第10题

#### 题目

写出 $f(z)=\dfrac{z}{(z+1)(z+2)}$ 在 $z_0=2$ 处的泰勒级数展式。

#### 答案与解析

**正确答案：记 $w=z-2$，则**

$$f(z)=\sum_{n=0}^{\infty}(-1)^n\left(\frac{1}{2\cdot 4^n}-\frac{1}{3^{n+1}}\right)w^n,\quad |w|<3$$

部分分式：$f(z)=-1/(z+1)+2/(z+2)$。$-1/(w+3)=-\sum_{n\ge 0}(-1)^nw^n/3^{n+1}$，$2/(w+4)=\sum_{n\ge 0}(-1)^nw^n/(2\cdot 4^n)$（$|w|<3$），相加即得上式。

### 第11题

#### 题目

问函数 $f(z)=x^3-y^2+i(3x^2y)$ 在何处可导，在何处解析？

#### 答案与解析

**正确答案：在实轴（$y=0$）与直线 $x=\dfrac13$ 上可导，处处不解析**

$u=x^3-y^2$，$v=3x^2y$。$u_x=3x^2\equiv v_y$ 恒成立；$u_y=-2y=-v_x=-6xy$ 当且仅当 $2y(3x-1)=0$，即 $y=0$ 或 $x=1/3$。偏导数连续，故恰在实轴与直线 $x=1/3$ 上可导；该集合无内点，故处处不解析。

### 第12题

#### 题目

求 $\displaystyle\oint_C\left[\frac{z^5}{(z-6)(z^{16}-1)}+\frac{z^2}{(z-1)^2(z^2-8)}\right]dz$，$C:|z|=2$，正向。

#### 答案与解析

**正确答案：$-\dfrac{2\cdot 6^5\pi i}{6^{16}-1}-\dfrac{32\pi i}{49}$**

第一项在圆内的极点为 $16$ 次单位根。$g_1$ 在 $z=6$ 处留数为 $6^5/(6^{16}-1)$，在 $\infty$ 处留数为 $0$（$(1/w^2)g_1(1/w)=w^{10}/[(1-6w)(1-w^{16})]$ 在 $0$ 处解析），故 $16$ 个根留数之和 $=-6^5/(6^{16}-1)$。第二项在圆内仅有二阶极点 $z=1$（$\pm 2\sqrt2$ 在圆外），留数 $=[z^2/(z^2-8)]'|_{z=1}=-16/49$。积分 $=2\pi i(-6^5/(6^{16}-1)-16/49)$，即上式。

### 第13题

#### 题目

把函数 $f(z)=\dfrac{3z}{(2-z)(2z-1)}$ 在圆环域 $\dfrac12<|z|<2$ 内展开成洛朗级数。

#### 答案与解析

**正确答案：$f(z)=\sum_{n=0}^{\infty}z^n/2^n+\sum_{n=0}^{\infty}z^{-n-1}/2^{n+1}$，即**

$$f(z)=\sum_{n=0}^{\infty}\frac{z^n}{2^n}+\sum_{n=0}^{\infty}\frac{z^{-n-1}}{2^{n+1}},\quad \frac12<|z|<2$$

部分分式：$f(z)=2/(2-z)+1/(2z-1)$。当 $1/2<|z|<2$ 时：$2/(2-z)=1/(1-z/2)=\sum_{n\ge 0}z^n/2^n$；$1/(2z-1)=(1/2z)\cdot 1/(1-1/2z)=\sum_{n\ge 0}z^{-n-1}/2^{n+1}$。相加即得上式。

### 第14题

#### 题目

设 $E=\{z:|z|=4\}$，$f(z)$ 在 $E$ 上连续，且有 $|f(z)|\le 1$。试估计积分 $\displaystyle\int_E\frac{f(z)}{z-1}\,dz$ 的一个上界。

#### 答案与解析

**正确答案：$\left|\int_E\dfrac{f(z)}{z-1}\,dz\right|\le\dfrac{8\pi}{3}$**

在 $E$ 上 $|z-1|\ge 4-1=3$，故 $|f(z)/(z-1)|\le 1/3$；$E$ 的长度为 $8\pi$。由积分估计得 $|\int_E|\le(1/3)\cdot 8\pi=8\pi/3$。

### 第15题

#### 题目

已知解析函数 $f(z)=e^y\cos x+iv(x,y)$，求 $v(x,y)$。

#### 答案与解析

**正确答案：$v(x,y)=-e^y\sin x+C$（$C$ 为实常数）**

$u=e^y\cos x$。由 $v_x=-u_y=-e^y\cos x$，$v_y=u_x=-e^y\sin x$，积分得 $v=-e^y\sin x+C$（对应 $f(z)=e^{-iz}+iC$）。

### 第16题

#### 题目

判断级数 $\displaystyle\sum_{n=2}^{\infty}\frac{i^n}{1+\ln n}$ 收敛还是发散，是条件收敛还是绝对收敛。

#### 答案与解析

**正确答案：条件收敛**

$\sum|i^n/(1+\ln n)|=\sum 1/(1+\ln n)$ 发散（与 $\sum 1/\ln n$ 比较，后者由 $\lim(n/\ln n)=\infty$ 及调和级数发散知其发散），故非绝对收敛。$i^n$ 的部分和有界，$1/(1+\ln n)$ 单调趋于零，由狄利克雷判别法级数收敛。故为条件收敛。

### 第17题

#### 题目

函数 $f(z)=\dfrac{z-\sin z}{z(z+2)^3\sin z}$ 在复平面有哪些有限奇点？若存在可去奇点 $z_0$，补充定义 $f(z_0)$，使 $f(z)$ 在 $z_0$ 解析；若存在极点，确定它的级。

#### 答案与解析

**正确答案：$z=0$ 为可去奇点（补充 $f(0)=0$）；$z=-2$ 为三阶极点；$z=k\pi$（$k=\pm 1,\pm 2,\dots$）均为一阶极点**

分子 $z-\sin z=z^3/6+\cdots$ 在 $0$ 处为 $3$ 阶零点。在 $z=0$ 处分母 $z\cdot 8\cdot z=8z^2$ 为 $2$ 阶零点，$f\sim z/48\to 0$，故可去，补充 $f(0)=0$。在 $z=-2$ 处分子 $-2+\sin 2\ne 0$，故为 $3$ 阶极点。在 $z=k\pi$（$k\ne 0$）处 $\sin z$ 为 $1$ 阶零点、分子 $k\pi\ne 0$，故为一阶极点。

## 题组三：解答题（原卷三，14 分）

### 第18题

#### 题目

设 $f(z)$ 在 $C\setminus\{0\}$ 上解析。记 $D_r:0<|z|\le r$，$\theta_1\le\arg z\le\theta_2$，以及 $\gamma_r:z=re^{i\theta}$，$\theta_1\le\theta\le\theta_2$。(1) 若 $\lim_{z\to 0}zf(z)=A$，证明：$\lim_{r\to 0}\int_{\gamma_r}f(z)\,dz=Ai(\theta_2-\theta_1)$。(2) 取 $f(z)=\dfrac{e^{iz}}{z}$，$\theta_1=0$，$\theta_2=\pi$。利用不等式 $\sin\theta\ge\dfrac{2\theta}{\pi}$（当 $0\le\theta\le\dfrac{\pi}{2}$ 时），证明：$\lim_{R\to\infty}\int_{\gamma_R}f(z)\,dz=0$。(3) 利用上述结果求积分 $\displaystyle\int_{-\infty}^{+\infty}\frac{\sin x}{x}\,dx$。

#### 答案与解析

**正确答案：(1) 拆分 $\int_{\gamma_r}(f-A/z)$ 估计趋于 $0$，主部给出 $Ai(\theta_2-\theta_1)$；(2) 估计得 $\left|\int_{\gamma_R}f\right|\le\dfrac{\pi}{R}\to 0$；(3) 积分值为 $\pi$**

(1) $\int_{\gamma_r}f\,dz=\int_{\theta_1}^{\theta_2}(A/z)\,ire^{i\theta}d\theta+\int_{\gamma_r}(f-A/z)\,dz=Ai(\theta_2-\theta_1)+\int_{\gamma_r}(zf(z)-A)/z\,dz$；$r$ 充分小时 $|zf(z)-A|<\varepsilon$，余项模 $\le\varepsilon(\theta_2-\theta_1)$，得证。(2) $|\int_{\gamma_R}f|\le\int_0^{\pi}e^{-R\sin\theta}d\theta\le 2\int_0^{\pi/2}e^{-2R\theta/\pi}d\theta=(\pi/R)(1-e^{-R})\to 0$。(3) 取上半平面挖去小半圆的围道：$e^{iz}/z$ 在围道内解析（$R$ 大半圆顺... 按正向，大半圆贡献 $\to 0$，小半圆顺时针贡献 $\to -\pi i$），得 $\int_{-\infty}^{+\infty}e^{ix}/x\,dx=\pi i$，取虚部得 $\pi$。
