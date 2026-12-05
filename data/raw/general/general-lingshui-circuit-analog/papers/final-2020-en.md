# final-2020-en

> 来源：`2020-final-en-decrypted.pdf`（问卷）与`2020春线上电路期末答案0822.pdf`（中文参考答案）（共5页，12题；2020年8月16日电路理论A1（双语）期末考试，线上闭卷，满分100分；答案来自中文版，已逐题核对）

## 题组一：I. Solve the following problems (16 points)

### 第1题

#### 题目

1. (8 points) Find the current $I_x$ in the following circuit.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2020-en-01.webp)

#### 答案与解析

**正确答案：$I_x = 1.4\text{A}$**

设中间节点电压为 $U_n$（底部为参考点）。$I_x = (10-U_n)/2$。节点 KCL：$I_x + 3 = (U_n-2I_x)/1$（$1\Omega$ 支路电流为 $(U_n - 2I_x)/1$）。代入得 $(10-U_n)/2 = U_n - (10-U_n) - 3$，即 $10 - U_n = 4U_n - 26$，$U_n = 7.2\text{V}$，故 $I_x = 1.4\text{A}$。

也可用叠加定理：$10\text{V}$ 单独作用 $I_x' = 2\text{A}$，$3\text{A}$ 单独作用 $I_x'' = -0.6\text{A}$，叠加得 $1.4\text{A}$；或用支路电流法、回路电流法，结果相同。

### 第2题

#### 题目

2. (8 points) Write the nodal equations for the circuit given below.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2020-en-02.webp)

#### 答案与解析

**正确答案：设节点电压为 $U_1$、$U_2$，方程为 $(\frac{1}{R_1+R_2}+\frac{1}{R_3})U_1 - \frac{1}{R_3}U_2 = I_{S1} - I_{S2}$、$-\frac{1}{R_3}U_1 + (\frac{1}{R_3}+\frac{1}{R_4})U_2 = \beta I$，辅助方程 $I = U_1/(R_1+R_2)$**

$R_1$、$R_2$ 串联在节点 ① 与地之间，$I$ 为该支路电流（向下），故 $I = U_1/(R_1+R_2)$。节点 ①：$I_{S1}$ 流入、$I_{S2}$ 流出，经 $(R_1+R_2)$ 到地、经 $R_3$ 连节点 ②。节点 ②：$\beta I$ 受控源从地流入（向上），经 $R_4$ 到地、经 $R_3$ 连节点 ①。按上述约束列 KCL 即得两式。

## 题组二：II. 阅读新闻并回答问题 (6 points)

### 第3题

#### 题目

II. (6 points) 阅读2020年8月1日《电缆网讯》新闻，并回答下列问题。(1) 从该新闻中提取两个电路理论课中用到的变量及其数值；(2) 新闻使你对高压直流输电增加了哪些了解？(3) 列出两项你现在不知道、需要进一步学习的技术。

新闻概要：7月31日，世界首条±800千伏特高压多端柔性直流输电"高速路"——乌东德电站送电广东广西特高压多端直流示范工程（昆柳龙直流工程）提前实现阶段性投产。工程总投资242.6亿元，起于云南昆北换流站，送电到广西柳北换流站和广东龙门换流站；全部建成后整体送电容量达800万千瓦，南方电网西电东送总能力将超过5800万千瓦，每年增加输送西部清洁水电330亿度。工程首次采用特高压多端混合直流系统（送端常规直流、受端柔性直流），将创造17项世界第一。柔性直流换流阀是工程的"心脏"，世界首个能承受±800千伏特高压的国产换流阀已在龙门换流站正常运行。

#### 答案与解析

**正确答案：(1) 电压 ±800千伏特、功率 800万千瓦、电能 330亿度（任答两个）；(2) 答出 1–2 条即可，如直流输电可实现大容量远距离输送、我国直流输电技术领跑世界；(3) 任列两项，如柔性直流换流阀技术、架空线路故障自清除及再启动技术、多端混合直流系统**

