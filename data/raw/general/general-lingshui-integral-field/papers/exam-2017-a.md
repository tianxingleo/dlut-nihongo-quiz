# exam-2017-a

> 来源：`exam/积分变换与场论考题2017-A.pdf`（共6页，12题；2017年11月A卷，闭卷；卷面无答案，全部独立求解）

## 题组一：一、填空（40分）

### 第1题

#### 题目

已知 $\vec{A}(t)=(1+3t^2)\vec{i}-2t^3\vec{j}+e^t\vec{k}$，则其导矢为 __________，$\int_0^1\vec{A}(t)\,\mathrm{d}t=$ __________．

#### 答案与解析

**正确答案：导矢为 $6t\vec{i}-6t^2\vec{j}+e^t\vec{k}$；积分值为 $2\vec{i}-\frac12\vec{j}+(e-1)\vec{k}$**

逐分量求导：$(1+3t^2)'=6t$，$(-2t^3)'=-6t^2$，$(e^t)'=e^t$。逐分量积分：$\int_0^1(1+3t^2)\,\mathrm{d}t=2$，$\int_0^1(-2t^3)\,\mathrm{d}t=-\frac12$，$\int_0^1e^t\,\mathrm{d}t=e-1$。

### 第2题

#### 题目

数量场 $u(x,y,z)=x^2+y^2-z^3$ 过 $(1,1,0)$ 点的等值面为 __________，该数量场在 $(1,0,1)$ 点沿 $\vec{l}=\vec{i}+2\vec{j}+2\vec{k}$ 的方向导数为 __________．

#### 答案与解析

**正确答案：等值面为 $x^2+y^2-z^3=2$；方向导数为 $-\dfrac43$**

$u(1,1,0)=2$，故等值面为 $x^2+y^2-z^3=2$。梯度 $\mathrm{grad}\,u=(2x,2y,-3z^2)$，在 $(1,0,1)$ 处为 $(2,0,-3)$；$|\vec{l}|=3$，方向导数 $=(2\cdot 1+0\cdot 2-3\cdot 2)/3=-4/3$。

### 第3题

#### 题目

矢量场 $\vec{A}=x\,\vec{i}+\sin y\,\vec{j}+e^z\,\vec{k}$ 的散度为 __________，旋度为 __________．

#### 答案与解析

**正确答案：散度为 $1+\cos y+e^z$；旋度为 $\vec{0}$**

散度 $=1+\cos y+e^z$。旋度 $=(R_y-Q_z,\,P_z-R_x,\,Q_x-P_y)=(0,0,0)$。

### 第4题

#### 题目

$\mathrm{rot}\,(\mathrm{grad}\,u)=$ __________．

#### 答案与解析

**正确答案：$0$（零矢量）**

梯度场的旋度恒为零。

### 第5题

#### 题目

$Fourier$ 卷积 $u(t)*f(t)=$ __________，$Laplace$ 卷积 $t*\sin(t)=$ __________．

#### 答案与解析

**正确答案：$u(t)*f(t)=\displaystyle\int_{-\infty}^{t}f(\tau)\,\mathrm{d}\tau$；$t*\sin t=t-\sin t$**

$u(t)*f(t)=\int_{-\infty}^{+\infty}u(t-\tau)f(\tau)\,\mathrm{d}\tau=\int_{-\infty}^{t}f(\tau)\,\mathrm{d}\tau$。$t*\sin t$ 的 $Laplace$ 变换为 $\frac{1}{s^2}\cdot\frac{1}{s^2+1}=\frac{1}{s^2}-\frac{1}{s^2+1}$，逆变换得 $t-\sin t$。

### 第6题

#### 题目

已知 $f(t)$ 的 $Laplace$ 变换为 $\frac14\ln\left(\frac{s^2}{s^2+4}\right)$，求 $f(t)=$ __________．

#### 答案与解析

**正确答案：$f(t)=-\dfrac{1}{t}\sin^2t$**

记 $F(s)=\frac14\ln\frac{s^2}{s^2+4}$，则 $F'(s)=\frac12(\frac{1}{s}-\frac{s}{s^2+4})$。由像函数的微分性质 $-tf(t)=\mathscr{L}^{-1}[F'(s)]=\frac12(1-\cos 2t)=\sin^2t$，故 $f(t)=-\frac{1}{t}\sin^2t$。

## 题组二：二、矢量线

### 第7题

#### 题目

（10分）求矢量场 $\vec{A}=y\,\vec{i}+x^2\,\vec{j}+zy\,\vec{k}$ 的通过 $(1,0,1)$ 的矢量线方程．

#### 答案与解析

**正确答案：$\begin{cases}2x^3-3y^2=2\\z=e^{x-1}\end{cases}$**

矢量线满足 $\frac{\mathrm{d}x}{y}=\frac{\mathrm{d}y}{x^2}=\frac{\mathrm{d}z}{zy}$。由前两项 $x^2\,\mathrm{d}x=y\,\mathrm{d}y$ 得 $2x^3-3y^2=C_1$；由第一、三项 $\mathrm{d}x=\frac{\mathrm{d}z}{z}$ 得 $z=C_2e^x$。代入 $(1,0,1)$ 得 $C_1=2$，$C_2=e^{-1}$。

## 题组三：三、有势场

### 第8题

#### 题目

（10分）证明矢量场 $\vec{A}=y\ln z\,\vec{i}+(\cos y+x\ln z)\,\vec{j}+\frac{xy}{z}\,\vec{k}$ 为有势场并求势函数．

#### 答案与解析

