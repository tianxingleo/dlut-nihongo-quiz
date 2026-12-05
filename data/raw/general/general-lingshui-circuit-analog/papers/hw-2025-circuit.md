# hw-2025-circuit

> 来源：`2025电路作业_单面打印.pdf`（问卷）与`2025电路作业_参考答案.pdf`（共14页问卷，48题；2025年电路部分作业，含直流、正弦稳态与动态电路；答案来自参考答案卷，已逐题核对）

## 题组一：第一章习题

### 第1题

#### 题目

1-1 求图中Us与I各为多少？试说明应用KCL、KVL时的注意事项。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-01.webp)

#### 答案与解析

**正确答案：$U_S = 90\text{V}$，$I = 1\text{A}$；应用KCL、KVL须先标参考方向，注意关联与非关联、广义KCL（封闭面）可简化步骤**

由 KCL：流过 $12\Omega$ 的电流 $18 - 15 = 3\text{A}$。由 KVL：$U_S = 3 \times 18 + 12 \times 3 = 90\text{V}$。由广义 KCL（封闭面）：$I = 6 - 5 = 1\text{A}$。

### 第2题

#### 题目

1-2 求图所示电路中电压U。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-02.webp)

#### 答案与解析

**正确答案：$U = 9\text{V}$**

设回路电流 $I$（顺时针），KVL：$3I + 5 + 2I - 15 = 0$，得 $I = 2\text{A}$。$U = 3I + 5 - 2 = 9\text{V}$（开路两点间电压须用 KVL 求）。

### 第3题

#### 题目

1-3 求电路中电压源和电流源发出的功率。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-03.webp)

#### 答案与解析

**正确答案：3V 源发出 $-4.5\text{W}$，2A 源发出 $46\text{W}$**

$6\Omega$ 电流 $I_2 = 3/6 = 0.5\text{A}$。KCL：$I_1 = I_2 - 2 = -1.5\text{A}$。电流源电压 $U = 10 \times 2 + 3 = 23\text{V}$。3V 源发出 $P = 3 \times (-1.5) = -4.5\text{W}$（负值表示实际吸收）；2A 源发出 $P = 2 \times 23 = 46\text{W}$。

### 第4题

#### 题目

1-4 已知I1 = 2A，求电流I2。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-04.webp)

#### 答案与解析

**正确答案：$I_2 = -6\text{A}$（实际方向与图标相反；官方答案作 6A，系大小）**

左网孔 KVL：$U_1 + 4.5 \times 2 = 10$，得 $U_1 = 1\text{V}$。右网孔 KVL：$4.5 \times 2 + 1 \times I_2 - 3U_1 = 0$，得 $I_2 = 3 - 9 = -6\text{A}$，负号表示实际方向与图标（向右）相反。

### 第5题

#### 题目

1-5 图示电路为MOSFET放大器交流特性等效电路，如果gm = 4mS，计算uout。输入源为 $3\sin 10t\text{ V}$。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-05.webp)

#### 答案与解析

**正确答案：$u_{out} = -56\sin 10t\text{ V}$**

分压：$u_x = 3\sin 10t \times 15/(0.3+15) = 2.94\sin 10t\text{ V}$。$u_{out} = -g_mu_x \times (100\text{k} \parallel 5\text{k}) = -4 \times 2.94 \times 4.762 = -56\sin 10t\text{ V}$（$5\text{k}\Omega$ 电压电流为非关联方向，勿漏负号）。

### 第6题

#### 题目

1-6 故障分析：观察下图，根据电压表读数，分析电路发生故障的原因，即指出某元件开路或短路，并应用基尔霍夫定律验证。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-06.webp)

#### 答案与解析

**正确答案：$R_3$ 开路**

方法一（分压）：$R_3$ 开路后左表 $= 20 \times 2.2/4.2 = 10.48\text{V}$，右表 $= 20 \times 3.2/4.2 = 15.24\text{V}$，与实测一致。方法二（KCL）：$I_1 = (20-15.24)/1.0 = 4.76\text{mA}$，$I_2 = 10.48/2.2 = 4.76\text{mA}$，$I_1 = I_2$ 故 $R_3$ 支路电流为 0，$R_3$ 开路（$I_3 = 15.24/3.3 = 4.62\text{mA}$ 为假设正常时的计算值，原答案作 5.08 系误算，不影响结论）。

## 题组二：第二章习题

### 第7题

#### 题目

2-1 求图示各电路中a、b端等效电阻Rab。(a)(b)(c)如图所示。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-07.webp)

#### 答案与解析

**正确答案：(a) $10\Omega$；(b) $0.5\Omega$；(c) $5\Omega$**

