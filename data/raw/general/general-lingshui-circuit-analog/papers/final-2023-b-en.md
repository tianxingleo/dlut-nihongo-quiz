# final-2023-b-en

> 来源：`修订2023电路期末B_english-answer.pdf`（共6页，17题；2023年5月28日电路理论1（双语）期末考试B卷，满分100分；原卷含答案，已逐题核对；第V题、第VII题交流部分原答案只有给分点，已独立求解补全）

## 题组一：I. Single choice questions (15 points)

### 第1题

#### 题目

1. A two terminal network is shown in Fig. 1. US1 = 4V, IS1 = 2A. If the circuit in Fig. 2 is equivalent to Fig. 1, then US is which of the following?

(A) 2V
(B) −2V
(C) 4V
(D) −4V

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2023-b-en-01.webp)

#### 答案与解析

**正确答案：C**

电压源与电流源并联，端口电压被电压源钳位，对外等效为电压源本身：$U_S = U_{S1} = 4\text{V}$。

### 第2题

#### 题目

2. The power absorbed by the network A in Fig. 3 is which of the following?

(A) 45W
(B) −45W
(C) 75W
(D) −75W

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2023-b-en-02.webp)

#### 答案与解析

**正确答案：D**

中支路为 10V 源（$+$ 在上），1A 为该支路电流标注（向上），故顶部节点 $T = 10\text{V}$。KCL（T）：左支 4A 与中支 1A 流入，经 $5\Omega$ 流出 $5\text{A}$。A 上端电压 $U_A = 10 - 5 \times 5 = -15\text{V}$，吸收功率 $P = -15 \times 5 = -75\text{W}$（负值表示实际发出功率）。

### 第3题

#### 题目

3. The current I shown in Fig. 4 is which of the following?

(A) −1A
(B) 0A
(C) 1A
(D) 2A

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2023-b-en-03.webp)

#### 答案与解析

**正确答案：B**

$1\Omega$ 下端接 6V 源 $+$ 端（$6\text{V}$），$I = (T-6)/1$（$T$ 为顶部节点）。KCL（T）：左支 3A 流入，右 $2\Omega$ 与 $1\Omega$ 支路流出，$3 = T/2 + (T-6)$，得 $T = 6\text{V}$，故 $I = 0\text{A}$。（$11\Omega$ 并在 6V 上，不影响顶部节点。）

### 第4题

#### 题目

4. In Fig. 5, $i_S(t) = 4\sin 5t\text{ A}$, the open-circuit voltage $u_{ab}$ is which of the following?

(A) $20\cos(5t)\text{ V}$
(B) $20\sin(5t)\text{ V}$
(C) $30\sin(5t)\text{ V}$
(D) $30\cos(5t)\text{ V}$

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2023-b-en-04.webp)

#### 答案与解析

**正确答案：A**

副边开路，$u_{ab}$ 只有互感电压。原边电流从上端（非同名端）流入的为 $-i_S$；副边 a 端为同名端。异名端组合：$u_{ab} = -M \cdot d(-i_S)/dt = M \cdot di_S/dt = 1 \times 20\cos 5t = 20\cos(5t)\text{V}$。

### 第5题

#### 题目

5. Which of the following statement about dynamic circuits is correct?

A. When the initial state is zero and the excitation is not zero, the circuit response is called zero-state response.
B. A circuit with capacitors or inductors must have a transient process after switching.
C. At the moment of switching, the current of capacitor cannot suddenly change, and the voltage of inductor cannot suddenly change.
D. The time constant in first order RC circuit is the time required for the capacitor voltage rising to the steady-state value.

#### 答案与解析

**正确答案：A**

A 对：初态为零、激励非零的响应即零状态响应。B 错：换路前后稳态相同则无暂态过程。C 错：应为电容电压、电感电流不能突变（说反了）。D 错：时间常数是上升到稳态值 $63.2\%$ 所需时间，不是到达稳态值的时间。

## 题组二：II. Blank-filling questions (15 points)

### 第6题

#### 题目

1. A balanced Y-connected load has a line voltage of 375V and a line current of 4A. The impedance modulus of the load is \_\_\_\_ Ω (only fill in integer).

#### 答案与解析

**正确答案：$54\Omega$**

相电压 $375/\sqrt{3} = 216.5\text{V}$，$|Z| = 216.5/4 = 54.13\Omega$，取整 $54\Omega$。

### 第7题

#### 题目

