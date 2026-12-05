# exam-2015-a

> 来源：`exam/积分变换与场论考题2015-A.pdf`（共6页，12题；2015年11月8日A卷，闭卷；卷头附 $F[Ae^{-\beta t^2}]$ 与 $F[e^{a|t|}]$ 公式，卷面无答案，全部独立求解）

## 题组一：一、矢量线

### 第1题

#### 题目

（10分）求矢量场 $\vec{A}=xy^2\mathbf{i}+x^2y\mathbf{j}+xyz\mathbf{k}$ 通过点 $M(1,1,2)$ 的矢量线方程．

#### 答案与解析

**正确答案：$\begin{cases}y^2=x^2\\z=2x\end{cases}$**

矢量线满足 $\frac{\mathrm{d}x}{xy^2}=\frac{\mathrm{d}y}{x^2y}=\frac{\mathrm{d}z}{xyz}$。由前两项 $x\,\mathrm{d}x=y\,\mathrm{d}y$ 得 $y^2=x^2+C_1$；由第一、三项 $xz\,\mathrm{d}x=xy\cdot y$…即 $xz\,\mathrm{d}x=y^2\,\mathrm{d}z$，代入 $y^2=x^2$ 得 $\frac{\mathrm{d}z}{z}=\frac{\mathrm{d}x}{x}$，即 $z=C_2x$。代入 $M(1,1,2)$ 得 $C_1=0$，$C_2=2$。

## 题组二：二、有势场

### 第2题

#### 题目

（10分）矢量场 $\vec{A}=(2xz\cos y+y^2z\sin x)\mathbf{i}-(x^2z\sin y+2yz\cos x)\mathbf{j}+(x^2\cos y-y^2\cos x)\mathbf{k}$ 是否为有势场，并求势函数．

#### 答案与解析

**正确答案：是有势场；取 $\vec{A}=\mathrm{grad}\,u$ 得 $u=x^2z\cos y-y^2z\cos x$（相差常数），按 $\vec{A}=-\mathrm{grad}\,v$ 的势函数为 $v=-x^2z\cos y+y^2z\cos x+C$**

记 $P,Q,R$ 为三个分量，验算：$P_y=-2xz\sin y+2yz\sin x=Q_x$，$P_z=2x\cos y+y^2\sin x=R_x$，$Q_z=-x^2\sin y-2y\cos x=R_y$，故 $\mathrm{rot}\,\vec{A}=0$，为有势场。$\int P\,\mathrm{d}x=x^2z\cos y-y^2z\cos x+\varphi(y,z)$，代入 $Q,R$ 得 $\varphi$ 为常数，即得 $u$。

## 题组三：三、管形场证明

### 第3题

#### 题目

（10分）证明 $\mathrm{grad}\,u\times\mathrm{grad}\,v$ 为管形场．

#### 答案与解析

**正确答案：$\mathrm{div}\,(\mathrm{grad}\,u\times\mathrm{grad}\,v)=0$，故为管形场（无源场）**

由恒等式 $\mathrm{div}\,(\vec{F}\times\vec{G})=\vec{G}\cdot\mathrm{rot}\,\vec{F}-\vec{F}\cdot\mathrm{rot}\,\vec{G}$，取 $\vec{F}=\mathrm{grad}\,u$，$\vec{G}=\mathrm{grad}\,v$，因梯度场无旋（$\mathrm{rot}\,\mathrm{grad}\equiv 0$），两项均为零，故散度为零，即为管形场。

## 题组四：四、数量场

### 第4题

#### 题目

（12分）（1）数量场 $u=3x^2+5y^2-2z$ 通过点 $M(1,1,3)$ 的等值面方程．

#### 答案与解析

**正确答案：$3x^2+5y^2-2z=2$**

$u(M)=3+5-6=2$，故等值面为 $3x^2+5y^2-2z=2$。

### 第5题

#### 题目

（2）数量场 $u=3x^2+5y^2-2z$ 在 $(1,0,1)$ 沿 $\vec{A}=\mathbf{i}+\mathbf{j}+3\mathbf{k}$ 的方向导数．

#### 答案与解析

**正确答案：$0$**

梯度 $\mathrm{grad}\,u=(6x,10y,-2)$，在 $(1,0,1)$ 处为 $(6,0,-2)$。$|\vec{A}|=\sqrt{11}$，方向导数 $=(6\cdot 1+0\cdot 1+(-2)\cdot 3)/\sqrt{11}=0$。

## 题组五：五、Fourier 变换

### 第6题

#### 题目

（12分）（1）若 $F(\omega)=\mathscr{F}[f(t)]$，求函数 $g(t)=(3-t)f(2t)$ 的 $Fourier$ 变换．

#### 答案与解析

**正确答案：$\dfrac32F\left(\dfrac{\omega}{2}\right)-\dfrac{i}{4}F'\left(\dfrac{\omega}{2}\right)$**

由相似性质 $\mathscr{F}[f(2t)]=\frac12F(\omega/2)$；再由线性与频域微分性质 $\mathscr{F}[t\cdot(\cdot)]=i\frac{\mathrm{d}}{\mathrm{d}\omega}$，得 $3\cdot\frac12F(\omega/2)-i\frac{\mathrm{d}}{\mathrm{d}\omega}[\frac12F(\omega/2)]=\frac32F(\omega/2)-\frac{i}{4}F'(\omega/2)$。

### 第7题

#### 题目

