# exam-2022-a

> 来源：`exam/2020-积分变换与场论+A卷（期末卷）.docx`（共6页，14题；卷头课程“积分变换与场论B”、考试日期2022年11月A卷，闭卷，与文件名年份不一致，以卷头为准；卷头附 $F[e^{-\beta|t|}]$ 公式；卷面无答案，全部独立求解；四、通量部分因等值线不封闭未收）

## 题组一：一、填空（30分）

### 第1题

#### 题目

$f(t)$ 的傅立叶变换的定义 __________，$\cos t$ 的广义傅立叶变换为 __________．

#### 答案与解析

**正确答案：$F(\omega)=\displaystyle\int_{-\infty}^{+\infty}f(t)e^{-i\omega t}\,\mathrm{d}t$；$\pi[\delta(\omega+1)+\delta(\omega-1)]$**

第一空为 $Fourier$ 变换定义。第二空：$\cos t=(e^{it}+e^{-it})/2$，由频移性质及 $\mathscr{F}[1]=2\pi\delta(\omega)$ 得 $\pi[\delta(\omega-1)+\delta(\omega+1)]$。

### 第2题

#### 题目

广义积分 $\int_0^{\infty}t\,e^{-t-st}\,\mathrm{d}t$ 在 $s$ 满足 __________ 时收敛，积分值为 __________．

#### 答案与解析

**正确答案：$\mathrm{Re}\,s>-1$ 时收敛；积分值为 $\dfrac{1}{(s+1)^2}$**

被积函数 $=te^{-(s+1)t}$，当 $\mathrm{Re}(s+1)>0$ 即 $\mathrm{Re}\,s>-1$ 时指数衰减，积分收敛；由 $\int_0^{+\infty}te^{-pt}\,\mathrm{d}t=1/p^2$（$\mathrm{Re}\,p>0$）得值为 $1/(s+1)^2$。

### 第3题

#### 题目

数量场 $u=\arctan(\frac{y^2+z^2}{x^2})$ 过 $(1,1,1)$ 点的等值面方程为 __________，在 $(1,1,1)$ 点沿矢端曲线 $\vec{A}=(t,t^2,t^3)$ 朝 $t$ 增大一方的方向导数为 __________．

#### 答案与解析

**正确答案：等值面为 $y^2+z^2=2x^2$；方向导数为 $\dfrac{6}{5\sqrt{14}}$（即 $\dfrac{3\sqrt{14}}{35}$）**

$u(1,1,1)=\arctan 2$，故等值面为 $(y^2+z^2)/x^2=2$。梯度：记 $v=(y^2+z^2)/x^2$，$\mathrm{grad}\,u=\frac{1}{1+v^2}(-\frac{2(y^2+z^2)}{x^3},\frac{2y}{x^2},\frac{2z}{x^2})$，在 $(1,1,1)$ 处 $v=2$，梯度 $=(-\frac45,\frac25,\frac25)$。曲线在 $t=1$ 处切向量 $(1,2t,3t^2)|_{t=1}=(1,2,3)$，单位化除以 $\sqrt{14}$，方向导数 $=(-\frac45+\frac45+\frac65)/\sqrt{14}=\frac{6}{5\sqrt{14}}$。

### 第4题

#### 题目

$F=x\mathbf{i}+y\mathbf{j}+2z\mathbf{k}$ 的散度 __________ 和旋度 __________．

#### 答案与解析

**正确答案：散度为 $4$；旋度为 $\vec{0}$**

散度 $=1+1+2=4$；旋度 $=(0,0,0)$。

### 第5题

#### 题目

函数 $\delta(t)$ 和 $e^{-t^2}$ 的傅里叶意义下的卷积为 __________．

#### 答案与解析

**正确答案：$e^{-t^2}$**

$\delta$ 函数是卷积的单位元，$\delta(t)*e^{-t^2}=e^{-t^2}$。

### 第6题

#### 题目