2. Supplement the loop current equation for the circuit shown in Fig. 6. Loop l1: \_\_\_\_；loop l2: \_\_\_\_；loop l3: \_\_\_\_.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2023-b-en-05.webp)

#### 答案与解析

**正确答案：$3I_{l1} - 2I_{l2} = 4$；$-2I_{l1} + 9I_{l2} - 4I_{l3} = -5$；$-2I_{l2} + 9I_{l3} = 5$**

l1（左环顺时针，经左 $1\Omega$、4V 源、中 $2\Omega$，不经过上 $3\Omega$）：$I_{l1} + 2(I_{l1}-I_{l2}) = 4$，即 $3I_{l1} - 2I_{l2} = 4$。l2（中环）：$2(I_{l2}-I_{l1}) + 3I_{l2} + 4(I_{l2}-I_{l3}) + 5 = 0$（$3\Omega$ 只在 l2 内，5V 源 $+$ 到 $-$），即 $-2I_{l1} + 9I_{l2} - 4I_{l3} = -5$。l3（右环）：$4(I_{l3}-I_{l2}) + 5I_{l3} + 2I - 5 = 0$，其中 $I = I_{l2}$（$3\Omega$ 电流向右），即 $-2I_{l2} + 9I_{l3} = 5$。

### 第8题

#### 题目

3. Supplement the node voltage equations for the circuit shown in Fig. 7. Node ①: \_\_\_\_; node ②: \_\_\_\_.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2023-b-en-06.webp)

#### 答案与解析

**正确答案：$1.2U_{n1} - 0.2U_{n2} = 2.5$；$-0.2U_{n1} + 0.45U_{n2} = 4$**

左支 5V 源 $+$ 端电位 $V_P = (U_{n1}+5)/2$（上、下两 $1\Omega$ 串联分压，$V_P - V_Q = 5$）。节点①：$(U_{n1}-V_P)/1 + U_{n1}/2 + (U_{n1}-U_{n2})/5 = 0$，即 $1.2U_{n1} - 0.2U_{n2} = 2.5$。节点②：$(U_{n2}-U_{n1})/5 + (U_{n2}-4)/4 = 3$（3A 源流入），即 $-0.2U_{n1} + 0.45U_{n2} = 4$。

### 第9题

#### 题目

4. In the circuit shown in Fig. 8, RL = 8Ω, I = 2A. If RL = 18Ω, then I = \_\_\_\_ A.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2023-b-en-07.webp)

#### 答案与解析

**正确答案：$1\text{A}$**

戴维南等效：$2 = U_{oc}/(R_{eq}+8)$，$I = U_{oc}/(R_{eq}+18)$。由 $I = 1$ 反推 $R_{eq} = 2\Omega$、$U_{oc} = 20\text{V}$，$20/(2+18) = 1\text{A}$ 自洽。

### 第10题

#### 题目

5. In the circuit of Fig. 9, the angular frequency of uS is 50rad/s, C = 2mF, XC = 1/(ωC). If $\dot{I}_2 = j\dot{I}_1$, then the inductance L = \_\_\_\_ H.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2023-b-en-08.webp)

#### 答案与解析

**正确答案：$0.2\text{H}$**

$X_C = 1/(50 \times 0.002) = 10\Omega$。$\dot{I}_1$ 为右支电流（从 M 向右，$I_1 = M/(R+jX_L)$），$\dot{I}_2 = (\dot{U}_S-M)/(R+jX_L)$。$\dot{I}_2 = j\dot{I}_1$ 得 $\dot{U}_S = M(1+j)$。KCL（M）：$jM/Z_1 = M/Z_1 + M/(-jX_C)$，其中 $Z_1 = R + jX_L$，得 $Z_1 = 10(1+j) = 10 + j10\Omega$。故 $X_L = 10\Omega$，$L = 10/50 = 0.2\text{H}$（同时 $R = 10\Omega$）。

## 题组三：III. Short answer questions (10 points)

### 第11题

#### 题目

1. The device specifications include rated parameters. In the circuit, the rated power of the resistors are 50W, and the rated voltage of the capacitor is 20V. When the voltage u1 is applied, a fault occurs in the circuit. Based on the waveforms of u1 and u2, (1) detect the cause of the fault; (2) in circuit design and manufacturing, what should be noted in selecting circuit elements? (Write one sentence)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2023-b-en-09.webp)

#### 答案与解析

**正确答案：(1) 充电中电容电压超过 20V 额定值击穿开路，$u_2$ 突变后由电阻分压（30V）决定；(2) 选取元件注意不能超过额定值**