(a) $R_{ab} = 60 \parallel (20 \parallel 20 + 20) \parallel 20 = 60 \parallel 30 \parallel 20 = 10\Omega$。(b) $R_{ab} = 6 \parallel 3 \parallel 2 \parallel 1 = 0.5\Omega$。(c) $R_{ab} = 4 \parallel 12 + 6 \parallel 3 = 3 + 2 = 5\Omega$。

### 第8题

#### 题目

2-2 图示电路，试计算开关S断开和闭合时A点的电位。(a)(b)如图所示。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-08.webp)

#### 答案与解析

**正确答案：图(a)：S 断开 $6\text{V}$，闭合 $0\text{V}$；图(b)：S 断开 $4.73\text{V}$，闭合 $6.78\text{V}$**

图(a)：S 断开，$R_1$、$R_2$ 无电流，A $= 6\text{V}$；S 闭合，A 接地 $= 0\text{V}$（$R_1$、$R_2$ 仍无电流）。图(b)：S 断开，$U_{R3} = 24 \times 3/9.9 = 7.27\text{V}$，$U_A = 12 - 7.27 = 4.73\text{V}$；S 闭合，$U_A = 12 \times 3.9/6.9 = 6.78\text{V}$。

### 第9题

#### 题目

2-3 试给出图示单口网络的最简单的电路模型。(a)(b)(c)如图所示。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-09.webp)

#### 答案与解析

**正确答案：(a) 2V 电压源串 $2\Omega$；(b) 2A 电流源并 $5\Omega$（或 10V 串 $5\Omega$）；(c) 10V 电压源串 $5\Omega$（或 2A 并 $5\Omega$）**

(a) 两电压源反向串联等效 $2\text{V}$（设 $4\text{V}$ 与 $2\text{V}$ 反接），串联电阻等效 $2\Omega$。(b) 电流源合并为 $2\text{A}$ 并 $5\Omega$，或戴维南 $10\text{V}$ 串 $5\Omega$。(c) $50\text{V}$ 与 $40\text{V}$ 反向串联等效 $10\text{V}$ 串 $5\Omega$，或诺顿 $2\text{A}$ 并 $5\Omega$。

### 第10题

#### 题目

2-4 图示为一款MP3播放器按键电路，K1~K7对应播放、前进、后退等功能键。VCC = 5V，检测KEY引脚的电位可判断是哪一个按键被按下。试求K6键被按下时KEY引脚的电位。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-10.webp)

#### 答案与解析

**正确答案：$3.431\text{V}$**

K6 按下，KEY 经下部分电阻（$0.68+1+1.5+2.4+4.7 = 10.28\text{k}\Omega$）接地，与上拉 $4.7\text{k}\Omega$ 分压：$U_{KEY} = 5 \times 10.28/14.98 = 3.431\text{V}$。

### 第11题

#### 题目

2-5 图示电路，已知Iab = 1A，求电压源Us及其发出的功率Ps。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-11.webp)

#### 答案与解析

**正确答案：$U_S = 30\text{V}$，$P_S = 90\text{W}$**

设总电流 $I$。分流：$I_1 = I \times 12/18 = 2I/3$，$I_2 = I_1 \times 6/9 = 2I_1/3$。KCL（a）：$I_{ab} = I_1 - I_2 = I/3 = 1\text{A}$，得 $I = 3\text{A}$，$I_1 = 2\text{A}$，$I_2 = 1\text{A}$。KVL：$U_S = 4 \times 3 + 6 \times 2 + 6 \times 1 = 30\text{V}$。$P_S = 30 \times 3 = 90\text{W}$。

### 第12题

#### 题目

2-6 求电压U。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-12.webp)

#### 答案与解析

**正确答案：$U = 46\text{V}$**

等效变换化简后列 KVL：$(10+15)I + 16 - 6 - 60 = 0$，得 $I = 2\text{A}$。$U = 2 \times 15 + 16 = 46\text{V}$。

### 第13题

#### 题目

2-7 用支路电流法求图中未知电流I。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-13.webp)

#### 答案与解析

**正确答案：$I = 0.25\text{A}$**

设支路电流 $I_1$、$I_2$、$I$。KCL：$I_1 = I_2 + I$。两网孔 KVL：$I_1 + 5I_2 + 2I - 1 - 2 = 0$、$2I_2 - 5I_2 = 0$（按等效变换后电路）。解得 $I = 0.25\text{A}$。

### 第14题

#### 题目

2-8 电压表看作理想的，用回路电流法求电压表的读数，并标出电压表的正、负极。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-14.webp)

#### 答案与解析

**正确答案：$35\text{V}$，a 为 $+$、b 为 $-$**

回路方程：$100I_{l1} - 20I_{l2} - 30I_{l3} = 0$；$-20I_{l1} + 34I_{l2} - 4I_{l3} = -40$；$-20I_{l1} - 4I_{l2} + 39I_{l3} = -20$。解得 $I_{l1} = -0.5\text{A}$、$I_{l2} = I_{l3} = -1\text{A}$。$u_{ab} = 20 - 10I_{l2} - 5I_{l2} = 35\text{V}$，a 端为正。

