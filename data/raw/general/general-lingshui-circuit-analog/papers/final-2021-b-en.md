# final-2021-b-en

> 来源：`2021电路期末B_english_-_answer.pdf`（共6页，12题；2021年6月13日电路理论1期末考试B卷，闭卷，满分100分；原卷含答案，已逐题核对；第2题第(1)问的 $I_1$ 原答案未给，已独立求解补上）

## 题组一：I. Solve the following problems (16 points)

### 第1题

#### 题目

1. (8 points) The load network N consists of four resistors, $R_1 = 24\Omega$, $R_3 = 10\Omega$, $R_4 = 50\Omega$, $R_2$ is a variable resistor. The current source supplies the maximum power to N at $U = 48\text{V}$ and $I = 1\text{A}$. Find the resistance of $R_2$ and the power absorbed by network N.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2021-b-en-01.webp)

#### 答案与解析

**正确答案：$R_2 = 40\Omega$，网络 N 吸收功率 $48\text{W}$**

网络 N 结构：$R_1$ 串联 [$R_2$ 与 ($R_3+R_4$)] 的并联组合。最大功率时负载电阻 $R_N = U/I = 48/1 = 48\Omega = R_S$。$R_N = 24 + R_2 \parallel 60 = 48$，得 $R_2 = 40\Omega$。N 吸收的最大功率 $P = I^2R_N = 1 \times 48 = 48\text{W}$。

### 第2题

#### 题目

2. (8 points) In the circuit below, resistors R1–R6 are unknown. When the switch $S_1$ is closed, $S_2$ and $S_3$ are open, we know that $I = 1\text{A}$, $I_1 = 0.25\text{A}$. (1) If $S_1$ and $S_2$ are closed, $S_3$ is open, find $I$ and $I_1$. (2) If $S_1$, $S_2$ and $S_3$ are all closed, find $I$ and $I_1$ again.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2021-b-en-02.webp)

#### 答案与解析

**正确答案：(1) $I = 1.2766\text{A}$，$I_1 = 0.3191\text{A}$（原答案未给 $I_1$，独立求解）；(2) $I = 1.091\text{A}$，$I_1 = 0.2727\text{A}$**

记开关公共节点为 P。状态 0（仅 $S_1$ 闭）：$U_P = 12 - 1 \times 1 = 11\text{V}$，故 $0.5\Omega$ 与 R 网络串联等效 $R'_{eq} = 11\Omega$。R 网络内部分流比 $k = I_1/I = 0.25$ 与激励无关。

(1) $S_1$、$S_2$ 闭：左侧戴维南等效 $U_{oc} = 15\text{V}$，$R_{eq} = 0.75\Omega$。$I = 15/(11+0.75) = 1.2766\text{A}$，$I_1 = 1.2766 \times 0.25 = 0.3191\text{A}$。

(2) 全闭：$S_3$ 支路 12V 源直接连 P，$U_P = 12\text{V}$。$I = 12/11 = 1.091\text{A}$，$I_1 = 1.091 \times 0.25 = 0.2727\text{A}$。

## 题组二：II. Answer the following questions (10 points)

### 第3题

#### 题目

1. To a given inductive load in sinusoidal circuit, if the working frequency is reduced, then how does the impedance angle change? How does the power factor change? Please explain the corresponding analysis process. (5 points)

#### 答案与解析

**正确答案：串联型感性负载阻抗角减小、功率因数增大；并联型（R 与 L 并联）阻抗角模值增大、功率因数减小**

电阻与电感串联：$Z = R + j\omega L$，$\tan\varphi = \omega L/R$，频率降低则阻抗角 $\varphi$ 减小，功率因数 $\cos\varphi$ 增大。电阻与电感并联：$1/Z = 1/R + 1/(j\omega L)$，阻抗角模值满足 $\tan|\varphi| = R/(\omega L)$，频率降低则阻抗角模值增大，功率因数 $\cos\varphi$ 减小。

### 第4题

#### 题目

2. In sinusoidal circuit, what are the negative effects of a low power factor? (5 points)

#### 答案与解析

**正确答案：电源设备容量不能充分利用；输电线路电流增大、线路损耗增大**