(1) 充电过程中电容电压超过额定值 20V，导致击穿变为开路，$u_2$ 发生突变，最终由电阻分压决定（$90 \times 50/150 = 30\text{V}$）。充电过程中虽然 $100\Omega$ 电阻功率超过额定值，但短时间内不会使其烧断。(2) 电路设计与制作中，选取元件注意不能超过额定值。

### 第12题

#### 题目

2. Air-core transformer is widely used in wireless power transfer. A typical circuit is shown below, where L1 is self-inductance of transmit coil, L2 is self-inductance of receiver coil, M is the mutual inductance between two coils, C1 and C2 are series compensation capacitors, RL is the resistance of the incandescent lamp. Determine the relationship among ω and parameters L1, L2, C1, and C2 to make uS and i be in phase.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2023-b-en-10.webp)

#### 答案与解析

**正确答案：$\omega L_1 = 1/(\omega C_1)$ 且 $\omega L_2 = 1/(\omega C_2)$（发射线圈与接收线圈均串联谐振）**

输入阻抗 $Z_{in} = j(\omega L_1 - 1/\omega C_1) + (\omega M)^2/[R_L + j(\omega L_2 - 1/\omega C_2)]$。当 $\omega L_1 = 1/(\omega C_1)$ 且 $\omega L_2 = 1/(\omega C_2)$，即发射线圈和接收线圈均发生串联谐振时，输入阻抗为纯电阻，电源电压和电流同相。

## 题组四：IV. Transient circuit (10 points)

### 第13题

#### 题目

IV. (10 points) The switch S is open for a long time, and is suddenly closed at t = 0. Find the current i1(t) for t > 0.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2023-b-en-11.webp)

#### 答案与解析

**正确答案：$i_1(t) = -0.5e^{-0.25t}\text{A}$（$t > 0$）**

左部戴维南等效（从电感上端看）：开路时 $4i \times 5/5$，由 $(10-P)/5 \times 4 = P/5$ 得 $U_{OC} = P = 8\text{V}$；外加电源法 $R_{eq} = 1\Omega$。S 断开稳态（L 短路）：$P = 0$，$i = 2\text{A}$，$i_L(0_-) = i + 3i = 8\text{A}$，故 $i_L(0_+) = 8\text{A}$。

$t = 0_+$（S 闭合，L 等效 8A 电流源）：KCL（P）：$(8-P)/1 = 8 + P/1 + 1$，得 $P = -0.5\text{V}$，$i_1(0_+) = -0.5\text{A}$。$t \to \infty$（L 短路）：$i_1(\infty) = 0$。$R_{eq}' = 1 \parallel 1 = 0.5\Omega$，$\tau = 2/0.5 = 4\text{s}$。故 $i_1(t) = -0.5e^{-t/4} = -0.5e^{-0.25t}\text{A}$。

## 题组五：V. Lighting circuit (13 points)

### 第14题

#### 题目

V. (13 points) In a lighting circuit, the sinusoidal voltage source has a frequency of 50Hz, rated apparent power of 30kVA, rated voltage of 220V (effective value); the paralleled loads are: 100 incandescent lamps (pure resistors) with rated power of 50W and rated voltage of 220V, and 200 fluorescent lamps (inductive, power factor is 0.5) with rated power of 40W and rated voltage of 220V. Please determine (Keep two decimal places): (1) the effective value of the source current and the total power factor; (2) the capacitance of C necessary to raise the power factor to 0.95; (3) If the power factor is raised to 0.95, how many additional 40W incandescent lamps can be lighted?

#### 答案与解析

**正确答案：(1) $I = 86.36\text{A}$，$\lambda = 0.68$；(2) $C = 630.25\mu\text{F}$；(3) 407 盏（独立求解，原答案只有给分点）**

(1) $P_1 = 5000\text{W}$，$P_2 = 8000\text{W}$，$P = 13000\text{W}$。$Q_2 = 8000\tan 60^{\circ} = 13856.41\text{var}$，$S = \sqrt{13000^2+13856.41^2} = 19000\text{VA}$。$I = 19000/220 = 86.36\text{A}$，$\lambda = 13000/19000 = 0.68$。

(2) $\tan\varphi_1 = 13856.41/13000 = 1.06588$，$\tan\varphi_2 = \tan(\arccos 0.95) = 0.32868$。$C = P(\tan\varphi_1-\tan\varphi_2)/(\omega U^2) = 13000 \times 0.73720/(100\pi \times 220^2) = 630.25\mu\text{F}$。