### 第15题

#### 题目

2-9 调整直流可变电压源Udc，使电流I0为零，求Udc的值。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-15.webp)

#### 答案与解析

**正确答案：$U_{dc} = 195\text{V}$**

列节点电压方程。$I_0 = 0$ 意味着 $U_{n1} = U_{n3}$。代入整理得 $5U_{n1} - 4U_{n2} = 230$、$-8U_{n1} + 11U_{n2} = 345$，解得 $U_{n1} = 170\text{V}$、$U_{n2} = 155\text{V}$，代入第三式得 $U_{dc} = 195\text{V}$。

### 第16题

#### 题目

2-10 端子a处为开路，$R_2 = 2R_1$。若以地为参考点，当调可变电阻 $R_2$ 的活动触点时，求a点电位 $U_{na}$ 的变化范围。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-16.webp)

#### 答案与解析

**正确答案：$-3\text{V}$ ~ $9\text{V}$**

b、c 节点方程：$(1/R_1+1/R_1+1/R_2)U_b - (1/R_2)U_c = 24/R_1$ 等，解得 $U_b = 9\text{V}$、$U_c = -3\text{V}$。a 为 $R_2$ 滑动触点（开路不取电流），电位在 $U_c$ ~ $U_b$ 之间，即 $-3\text{V}$ ~ $9\text{V}$。

### 第17题

#### 题目

2-11 用改进节点电压法求电流I。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-17.webp)

#### 答案与解析

**正确答案：$I = 11\text{A}$**

节点方程含 10V 电压源约束（$U_2 = 10\text{V}$）。解得 $U_1 = 6\text{V}$，$I' = 6/1 = 6\text{A}$。对参考点 KCL：$I = I' + 5 = 11\text{A}$。

### 第18题

#### 题目

2-12 300V电源电压不稳定，设它突然升高到360V，求电压Uo的变化量。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-18.webp)

#### 答案与解析

**正确答案：$\Delta U_o = 10\text{V}$**

等效变换后 $U_o = U_S/6$。由齐次定理，$\Delta U_o = (360-300)/6 = 10\text{V}$。

### 第19题

#### 题目

2-13 用叠加定理求电流I。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-19.webp)

#### 答案与解析

**正确答案：$I = 2.25\text{A}$**

10V 单独：$I' = 10/(4+2+2) = 1.25\text{A}$。1A 单独（从中节点向下）：分流到右 $2\Omega$，$I'' = -1 \times 4/8 = -0.5\text{A}$。2A 单独（从右上向左）：$I''' = 2 \times 6/8 = 1.5\text{A}$。$I = 1.25 - 0.5 + 1.5 = 2.25\text{A}$。

### 第20题

#### 题目

2-14 已知：当3A电流源移去时，2A电流源所产生的功率为28W，U3 = 8V；当2A电流源移去时，3A电流源产生的功率为54W，U2 = 12V。求当两个电流源共同作用时各自产生的功率。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-20.webp)

#### 答案与解析

**正确答案：2A 源 $52\text{W}$，3A 源 $78\text{W}$**

设 $U_2 = 2\alpha + 3\beta$。2A 单独：$U_2' = 28/2 = 14\text{V} = 2\alpha$，$\alpha = 7$；3A 单独：$U_2'' = 12 = 3\beta$，$\beta = 4$。共同 $U_2 = 26\text{V}$，$P_{2A} = 52\text{W}$。同理 $U_3 = 2\gamma + 3\lambda$，$\gamma = 4$、$\lambda = 6$，共同 $U_3 = 26\text{V}$，$P_{3A} = 78\text{W}$。

### 第21题

#### 题目

2-15 电阻RL从15Ω变到35Ω，应用戴维南定理求电流I如何变化。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-21.webp)

#### 答案与解析

**正确答案：$0.5\text{A}$ 变为 $0.25\text{A}$**

开路电压 $U_{OC} = 2 \times 3 + 4 = 10\text{V}$（$2\Omega$ 无电流）。$R_{eq} = 3 + 2 = 5\Omega$。$R_L = 15\Omega$ 时 $I = 10/20 = 0.5\text{A}$；$R_L = 35\Omega$ 时 $I = 10/40 = 0.25\text{A}$。

### 第22题

#### 题目

2-16 电路是常见的分压电路，试分别用戴维南定理和诺顿定理求负载电流IL。U = 220V，R1 = R2 = RL = 50Ω。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-22.webp)

#### 答案与解析

**正确答案：$I_L = 1.47\text{A}$**