(1) 功率因数低，电源输出的有功功率少，电力系统的发电机和变压器等设备的容量不能被充分利用；(2) 输出同样有功功率时线路电流 $I$ 越大，输电和配电线路损耗与电流平方成正比，线路损耗越大。

## 题组三：III. Fill in the following blanks (14 points)

### 第5题

#### 题目

1. The voltage $u_S$ and $u_C$ in Figure (a) are shown in Figure (b). The vertical sensitivity is 5V/div, the horizontal sensitivity is 4ms/div. The period of $u_S$ is \_\_\_\_\_\_ ms, the degree that $u_C$ lags behind $u_S$ is \_\_\_\_\_\_ degrees. Three capacitors are available in Table 1. Assuming R = 680$\Omega$, the best choice for capacitor C is \_\_\_\_\_\_ (one of c1, c2 and c3).

Table 1: c1: 10μF ±10%, 25V, X7R; c2: 15μF ±20%, 25V, X7R; c3: 22μF ±20%, 25V, X7R.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2021-b-en-03.webp)

#### 答案与解析

**正确答案：周期 $20\text{ms}$；滞后 $72^{\circ}$；选 c2**

$u_S$ 两峰间距 5 格，周期 $T = 5 \times 4 = 20\text{ms}$。$u_C$ 波峰滞后 $u_S$ 波峰 1 格（$4\text{ms}$），滞后角度 $4/20 \times 360^{\circ} = 72^{\circ}$。RC 低通 $\tan\varphi = \omega RC$，$\omega = 2\pi/0.02 = 314.16\text{rad/s}$，$C = \tan 72^{\circ}/(\omega R) = 14.4\mu\text{F}$，最接近 c2（$15\mu\text{F}$）。

### 第6题

#### 题目

2. In a first order RC dynamic circuit, the total response of the capacitor voltage is $u_C = 4 + 6e^{-8t}\text{V}$, then the zero-input response of $u_C$ is \_\_\_\_\_\_ V, the zero-state response of $u_C$ is \_\_\_\_\_\_ V. If the source is reduced by half while $u_C(0_+)$ remains the same, then the zero-state response of $u_C$ is \_\_\_\_\_\_ V, the total response of $u_C$ is \_\_\_\_\_\_ V.

#### 答案与解析

**正确答案：零输入响应 $10e^{-8t}\text{V}$；零状态响应 $4(1-e^{-8t})\text{V}$；电源减半后零状态响应 $2(1-e^{-8t})\text{V}$；全响应 $2 + 8e^{-8t}\text{V}$**

$u_C(\infty) = 4\text{V}$，$u_C(0_+) = 10\text{V}$。零输入响应 $10e^{-8t}\text{V}$，零状态响应 $4(1-e^{-8t})\text{V}$，二者之和 $4 + 6e^{-8t}$ 即全响应。电源减半后稳态值减半为 $2\text{V}$，零状态响应 $2(1-e^{-8t})\text{V}$，零输入响应不变，全响应 $10e^{-8t} + 2(1-e^{-8t}) = 2 + 8e^{-8t}\text{V}$。

## 题组四：IV. Solve the following problems (16 points)

### 第7题

#### 题目

1. (8 points) The following figure is the circuit model for wireless power transmission. $u_S = 100\cos(10^4t)\text{V}$, $R_S = 20\Omega$, $L_1 = 5\text{mH}$, $L_2 = 1\text{mH}$, $M = 1\text{mH}$, $C_2 = 10\mu\text{F}$, $R_L = 20\Omega$, $C_1$ is adjustable. (1) Find $C_1$ so that $u_S$ and $i$ are in phase; (2) Determine the average power of the load resistor $R_L$.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2021-b-en-04.webp)

#### 答案与解析

**正确答案：(1) $C_1 = 2\mu\text{F}$；(2) $P = 40\text{W}$**

$\omega = 10^4$。副边 $\omega L_2 = 10\Omega = 1/(\omega C_2)$，副边谐振，$Z_{22} = R_L = 20\Omega$。引入原边的阻抗 $Z_r = (\omega M)^2/Z_{22} = 100/20 = 5\Omega$（纯电阻）。

(1) 原边总阻抗 $20 + 5 + j(50 - 1/\omega C_1)$。同相要求虚部为零：$C_1 = 1/(10^4 \times 50) = 2\mu\text{F}$。

