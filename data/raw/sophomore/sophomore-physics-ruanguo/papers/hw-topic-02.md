# hw-topic-02

> 来源：`hw_topic_02.pdf、hw_topic_02_ans.pdf`（共 3 页，15 题）

## 题组一：Topic 02 课后作业（力学）

### 第1题

#### 题目

(Topic 02.1) The acceleration of a motorcycle is given by $a_x(t) = At - Bt^2$, where $A = 1.50\ \mathrm{m/s^3}$ and $B = 0.120\ \mathrm{m/s^4}$. The motorcycle is at rest at the origin at time $t = 0$. (a) Find its position and velocity as functions of time. (b) Calculate the maximum velocity it attains.

#### 答案与解析

**正确答案：(a) $x(t) = At^3/6 - Bt^4/12$，$v_x(t) = At^2/2 - Bt^3/3$；(b) $v_{\max} = A^3/(6B^2) \approx 39.1\ \mathrm{m/s}$。**

(a) 初速为零、初位为零，直接积分：$v_x = \int_0^t (At' - Bt'^2)dt' = At^2/2 - Bt^3/3$，$x = \int_0^t v_x dt' = At^3/6 - Bt^4/12$。(b) 速度极大时 $a_x = 0$，即 $t = A/B$，代入得 $v_{\max} = A^3/(2B^2) - A^3/(3B^2) = A^3/(6B^2) = 3.375/0.0864 \approx 39.1\ \mathrm{m/s}$。

### 第2题

#### 题目

(Topic 02.2) An object is moving along the x-axis. At $t = 0$ it has velocity $v_{0x} = 20.0\ \mathrm{m/s}$. Starting at time $t = 0$ it has acceleration $a_x = -Ct$, where $C$ has units of $\mathrm{m/s^3}$. (a) What is the value of $C$ if the object stops in 8.00 s after $t = 0$? (b) For the value of $C$ calculated in part (a), how far does the object travel during the 8.00 s?

#### 答案与解析

**正确答案：(a) $0.625\ \mathrm{m/s^3}$；(b) $107\ \mathrm{m}$。**

(a) $v_x(t) = 20.0 - Ct^2/2$，$t = 8.00\ \mathrm{s}$ 时为零：$C = 40/64 = 0.625\ \mathrm{m/s^3}$。(b) $x(t) = 20.0t - Ct^3/6$，$x(8) = 160 - 0.625 \times 512/6 = 160 - 53.3 = 106.7 \approx 107\ \mathrm{m}$。

### 第3题

#### 题目

(Topic 02.3) At the instant $t = 0$ a particle leaves the origin and moves in the positive direction of x-axis. Its velocity varies in time as $\vec{v} = \vec{v}_0(1 - t/\tau)$, where $\vec{v}_0$ is the initial velocity of a particle (its magnitude is $v_0 = 10.0\ \mathrm{cm/s}$) and $\tau = 5.0\ \mathrm{s}$. Find (a) the x coordinate of the particle at the instants 6.0, 10, and 20 s; (b) the instants of time when the particle is at the distance 10.0 cm from the origin; (c) the distance $s$ covered by the particle during the first 4.0 and 8.0 s; draw the approximate plot $s(t)$.

#### 答案与解析

**正确答案：(a) $x = v_0t(1 - t/2\tau)$，$x(6\ \mathrm{s}) = 0.24\ \mathrm{m}$、$x(10\ \mathrm{s}) = 0$、$x(20\ \mathrm{s}) = -2.0\ \mathrm{m}$；(b) $1.1\ \mathrm{s}$、$8.9\ \mathrm{s}$、$10.9\ \mathrm{s}$；(c) $s(t) = v_0t(1 - t/2\tau)\ (t \le \tau)$，$s(t) = v_0\tau - v_0t(1 - t/2\tau)\ (t \ge \tau)$，前 4.0 s 走过 24 cm，前 8.0 s 走过 34 cm；$s(t)$ 图为从原点出发、斜率渐减、$t = \tau$ 处斜率为零、之后斜率渐增的单调上升曲线。**