戴维南：$U_{oc} = 220/2 = 110\text{V}$，$R_{in} = 50 \parallel 50 = 25\Omega$，$I_L = 110/75 = 1.47\text{A}$。诺顿：$I_{sc} = 220/50 = 4.4\text{A}$，$I_L = 4.4 \times 25/75 = 1.47\text{A}$。

### 第23题

#### 题目

2-17 图示电路(a)中U2 = 12.5V，若将网络N短路，如图(b)所示，短路电流I = 10mA，试求网络N在AB端的戴维南等效电路。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-23.webp)

#### 答案与解析

**正确答案：$U_{OC} = 10\text{V}$，$R_{eq} = 5\text{k}\Omega$**

对 (a) 列节点方程：$(1/2.5+1/5+1/R_{eq}) \times 12.5 = 20/2.5 + U_{oc}/R_{eq}$。对 (b) 列 KCL：$U_{oc}/R_{eq} + 20/2.5 = 10$。联立得 $U_{OC} = 10\text{V}$、$R_{eq} = 5\text{k}\Omega$。

### 第24题

#### 题目

2-18 图示电路中负载电阻RL为何值时其上获得最大功率，求此最大功率。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-24.webp)

#### 答案与解析

**正确答案：$R_L = 6.67\Omega$，$P_{\max} = 2.4\text{W}$**

$U_{oc} = 24 \times 4/12 = 8\text{V}$，$R_o = 8 \parallel 4 + 4 = 6.67\Omega$。$R_L = 6.67\Omega$ 时 $P_{\max} = 64/(4 \times 6.67) = 2.4\text{W}$。

### 第25题

#### 题目

2-19 Rs = 1Ω，gm与Us为定值，RL可变。当RL = 0.5Ω时，RL获最大功率，值为0.125W，求gm与Us值。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-25.webp)

#### 答案与解析

**正确答案：$g_m = 1\text{S}$，$U_S = 1\text{V}$（取正值；符号取决于参考方向）**

$R_{eq} = R_L = 0.5\Omega$，$|U_{oc}| = \sqrt{0.125 \times 4 \times 0.5} = 0.5\text{V}$。Us 置零外加电源法：$1/R_{eq} = 1/R_S + g_m$，得 $g_m = 1\text{S}$。RL 开路：$U_S = U_{oc}(1 + R_Sg_m) = \pm 1\text{V}$。

## 题组三：第三章习题

### 第26题

#### 题目

3-1 电感和电容元件的电压u、电流i参考方向如图所示，已知uC = 10sin(10t+30°)V，iL = 5cos(10t−30°)A。试求电流iC和电压uL。C = 5μF，L = 10mH。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-26.webp)

#### 答案与解析

**正确答案：$i_C = -5 \times 10^{-4}\cos(10t+30^{\circ})\text{A}$，$u_L = 0.5\cos(10t+60^{\circ})\text{V}$**

电容为非关联方向：$i_C = -C\,du_C/dt = -5\mu \times 100\cos(10t+30^{\circ}) = -5 \times 10^{-4}\cos(10t+30^{\circ})\text{A}$。电感为关联方向：$u_L = L\,di_L/dt = 10\text{m} \times (-50\sin(10t-30^{\circ})) = 0.5\cos(10t+60^{\circ})\text{V}$。

### 第27题

#### 题目

3-2 将下列各正弦量表示为有效值相量，并在同一复平面上绘出相量图。(1) $i_1(t) = \sqrt{2}\cos(\omega t-27^{\circ})\text{A}$，$i_2(t) = 3\sin(\omega t+\pi/4)\text{A}$；(2) $u_1(t) = 100\cos(314t+\pi/4)\text{V}$，$u_2(t) = 250\cos 314t\text{ V}$。

#### 答案与解析

**正确答案：(1) $\dot{I}_1 = 1 \angle {-27^{\circ}}\text{A}$，$\dot{I}_2 = 1.5\sqrt{2} \angle {-45^{\circ}}\text{A}$；(2) $\dot{U}_1 = 50\sqrt{2} \angle 45^{\circ}\text{V}$，$\dot{U}_2 = 125\sqrt{2} \angle 0^{\circ}\text{V}$；相量图略**

$i_2 = 3\sin(\omega t+\pi/4) = 3\cos(\omega t-\pi/4)$，有效值相量 $(3/\sqrt{2}) \angle {-45^{\circ}} = 1.5\sqrt{2} \angle {-45^{\circ}}\text{A}$。注意幅值与有效值关系（除 $\sqrt{2}$）以及正弦须化为余弦。

### 第28题

#### 题目

3-3 图示电路中有两个未知元件，它们可能是R、L或C，已知 $u(t) = 10\sin(100t+30^{\circ})\text{ V}$ 时，$u_2(t) = 5\sqrt{2}\cos(100t-105^{\circ})\text{ V}$，试确定它们各是什么元件？并确定元件参数。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-27.webp)