(3) 补偿后 $S' = 13000/0.95 = 13684.21\text{VA}$，余量 $30000 - 13684.21 = 16315.79\text{W}$，可多点 $16315.79/40 = 407.89$，即 407 盏。

## 题组六：VI. Three-phase circuit (10 points)

### 第15题

#### 题目

VI. (10 points) There are two three-phase balanced loads. Load A is inductive, ZA = (60+j80)Ω, with the rated phase voltage of 380V; load B is conductive, ZB = (20−j20)Ω, with the rated phase voltage of 220V. (1) How should load A and B be connected to a generator having a balanced line voltage of 380V? (2) In case (1), find the effective value of the line current at the generator side. (Keep two decimal places)

#### 答案与解析

**正确答案：(1) A 三角形联结，B 星形联结；(2) $I_L = 9.46\text{A}$**

(1) A 额定相电压 380V $=$ 线电压，三角形联结；B 额定相电压 220V $=$ 相电压，星形联结。

(2) A 化为星形 $Z_A' = (60+j80)/3\Omega$，相电压 $220 \angle 0^{\circ}\text{V}$。$\dot{I}_L = 220/(20-j20) + 220/[(60+j80)/3] = (5.5+j5.5) + (3.96-j5.28) = 9.46 + j0.22\text{A}$，有效值 $9.46\text{A}$。

## 题组七：VII. Nonsinusoidal periodic current circuit (15 points)

### 第16题

#### 题目

VII. (15 points) In the circuit shown below, the direct current source IS = 40A, the sinusoidal voltage source is $u_S = 10\sqrt{2}\sin 1000t\text{ V}$, L = 5mH, C = 100μF, R1 = R2 = R3 = 10Ω. Find the current i3 and the average power absorbed by R3.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2023-b-en-12.webp)

#### 答案与解析

**正确答案：$i_3 = 20 + 0.6325\sin(1000t-26.57^{\circ})\text{A}$，$P = 4002\text{W}$（交流部分独立求解）**

直流（IS 单独，L 短路、C 开路）：中下节点经 L 接地，R3 与 R2 均分，$I_0 = 0.5 \times 40 = 20\text{A}$。

交流（$u_S$ 单独，IS 开路）：$\omega = 1000$，$X_L = 5\Omega$，$X_C = 10\Omega$。L 与 C 并联 $j5 \parallel (-j10) = j10\Omega$。有效值相量 $\dot{U}_S = 10 \angle {-90^{\circ}} = -j10\text{V}$（正弦参考）。$\dot{I}_3 = \dot{U}_S/(R_2 + R_3 + j10) = -j10/(20+j10) = -0.2 - j0.4 = 0.4472 \angle {-116.57^{\circ}}\text{A}$（余弦相量），时域 $0.6325\sin(1000t-26.57^{\circ})\text{A}$。

共同：$i_3 = 20 + 0.6325\sin(1000t-26.57^{\circ})\text{A}$。$P = 10 \times 20^2 + 10 \times 0.4472^2 = 4002\text{W}$。

## 题组八：VIII. First-order circuit identification (12 points)

### 第17题

#### 题目

VIII. (12 points) In the circuit of Fig. (a), C = 2μF. When $u_S = 4\varepsilon(t)\text{ V}$, the waveform of voltage $u_C$ is shown in Fig. (b). If $u_S = 16\cos(200t)\text{ V}$, find the steady voltage $u_C$.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2023-b-en-13.webp)

#### 答案与解析

**正确答案：$u_C = 7.42\cos(200t-21.8^{\circ})\text{V}$**

由图 (b)：稳态 $U_{oc} = 2\text{V}$（4V 输入时），$1.73 = 2(1-e^{-4/\tau})$ 得 $e^{-4/\tau} = 0.135$，$\tau = 2\text{ms}$。从 C 两端看 $R_{eq} = \tau/C = 2\text{ms}/2\mu\text{F} = 1000\Omega$。

$u_S = 16\cos 200t$ 时由齐性 $u_{OC} = 8\cos 200t\text{ V}$。$1/(\omega C) = 1/(200 \times 2\mu) = 2500\Omega$。$\dot{U}_C = \dot{U}_{OC} \times (-j2500)/(1000-j2500) = 8 \times 0.9285 \angle {-21.8^{\circ}} = 7.42 \angle {-21.8^{\circ}}\text{V}$，故 $u_C = 7.42\cos(200t-21.8^{\circ})\text{V}$。