（2）求函数 $g(t)=\int_{-\infty}^{t}\tau e^{-\tau^2}\,\mathrm{d}\tau$ 的 $Fourier$ 变换．

#### 答案与解析

**正确答案：$-\dfrac{\sqrt{\pi}}{2}e^{-\omega^2/4}$**

先求 $\mathscr{F}[\tau e^{-\tau^2}]=i\frac{\mathrm{d}}{\mathrm{d}\omega}\mathscr{F}[e^{-\tau^2}]=i\frac{\mathrm{d}}{\mathrm{d}\omega}[\sqrt{\pi}e^{-\omega^2/4}]=-\frac{i\omega\sqrt{\pi}}{2}e^{-\omega^2/4}$（用卷头公式 $F[e^{-\beta t^2}]=\sqrt{\pi/\beta}\,e^{-\omega^2/4\beta}$）。再由积分性质 $\mathscr{F}[\int_{-\infty}^t]=\frac{F(\omega)}{i\omega}+\pi F(0)\delta(\omega)$，而 $F(0)=0$，故结果 $=-\frac{\sqrt{\pi}}{2}e^{-\omega^2/4}$。注：直接积分 $g(t)=-e^{-t^2}/2$ 也给出同一结果。

## 题组六：六、卷积

### 第8题

#### 题目

（10分）求函数 $f_1(t)=e^{-at}\cdot u(t)$ 和 $f_2(t)=\cos t\cdot u(t)$ 在 $Fourier$ 变换意义下的卷积，其中 $u(t)$ 是单位阶跃函数，$a>0$．

#### 答案与解析

**正确答案：$f_1*f_2=\dfrac{a\cos t+\sin t-ae^{-at}}{a^2+1}\,u(t)$**

两函数均为因果函数，$t>0$ 时卷积 $=\int_0^te^{-a(t-\tau)}\cos\tau\,\mathrm{d}\tau=e^{-at}\int_0^te^{a\tau}\cos\tau\,\mathrm{d}\tau=e^{-at}\cdot\frac{e^{at}(a\cos t+\sin t)-a}{a^2+1}$，即答案；$t\le 0$ 时为 $0$。

## 题组七：七、微分方程

### 第9题

#### 题目

（10分）用积分变换求解微分方程 $y''(t)-4y(t)=e^{-|t|}$．

#### 答案与解析

**正确答案：$y(t)=\dfrac{1}{6}e^{-2|t|}-\dfrac13e^{-|t|}$**

取 $Fourier$ 变换：$(-\omega^2-4)Y(\omega)=\mathscr{F}[e^{-|t|}]=\frac{2}{1+\omega^2}$（用卷头公式，$a=-1$），得 $Y(\omega)=\frac{-2}{(\omega^2+4)(\omega^2+1)}=\frac23[\frac{1}{\omega^2+4}-\frac{1}{\omega^2+1}]$。由 $\mathscr{F}^{-1}[\frac{1}{\omega^2+a^2}]=\frac{e^{-a|t|}}{2a}$ 得 $y(t)=\frac23(\frac{e^{-2|t|}}{4}-\frac{e^{-|t|}}{2})=\frac{1}{6}e^{-2|t|}-\frac13e^{-|t|}$，回代验算成立。

## 题组八：八、Laplace 逆变换

### 第10题

#### 题目

（10分）求 $F(s)=\frac{2s^2+7s+7}{(s+1)^2(s+2)}$ 的 $Laplace$ 逆变换．

#### 答案与解析

**正确答案：$f(t)=e^{-t}+2te^{-t}+e^{-2t}$（$t>0$）**

部分分式：设 $\frac{2s^2+7s+7}{(s+1)^2(s+2)}=\frac{A}{s+1}+\frac{B}{(s+1)^2}+\frac{C}{s+2}$，代入 $s=-1$ 得 $B=2$，$s=-2$ 得 $C=1$，比较 $s^2$ 系数得 $A=1$（并验算 $s$ 系数与常数项成立）。逐项逆变换即得答案。

## 题组九：九、初值问题

### 第11题

#### 题目

（10分）求方程 $x''(t)-2x'(t)+2x(t)=2e^t\cos t$ 在初值 $x(0)=x'(0)=0$ 时的解．

#### 答案与解析

**正确答案：$x(t)=te^t\sin t$**

取 $Laplace$ 变换并利用零初值得 $[(s^2-2s+2)]X(s)=\frac{2(s-1)}{(s-1)^2+1}$，即 $X(s)=\frac{2(s-1)}{[(s-1)^2+1]^2}$。因 $\mathscr{L}[t\sin t]=\frac{2s}{(s^2+1)^2}$，由位移性质得 $x(t)=e^t\cdot t\sin t$。

## 题组十：十、逆变换

### 第12题

#### 题目

（6分）$f(t)$ 的拉普拉斯变换为 $F(s)=\arctan(\frac{a}{s})$，$a$ 为非零常数，求 $f(t)$．

#### 答案与解析

**正确答案：$f(t)=\dfrac{\sin at}{t}$（$t>0$）**

$F'(s)=\frac{1}{1+(a/s)^2}\cdot(-\frac{a}{s^2})=-\frac{a}{s^2+a^2}$。由像函数的微分性质 $\mathscr{L}^{-1}[F'(s)]=-tf(t)$，而 $\mathscr{L}^{-1}[-\frac{a}{s^2+a^2}]=-\sin at$，故 $-tf(t)=-\sin at$，即 $f(t)=\frac{\sin at}{t}$。
