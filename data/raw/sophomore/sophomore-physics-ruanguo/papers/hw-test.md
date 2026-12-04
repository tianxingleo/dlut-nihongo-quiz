# hw-test

> 来源：`hw_test.pdf`（共 1 页，5 题）

## 题组一：随堂测验作业（2021 年 12 月）

### 第1题

#### 题目

(Test 1) The position of the front bumper of a test car under the microprocessor control is given by $x(t) = 2.17\ \mathrm{m} + (4.80\ \mathrm{m/s^2})t^2 - (0.100\ \mathrm{m/s^6})t^6$. Find its position and acceleration at the instants when the car has zero velocity.

#### 答案与解析

**正确答案：$t = 0$ 时 $x = 2.17\ \mathrm{m}$、$a = 9.60\ \mathrm{m/s^2}$；$t = 2.0\ \mathrm{s}$ 时 $x = 15.0\ \mathrm{m}$、$a = -38.4\ \mathrm{m/s^2}$。**

$v(t) = dx/dt = 9.60t - 0.600t^5 = t(9.60 - 0.600t^4) = 0$ 得 $t = 0$ 或 $t^4 = 16$ 即 $t = 2.0\ \mathrm{s}$（取 $t \ge 0$）。加速度 $a(t) = 9.60 - 3.00t^4$。$t = 0$：$x = 2.17\ \mathrm{m}$，$a = 9.60\ \mathrm{m/s^2}$。$t = 2.0\ \mathrm{s}$：$x = 2.17 + 4.80 \times 4 - 0.100 \times 64 = 14.97 \approx 15.0\ \mathrm{m}$，$a = 9.60 - 48.0 = -38.4\ \mathrm{m/s^2}$。

### 第2题

#### 题目

(Test 2) A force $\vec{F} = (3.00\ \mathrm{N})\hat{i} + (7.00\ \mathrm{N})\hat{j} + (7.00\ \mathrm{N})\hat{k}$ acts on a 2.00 kg mobile object that moves from an initial position of $\vec{r}_i = (3.00\ \mathrm{m})\hat{i} - (2.00\ \mathrm{m})\hat{j} + (5.00\ \mathrm{m})\hat{k}$ to a final position of $\vec{r}_f = -(5.00\ \mathrm{m})\hat{i} + (4.00\ \mathrm{m})\hat{j} + (7.00\ \mathrm{m})\hat{k}$ in 4.00 s. Find (a) the work done on the object by the force in the 4.00 s interval, (b) the average power due to the force during that interval, and (c) the angle between vectors $\vec{r}_i$ and $\vec{r}_f$.

#### 答案与解析

**正确答案：(a) $32.0\ \mathrm{J}$；(b) $8.00\ \mathrm{W}$；(c) $78.2^\circ$。**

(a) 位移 $\Delta\vec{r} = (-8.00, 6.00, 2.00)\ \mathrm{m}$，$W = \vec{F} \cdot \Delta\vec{r} = 3.00 \times (-8.00) + 7.00 \times 6.00 + 7.00 \times 2.00 = -24 + 42 + 14 = 32.0\ \mathrm{J}$（质量 2.00 kg 为冗余条件）。(b) $P = W/\Delta t = 32.0/4.00 = 8.00\ \mathrm{W}$。(c) $\vec{r}_i \cdot \vec{r}_f = -15 - 8 + 35 = 12$，$|\vec{r}_i| = \sqrt{38} = 6.16$，$|\vec{r}_f| = \sqrt{90} = 9.49$，$\cos\theta = 12/58.5 = 0.205$，$\theta = 78.2^\circ$。

### 第3题

#### 题目

(Test 3) Figure 1 shows two concentric rings, of radii $R$ and $R' = 3.00R$, that lie on the same plane. Point $P$ lies on the central z axis, at distance $D = 2.00R$ from the center of the rings. The smaller ring has uniformly distributed charge $+Q$. In terms of $Q$, what is the uniformly distributed charge on the larger ring if the net electric field at $P$ is zero? [原卷附图：hw_test.pdf Figure 1]

![原卷附图](./banks/sophomore/img/sophomore-physics-ruanguo/hw-test-01.webp)

#### 答案与解析

**正确答案：$Q' = -(13/5)^{3/2}Q \approx -4.19Q$。**

轴上场强 $E = kQ_1D/(R_1^2 + D^2)^{3/2} + kQ'D/(R'^2 + D^2)^{3/2} = 0$，即 $Q/(5R^2)^{3/2} + Q'/(13R^2)^{3/2} = 0$。得 $Q' = -Q(13R^2/5R^2)^{3/2} = -(13/5)^{3/2}Q = -2.6\sqrt{2.6}\,Q \approx -4.19Q$（大环带负电）。

### 第4题

#### 题目

(Test 4) For the circuit shown in Figure 2 find the reading of the idealized ammeter (i.e. the current) if the battery has an internal resistance of $3.26\ \Omega$. (Figure 2: the middle branch contains a 25.0 V battery, an $18.0\ \Omega$ resistor and the ammeter in series; the top branch is a $45.0\ \Omega$ resistor and the bottom branch is a $15.0\ \Omega$ resistor, both connected across the middle branch.) [原卷附图：hw_test.pdf Figure 2]

![原卷附图](./banks/sophomore/img/sophomore-physics-ruanguo/hw-test-02.webp)

#### 答案与解析

**正确答案：$0.769\ \mathrm{A}$。**

$45.0\ \Omega$ 与 $15.0\ \Omega$ 并联：$R_p = 45 \times 15/60 = 11.25\ \Omega$。电池回路总电阻 $= 3.26 + 18.0 + 11.25 = 32.51\ \Omega$，电流 $I = 25.0/32.51 = 0.769\ \mathrm{A}$，即电流表读数（电流表在电池主支路上，测总电流）。

### 第5题

#### 题目

(Test 5) A particle with a charge of $-1.24 \times 10^{-8}\ \mathrm{C}$ is moving with instantaneous velocity $\vec{v} = (4.19 \times 10^4\ \mathrm{m/s})\hat{i} + (-3.85 \times 10^4\ \mathrm{m/s})\hat{j}$. What is the force exerted on this particle by a magnetic field $\vec{B} = (1.40\ \mathrm{T})\hat{k}$?

#### 答案与解析

**正确答案：$\vec{F} = (6.68\hat{i} + 7.27\hat{j}) \times 10^{-4}\ \mathrm{N}$。**

$\vec{v} \times \vec{B} = (v_x\hat{i} + v_y\hat{j}) \times B\hat{k} = v_xB(\hat{i} \times \hat{k}) + v_yB(\hat{j} \times \hat{k}) = -v_xB\hat{j} + v_yB\hat{i} = (-5.39\hat{i} - 5.87\hat{j}) \times 10^4$。$\vec{F} = q\vec{v} \times \vec{B} = (-1.24 \times 10^{-8}) \times (-5.39\hat{i} - 5.87\hat{j}) \times 10^4 = (6.68\hat{i} + 7.27\hat{j}) \times 10^{-4}\ \mathrm{N}$。