#### 答案与解析

**正确答案：两种可能：(a) 元件1为L、元件2为R，$R = 100L$；(b) 元件1为R、元件2为C，$R = 1/(100C)$**

$\dot{U} = 5\sqrt{2} \angle {-60^{\circ}}\text{V}$，$\dot{U}_2 = 5 \angle {-105^{\circ}}\text{V}$，$\dot{U}_1 = \dot{U} - \dot{U}_2 = 5 \angle {-15^{\circ}}\text{V}$。$|U_1| = |U_2|$ 且两元件不可能同为 L、C，故只能是 L—R 或 R—C 串联，对应 $R = \omega L = 100L$ 或 $R = 1/(\omega C) = 1/(100C)$。

### 第29题

#### 题目

3-4 图示各电路，已标明电压表和电流表的读数，试求电压u和电流i的有效值。(a)(b)(c)如图所示。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-28.webp)

#### 答案与解析

**正确答案：(a) $U = 30\text{V}$，$I = 3\text{A}$；(b) $U = 60\text{V}$，$I = 2.33\text{A}$；(c) $U = 50\text{V}$，$I = 1\text{A}$**

(a) $U = \sqrt{50^2-40^2} = 30\text{V}$，$I = 30/10 = 3\text{A}$。(b) $U = 30 \times 2 = 60\text{V}$，$I_R = 60/50 = 1.2\text{A}$，$I = \sqrt{1.2^2+2^2} = 2.33\text{A}$。(c) $U_C = 30\text{V}$，$I_L = 30/15 = 2\text{A}$，$I = 2 - 1 = 1\text{A}$，$U = \sqrt{30^2+40^2} = 50\text{V}$。

### 第30题

#### 题目

3-5 图示正弦稳态电路中，电源角频率ω = 4rad/s。若电流i超前电压uS的角度为arctan2，求电阻R的值。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-29.webp)

#### 答案与解析

**正确答案：$R = 0.5\Omega$**

阻抗角 $\varphi_Z = -\arctan 2$，$\tan\varphi_Z = (4 \times 1 - 1/(4 \times 0.05))/R = (4-5)/R = -2$，得 $R = 0.5\Omega$。

### 第31题

#### 题目

3-6 图示正弦交流电路，已知 $u_S = 120\cos\omega t\text{ V}$，$\omega = 10^3\text{rad/s}$，$R = 80\Omega$，$L = 1.0\text{H}$，$C = 100\mu\text{F}$。(1) 求电流i的正弦量表达式；(2) 求电容C储存电场能量的最大值。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-30.webp)

#### 答案与解析

**正确答案：(1) $i = 0.996\cos(1000t-48.37^{\circ})\text{A}$；(2) $4.965 \times 10^{-3}\text{J}$**

$\dot{U}_S = 60\sqrt{2} \angle 0^{\circ}$，$Z = 80 + j100 - j10 = 80 + j90\Omega$。$\dot{I} = 60\sqrt{2}/(80+j90) = 0.4983\sqrt{2} \angle {-48.37^{\circ}}\text{A}$，$i = 0.996\cos(1000t-48.37^{\circ})\text{A}$。$U_{Cm} = 0.996 \times 10 = 9.96\text{V}$，$W_{C\max} = \frac{1}{2}CU_{Cm}^2 = 4.965 \times 10^{-3}\text{J}$。

### 第32题

#### 题目

3-7 $i_R = \sqrt{2}\cos\omega t\text{ A}$，$\omega = 2 \times 10^3\text{rad/s}$，求各元件电压、电流及总电压u，并作各电压、电流的相量图。R = 200Ω，L = 0.1H，C = 5μF。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-31.webp)

#### 答案与解析

**正确答案：$\dot{I}_R = 1 \angle 0^{\circ}\text{A}$，$\dot{I}_C = j2\text{A}$，$\dot{I}_1 = \sqrt{5} \angle 63.43^{\circ}\text{A}$，$u = 400\cos(2 \times 10^3t+135^{\circ})\text{V}$；相量图：$i_R$、$u_R$ 同相水平，$i_C$ 超前 $90^{\circ}$，$u_L$ 超前 $i_1$ $90^{\circ}$**

$Z_L = j200\Omega$，$Z_C = -j100\Omega$。$\dot{U}_R = 200 \angle 0^{\circ}$，$\dot{I}_C = 200/(-j100) = j2\text{A}$。$\dot{I}_1 = 1 + j2 = \sqrt{5} \angle 63.43^{\circ}\text{A}$。$\dot{U}_L = j200\dot{I}_1 = 200\sqrt{5} \angle 153.43^{\circ}$。$\dot{U} = \dot{U}_L + \dot{U}_R = 200\sqrt{2} \angle 135^{\circ}$，$u = 400\cos(2 \times 10^3t+135^{\circ})\text{V}$。