(1) 电路理论中的变量：电压（±800千伏特）、功率（800万千瓦）、电能/电量（330亿度）。(2) 开放作答，例如：直流输电可以实现大容量、远距离、高利用率的能量输送；我国在特高压直流输电方面技术领跑世界。(3) 开放作答，例如：柔性直流换流阀技术；架空线路故障自清除及再启动技术；多端混合直流系统。

## 题组三：III. Solve the following problems (32 points)

### 第4题

#### 题目

1. (8 points) Obtain the admittance parameters $Y$ for the circuit shown below.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2020-en-03.webp)

#### 答案与解析

**正确答案：$Y = \begin{bmatrix} 0.3 & -0.1 \ -0.1 & 0.3 \end{bmatrix}\text{S}$**

令 $\dot{U}_2 = 0$（端口 2 短路）：从端口 1 看入阻抗为 $2 + (2 \parallel 4) = 10/3\Omega$，故 $Y_{11} = 0.3\text{S}$；短路电流按 $2\Omega$、$4\Omega$ 分流，$\dot{I}_2 = -\dot{I}_1 \times 2/(2+4) = -\dot{I}_1/3$，故 $Y_{21} = -0.1\text{S}$。令 $\dot{U}_1 = 0$：从端口 2 看入为 $(2 \parallel 2 + 4) \parallel 10 = 10/3\Omega$，故 $Y_{22} = 0.3\text{S}$；网络互易，$Y_{12} = Y_{21} = -0.1\text{S}$。

也可用星形—三角形变换后列节点方程，或设 $2\Omega$ 与 $4\Omega$ 之间节点电压列节点法方程，化简得 $0.3\dot{U}_1 - 0.1\dot{U}_2 = \dot{I}_1$、$-0.1\dot{U}_1 + 0.3\dot{U}_2 = \dot{I}_2$，结果相同。

### 第5题

#### 题目

2. (8 points) In the circuit shown below, $u_S = 2\cos\omega t\text{ V}$, $\omega = 10^3\text{rad/s}$, $r = 1\Omega$, the load impedance $Z$ can vary arbitrarily. Determine the value of impedance $Z$ at which it absorbs the maximum average power, and find the maximum average power.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2020-en-04.webp)

#### 答案与解析

**正确答案：$Z = (1+j1)\Omega$ 时获最大功率，$P_{\max} = 0.5\text{W}$**

$\omega L = 1\Omega$，$1/(\omega C) = 1\Omega$。有效值相量 $\dot{U}_S = \sqrt{2} \angle 0^{\circ}\text{V}$。

(1) 求开路电压（$Z$ 开路）：设节点 $a$ 电压为 $\dot{U}_a$，电感电流 $\dot{I} = \dot{U}_a(1+j)/1$（经 $1\Omega$ 与 $-j1\Omega$ 并联流出），$\dot{U}_a = \dot{U}_S - j\dot{I}$，解得 $\dot{U}_a = -j\dot{U}_S$，$\dot{I} = (1-j)\dot{U}_S$。$b$ 端电压 $\dot{U}_{OC} = \dot{U}_a - r\dot{I} = -\dot{U}_S = \sqrt{2} \angle 180^{\circ}\text{V}$。

(2) 求等效阻抗（外加电源法，$u_S$ 短路）：$b$ 端注入 $\dot{I}$，$\dot{U}_a = \dot{I}$，$\dot{I} = j\dot{U}_a$（电感电流），$\dot{U} = \dot{U}_a - r\dot{i} = (1-j)\dot{I}$，故 $Z_{eq} = (1-j1)\Omega$。

(3) $Z = Z_{eq}^* = (1+j1)\Omega$ 时获最大功率，$P_{\max} = |U_{OC}|^2/(4R_{eq}) = 2/4 = 0.5\text{W}$。

### 第6题

#### 题目

