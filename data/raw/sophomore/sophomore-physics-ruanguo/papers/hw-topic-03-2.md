# hw-topic-03-2

> 来源：`hw_topic_03-2.pdf、hw_topic_03-2_ans.pdf`（共 2 页，4 题）

## 题组一：Topic 03 课后作业·电磁学（二）

### 第1题

#### 题目

(Topic 03.2-1) Find the magnetic field produced by the wire with current at point $O$ (see Fig.3), if $I = 5.0\ \mathrm{A}$, $R = 120\ \mathrm{mm}$, and the angle $2\varphi = 90^\circ$. (The wire is a closed loop consisting of a circular arc of radius $R$ spanning the angle $2\pi - 2\varphi$ plus a straight chord closing the gap; $O$ is the arc center.) [原卷附图：hw_topic_03-2.pdf Figure 1（题中称 Fig.3）]

![原卷附图](./banks/sophomore/img/sophomore-physics-ruanguo/hw-topic-03-2-01.webp)

#### 答案与解析

**正确答案：$B = (\pi - \varphi + \tan\varphi)\mu_0 I/(2\pi R) = 28\ \mu\mathrm{T}$（方向垂直纸面）。**

圆弧（圆心角 $2\pi - 2\varphi$）在圆心处 $B_{\mathrm{arc}} = \mu_0 I(2\pi - 2\varphi)/(4\pi R) = (\pi - \varphi)\mu_0 I/(2\pi R)$。弦长 $2R\sin\varphi$、到圆心距离 $R\cos\varphi$，其贡献 $B_{\mathrm{chord}} = (\mu_0 I/4\pi R\cos\varphi) \cdot 2\sin\varphi = \tan\varphi \cdot \mu_0 I/(2\pi R)$，与圆弧贡献同向。相加得 $B = (\pi - \varphi + \tan\varphi)\mu_0 I/(2\pi R)$。$\varphi = 45^\circ$ 时括号 $= 3\pi/4 + 1 = 3.356$，$B = 3.356 \times 4\pi \times 10^{-7} \times 5.0/(2\pi \times 0.120) = 2.8 \times 10^{-5}\ \mathrm{T} = 28\ \mu\mathrm{T}$。

### 第2题

#### 题目

(Topic 03.2-2) A coil is connected in series with a $10.0\ \mathrm{k\Omega}$ resistor. An ideal $50.0\ \mathrm{V}$ battery is applied across the two devices, and the current reaches a value of $2.00\ \mathrm{mA}$ after $5.00\ \mathrm{ms}$. (a) Find the inductance of the coil. (b) How much energy is stored in the coil at this same moment?

#### 答案与解析

**正确答案：(a) $97.9\ \mathrm{H}$；(b) $0.196\ \mathrm{mJ}$。**

(a) RL 充电 $i = (\mathcal{E}/R)(1 - e^{-Rt/L})$，稳态电流 $\mathcal{E}/R = 5.00\ \mathrm{mA}$。$2.00/5.00 = 1 - e^{-Rt/L}$ 得 $e^{-Rt/L} = 0.6$，$Rt/L = 0.5108$，$L = 10^4 \times 0.005/0.5108 = 97.9\ \mathrm{H}$。(b) 磁能 $W = Li^2/2 = 97.9 \times (2.00 \times 10^{-3})^2/2 = 1.96 \times 10^{-4}\ \mathrm{J} = 0.196\ \mathrm{mJ}$。

### 第3题

#### 题目

(Topic 03.2-3) A particle with charge $2.0\ \mathrm{C}$ moves through a uniform magnetic field. At one instant the velocity of the particle is $(2.0\vec{i} + 4.0\vec{j} + 6.0\vec{k})\ \mathrm{m/s}$ and the magnetic force on the particle is $(4.0\vec{i} - 20\vec{j} + 12\vec{k})\ \mathrm{N}$. The $x$ and $y$ components of the magnetic field are equal. What is $\vec{B}$?

#### 答案与解析

**正确答案：$\vec{B} = (-3.0\vec{i} - 3.0\vec{j} - 4.0\vec{k})\ \mathrm{T}$。**

$\vec{v} \times \vec{B} = \vec{F}/q = (2\vec{i} - 10\vec{j} + 6\vec{k})$。设 $\vec{B} = (b, b, B_z)$，则 $\vec{v} \times \vec{B} = (4B_z - 6b,\ 6b - 2B_z,\ -2b)$。由 $z$ 分量 $-2b = 6$ 得 $b = -3$；由 $x$ 分量 $4B_z + 18 = 2$ 得 $B_z = -4$；$y$ 分量 $-18 + 8 = -10$ 验算一致。故 $\vec{B} = (-3.0\vec{i} - 3.0\vec{j} - 4.0\vec{k})\ \mathrm{T}$。

### 第4题

#### 题目

(Topic 03.2-4, ADVANCED LEVEL) An ion source is producing $^6\mathrm{Li}$ ions, which have charge $+e$ and mass $9.99 \times 10^{-27}\ \mathrm{kg}$. The ions are accelerated by a potential difference of 10 kV and pass horizontally into a region in which there is a uniform vertical magnetic field of magnitude $B = 1.2\ \mathrm{T}$. Calculate the strength of the smallest electric field, to be set up over the same region, that will allow the $^6\mathrm{Li}$ ions to pass through undeflected.

#### 答案与解析

**正确答案：$0.68\ \mathrm{MV/m}$。**

离子速率 $v = \sqrt{2eV/m} = \sqrt{2 \times 1.602 \times 10^{-19} \times 10^4/9.99 \times 10^{-27}} = 5.66 \times 10^5\ \mathrm{m/s}$。速度选择条件 $eE = evB$，故 $E = vB = 5.66 \times 10^5 \times 1.2 = 6.8 \times 10^5\ \mathrm{V/m} = 0.68\ \mathrm{MV/m}$（电场方向须使电场力恰好抵消磁场力）。