### 第33题

#### 题目

3-8 正弦电源角频率ω = 3rad/s，R = 4Ω，L = 1H，问电流i2超前于i1多少度？

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-32.webp)

#### 答案与解析

**正确答案：$126.9^{\circ}$**

$\dot{I}_2/\dot{I}_1 = j\omega C(R+j\omega L) = j\omega C \times 5 \angle 36.9^{\circ}$。C 值不影响角度：$i_2$ 超前 $i_1$ $90^{\circ} + 36.9^{\circ} = 126.9^{\circ}$。

### 第34题

#### 题目

3-9 图中，已知 $u_S(t) = 50\cos\omega t\text{ V}$，5Ω电阻消耗的功率为10W，求电压源uS的功率因数。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-33.webp)

#### 答案与解析

**正确答案：$0.6$**

$5\Omega$ 电流 $I = \sqrt{10/5} = \sqrt{2}\text{A}$（有效值）。$P_{10\Omega} = 10 \times 2 = 20\text{W}$，总有功 $P = 30\text{W}$。$U_S = 25\sqrt{2}\text{V}$，$S = 25\sqrt{2} \times \sqrt{2} = 50\text{VA}$，$\lambda = 30/50 = 0.6$。

### 第35题

#### 题目

3-10 用三只电流表测定一电容性负载功率，设表A1、A2、A3的读数分别为7A、2A、6A，电源电压有效值为220V，试画出电流、电压的相量图，并计算负载Z所吸收的平均功率及其功率因数。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-34.webp)

#### 答案与解析

**正确答案：$P = 495\text{W}$，$\lambda = 0.375$（容性）；相量图：电压水平，$I_2$（电阻支路）同相，$I_3$ 超前，$I_1$ 为二者之和**

余弦定理：$49 = 4 + 36 - 24\cos\theta$，$\cos\theta = -0.375$，$\theta = 112^{\circ}$。$\phi = 180^{\circ} - 112^{\circ} = 68^{\circ}$。$P = 220 \times 6 \times \cos 68^{\circ} = 495\text{W}$，$\lambda = \cos 68^{\circ} = 0.375$。

### 第36题

#### 题目

3-11 图示正弦电路中，电压表、电流表和功率表的读数分别为69.3V、3A和180W，C = 139μF，电源频率f = 50Hz，求电路中的R、L和整个电路的功率因数cosφ。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-35.webp)

#### 答案与解析

**正确答案：$\cos\varphi = 0.866$；两种可能：(1) $R = 20\Omega$，$L = 36.7\text{mH}$；(2) $R = 6.67\Omega$，$L = 36.7\text{mH}$**

$\cos\varphi = 180/(69.3 \times 3) = 0.866$，$\varphi = \pm 30^{\circ}$。$I_C = 69.3 \times 314 \times 139\mu = j3\text{A}$。(1) $\dot{I} = 3 \angle 30^{\circ}$：$\dot{I}_L = 3 \angle {-30^{\circ}}$，$R = 20\Omega$、$L = 36.7\text{mH}$。(2) $\dot{I} = 3 \angle {-30^{\circ}}$：$\dot{I}_L = 5.2 \angle {-60^{\circ}}$，$R = 6.67\Omega$、$L = 36.7\text{mH}$。

### 第37题

#### 题目

3-12 现有功率为40W的白炽灯和日光灯各100只，并联在电压220V的工频交流电源上，设日光灯的功率因数为0.5（感性），求：(1) 总电流以及总功率因数；(2) 如通过并联电容把功率因数提高到0.9，问电容应为多少？求这时的总电流；(3) 提高功率因数后总电流有什么变化？

#### 答案与解析

**正确答案：(1) $I = 48.1\text{A}$，$\cos\varphi = 0.756$；(2) $C = 201\mu\text{F}$，$I' = 40.4\text{A}$；(3) 总电流降低**

(1) $P = 8000\text{W}$，$Q = 4000\tan 60^{\circ} = 6928\text{var}$，$S = 10582\text{VA}$，$\cos\varphi = 0.756$，$I = 48.1\text{A}$。(2) $C = P(\tan 40.89^{\circ}-\tan 25.84^{\circ})/(\omega U^2) = 201\mu\text{F}$，$I' = 8000/(220 \times 0.9) = 40.4\text{A}$。(3) 总电流降低。

### 第38题

#### 题目

3-13 故障分析：电路的设计参数为R = 1kΩ，L = 1mH，由于发生一处故障导致交流电表读数如图所示。请判断发生故障的原因，简述判断依据。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-36.webp)

#### 答案与解析

**正确答案：电阻R开路**