(a) $x(t) = \int_0^t v_0(1 - t'/\tau)dt' = v_0t(1 - t/2\tau)$。代入 $v_0 = 10.0\ \mathrm{cm/s}$、$\tau = 5.0\ \mathrm{s}$：$x(6) = 60(1 - 0.6) = 24\ \mathrm{cm}$；$x(10) = 100(1 - 1) = 0$；$x(20) = 200(1 - 2) = -200\ \mathrm{cm} = -2.0\ \mathrm{m}$。(b) $|10t - t^2| = 10$（cm 制）：$10t - t^2 = 10$ 得 $t = 5 \pm \sqrt{15} = 1.13$、$8.87\ \mathrm{s}$；$10t - t^2 = -10$ 得 $t = 5 + \sqrt{35} = 10.9\ \mathrm{s}$（舍负根）。(c) $t = \tau = 5\ \mathrm{s}$ 时速度为零而折返：$t \le \tau$ 时路程即位移 $s = x(t)$，$s(4) = 40 - 16 = 24\ \mathrm{cm}$；$t \ge \tau$ 时 $s = 2x(\tau) - x(t) = v_0\tau - v_0t(1 - t/2\tau)$，$s(8) = 50 - 16 = 34\ \mathrm{cm}$。$s(t)$ 单调递增，$t = \tau$ 处切线水平（速度为零），两侧斜率（速率）先减后增。

### 第4题

#### 题目

(Topic 02.4) A radius vector of a particle varies in time as $\vec{r} = t(1 - \alpha t)\vec{c}$, where $\vec{c}$ is a constant vector and $\alpha$ is a constant positive factor. Find (a) the velocity $\vec{v}$ and acceleration $\vec{a}$ of the particle as the functions of time; (b) the time interval $\Delta t$ needed to return to the initial position (we start the motion at $t = 0$), and the distance $s$ covered during this time.

#### 答案与解析

**正确答案：(a) $\vec{v} = \vec{c}(1 - 2\alpha t)$，$\vec{a} = -2\alpha\vec{c}$（常量）；(b) $\Delta t = 1/\alpha$，$s = c/(2\alpha)$。**

(a) 直接求导：$\vec{v} = d\vec{r}/dt = (1 - 2\alpha t)\vec{c}$，$\vec{a} = d\vec{v}/dt = -2\alpha\vec{c}$。(b) 回到起点要求 $t(1 - \alpha t) = 0$（$t > 0$），得 $\Delta t = 1/\alpha$。运动沿 $\vec{c}$ 方向做一维往返，$t = 1/2\alpha$ 时速度为零，最大位移 $|\vec{r}| = c/4\alpha$，故路程 $s = 2 \times c/4\alpha = c/2\alpha$。

### 第5题

#### 题目

(Topic 02.5) A faulty model rocket moves in the xy-plane (the positive y-direction is vertically upward). The rocket's acceleration has components $a_x(t) = \alpha t^2$ and $a_y(t) = \beta - \gamma t$, where $\alpha = 2.50\ \mathrm{m/s^4}$, $\beta = 9.00\ \mathrm{m/s^2}$, and $\gamma = 1.40\ \mathrm{m/s^3}$. At $t = 0$ the rocket is at the origin and has velocity $\vec{v}_0 = v_{0x}\hat{i} + v_{0y}\hat{j}$ with $v_{0x} = 1.00\ \mathrm{m/s}$ and $v_{0y} = 7.00\ \mathrm{m/s}$. (a) Calculate the velocity and position vectors as functions of time. (b) What is the maximum height reached by the rocket? (c) What is the horizontal displacement of the rocket when it returns to $y = 0$?

#### 答案与解析

**正确答案：(a) $v_x = v_{0x} + \alpha t^3/3 = (1.00 + 0.833t^3)\ \mathrm{m/s}$，$v_y = v_{0y} + \beta t - \gamma t^2/2 = (7.00 + 9.00t - 0.700t^2)\ \mathrm{m/s}$，$x = v_{0x}t + \alpha t^4/12 = (1.00t + 0.208t^4)\ \mathrm{m}$，$y = v_{0y}t + \beta t^2/2 - \gamma t^3/6 = (7.00t + 4.50t^2 - 0.233t^3)\ \mathrm{m}$；(b) $341\ \mathrm{m}$；(c) $3.85 \times 10^4\ \mathrm{m}$。**

(a) 分量逐次积分即得上式（$2.50/3 = 0.833$，$2.50/12 = 0.208$，$1.40/2 = 0.700$，$9.00/2 = 4.50$，$1.40/6 = 0.233$）。(b) $v_y = 0$ 得 $t = 13.6\ \mathrm{s}$，代入 $y(t)$ 得 $341\ \mathrm{m}$。(c) $y = 0$（$t > 0$）得 $t = 20.7\ \mathrm{s}$，代入 $x(t)$ 得 $3.85 \times 10^4\ \mathrm{m}$。

### 第6题

#### 题目

(Topic 02.6) A balloon starts rising from the surface of the Earth. The ascending rate is constant and equal to $v_0$. Due to the wind the balloon acquires the horizontal velocity component $v_x = \alpha y$ ($\alpha > 0$ is constant), where $y$ is the height above the ground. Find (a) the horizontal displacement of the balloon $x(y)$ as a function of height; (b) the total, tangential, and normal accelerations of the balloon as a function of height.

#### 答案与解析

**正确答案：(a) $x = \alpha y^2/(2v_0)$；(b) 总加速度 $a = \alpha v_0$（水平常量），切向加速度 $a_\tau = \alpha^2 y/\sqrt{1 + (\alpha y/v_0)^2}$，法向加速度 $a_n = \alpha v_0/\sqrt{1 + (\alpha y/v_0)^2}$。**

(a) $y = v_0 t$，$dx/dt = \alpha y = \alpha v_0 t$，积分得 $x = \alpha v_0 t^2/2 = \alpha y^2/(2v_0)$（抛物线轨迹）。(b) $a_x = d(\alpha v_0 t)/dt = \alpha v_0$，$a_y = 0$，故 $a = \alpha v_0$。速率 $v = \sqrt{v_0^2 + \alpha^2 y^2} = v_0\sqrt{1 + (\alpha y/v_0)^2}$，$a_\tau = dv/dt = \alpha^2 v_0 t/\sqrt{1 + \alpha^2 t^2} = \alpha^2 y/\sqrt{1 + (\alpha y/v_0)^2}$，$a_n = \sqrt{a^2 - a_\tau^2} = \alpha v_0/\sqrt{1 + (\alpha y/v_0)^2}$。

### 第7题

#### 题目

(Topic 02.7) Two bars are placed next to each other on the inclined plane (with the angle of inclination $\alpha$), as shown on Fig.1 (bar 1 below, bar 2 above). The masses of the bars are $m_1$ and $m_2$, and the friction coefficients are $k_1$ and $k_2$ ($k_1 > k_2$), respectively. Find (a) the reaction forces which the bars exert on each other in the process of motion; (b) the minimal value of the angle $\alpha$ at which the bars start sliding down. [原卷附图：hw_topic_02.pdf Figure 1]

![原卷附图](./banks/sophomore/img/sophomore-physics-ruanguo/hw-topic-02-01.webp)

#### 答案与解析

**正确答案：(a) $F = (k_1 - k_2)m_1 m_2 g\cos\alpha/(m_1 + m_2)$；(b) $\tan\alpha_{\min} = (k_1 m_1 + k_2 m_2)/(m_1 + m_2)$。**

(a) 因 $k_1 > k_2$，上方物块 2 有追尾下方物块 1 的趋势，两者以共同加速度下滑。设相互作用力为 $F$：$m_1 a = m_1 g\sin\alpha - k_1 m_1 g\cos\alpha + F$，$m_2 a = m_2 g\sin\alpha - k_2 m_2 g\cos\alpha - F$，联立消去 $a$ 得 $F = (k_1 - k_2)m_1 m_2 g\cos\alpha/(m_1 + m_2)$。(b) 整体恰好滑动时 $(m_1 + m_2)g\sin\alpha = (k_1 m_1 + k_2 m_2)g\cos\alpha$，即 $\tan\alpha_{\min} = (k_1 m_1 + k_2 m_2)/(m_1 + m_2)$。

### 第8题

#### 题目

(Topic 02.8) A bar of mass $m$ is pulled up along the inclined plane (with the angle of inclination $\alpha$) by means of a thread (see Fig.2). The coefficient of kinetic friction is equal to $k$. Find the angle $\beta$ (in respect to the inclined plane surface) so that the tension of the thread is minimal. [原卷附图：hw_topic_02.pdf Figure 2]

![原卷附图](./banks/sophomore/img/sophomore-physics-ruanguo/hw-topic-02-02.webp)

#### 答案与解析

**正确答案：$\tan\beta = k$，$T_{\min} = mg(\sin\alpha + k\cos\alpha)/\sqrt{1 + k^2}$。**

匀速上拉时沿斜面方向 $T\cos\beta = mg\sin\alpha + k(mg\cos\alpha - T\sin\beta)$，得 $T = mg(\sin\alpha + k\cos\alpha)/(\cos\beta + k\sin\beta)$。分母 $\cos\beta + k\sin\beta = \sqrt{1 + k^2}\cos(\beta - \varphi)$（$\tan\varphi = k$），$\beta = \varphi$ 即 $\tan\beta = k$ 时分母最大，拉力最小，为 $mg(\sin\alpha + k\cos\alpha)/\sqrt{1 + k^2}$。

### 第9题

#### 题目

(Topic 02.9) A particle moves along some trajectory from the initial point with $\vec{r}_1 = \hat{i} + 2\hat{j}$ to another point with $\vec{r}_2 = 2\hat{i} - 3\hat{j}$ under the action of the force $\vec{F} = 3\hat{i} + 4\hat{j}$. Calculate the work done by the force $\vec{F}$, assuming that all numerical values have appropriate SI units.

#### 答案与解析

**正确答案：$-17\ \mathrm{J}$。**

恒力做功 $W = \vec{F} \cdot (\vec{r}_2 - \vec{r}_1) = (3\hat{i} + 4\hat{j}) \cdot (\hat{i} - 5\hat{j}) = 3 - 20 = -17\ \mathrm{J}$（与路径无关）。

### 第10题

#### 题目

(Topic 02.10) A body of mass $m$ is lifted up above the ground by means of a force $\vec{F} = 2(\alpha y - 1)m\vec{g}$, where $\alpha$ is a positive constant. Find the work done by this force and the increase of the potential energy of the body after the first half of the ascent.

#### 答案与解析

**正确答案：$W = 3mg/(4\alpha)$，$\Delta U = mg/(2\alpha)$。**

$\vec{g}$ 竖直向下，故 $\vec{F}$ 竖直向上，大小 $F = 2(1 - \alpha y)mg$（$y < 1/\alpha$）。上升终点为 $F = 0$ 处即 $y = 1/\alpha$，前一半路程为 $y \in [0, 1/2\alpha]$。做功 $W = \int_0^{1/2\alpha} 2(1 - \alpha y)mg\,dy = 2mg[1/2\alpha - \alpha/8\alpha^2] = 3mg/4\alpha$。重力势能增量 $\Delta U = mg \cdot 1/2\alpha = mg/2\alpha$。

### 第11题

#### 题目

(Topic 02.11) A rocket moves in the absence of any external force by means of a steady jet with constant velocity $\vec{u}$ relative to the rocket. Find the velocity $\vec{v}$ of the rocket at the instant when its mass is equal to $m$, if at the initial moment it possessed the mass $m_0$ and its velocity was equal to zero.

#### 答案与解析

**正确答案：$\vec{v} = -\vec{u}\ln(m_0/m)$。**

无外力时 $m\,d\vec{v} = -\vec{u}\,dm$（喷气相对火箭速度为 $\vec{u}$），积分 $\int_0^{\vec{v}} d\vec{v}' = -\vec{u}\int_{m_0}^{m} dm'/m'$ 得 $\vec{v} = -\vec{u}\ln(m/m_0) = -\vec{u}\ln(m_0/m)$（取 $m < m_0$，火箭沿 $-\vec{u}$ 方向加速）。

### 第12题

#### 题目

(Topic 02.12) A particle is placed into a planar force field with the potential energy $U(x, y) = -\alpha xy$ ($\alpha = 6.0\ \mathrm{J/m^2}$). Calculate the magnitude of the force acting on the particle at the point where $U = -0.24\ \mathrm{J}$ and the force is directed at $\theta = 15^\circ$ in respect to y-axis.

#### 答案与解析

**正确答案：$F = \sqrt{-2\alpha U/\sin 2\theta} = 2.4\ \mathrm{N}$。**

$\vec{F} = -\nabla U = \alpha y\hat{i} + \alpha x\hat{j}$。力与 y 轴夹角 $\theta = 15^\circ$ 即 $F_x/F_y = y/x = \tan\theta$，结合 $xy = -U/\alpha = 0.04\ \mathrm{m^2}$ 得 $x^2 = 0.04/\tan 15^\circ$。$F = \alpha\sqrt{x^2 + y^2} = \alpha\sqrt{0.04(\cot\theta + \tan\theta)} = \sqrt{-2\alpha U/\sin 2\theta} = \sqrt{2.88/0.5} = 2.4\ \mathrm{N}$。

### 第13题

#### 题目

(Topic 02.13, ADVANCED) In the vertical jump, an athlete starts from a crouch and jumps upward as high as possible. Even the best athletes spend little more than 1.00 s in the air (their hang time). Treat the athlete as a particle and let $y_{\max}$ be his maximum height above the floor. To explain why he seems to hang in the air, calculate the ratio of the time he is above $y_{\max}/2$ to the time it takes him to go from the floor to that height. Ignore air resistance.

#### 答案与解析

**正确答案：$4.83$。**

设腾空总时间 $T$，初速 $v_0 = gT/2$，$y_{\max} = gT^2/8$。由 $v_0 t - gt^2/2 = y_{\max}/2$ 得上升段到达半高用时 $t_1 = T(1 - 1/\sqrt{2})/2 = 0.146T$；高于半高的时间 $= T - 2t_1 = T/\sqrt{2} = 0.707T$。比值 $= 0.707/0.146 = 4.83$，即运动员大部分腾空时间都停留在半高以上，看似滞空。

### 第14题

#### 题目

(Topic 02.14, ADVANCED) A boat crosses the river with the velocity (relative to the water) which is $n$ times less than the river flow velocity. At what angle to the stream direction should the boat move in order to minimize drifting? What is the answer in case $n = 2.0$?

#### 答案与解析

**正确答案：$\theta = \pi/2 + \arcsin(1/n)$；$n = 2.0$ 时 $\theta = 120^\circ$。**

设船相对水速 $v$，水速 $u = nv$，船头与水流方向夹角 $\theta$（向上游偏）。过河时间 $t = L/(v\sin\theta)$，漂移 $s = (u - v\cos\theta)t = L(u - v\cos\theta)/(v\sin\theta)$。令 $ds/d\theta = 0$ 得 $\cos\theta = -v/u = -1/n$，即 $\theta = \pi/2 + \arcsin(1/n)$。$n = 2$ 时 $\cos\theta = -1/2$，$\theta = 120^\circ$。

### 第15题

#### 题目

(Topic 02.15, ADVANCED) A horizontal disc rotates with a constant angular velocity $\omega = 6.0\ \mathrm{rad/s}$ around a vertical axis passing through its center. A small body of mass $m = 0.50\ \mathrm{kg}$ moves along a diameter of the disc with a velocity $v' = 50\ \mathrm{cm/s}$ which is constant relative to the disc. Find the force that the disc exerts on the body at the instant when it is located at the distance $r = 30\ \mathrm{cm}$ from the axis of rotation.

#### 答案与解析

**正确答案：$F_D = m\sqrt{g^2 + (\omega^2 r)^2 + (2v'\omega)^2} \approx 7.9\ \mathrm{N}$。**

圆盘对物体的作用力包括：竖直支持力 $mg$（平衡重力），水平面内提供向心力的摩擦分量 $m\omega^2 r$ 和平衡科里奥利力的摩擦分量 $2mv'\omega$（径向运动 $v'$ 引起）。三者互相垂直，合力 $F_D = m\sqrt{g^2 + (\omega^2 r)^2 + (2v'\omega)^2} = 0.50\sqrt{9.8^2 + 10.8^2 + 6.0^2} = 0.50 \times 15.8 \approx 7.9\ \mathrm{N}$。