(2) $i = 100\cos(10^4t)/25 = 4\cos(10^4t)\text{A}$（幅值）。副边电流有效值 $I_2 = \omega M I_1/Z_{22} = 10 \times (4/\sqrt{2})/20 = \sqrt{2}\text{A}$，$P = 20 \times 2 = 40\text{W}$。

### 第8题

#### 题目

2. (8 points) In a parallel resonant RLC circuit, the angular frequency is $\omega_o = 10^3\text{rad/s}$, the total impedance is $2 \times 10^3\Omega$, $L = 0.05\text{H}$. (1) Find the value of R and C; (2) If the effective value of voltage u is 10V, what is the effective value of $i_C$? (3) Take voltage u as reference, please draw the phasors of $i_R$, $i_L$ and $i_C$ in resonance.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2021-b-en-05.webp)

#### 答案与解析

**正确答案：(1) $R = 2000\Omega$，$C = 20\mu\text{F}$；(2) $I_C = 0.2\text{A}$；(3) $i_R$ 与 $u$ 同相，$i_L$ 滞后 $90^{\circ}$，$i_C$ 超前 $90^{\circ}$**

(1) 并联谐振阻抗等于 $R = 2000\Omega$。$C = 1/(\omega_o^2 L) = 1/(10^6 \times 0.05) = 20\mu\text{F}$。(2) $I_C = U\omega_o C = 10 \times 10^3 \times 20 \times 10^{-6} = 0.2\text{A}$。(3) 相量图：以 $u$ 为水平参考，$i_R$ 与 $u$ 同相，$i_L$ 滞后 $u$ $90^{\circ}$（向下），$i_C$ 超前 $u$ $90^{\circ}$（向上），$i_L + i_C = 0$。

## 题组五：V. Three-phase circuit (12 points)

### 第9题

#### 题目

V. (12 points) Balanced Y-connected loads $Z_1 = (20+j60)\Omega$ and Δ-connected loads $Z_2 = 30\Omega$ are supplied by a 380V rms power line. The line impedance is $Z_0 = j10\Omega$. Please find: (1) the line voltage at the load side; (2) the average power of the Y-connected loads; (3) the average power of the Δ-connected loads.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2021-b-en-06.webp)

#### 答案与解析

**正确答案：(1) 负载端线电压 $244.69\text{V}$；(2) Y 负载有功 $299.38\text{W}$；(3) △ 负载有功 $5987.3\text{W}$**

△ 化 Y：$Z_2' = 10\Omega$。一相负载 $Z_L = (20+j60) \times 10/(30+j60) = 9.33 + j1.33\Omega$。设 $\dot{U}_A = 220 \angle 0^{\circ}\text{V}$，负载相电压 $\dot{U}' = 220 \times Z_L/(j10+Z_L) = 141.28 \angle {-42.4^{\circ}}\text{V}$。

(1) 负载线电压 $U_l = 141.28 \times \sqrt{3} = 244.69\text{V}$。(2) Y 负载相电流 $I_p = 141.28/|20+j60| = 2.2338\text{A}$，$P_Y = 3 \times 2.2338^2 \times 20 = 299.38\text{W}$。(3) $P_\Delta = 3 \times U_l^2/30 = 3 \times 244.69^2/30 = 5987.3\text{W}$（△ 每相电压即线电压）。

## 题组六：VI. Transient circuit (12 points)

### 第10题

#### 题目

VI. (12 points) The circuit shown below is steady for a long time, $U_S = 30\text{V}$, $R_S = 10\Omega$, $R_1 = R_2 = 15\Omega$, $L = 0.1\text{mH}$, $I_S = 1\text{A}$. The switch S is open at $t = 0$. Find the current $i_L$ for $t > 0$, sketch the waveform.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2021-b-en-07.webp)

#### 答案与解析

**正确答案：$i_L(t) = 0.375 + 0.825e^{-400000t}\text{A}$（$t \ge 0$）；波形从 1.2A 指数下降趋向 0.375A**

$t < 0$（S 闭合，$R_1$、$I_S$ 被短路）：$i_L(0_-) = 30/(10+15) = 1.2\text{A}$，故 $i_L(0_+) = 1.2\text{A}$。

