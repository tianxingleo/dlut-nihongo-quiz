# final-2018-en

> 来源：`2018_english.docx`（问卷）与`2018_english_评分标准.docx`（共8页，12题；2018年6月28日电路理论A1（双语）期末考试，闭卷，满分100分；答案来自评分标准，已逐题核对）

## 题组一：I. Solve the following problems (24 points)

### 第1题

#### 题目

1. Find the voltage $U$. (6 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2018-en-01.webp)

#### 答案与解析

**正确答案：$U = 2.5\text{V}$**

电路可等效化简后用分压公式。$U$ 为 $5\Omega$ 电阻电压（$+$ 端在左）。化简后 $5\Omega$ 所在串联支路总电阻为 $2 + 3 + 5 = 10\Omega$（$2\Omega$、$3\Omega$、$5\Omega$ 串联分 $5\text{V}$？按评分标准：$U = 5 \times (2+3)/(2+3+5) = 2.5\text{V}$）。

具体过程：左部化简为 $2\text{V}$ 源（或等效），$U$ 支路分得其中 $(2+3)/10$ 部分。评分标准给分：等效变换法结果正确但左右半边各 3 分；节点法列两方程各 2 分、节点电压各 1 分；叠加定理每个电源单独作用各 2 分。最终 $U = 2.5\text{V}$。

### 第2题

#### 题目

2. Question and answer. (1) What is the difference among the branch current method, loop current method and node voltage method for circuit analysis? (2) Which is the best method? Why? (6 points)

#### 答案与解析

**正确答案：(1) 三种方法选择的变量与方程个数不同：支路电流法以支路电流为变量（$b$ 个变量、$b$ 个方程）；回路电流法以网孔电流为变量（$b-n+1$ 个变量与方程）；节点电压法以节点电压为变量（$n-1$ 个变量与方程）。(2) 节点电压法最好，因为变量数最少**

(1) 若电路支路数为 $b$、节点数为 $n$：支路电流法选全部支路电流为变量，需 $b$ 个方程；回路电流法选网孔电流为变量，需 $b-n+1$ 个方程；节点电压法选独立节点电压为变量，只需 $n-1$ 个方程。方程与变量各 2 分。

(2) 节点电压法是最好的分析方法，因为其变量数最少，方程最少。学生可依据自己的理解回答，论述无错误即不扣分（2 分）。

### 第3题

#### 题目

3. In Fig. (a) and (b), $N_R$ is a pure resistive network. Find the current $I$. (6 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2018-en-02.webp)

#### 答案与解析

**正确答案：$I = -0.5\text{A}$（负号表示实际方向与图标 $I$ 反向）**

从 $1-1'$ 看的戴维南等效：(1) 对比图 (c) 与图 (a)，由互易定理，开路电压 $U_{OC} = (3/2) \times (-2) = -3\text{V}$；(2) 对比图 (d) 与图 (a)，等效电阻 $R_{eq} = U/I = (6-2)/2 = 2\Omega$；(3) 戴维南等效电路如图 (e)。

图 (b) 中 $1-1'$ 接 $4\Omega$ 电阻，故 $I = U_{OC}/(4+R_{eq}) = -3/(4+2) = -0.5\text{A}$。也可用特勒根定理求解（每处电压电流乘积错误扣 2 分）。

### 第4题

#### 题目

4. Write node-voltage equations for the circuit shown below. (6 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2018-en-03.webp)

#### 答案与解析

**正确答案：设节点电压为 $\dot{U}_1$、$\dot{U}_2$、$\dot{U}_3$，方程为 $\dot{U}_1 = \dot{U}_S$、$-j\omega C\dot{U}_1 + (j\omega C + 1/j\omega L_2)\dot{U}_2 = -\dot{I}_S$、$-(1/j\omega L_1)\dot{U}_1 + (1/R + 1/j\omega L_1)\dot{U}_3 = \dot{I}_S$**

节点 ① 经电压源 $\dot{U}_S$ 接地（$+$ 端朝上），故 $\dot{U}_1 = \dot{U}_S$。节点 ② 连电容（到 ①）、$L_2$（到地）与电流源 $\dot{I}_S$（流向 ③）：$-j\omega C\dot{U}_1 + (j\omega C + 1/j\omega L_2)\dot{U}_2 = -\dot{I}_S$。节点 ③ 连 $L_1$（经 ① 侧？$L_1$ 在顶部 ①—③ 间）、$R$（到地）与电流源：$-(1/j\omega L_1)\dot{U}_1 + (1/R + 1/j\omega L_1)\dot{U}_3 = \dot{I}_S$。