3. (8 points) In the circuit below, it is given that $L_1 = 34.64\text{mH}$, $L_2 = 50\text{mH}$, $M = 40\text{mH}$, $R_1 = 20\Omega$, $R_2 = 8\Omega$, $R_L = 42\Omega$, $u_S = 115\sqrt{2}\cos\omega t\text{ V}$, $\omega = 1000\text{rad/s}$. Find the primary side current $i_1$.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2020-en-05.webp)

#### 答案与解析

**正确答案：$i_1 = 2.84\sqrt{2}\cos(1000t - 27.37^{\circ})\text{A}$（原答案误写作 mA，按题干参数应为 A）**

$\omega L_1 = 34.64\Omega$，$\omega L_2 = 50\Omega$，$\omega M = 40\Omega$。原边阻抗 $Z_{11} = 20 + j34.64 = 40 \angle 60^{\circ}\Omega$，副边阻抗 $Z_{22} = 50 + j50 = 50\sqrt{2} \angle 45^{\circ}\Omega$。

副边引入原边的阻抗 $Z' = (\omega M)^2/Z_{22} = 1600/(50+j50) = 16 - j16\Omega$。输入阻抗 $Z_{in} = Z_{11} + Z' = 36 + j18.64\Omega$。

$\dot{I}_1 = 115 \angle 0^{\circ}/(36+j18.64) = 2.84 \angle {-27.37^{\circ}}\text{A}$（有效值相量），故 $i_1 = 2.84\sqrt{2}\cos(1000t-27.37^{\circ})\text{A}$。也可用回路法列方程求解，结果相同。

### 第7题

#### 题目

4. (8 points) In the circuit below, $u = 100\sqrt{6}\cos 314t\text{ V}$, the effective values of all currents are equal, $I_C = I_L = I$. The circuit consumes the average power 150W. Using the phase diagram method to find $R$, $L$ and $C$, and calculate the power factor $\lambda$ and reactive power $Q$ of the circuit.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2020-en-06.webp)

#### 答案与解析

**正确答案：$R = 150\Omega$，$L = 275.8\text{mH}$，$C = 18.39\mu\text{F}$，$\lambda = 0.866$（电流超前，容性），$Q = -86.6\text{var}$**

端口电压有效值 $U = 100\sqrt{3}\text{V}$。相量图：以 $\dot{U}$ 为参考，$\dot{I}_C$ 超前 $90^{\circ}$，$\dot{I}_L$ 滞后阻抗角；$|\dot{I}_C| = |\dot{I}_L| = |\dot{I}|$ 构成等边三角形，端口电流 $\dot{I}$ 超前 $\dot{U}$ $30^{\circ}$，R—L 支路阻抗角为 $30^{\circ}$（感性）。

$P = UI\cos(-30^{\circ}) = 150$，得 $I = I_L = I_C = 1\text{A}$。$U_R = U\cos 30^{\circ} = 150\text{V}$，$R = U_R/I_L = 150\Omega$；$U_L = U\sin 30^{\circ} = 50\sqrt{3}\text{V}$，$L = U_L/(\omega I_L) = 50\sqrt{3}/314 = 275.8\text{mH}$；$C = I_C/(\omega U) = 1/(314 \times 100\sqrt{3}) = 18.39\mu\text{F}$。

功率因数 $\lambda = \cos(-30^{\circ}) = 0.866$（超前），无功 $Q = UI\sin(-30^{\circ}) = -86.6\text{var}$。

## 题组四：IV. Answer the questions (6 points)

### 第8题

#### 题目

IV. Answer the questions (6 points) In the actual production, the power supply company has to charge extra electricity bills (called 力调电费) to the power consumer whose power factor is too low. Try to explain: Why is the power factor low? What are the negative effects of low power factor? How to increase the power factor? Can the power factor be increased by power plants (发电厂) so as to solve problems for the consumer?

#### 答案与解析

**正确答案：负载呈感性或容性导致功率因数小于 1；低功率因数使电源容量不能充分利用、线路电流与损耗增大；感性负载并联电容、容性负载并联电感；不能在发电厂侧补偿**