$u=x^2+y^2+z^2$ 是否为调和函数 __________．

#### 答案与解析

**正确答案：不是**

$\Delta u=u_{xx}+u_{yy}+u_{zz}=2+2+2=6\ne 0$，故不是调和函数。

## 题组二：二、指数衰减函数

### 第7题

#### 题目

（8分）求指数衰减函数 $f(t)=\begin{cases}0,&t<0\\e^{-\beta t},&t\ge 0\end{cases}$ 的傅立叶变换，其中 $\beta>0$．

#### 答案与解析

**正确答案：$F(\omega)=\dfrac{1}{\beta+i\omega}$**

$F(\omega)=\int_0^{+\infty}e^{-\beta t}e^{-i\omega t}\,\mathrm{d}t=\int_0^{+\infty}e^{-(\beta+i\omega)t}\,\mathrm{d}t=\frac{1}{\beta+i\omega}$。

## 题组三：三、常微分方程

### 第8题

#### 题目

（8分）求常微分方程 $y''(t)-y(t)=-f(t)$ 解的表达式．

#### 答案与解析

**正确答案：$y(t)=\dfrac{1}{2\pi}\displaystyle\int_{-\infty}^{+\infty}\dfrac{F(\omega)}{1+\omega^2}e^{i\omega t}\,\mathrm{d}\omega=\dfrac12\int_{-\infty}^{+\infty}f(\tau)e^{-|t-\tau|}\,\mathrm{d}\tau$（$F$ 为 $f$ 的 $Fourier$ 变换）**

取 $Fourier$ 变换：$(-\omega^2-1)Y(\omega)=-F(\omega)$，得 $Y(\omega)=F(\omega)/(1+\omega^2)$，逆变换得积分表达式。又 $\mathscr{F}^{-1}[1/(1+\omega^2)]=\frac12e^{-|t|}$，由卷积定理得卷积表达式 $y=f*\frac12e^{-|\cdot|}$。

## 题组四：四、平面向量场

### 第9题

#### 题目

（8分）已知平面向量场 $\mathbf{A}=(a^2-y^2)x\mathbf{i}+x^2y\mathbf{j}$，其中 $a$ 为常数，求 $\mathrm{div}\,\mathbf{A}$ 在点 $(2,1)$ 处的方向导数的最大值．（注：原题另有“穿出 $\mathrm{div}\,\mathbf{A}=0$ 等值线的通量”一问，因 $\mathrm{div}\,\mathbf{A}=a^2+x^2-y^2=0$ 为双曲线、不封闭，通量无从谈起，系原题命制疏漏，未收。）

#### 答案与解析

**正确答案：$2\sqrt{5}$**

$\mathrm{div}\,\mathbf{A}=(a^2-y^2)+x^2=a^2+x^2-y^2$，梯度为 $(2x,-2y)$，在 $(2,1)$ 处为 $(4,-2)$。方向导数最大值 $=|(4,-2)|=2\sqrt{5}$。

## 题组五：五、调和函数

### 第10题

#### 题目

（8分）请确定 $a$ 的值使得函数 $u=x^2+ay^2$ 为调和函数，并给出其对应的共轭调和函数．

#### 答案与解析

**正确答案：$a=-1$；共轭调和函数 $v=2xy+C$（$C$ 为常数）**

$\Delta u=2+2a=0$ 得 $a=-1$。由柯西–黎曼条件 $v_y=u_x=2x$，$v_x=-u_y=2y$，积分得 $v=2xy+C$。

## 题组六：六、积分方程

### 第11题

#### 题目

（8分）求解关于 $f(x)$ 的积分方程 $\int_{-\infty}^{+\infty}f(x-\xi)f(\xi)\,\mathrm{d}\xi=\frac{1}{x^2+a^2}$（$a>0$）．

#### 答案与解析