评分：每方程 2 分；额外列节点 1 方程但写错的不扣分；未标记相量扣 0.5 分。

## 题组二：II. Solve the following problems (28 points)

### 第5题

#### 题目

1. The figure shows an audio power amplifier and a loudspeaker. The Thevenin impedance of the amplifier is $128\Omega$ and the equivalent impedance of the loudspeaker is $8\Omega$. Please use the circuit elements such as resistor, capacitor, inductor, controlled source, mutual inductance, ideal transformer or gyrator to design a circuit so that the loudspeaker can get the maximum power. (7 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2018-en-04.webp)

#### 答案与解析

**正确答案：在功放与喇叭之间接入变比 $n = 4$ 的理想变压器（$128 = 8n^2$），实现阻抗匹配，喇叭获最大功率**

负载阻抗等于电源等效阻抗时获最大功率，但喇叭 $8\Omega$ 与功放 $128\Omega$ 不等，需阻抗变换（3 分）。用理想变压器如图所示接入，变比满足 $128 = 8n^2$（2 分），得 $n = 4$（2 分）。

### 第6题

#### 题目

2. Find the reading of the ammeter, $u_s(t) = 10\sqrt{2}\cos 10^4 t\text{ V}$, $I_s = 5\text{mA}$. (7 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2018-en-05.webp)

#### 答案与解析

**正确答案：电流表读数 $I = \sqrt{5^2+3^2} = 5.83\text{ mA}$**

(1) $u_s(t)$ 单独作用：$L$（$1\text{H}$，$j10\text{k}\Omega$）与 $C$（$0.01\mu\text{F}$，$-j10\text{k}\Omega$）串联谐振（$\omega = 10^4$）。谐振支路电流 $\dot{I}_1 = \dot{U}_S/2\text{k}\Omega = 10 \angle 0^{\circ}/2 = 5 \angle 0^{\circ}\text{ mA}$（3 分）。

(2) $I_s$ 单独作用（电压源短路）：电流按 $3\text{k}\Omega$ 与 $2\text{k}\Omega$ 分流，经电流表的分量 $I_2 = 3/(3+2) \times 5 = 3\text{ mA}$（2 分）。

(3) 两电源频率不同（$u_s$ 为 $10^4\text{rad/s}$ 交流，$I_s$ 为直流），电流表读数为各分量有效值的平方和开方：$I = \sqrt{5^2+3^2} = 5.83\text{ mA}$（2 分）。

### 第7题

#### 题目

3. In the balanced three-phase circuit, the line voltage is 380V, $Z = (21+j22.5)\Omega$. Determine the average power given by the three-phase source. (7 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2018-en-06.webp)

#### 答案与解析

**正确答案：$P = 9075\text{ W}$**

画出单相等值电路（2 分）。设 $\dot{U}_{AN} = 220 \angle 0^{\circ}\text{V}$。每相等值阻抗 $1 + j0.5 + (21+j22.5)/3 = 8 + j8 = 8\sqrt{2} \angle 45^{\circ}\Omega$（线路 $1+j0.5$ 串联 $Z/3$ 的 Y 等效）。线电流 $\dot{I}_A = 220 \angle 0^{\circ}/(8+j8) = 19.445 \angle {-45^{\circ}}\text{A}$（2 分）。

平均功率 $P = 3U_{AN}I_A\cos 45^{\circ} = 3 \times 220 \times 19.445 \times \cos 45^{\circ} = 9075\text{ W}$（2 分）。

### 第8题

#### 题目

4. A motor is driven by 120V direct voltage source. The motor is seen as a 5H inductor in series with a $100\Omega$ resistor. A $400\Omega$ resistor is parallel with the motor to avoid damaging. The motor runs for a long time and is power off at $t = 0$. Find the current $i$ at $t = 10\text{ms}$. (7 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2018-en-07.webp)

#### 答案与解析

**正确答案：$i(10\text{ms}) = -0.441\text{ A}$（负号表示实际方向与图标相反，结果为正者扣 1 分）**

$t = 0_-$ 时电机稳态运行，$i_L(0_-) = 120/100 = 1.2\text{A}$，故 $i_L(0_+) = 1.2\text{A}$（2 分）。

$t \ge 0$ 电源断开，电感经 $100\Omega$（自身）与 $400\Omega$（并联）放电：$\tau = L/R_{eq} = 5/(100+400) = 0.01\text{s}$（2 分），$i_L(\infty) = 0$（1 分）。