电力用户的负载呈感性或容性时，功率因数小于 1，即出现功率因数偏低。负面影响：一方面电源设备的容量不能充分利用、余量大；另一方面输电线路电流增大、线路损耗增加。提高方法：感性负载并联电容，容性负载并联电感。这种操作不能在发电厂进行：一方面功率因数取决于负载，在负载端补偿对负载变化应对及时；另一方面，在发电厂并联电容不能降低线路电流，线路损耗仍然存在。

## 题组五：V. Nonsinusoidal periodic current circuit (10 points)

### 第9题

#### 题目

V. (10 points) In the circuit shown below, the nonsinusoidal voltage source $u_S = [90\cos\omega t + 50\sqrt{2}\cos(2\omega t+20^{\circ})]\text{V}$, $f = 50\text{Hz}$, $R = 30\Omega$, $L = 84.9\text{mH}$, $C = 119.4\mu\text{F}$. Please calculate: (1) the effective value of current $i$; (2) the average power supplied by $u_S$.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2020-en-07.webp)

#### 答案与解析

**正确答案：电流有效值 $I = 2.35\text{A}$，电源发出平均功率 $P = 165\text{W}$**

$\omega = 100\pi \approx 314\text{rad/s}$。(1) 基波作用：$\omega L = 26.67\Omega \approx 1/(\omega C) = 26.66\Omega$，电路发生串联谐振，$\dot{I}_1 = (90/\sqrt{2}) \angle 0^{\circ}/30 = (3/\sqrt{2}) \angle 0^{\circ}\text{A}$（有效值相量）。(2) 二次谐波作用：$2\omega L = 53.32\Omega$，$1/(2\omega C) = 13.33\Omega$，$\dot{I}_2 = 50 \angle 20^{\circ}/[30+j(53.32-13.33)] = 1 \angle {-33.1^{\circ}}\text{A}$。

电流有效值 $I = \sqrt{(3/\sqrt{2})^2+1^2} = \sqrt{5.5} = 2.35\text{A}$。平均功率 $P = (90/\sqrt{2})(3/\sqrt{2}) + 50 \times 1 \times \cos[20^{\circ}-(-33.1^{\circ})] = 135 + 30 = 165\text{W}$。

## 题组六：VI. Transient circuit (10 points)

### 第10题

#### 题目

VI. (10 points) The $2\Omega$ resistor in the following circuit is suddenly opened at $t = 1\text{s}$. Find the voltage $u_C$ for $t > 1\text{s}$, and sketch the waveform.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2020-en-08.webp)

#### 答案与解析

**正确答案：$t \ge 1\text{s}$ 时 $u_C(t) = 4 - 4e^{-(t-1)/2}\text{V}$；$t < 1\text{s}$ 时 $u_C = 0$，$t = 1\text{s}$ 起从 0 指数上升趋向 4V**

(1) $t < 1\text{s}$：电桥平衡（$1/4 = 2/8$），$u_C(1_-) = 0$，故 $u_C(1_+) = 0\text{V}$。

(2) $t \to \infty$（$2\Omega$ 断开）：左支电流 $I = 8/(3+1+4) = 1\text{A}$；左中点电位（以 $8\text{V}$ 负端为 0）为 $3 + 4 \times 1 = 7\text{V}$，右中点经 $8\Omega$ 连底部线（右支无电流）为 $3\text{V}$，故 $u_C(\infty) = 7 - 3 = 4\text{V}$。

(3) 时间常数：从电容端口看入，$4\Omega$ 与 $(1+3)\Omega$ 并联再串 $8\Omega$，$R_{eq} = 4 \times 4/8 + 8 = 10\Omega$，$\tau = R_{eq}C = 10 \times 0.2 = 2\text{s}$。

故 $u_C(t) = 4 - 4e^{-(t-1)/2}\text{V}$（$t \ge 1\text{s}$）。波形：$t < 1\text{s}$ 为 0，$t = 1\text{s}$ 起按时间常数 $2\text{s}$ 指数上升，渐近线 $4\text{V}$。