电流为 0 说明 R—L 支路阻抗无穷大，R、L 中有一个开路；全部电压（$6\text{V}$）加在 R 两端、电感电压为 0。因为只有一个故障，若 L 短路则 R 应有电流，与电流为 0 矛盾，故 L 正常、R 开路。

### 第39题

#### 题目

3-14 简答题：在正弦交流电路中，如果负载的功率因数偏低会有哪些负面影响？

#### 答案与解析

**正确答案：电源设备利用率低；线路电流与损耗大**

1. 电源设备（发电机、变压器）容量已达额定，但输出有功小，利用率低，加大电源投入成本。2. 负载端电流大，供电设备和线路损耗大。

### 第40题

#### 题目

3-15 图示电路中，电源电压U = 10V，角频率ω = 3000rad/s。调节电容C使电路达到谐振，谐振电流I0 = 100mA，谐振电容电压UC0 = 200V。试求R、L、C之值及回路的品质因数Q。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-37.webp)

#### 答案与解析

**正确答案：$R = 100\Omega$，$L = 0.667\text{H}$，$C = 0.17\mu\text{F}$，$Q = 20$**

谐振：$R = U/I_0 = 100\Omega$。$U_{C0} = I_0/(\omega C)$，$C = 0.1/(3000 \times 200) = 0.17\mu\text{F}$。$\omega = 1/\sqrt{LC}$，$L = 0.667\text{H}$。$Q = U_{C0}/U = 20$。

### 第41题

#### 题目

3-16 图示电路中，$I_S = 1\text{A}$，$\omega = 1000\text{rad/s}$ 时电路发生谐振，已知 $R_1 = R_2 = 100\Omega$，$L = 0.2\text{H}$，试求谐振时的电容值及电流源电压。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-38.webp)

#### 答案与解析

**正确答案：$C = 25\mu\text{F}$，电流源电压 $180\text{V}$**

输入阻抗 $Z_{in} = R_1 + 1/(j\omega C) + R_2 \parallel j\omega L$。$R_2 \parallel j\omega L = (100 \times j200)/(100+j200) = 80 + j40\Omega$。谐振虚部为零：$40 - 1/(\omega C) = 0$，$C = 25\mu\text{F}$。$Z_{in} = 180\Omega$，电流源电压 $1 \times 180 = 180\text{V}$。

### 第42题

#### 题目

3-17 电路处于谐振状态，$u_S = 10\sqrt{2}\cos\omega_0 t\text{ V}$，$\omega_0 = 10^4\text{rad/s}$。试求电流i1、i2、iL和iC。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-39.webp)

#### 答案与解析

**正确答案：$i_1 = 0$，$i_L = 0.1\sqrt{2}\cos(10^4t-90^{\circ})\text{A}$，$i_2 = i_C = 0.1\sqrt{2}\cos(10^4t+90^{\circ})\text{A}$**

LC 并联谐振，阻抗无穷大，$i_1 = 0$，$100\Omega$ 与两 $200\Omega$ 上电压均为 0。$\dot{U}_S = 10 \angle 0^{\circ}$，$j\omega L = j100\Omega$，$1/(j\omega C) = -j100\Omega$。$\dot{I}_L = 10/j100 = 0.1 \angle {-90^{\circ}}\text{A}$，$\dot{I}_C = -\dot{I}_L = 0.1 \angle 90^{\circ}\text{A}$，$i_2 = i_C$。

## 题组四：第四章习题

### 第43题

#### 题目

4-1 汽车发动机上都有一个火花塞，含有一对间隙很小的电极，点火线圈产生的几千伏脉冲高压在火花塞电极间产生火花，点燃燃烧室的混合气。汽车电瓶只能提供12V电压，图示点火电路，设火花塞的电阻为10kΩ，开关打开后火花塞两电极间的瞬间高压多大？

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-40.webp)

#### 答案与解析

**正确答案：$2.4 \times 10^4\text{V}$**

开关打开瞬间 $i_L(0_+) = i_L(0_-) = 12/5 = 2.4\text{A}$。火花塞电压 $u(0_+) = 10\text{k}\Omega \times 2.4\text{A} = 2.4 \times 10^4\text{V}$。

### 第44题

#### 题目

4-2 电路中t = 0时开关由a投向b，已知换路前电流处于稳态，求t≥0时uC(t)以及各支路电流。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-41.webp)

#### 答案与解析

**正确答案：$u_C(t) = \frac{20}{3}e^{-100t/3}\text{V}$（$t \ge 0$）**

开关在 a：$u_C(0_-) = 10 \times 2/3 = 20/3\text{V}$，故 $u_C(0_+) = 20/3\text{V}$。投向 b 后无源放电：$R_{eq} = 2 + (1+1) \parallel 2 = 3\text{k}\Omega$，$\tau = 3\text{k} \times 10\mu = 30\text{ms}$，$u_C(\infty) = 0$。$u_C(t) = \frac{20}{3}e^{-t/0.03} = \frac{20}{3}e^{-100t/3}\text{V}$。各支路电流由 $u_C$ 经电阻网络求得（略）。