$i_L(t) = 1.2e^{-t/0.01}\text{A}$。待求 $i$ 为 $400\Omega$ 电阻电流（向下），与 $i_L$ 反向：$i(t) = -i_L(t) = -1.2e^{-t/0.01}\text{A}$（1 分）。$t = 10\text{ms}$ 时 $i = -1.2e^{-1} = -0.441\text{A}$（1 分）。

## 题组三：III. Transient circuit (12 points)

### 第9题

#### 题目

III. The key has been in position 1 for a long time and switches to position 2 at $t = 0$ for 2s, then switches to position 3. (1) Find $i_L(t)$, $t \ge 0$; (2) calculate the magnetic energy stored in the inductor when $t$ tends to $\infty$. (12 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2018-en-08.webp)

#### 答案与解析

**正确答案：$0 \le t \le 2\text{s}$ 时 $i_L(t) = 5e^{-0.5t}\text{A}$；$t \ge 2\text{s}$ 时 $i_L(t) = 2 - 0.16e^{-(t-2)/3}\text{A}$；$t \to \infty$ 时磁场能量 $W = 8\text{J}$**

$t = 0_-$（开关在 1 足够久）：$5\text{V}$ 经 $1\Omega$ 供电，电感稳态短路，$i_L(0_-) = 5/1 = 5\text{A}$，故 $i_L(0_+) = 5\text{A}$（2 分）。

$0 \le t \le 2\text{s}$（开关在 2）：电感经 $2\Omega$ 放电，$R_{eq} = 2\Omega$（1 分），$\tau = L/R_{eq} = 4/2 = 2\text{s}$（1 分），$i_L(t) = 5e^{-t/2} = 5e^{-0.5t}\text{A}$（1 分）。

$t \ge 2\text{s}$（开关在 3）：$i_L(2_+) = i_L(2_-) = 5e^{-1} = 1.84\text{A}$（1 分）。新稳态 $i_L(\infty) = 2\text{A}$（$2\text{A}$ 源单独作用，1 分），$R_{eq} = 2 \parallel 4 = 1.333\Omega$（1 分），$\tau = 4/1.333 = 3\text{s}$（1 分）。$i_L(t) = 2 + (1.84-2)e^{-(t-2)/3} = 2 - 0.16e^{-(t-2)/3}\text{A}$（1 分）。

$t \to \infty$：$W = \frac{1}{2}LI_L^2 = \frac{1}{2} \times 4 \times 2^2 = 8\text{J}$（2 分）。

## 题组四：IV. Two-port network in transient circuit (12 points)

### 第10题

#### 题目

IV. The transmission parameter of the two-port network $N$ is $T = \begin{bmatrix} 3 & 4 \\ 2 & 3 \end{bmatrix}$, the switch K moves from position 1 to 2 at $t = 0$. Find the voltage $u_C(t)$, $t \ge 0$. (12 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2018-en-09.webp)

#### 答案与解析

**正确答案：$u_C(t) = 1.67 + 0.33e^{-t/0.667}\text{ V}$（$t \ge 0$），其中稳态 $1.67\text{V}$、时间常数 $0.667\text{s}$**

$t = 0_-$（开关在 1）：KVL 得 $12 = 20I_1 + 4I_1$，$I_1 = 0.5\text{A}$（1 分）。$u_C(0_-) = 4I_1 = 2\text{V}$，故 $u_C(0_+) = 2\text{V}$（1 分）。

$t \ge 0$（开关在 2）：由传输参数定义 $\dot{U}_1 = 3\dot{U}_2 + 4(-\dot{I}_2)$、$\dot{I}_1 = 2\dot{U}_2 + 3(-\dot{I}_2)$（3 分）。端口 2 接 $0.5\text{F}$ 电容（开路电压法）：开路电压 $U_{OC} = U_1/3 = 5/3 = 1.67\text{V}$（2 分，$U_1 = 5\text{V}$ 为 $N$ 左端电源电压）；短路电流 $I_{SC} = -I_2 = U_1/4 = 1.25\text{A}$；等效电阻 $R_{eq} = U_{OC}/I_{SC} = 1.33\Omega$（1 分）。$\tau = R_{eq}C = 1.33 \times 0.5 = 0.667\text{s}$（1 分），$u_C(\infty) = U_{OC} = 1.67\text{V}$（1 分）。