**正确答案：$f(x)=\dfrac{2\sqrt{a}}{\sqrt{\pi}\,(4x^2+a^2)}$（取正值分支；相差一负号亦为解）**

方程即 $f*f=g$，$g(x)=1/(x^2+a^2)$。取变换：$F^2(\omega)=\frac{\pi}{a}e^{-a|\omega|}$，取正分支 $F(\omega)=\sqrt{\pi/a}\,e^{-(a/2)|\omega|}$。由 $\mathscr{F}^{-1}[e^{-c|\omega|}]=\frac{c}{\pi(c^2+x^2)}$（$c=a/2$）得 $f(x)=\sqrt{\pi/a}\cdot\frac{a/2}{\pi(x^2+a^2/4)}=\frac{2\sqrt{a}}{\sqrt{\pi}(4x^2+a^2)}$。回代频域验算 $F^2=(\pi/a)e^{-a|\omega|}$ 成立。

## 题组七：七、正弦函数

### 第12题

#### 题目

（10分）求正弦函数 $f(t)=\sin kt$ 的拉普拉斯变换（要求写出成立的区域）．

#### 答案与解析

**正确答案：$\mathscr{L}[\sin kt]=\dfrac{k}{s^2+k^2}$，成立区域 $\mathrm{Re}\,s>0$（$k$ 为实数时；$k$ 为复数时为 $\mathrm{Re}\,s>|\mathrm{Im}\,k|$）**

由定义 $\int_0^{+\infty}\sin kt\cdot e^{-st}\,\mathrm{d}t$，$k$ 为实数时当 $\mathrm{Re}\,s>0$ 收敛，积分得 $k/(s^2+k^2)$。

## 题组八：八、微分方程组

### 第13题

#### 题目

（10分）求解微分方程组 $\begin{cases}x''(t)=x(t)-y'(t)+y(t)\\y''(t)=2x'(t)+2x(t)+y(t)+e^{-t}\end{cases}$，其中 $t>0$，$x(0)=0$，$x'(0)=-1$，$y(0)=1$，$y'(0)=1$．

#### 答案与解析

**正确答案：$x(t)=-\dfrac12e^{-t}-\dfrac12te^{-t}+\dfrac12\cos t-\sin t$，$y(t)=\dfrac12e^{-t}+\dfrac12\cos t+\dfrac32\sin t$**

取变换：$(s^2-1)X+(s-1)Y=0$，即 $Y=-(s+1)X$；$(s^2-1)Y-(2s+2)X=s+1+\frac{1}{s+1}$。代入得 $X(s)=-\frac{s^2+2s+2}{(s^2+1)(s+1)^2}=-\frac{1/2}{s+1}-\frac{1/2}{(s+1)^2}+\frac{s/2-1}{s^2+1}$，逆变换得 $x(t)$；$Y(s)=\frac{s^2+2s+2}{(s^2+1)(s+1)}=\frac{1/2}{s+1}+\frac{s/2+3/2}{s^2+1}$，逆变换得 $y(t)$。经回代初值与原方程验算成立。

## 题组九：九、积分计算

### 第14题

#### 题目

（10分）计算积分 $f(t)=\int_0^{\infty}\frac{\sin(tx)}{x(x^2+a^2)}\,\mathrm{d}x$（$a>0$，$t>0$）．

#### 答案与解析

**正确答案：$f(t)=\dfrac{\pi}{2a^2}(1-e^{-at})$**

记 $I(t)=\int_0^{\infty}\frac{\sin(tx)}{x(x^2+a^2)}\,\mathrm{d}x$，$I(0)=0$。对 $t$ 求导：$I'(t)=\int_0^{\infty}\frac{\cos(tx)}{x^2+a^2}\,\mathrm{d}x=\frac{\pi}{2a}e^{-at}$（标准余弦积分）。积分得 $I(t)=\frac{\pi}{2a}\int_0^te^{-au}\,\mathrm{d}u=\frac{\pi}{2a^2}(1-e^{-at})$。
