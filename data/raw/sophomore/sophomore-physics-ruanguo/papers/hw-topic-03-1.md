# hw-topic-03-1

> 来源：`hw_topic_03-1.pdf、hw_topic_03-1_ans.pdf`（共 2 页，7 题）

## 题组一：Topic 03 课后作业·电磁学（一）

### 第1题

#### 题目

(Topic 03.1-1) A positive point charge $50\ \mu\mathrm{C}$ is located in the xy-plane. Its position is described by the radius-vector $\vec{r}_0 = 2.0\vec{i} + 3.0\vec{j}$ (m). Calculate the electric field and its magnitude at the point with radius-vector $\vec{r} = 8.0\vec{i} - 5.0\vec{j}$ (m).

#### 答案与解析

**正确答案：$\vec{E} = 2.7\vec{i} - 3.6\vec{j}\ \mathrm{kV/m}$，$E = 4.5\ \mathrm{kV/m}$。**

场点相对电荷的位矢 $\vec{R} = \vec{r} - \vec{r}_0 = 6.0\vec{i} - 8.0\vec{j}$，$R = 10\ \mathrm{m}$。$\vec{E} = q\vec{R}/(4\pi\varepsilon_0 R^3) = 9 \times 10^9 \times 50 \times 10^{-6} \times (6\vec{i} - 8\vec{j})/1000 = (2700\vec{i} - 3600\vec{j})\ \mathrm{V/m}$，大小 $E = \sqrt{2.7^2 + 3.6^2} = 4.5\ \mathrm{kV/m}$。

### 第2题

#### 题目

(Topic 03.1-2) A thin half-ring of radius $R = 20\ \mathrm{cm}$ is uniformly charged with a total charge $q = 0.70\ \mathrm{nC}$. Find the magnitude of the electric field produced by the half-ring at its curvature center (i.e., at the center of the ring of the same radius).

#### 答案与解析

**正确答案：$E = q/(2\pi^2\varepsilon_0 R^2) = 0.10\ \mathrm{kV/m}$。**

线电荷密度 $\lambda = q/\pi R$。对称性给出合场强沿半环对称轴，$E = 2k\lambda/R = 2kq/(\pi R^2) = q/(2\pi^2\varepsilon_0 R^2) = 2 \times 9 \times 10^9 \times 0.70 \times 10^{-9}/(\pi \times 0.04) = 100\ \mathrm{V/m} = 0.10\ \mathrm{kV/m}$。

### 第3题

#### 题目

(Topic 03.1-3) A point charge $q$ is located at the center of a thin ring of radius $R$ which is uniformly charged with charge $-q$. Find the magnitude of the electric field vector at the point on the central axis of the ring at distance $z$ from the center of the ring (assume $z \gg R$).

#### 答案与解析

**正确答案：$E = 3qR^2/(8\pi\varepsilon_0 z^4)$。**

轴上场强为点电荷与带电环贡献之和：$E = kq/z^2 - kqz/(R^2 + z^2)^{3/2} = (kq/z^2)[1 - (1 + R^2/z^2)^{-3/2}]$。$z \gg R$ 时 $(1 + R^2/z^2)^{-3/2} \approx 1 - 3R^2/2z^2$，得 $E \approx 3kqR^2/(2z^4) = 3qR^2/(8\pi\varepsilon_0 z^4)$（沿轴向外）。

### 第4题

#### 题目

(Topic 03.1-4) Find the electric field if its potential is given by $V(x, y) = ay(y^2/3 - x^2) + \mathrm{const}$, where $a$ is a constant.

#### 答案与解析

**正确答案：$\vec{E} = 2axy\vec{i} + a(x^2 - y^2)\vec{j}$。**

由 $\vec{E} = -\nabla V$：$E_x = -\partial V/\partial x = 2axy$，$E_y = -\partial V/\partial y = -a(y^2 - x^2) = a(x^2 - y^2)$，故 $\vec{E} = 2axy\vec{i} + a(x^2 - y^2)\vec{j}$。