## 题组七：VII. Three-phase circuit (10 points)

### 第11题

#### 题目

VII. (10 points) In the balanced three-phase circuit, the load $Z_1 = (40-j40)\Omega$ (Y-connected), its phase voltage is $\dot{U}_{A'N'} = 220 \angle 0^{\circ}\text{V}$. The load $Z_2 = (120+j120)\Omega$ (Δ-connected), the line impedance $Z_0 = j2\Omega$. (1) Find the total average power delivered to the load $Z_1$ and $Z_2$. (2) Determine the effective value of the line voltage at the source side.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2020-en-09.webp)

#### 答案与解析

**正确答案：(1) 两组负载总平均功率 $P = 3630\text{W}$；(2) 电源端线电压有效值 $U_l = 381.52\text{V}$**

将 △ 负载化为 Y 负载：$Z_2' = Z_2/3 = (40+j40) = 40\sqrt{2} \angle 45^{\circ}\Omega$。归为一相：$Z_1 = 40 - j40$ 与 $Z_2'$ 并联，$Z = Z_1 Z_2'/(Z_1+Z_2') = 40\Omega$（纯电阻）。线电流 $\dot{I}_A = 220 \angle 0^{\circ}/40 = 5.5 \angle 0^{\circ}\text{A}$。

(1) $P = 3U_{A'N'}I_A\cos 0^{\circ} = 3 \times 220 \times 5.5 = 3630\text{W}$。

(2) 电源端相电压 $\dot{U}_{AN} = Z_0\dot{I}_A + \dot{U}_{A'N'} = j2 \times 5.5 + 220 = 220.27 \angle 2.86^{\circ}\text{V}$，线电压有效值 $U_l = 220.27 \times \sqrt{3} = 381.52\text{V}$。

## 题组八：VIII. Transient circuit (10 points)

### 第12题

#### 题目

VIII. (10 points) In the circuit shown below, it is given that $U_S = 10\text{V}$, $R_1 = 18\Omega$, $R_2 = 5\Omega$, $R_3 = 2\Omega$, $L = 2\text{H}$, $C = 0.04\text{F}$. The switch K is closed at $t = 0$. Find $i_L(t)$, $u_C(t)$ and $i_2(t)$ for $t > 0$.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2020-en-10.webp)

#### 答案与解析

**正确答案：$i_L(t) = 0.5 - 0.5e^{-10t}\text{A}$，$u_C(t) = 10e^{-5t}\text{V}$，$i_2(t) = 0.5 - 0.5e^{-10t} + 2e^{-5t}\text{A}$（$t \ge 0$）**

(1) $t = 0_-$（直流稳态，K 断开）：电容开路，$i_L(0_-) = 0$，故 $i_L(0_+) = 0$；$R_2$ 无电流，$u_C(0_-) = U_S = 10\text{V}$，故 $u_C(0_+) = 10\text{V}$。

(2) $t > 0$（K 闭合，$R_2$—$C$ 支路被短路）：电感经 $R_1$、K、$R_3$、$U_S$ 构成一阶 RL 电路，$\tau_L = L/(R_1+R_3) = 0.1\text{s}$，$i_L(\infty) = 10/20 = 0.5\text{A}$，故 $i_L(t) = 0.5 - 0.5e^{-10t}\text{A}$。电容经 $R_2$、K 放电，$\tau_C = R_2C = 0.2\text{s}$，$u_C(\infty) = 0$，故 $u_C(t) = 10e^{-5t}\text{V}$。

(3) $R_2$ 支路电流（向下为 $i_3$）：$i_3(t) = C\,du_C/dt = -2e^{-5t}\text{A}$（负号表示实际向上放电）。K 支路电流 $i_2 = i_L - i_3 = 0.5 - 0.5e^{-10t} + 2e^{-5t}\text{A}$（$t \ge 0$）。