$u_C(t) = 1.67 + (2-1.67)e^{-t/0.667} = 1.67 + 0.33e^{-t/0.667}\text{V}$（$t \ge 0$）（2 分）。

## 题组五：V. Coupled inductors (12 points)

### 第11题

#### 题目

V. In the circuit below, $u_s(t) = 80\sqrt{2}\cos 10t\text{ V}$, $R = 40\Omega$, $C_1 = 2500\mu\text{F}$, $C_2 = 5000\mu\text{F}$, $L_1 = 6\text{H}$, $L_2 = 6\text{H}$, $M = 2\text{H}$. Draw the decoupling equivalent circuit and find the voltage $u(t)$. (12 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2018-en-10.webp)

#### 答案与解析

**正确答案：$u(t) = 20\sqrt{10}\cos(10t - 26.5^{\circ})\text{ V}$，去耦等值电路如解析所述**

去耦等值电路如图 (a)：同名端电流一进一出为反接，$L_1$ 支路串入 $-M$？按去耦规则画出 T 形等值（$L_1 - M$、$L_2 - M$、$M$）。相量模型如图 (b)：$\omega = 10$，$C_1$ 为 $-j40\Omega$，$L_1 - M$ 为 $j40\Omega$，$L_2 - M$ 为 $j40\Omega$，$M$ 为 $j20\Omega$，$C_2$ 为 $-j20\Omega$。

$C_1$ 与 $L_1 - M$ 串联谐振（$j40 - j40 = 0$），如图 (c)（2 分）。图 (c) 中 $C_2$（$-j20$）与 $L_2 - M$（$j40$）及 $M$（$j20$）组合在输出端并联谐振，化简如图 (d)（2 分）。

图 (d) 中总电流 $\dot{I} = \dot{U}_S/(40+40) = 1 \angle 0^{\circ}\text{A}$（2 分）。待求电压 $\dot{U} = (40-j20)\dot{I} = 20\sqrt{5} \angle {-26.5^{\circ}}\text{V}$（2 分）。故 $u(t) = 20\sqrt{10}\cos(10t-26.5^{\circ})\text{V}$（2 分）。

## 题组六：VI. Parallel circuit with wattmeter (12 points)

### 第12题

#### 题目

VI. In the circuit shown below, $\dot{U} = 220 \angle 0^{\circ}\text{V}$, $\dot{U}$ and $\dot{I}$ are in phase, $I_1 = 10\text{A}$, $I_2 = 20\text{A}$, the resistor $R_0$ dissipates power of 2kW. Find $\dot{I}$, $R$, $R_0$, $\frac{1}{\omega C}$ and the reactive power of the capacitor $Q_C$. (12 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2018-en-11.webp)

#### 答案与解析

**正确答案：$\dot{I} = 10\sqrt{3} \angle 0^{\circ}\text{A}$，$R_0 = 5\Omega$，$R = 6.035\Omega$，$1/(\omega C) = 11.547\Omega$，$Q_C = -1154.7\text{ var}$**

由 KVL：$\dot{U} = R\dot{I} + \dot{U}_C$。$\dot{U}$ 与 $\dot{I}$ 同相，故 $\dot{U}$ 与 $\dot{U}_C$ 同相（电容电压滞后电流 $90^{\circ}$，而 $\dot{I}_1$ 与 $\dot{U}_C$ 垂直，画出相量图如卷面所示，4 分）。

$\dot{I}_1$（电容支路）与 $\dot{I}_2$（$R_0$—$L$ 支路）垂直：$I = \sqrt{20^2-10^2} = 10\sqrt{3}\text{A}$，$\dot{I} = 10\sqrt{3} \angle 0^{\circ}\text{A}$（1 分）。$P = R_0 I_2^2/2$？按有效值 $P = R_0 I_2^2$？评分标准：$R_0 = 5\Omega$（1 分，由 $2\text{kW} = R_0 \times 20^2$ 得 $R_0 = 5\Omega$）。

$U_{R0} = R_0 I_2 = 100\text{V}$。由相量图几何关系 $U_C = I_2 U_{R0}/I = 20 \times 100/(10\sqrt{3}) = 115.47\text{V}$（1 分）。$R = (U-U_C)/I = (220-115.47)/(10\sqrt{3}) = 6.035\Omega$（1 分）。$1/(\omega C) = U_C/I_1 = 115.47/10 = 11.547\Omega$（1 分）。电容无功 $Q_C = U_C I_1 \sin(-90^{\circ}) = -115.47 \times 10 = -1154.7\text{ var}$（2 分）。