### 第45题

#### 题目

4-3 图示电路，t = 0时开关闭合，闭合前电流处于稳态，求t≥0时iL(t)以及电流i(t)。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-42.webp)

#### 答案与解析

**正确答案：$i_L(t) = 0.4e^{-3.2t}\text{A}$（$t \ge 0$），$i(t) = -0.24e^{-3.2t}\text{A}$（独立求解，原答案略）**

开关闭合前（K 断开）：总电阻 $2 + 6 + (4 \parallel 4) = 10\Omega$，总电流 $0.8\text{A}$，中节点 $6.4\text{V}$，右节点 $1.6\text{V}$，$i_L(0_-) = 1.6/4 = 0.4\text{A}$，故 $i_L(0_+) = 0.4\text{A}$。闭合后无源：$i_L(\infty) = 0$，$R_{eq} = 4 + (4 \parallel 6) = 6.4\Omega$，$\tau = 2/6.4 = 0.3125\text{s}$。$i_L(t) = 0.4e^{-3.2t}\text{A}$。$i = N/4$，$N = 4i_L + L\,di_L/dt = -0.96e^{-3.2t}$，$i(t) = -0.24e^{-3.2t}\text{A}$（负号表示与图标反向）。

### 第46题

#### 题目

4-4 图示电路，t = 0时开关闭合，闭合前电流处于稳态，求t≥0时uC(t)和i(t)。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-43.webp)

#### 答案与解析

**正确答案：$u_C(t) = \frac{40}{3} + \frac{20}{3}e^{-0.5t}\text{V}$，$i(t) = -\frac{10}{9} - \frac{20}{9}e^{-0.5t}\text{A}$（$t \ge 0$）**

开关闭合前（K 断开）：$u_C(0_-) = 20\text{V}$（$6\Omega$ 无电流），故 $u_C(0_+) = 20\text{V}$。稳态：$u_C(\infty) = (10/3+20/6)/(1/3+1/6) = 40/3\text{V}$。$\tau = (3 \parallel 6) \times 1 = 2\text{s}$。$u_C(t) = \frac{40}{3} + \frac{20}{3}e^{-0.5t}\text{V}$。$i = (10-u_C)/3 = -\frac{10}{9} - \frac{20}{9}e^{-0.5t}\text{A}$。

### 第47题

#### 题目

4-5 图示电路，开关K动作之前已处于稳态，已知US1 = 10V，R1 = 60kΩ，R2 = R3 = 40kΩ，C = 0.1μF。(1) 当US2 = 6V时，求开关K闭合后电容电压uC(t)的变化规律？(2) US2为多大时，开关K闭合后不出现动态过程？

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-44.webp)

#### 答案与解析

**正确答案：(1) $u_C(t) = \frac{19}{4} - \frac{3}{4}e^{-2000t/3}\text{V}$（$t \ge 0$）；(2) $U_{S2} = 4\text{V}$**

(1) $u_C(0_+) = 10 \times 40/100 = 4\text{V}$。K 闭合稳态：$(M-10)/60 + M/40 + (M-6)/40 = 0$，$M = 19/4\text{V} = u_C(\infty)$。$R_{eq} = 60 \parallel 40 \parallel 40 = 15\text{k}\Omega$，$\tau = 1.5\text{ms}$。$u_C(t) = \frac{19}{4} - \frac{3}{4}e^{-t/0.0015}\text{V}$。(2) $u_C(\infty) = 4\text{V}$ 时无暂态：$(4-10)/60 + 4/40 + (4-U_{S2})/40 = 0$，得 $U_{S2} = 4\text{V}$。

### 第48题

#### 题目

4-6 故障分析：电路中电阻额定功率均为50W，电容额定电压为20V。当电压u1为图示波形时，电路发生一种故障，请根据u1与u2的波形，(1) 判断发生故障的原因；(2) 说明在电子元件选型时应注意什么？

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/hw-2025-circuit-45.webp)

#### 答案与解析

**正确答案：(1) 充电中电容电压超过 20V 额定值击穿开路，$u_2$ 突变后由电阻分压（30V）决定；(2) 选取元件注意不能超过额定值**

(1) 充电过程中电容电压超过额定值 20V，导致击穿变为开路，$u_2$ 发生突变，最终由电阻分压决定（$90 \times 50/150 = 30\text{V}$）。充电过程中虽然 $100\Omega$ 电阻功率超过额定值，但短时间内不会使其烧断。(2) 电路设计与制作中，选取元件注意不能超过额定值。