**正确答案：$\mathrm{rot}\,\vec{A}=0$ 故为有势场；取 $\vec{A}=\mathrm{grad}\,u$ 得 $u=xy\ln z+\sin y$（相差常数），按 $\vec{A}=-\mathrm{grad}\,v$ 的势函数为 $v=-xy\ln z-\sin y+C$**

$P_y=\ln z=Q_x$，$P_z=y/z=R_x$，$Q_z=x/z=R_y$，故 $\mathrm{rot}\,\vec{A}=0$。$\int P\,\mathrm{d}x=xy\ln z+\varphi(y,z)$，由 $u_y=Q$ 得 $\varphi_y=\cos y$，由 $u_z=R$ 得余项为常数，即得 $u$。

## 题组四：四、Fourier 变换

### 第9题

#### 题目

（10分）已知 $F(\omega)$ 是 $f(t)$ 的傅里叶变换，求 $g(t)=(1-t)f(1-t)$ 的傅里叶变换．

#### 答案与解析

**正确答案：$ie^{-i\omega}F'(-\omega)$**

先求 $\mathscr{F}[f(1-t)]$：令 $u=1-t$ 得 $e^{-i\omega}F(-\omega)$。再由频域微分性质，$\mathscr{F}[(1-t)h(t)]=H(\omega)-iH'(\omega)$，其中 $H(\omega)=e^{-i\omega}F(-\omega)$，$H'(\omega)=-ie^{-i\omega}F(-\omega)-e^{-i\omega}F'(-\omega)$，代入得 $e^{-i\omega}F(-\omega)-e^{-i\omega}F(-\omega)+ie^{-i\omega}F'(-\omega)=ie^{-i\omega}F'(-\omega)$。

## 题组五：五、积分方程

### 第10题

#### 题目

（10分）已知 $f(t)=\frac{1}{t^2+a^2}$（$a>0$）的傅里叶变换为 $\frac{\pi}{a}e^{-a|\omega|}$，求解积分方程 $\int_{-\infty}^{+\infty}x(t-\tau)f(\tau)\,\mathrm{d}\tau=\frac{b}{t^2+b^2}$，其中 $b>0$（设 $b>a$）．（注：原卷把未知函数亦排成 $f$ 使方程无未知元，系排印误；按标准卷积方程理解，未知函数记为 $x(t)$。）

#### 答案与解析

**正确答案：$x(t)=\dfrac{a(b-a)}{\pi b\,[t^2+(b-a)^2]}$（$b>a$）**

方程即 $x*f=g$，其中 $g(t)=\frac{b}{t^2+b^2}$。取变换：$X(\omega)\cdot\frac{\pi}{a}e^{-a|\omega|}=\frac{\pi}{b}e^{-b|\omega|}$，得 $X(\omega)=\frac{a}{b}e^{-(b-a)|\omega|}$。由 $\mathscr{F}^{-1}[e^{-c|\omega|}]=\frac{c}{\pi(c^2+t^2)}$（$c=b-a>0$）即得答案。

## 题组六：六、广义积分

### 第11题

#### 题目

（10分）利用 $Laplace$ 变换计算如下广义积分的值：$\int_0^{+\infty}\frac{e^{-at}(1-\cos t)}{t}\,\mathrm{d}t$，$a>0$．

#### 答案与解析

**正确答案：$\dfrac12\ln\dfrac{a^2+1}{a^2}$（即 $\dfrac12\ln(1+\frac{1}{a^2})$）**

记 $g(t)=e^{-at}(1-\cos t)$，$G(s)=\frac{1}{s+a}-\frac{s+a}{(s+a)^2+1}$。由 $\int_0^{+\infty}\frac{g(t)}{t}\,\mathrm{d}t=\int_0^{+\infty}G(s)\,\mathrm{d}s$ 得原式 $=[\ln(s+a)-\frac12\ln((s+a)^2+1)]_0^{+\infty}=[\frac12\ln\frac{(s+a)^2}{(s+a)^2+1}]_0^{+\infty}=0-\frac12\ln\frac{a^2}{a^2+1}=\frac12\ln\frac{a^2+1}{a^2}$。

## 题组七：七、微分方程组

### 第12题

#### 题目

（10分）求如下微分方程组的解：$\begin{cases}x''-x+y'-y=0\\y''-2x'-2x-y=e^{-t}\end{cases}$，其中 $x(0)=0$，$x'(0)=-1$，$y(0)=1$，$y'(0)=1$．

#### 答案与解析

**正确答案：$x(t)=-\dfrac12e^{-t}-\dfrac12te^{-t}+\dfrac12\cos t-\sin t$，$y(t)=\dfrac12e^{-t}+\dfrac12\cos t+\dfrac32\sin t$**

取变换：$(s^2-1)X+(s-1)Y=0$，即 $Y=-(s+1)X$；$(s^2-1)Y-(2s+2)X=s+1+\frac{1}{s+1}$。代入得 $-(s^2+1)X=\frac{(s+1)^2+1}{(s+1)^2}$，即 $X(s)=-\frac{s^2+2s+2}{(s^2+1)(s+1)^2}=-\frac{1/2}{s+1}-\frac{1/2}{(s+1)^2}+\frac{s/2-1}{s^2+1}$，逆变换得 $x(t)$；$Y(s)=\frac{s^2+2s+2}{(s^2+1)(s+1)}=\frac{1/2}{s+1}+\frac{s/2+3/2}{s^2+1}$，逆变换得 $y(t)$。经回代初值与原方程验算成立。