$t \to \infty$（S 断开，电感短路）：记 $R_2$ 上、下端为 X、Y。$(30-U_X)/10 = (U_X-U_Y)/15$，$(U_X-U_Y)/15 + 1 = U_Y/15$，解得 $U_Y = 20.625\text{V}$、$U_X = 26.25\text{V}$，$i_L(\infty) = 0.375\text{A}$。

时间常数：$R_{eq} = 10 + 15 + 15 = 40\Omega$（电流源开路），$\tau = L/R_{eq} = 0.1\text{mH}/40 = 2.5\mu\text{s}$。故 $i_L(t) = 0.375 + 0.825e^{-t/2.5\mu\text{s}} = 0.375 + 0.825e^{-400000t}\text{A}$。波形：$t = 0$ 从 1.2A 起按 $2.5\mu\text{s}$ 指数衰减，渐近线 0.375A。

## 题组七：VII. Nonsinusoidal periodic current circuit (12 points)

### 第11题

#### 题目

VII. (12 points) In the circuit below, $u_S = [20 + 40\cos(1000t) + 15\cos(2000t)]\text{V}$, $R_S = 50\Omega$, $R_L = 100\Omega$, $C = 20\mu\text{F}$. (1) Find the current $i$ and its effective value. (2) Calculate the average power absorbed by $R_L$.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2021-b-en-08.webp)

#### 答案与解析

**正确答案：$i = 0.253\cos(1000t+18.43^{\circ}) + 0.0986\cos(2000t+9.46^{\circ})\text{A}$，有效值 $0.1920\text{A}$；$P = 3.6865\text{W}$**

$u_S$、$R_S$、$C$、$R_L$ 串联。直流分量：电容开路，$I_0 = 0$。$\omega = 1000$：$1/(\omega C) = 50\Omega$，幅值相量 $I_{m1} = 40/(150-j50) = 0.253 \angle 18.43^{\circ}\text{A}$，$i_1 = 0.253\cos(1000t+18.43^{\circ})\text{A}$。$2\omega = 2000$：$1/(\omega C) = 25\Omega$，$I_{m2} = 15/(150-j25) = 0.0986 \angle 9.46^{\circ}\text{A}$，$i_2 = 0.0986\cos(2000t+9.46^{\circ})\text{A}$。

$i = i_1 + i_2$，有效值 $I = \sqrt{(0.253^2+0.0986^2)/2} = 0.1920\text{A}$。$P = R_L I^2 = 100 \times 0.03686 = 3.6865\text{W}$。

## 题组八：VIII. Power factor correction (10 points)

### 第12题

#### 题目

VIII. (10 points) In the circuit shown below, L = 0.2H, R = 90$\Omega$, $u_S = 200\sqrt{2}\cos(300t)\text{V}$. (1) Find the power factor of the load; (2) Find the average power and reactive power of the load; (3) Find the value of capacitor C necessary to raise the power factor to 0.95.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2021-b-en-09.webp)

#### 答案与解析

**正确答案：(1) $\lambda = 0.8321$；(2) $P = 307.69\text{W}$，$Q = 205.13\text{var}$；(3) $C = 8.67\mu\text{F}$**

(1) 负载 $Z = R + j\omega L = 90 + j60\Omega$，阻抗角 $\varphi = 33.69^{\circ}$，功率因数 $\lambda = \cos\varphi = 90/108.17 = 0.8321$。

(2) $\dot{I} = 200/(90+j60) = 1.5385 - j1.0256 = 1.849 \angle {-33.69^{\circ}}\text{A}$（有效值），$P = I^2R = 1.849^2 \times 90 = 307.69\text{W}$，$Q = I^2X = 205.13\text{var}$。

(3) $\varphi' = \arccos 0.95 = 18.19^{\circ}$，$\tan\varphi' = 0.3287$。补偿后无功 $Q' = 307.69 \times 0.3287 = 101.14\text{var}$，需补偿 $\Delta Q = 205.13 - 101.14 = 103.99\text{var}$。$C = \Delta Q/(U^2\omega) = 103.99/(200^2 \times 300) = 8.67\mu\text{F}$。