### 第5题

#### 题目

(Topic 03.1-5) Find the potential difference between A and B of the circuit shown on Fig.1 if the emf is equal to $\mathcal{E} = 110\ \mathrm{V}$ and the capacitance ratio $C_2/C_1 = \eta = 2.0$. (Fig.1: two $C_1$ in series on the top rail, two $C_2$ shunting to the bottom rail; A is the top-right node, B is the bottom-right node.) [原卷附图：hw_topic_03-1.pdf Figure 1]

![原卷附图](./banks/sophomore/img/sophomore-physics-ruanguo/hw-topic-03-1-01.webp)

#### 答案与解析

**正确答案：$V_{AB} = \mathcal{E}/(1 + 3\eta + \eta^2) = 10\ \mathrm{V}$。**

设中间节点电压 $V_m$，右端 A 点电压 $V_A$（底线为零）。A 节点电荷守恒：$C_1(V_m - V_A) = C_2 V_A$，得 $V_m = V_A(1 + \eta)$。中间节点守恒：$C_1(\mathcal{E} - V_m) = C_2 V_m + C_1(V_m - V_A)$，代入 $V_m$ 得 $\mathcal{E} = V_A(1 + 3\eta + \eta^2)$。$\eta = 2.0$ 时 $V_{AB} = 110/11 = 10\ \mathrm{V}$。

### 第6题

#### 题目

(Topic 03.1-6) Calculate the potential energy of a system of point charges located at the corners of a square with the side $a$ (see Fig.2: $+q$ at top-left, $-q$ at top-right, $-q$ at bottom-left, $+q$ at bottom-right). [原卷附图：hw_topic_03-1.pdf Figure 2]

![原卷附图](./banks/sophomore/img/sophomore-physics-ruanguo/hw-topic-03-1-02.webp)

#### 答案与解析

**正确答案：$U = (\sqrt{2} - 4)q^2/(4\pi\varepsilon_0 a)$。**

四个边电荷对均为异号：$4 \times (-q^2/a)$；两条对角线均为同号：$2 \times q^2/(\sqrt{2}a)$。求和 $U = [2q^2/(\sqrt{2}a) - 4q^2/a]/(4\pi\varepsilon_0) = (\sqrt{2} - 4)q^2/(4\pi\varepsilon_0 a)$（为负值，系统束缚）。

### 第7题

#### 题目

(Topic 03.1-7, ADVANCED LEVEL) Fig.4 shows a generic electric quadrupole. It consists of two dipoles with dipole moments that are equal in magnitude but opposite in direction. Find the value of $E$ on the axis of the quadrupole for a point $P$ a distance $z$ from its center (assume $z \gg d$). Introduce the quadrupole moment $Q = 2qd^2$ into your answer by the corresponding substitution of quantities. (Fig.4: linear quadrupole $+q$ at $x = -d$, $-2q$ at center, $+q$ at $x = +d$.) [原卷附图：hw_topic_03-1.pdf Figure 4]

![原卷附图](./banks/sophomore/img/sophomore-physics-ruanguo/hw-topic-03-1-03.webp)

#### 答案与解析

**正确答案：$E \approx 6qd^2/(4\pi\varepsilon_0 z^4) = 3Q/(4\pi\varepsilon_0 z^4)$。**

轴上 $P$ 点场强 $E = (q/4\pi\varepsilon_0)[1/(z+d)^2 - 2/z^2 + 1/(z-d)^2]$。$z \gg d$ 时展开 $(z \pm d)^{-2} \approx z^{-2}(1 \mp 2d/z + 3d^2/z^2)$，零阶与一阶项相消，剩下 $E \approx (q/4\pi\varepsilon_0)(6d^2/z^4) = 6qd^2/(4\pi\varepsilon_0 z^4)$。引入四极矩 $Q = 2qd^2$ 得 $E = 3Q/(4\pi\varepsilon_0 z^4)$。
