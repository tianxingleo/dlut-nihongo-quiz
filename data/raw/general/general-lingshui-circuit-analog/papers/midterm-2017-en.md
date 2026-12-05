# midterm-2017-en

> 来源：`2017电路期中english.doc`（共6页，11题；2017年4月27日电路理论A1（双语）期中考试，闭卷，满分100分；原卷无答案，本卷答案均为独立求解）

## 题组一：I. Solve the following problems (64 points)

### 第1题

#### 题目

1. Find the current $I$ in the circuit below using equivalent transformation. (8 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2017-en-01.webp)

#### 答案与解析

**正确答案：$I = 8\text{A}$**

记下端横线为参考点，上方从左到右两个节点为 A、B。$I$ 所在支路无阻抗，故 $V_A = V_B$。

B 点列电流方程：流入 B 的电流 $I$ 分为两路——受控源 $0.5I$（向下）和 $5\Omega$ 支路电流（向右），故 $5\Omega$ 电流为 $I - 0.5I = 0.5I$（方向向右）。

右支：$3I$ 受控电压源 $+$ 端电压为 $3I$，故 $V_B = 3I + 5 \times 0.5I = 5.5I$，于是 $V_A = 5.5I$。

A 点列电流方程：$19\text{A}$ 电流源电流分为 $4\Omega$ 支路电流 $V_A/4$ 和 $I$，即 $19 = 5.5I/4 + I = 2.375I$，解得 $I = 8\text{A}$。验算：$V_A = 44\text{V}$，$4\Omega$ 电流 $11\text{A}$，$11 + 8 = 19$，正确。

### 第2题

#### 题目

2. Write the mesh-current equations for the circuit below, and determine $\mu$ to make $I_2 = \frac{2}{15}\text{A}$. (8 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2017-en-02.webp)

#### 答案与解析

**正确答案：网孔方程为 $50I_1 - 40I_2 = 8$，$-(40+40\mu)I_1 + (90+40\mu)I_2 = 0$（其中 $U = -40(I_1-I_2)$）；$\mu = 0.25$**

设左、右网孔电流均为顺时针方向，分别为 $I_1$、$I_2$。$40\Omega$ 电阻上端为 $U$ 的 $-$ 端、下端为 $+$ 端，故 $U = -40(I_1 - I_2)$。

左网孔（电压降之和为零）：$-8 + 10I_1 + 40(I_1 - I_2) = 0$，即 $50I_1 - 40I_2 = 8$。

右网孔：$-40(I_1 - I_2) + 50I_2 + \mu U = 0$，代入 $U$ 得 $-(40+40\mu)I_1 + (90+40\mu)I_2 = 0$。

令 $I_2 = 2/15$：由第一式 $50I_1 = 8 + 80/15 = 40/3$，得 $I_1 = 4/15\text{A}$。代入第二式：$(90+40\mu) \times 2 = (40+40\mu) \times 4$，即 $180 + 80\mu = 160 + 160\mu$，解得 $\mu = 0.25$。

### 第3题

#### 题目

3. Find the power given by the 5A current source in the circuit below using node analysis. (8 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2017-en-03.webp)

#### 答案与解析

**正确答案：$-\frac{40}{21}\text{W} \approx -1.90\text{W}$（负号表示该电源实际吸收功率约 $1.90\text{W}$）**

取节点 ③ 为参考点，节点 ①、②电压为 $V_1$、$V_2$。②—③ 间除 $3\text{S}$ 电导外，还有 $4\text{S}$ 电导与 $1\text{V}$ 电压源（$+$ 端朝上）的串联支路，该支路电流为 $4(V_2 - 1)$（方向向下）。

节点 ①：$2V_1 + 1V_1 + 5 = 10$，得 $V_1 = 5/3\text{V}$。

节点 ②：$3V_2 + 4(V_2 - 1) = 5$，得 $V_2 = 9/7\text{V}$。

$5\text{A}$ 源两端电压 $U$（$+$ 端在 ② 侧）：$U = V_2 - V_1 = 9/7 - 5/3 = -8/21\text{V}$。电流 $5\text{A}$ 从 $U$ 的 $+$ 端流出，故发出功率 $P = 5U = -40/21\text{W} \approx -1.90\text{W}$，负号说明电源实际处于吸收功率状态。

### 第4题

#### 题目

4. In the following circuit, $N_0$ is a pure resistive network. The experimental records are as follows: $I_1 = -4\text{A}$ when the switch is in position 1; $I_1 = 2\text{A}$ when the switch is in position 2. Find $I_1$ when turn the switch to position 3. (8 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2017-en-04.webp)

#### 答案与解析

**正确答案：$I_1 = 5\text{A}$**

$U_{S1}$、$U_{S2}$ 在实验中保持不变，唯一变量是开关端对地电压 $V_k$。由线性电路的叠加原理，$I_1$ 与 $V_k$ 呈线性关系 $I_1 = aV_k + b$。

开关在位置 2 时直接接地，$V_2 = 0$，$I_1 = 2\text{A}$，故 $b = 2$。

开关在位置 1 时接 $10\text{V}$ 源的 $-$ 端（$+$ 端接地），$V_1 = -10\text{V}$，$I_1 = -4\text{A}$，故 $-4 = -10a + 2$，得 $a = 0.6$。

开关在位置 3 时接 $5\text{V}$ 源的 $+$ 端，$V_3 = +5\text{V}$，故 $I_1 = 0.6 \times 5 + 2 = 5\text{A}$。

### 第5题

#### 题目

5. There are 24 batteries of the same type, for each battery, the rated open circuit voltage $U_N$ is 13V, the internal resistance $R_N$ is $0.1\Omega$, and the rated output current $I_N$ is 2A. The load is an $8\Omega$ bulb with rated power ($P_N$) of 200W.

(1) Draw a connection solution using the least batteries to make the bulb work as rated as possible;

(2) Calculate the current and power supplied by each batteries. (8 points)

#### 答案与解析

**正确答案：(1) 用 9 块电池接成 3 串 3 并（每串 3 块，共 3 串并联后接灯泡）；(2) 每块电池输出电流约 $1.60\text{A}$，输出功率约 $20.6\text{W}$**

灯泡额定电流 $I = \sqrt{200/8} = 5\text{A}$，额定电压 $40\text{V}$。设电池接成 $m$ 串 $n$ 并。

串数：$m = 2$ 时空载仅 $26\text{V}$，远低于 $40\text{V}$，故 $m \ge 3$；$m = 4$ 时电压过高（灯泡功率将达 $327\text{W}$，烧毁灯泡），故 $m = 3$。

并数：每串电流为 $5/n$，不超过电池额定 $2\text{A}$，故 $n \ge 3$（$n = 2$ 时每串 $2.5\text{A}$ 超载）。因此最少用 $3 \times 3 = 9$ 块。

此时回路总内阻 $3 \times 0.1/3 = 0.1\Omega$，灯泡电流 $I = 3 \times 13/(8 + 0.1) = 39/8.1 \approx 4.81\text{A}$，灯泡功率约 $185.5\text{W}$（约为额定的 $92.7\%$）。每块电池电流 $4.81/3 \approx 1.60\text{A}$，端电压 $13 - 0.1 \times 1.60 \approx 12.84\text{V}$，输出功率约 $20.6\text{W}$。

### 第6题

#### 题目

6. Given that $I_2/I_S = 2/8$ in figure (a) and $\tilde{I}_2/I_S = 0.5$ in figure (b), determine the resistance of $R_1$ and $R_2$. (8 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2017-en-05.webp)

#### 答案与解析

**正确答案：$R_1 = 2\Omega$，$R_2 = 2\Omega$**

图 (a) 中 $1'$ 与 $2'$ 短接，取为参考点。$V_1 = I_S \cdot R_1 \parallel (R_2 + 4)$，$I_2 = V_1/(R_2 + 4) = I_S \cdot R_1/(R_1 + R_2 + 4)$。已知比值为 $2/8 = 1/4$，故 $R_1/(R_1 + R_2 + 4) = 1/4$。

图 (b) 中电流源 $I_S$ 接在 $2-2'$ 之间（方向向下）。$V_2 = -I_S \cdot 4 \parallel (R_1 + R_2)$，$V_1 = V_2 R_1/(R_1 + R_2)$，$\tilde{I}_2$（$1 \to 2$ 方向）$= (V_1 - V_2)/R_2 = -V_2/(R_1 + R_2) = 4I_S/(R_1 + R_2 + 4)$。已知比值为 $0.5$，故 $R_1 + R_2 + 4 = 8$。

联立得 $R_1 = 2\Omega$，$R_2 = 2\Omega$。

### 第7题

#### 题目

7. What is reactive power in a steady sinusoidal RLC circuit? Please list the significance of raising power factor, and tell how to raise power factor. (8 points)

#### 答案与解析

**正确答案：无功功率是电源与储能元件之间往返交换而不消耗的功率，$Q = UI\sin\varphi$（单位 var，感性为正、容性为负）；提高功率因数可提高电源设备利用率并减小线路电流、降低损耗与压降；常用方法是在感性负载两端并联适当电容进行补偿**

在正弦稳态下，电感和电容在一个周期内吸收的平均功率为零，但它们与电源之间持续交换能量，这种交换的规模用无功功率 $Q = UI\sin\varphi$ 衡量，单位为乏（var）。$\varphi > 0$（感性）时 $Q$ 为正，$\varphi < 0$（容性）时 $Q$ 为负。

提高功率因数（使 $\cos\varphi$ 接近 1）的意义有二：一是充分利用电源设备的容量，同样容量的电源可以输出更多有功功率；二是负载电流减小，从而降低输电线路的能量损耗和电压降落。

工程上最常用的方法是无功补偿：在感性负载两端并联适当大小的电容器，用电容的容性无功抵消负载的感性无功，使总电流与总电压接近同相。

### 第8题

#### 题目

8. In the circuit below, $\omega L = 10\Omega$, $1/(\omega C) = 5\Omega$, $R = 5\Omega$, the phase angle of $\dot{U}_s$ is zero. Determine the phase angle of $\dot{I}_R$. (8 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2017-en-06.webp)

#### 答案与解析

**正确答案：$\dot{I}_R$ 超前 $\dot{U}_s$ 约 $63.4^{\circ}$（精确值为 $\arctan\frac{1}{2} + \arctan\frac{3}{4}$）**

$L$ 与 $R$ 并联后再与 $C$ 串联。并联部分导纳 $Y = 1/5 + 1/(j10) = (2-j)/10\text{S}$，等效阻抗 $Z_p = 10/(2-j) = (4+j2)\Omega$。总阻抗 $Z = -j5 + 4 + j2 = (4-j3)\Omega$。

取 $\dot{U}_s = U_s \angle 0^{\circ}$。并联支路电压 $\dot{U}_p = \dot{U}_s(4+j2)/(4-j3)$，故 $\dot{I}_R = \dot{U}_p/5$ 的相角为 $\arg(4+j2) - \arg(4-j3) = \arctan(1/2) + \arctan(3/4) \approx 26.57^{\circ} + 36.87^{\circ} = 63.43^{\circ}$，即 $\dot{I}_R$ 超前 $\dot{U}_s$ 约 $63.4^{\circ}$。

## 题组二：II. Maximum power transfer (12 points)

### 第9题

#### 题目

II. $R$ is a variable resistor, find the value of $R$ for maximum power transfer in the circuit below. Find the maximum power. (12 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2017-en-07.webp)

#### 答案与解析

**正确答案：$R = \frac{14}{3}\Omega \approx 4.67\Omega$ 时功率最大，最大功率为 $\frac{24}{7}\text{W} \approx 3.43\text{W}$**

记下端横线为参考点，上端节点电压 $V_A$，$R$ 上端节点为 C，流过 $R$ 的电流为 $I_x$（方向向下）。

左支路：电流 $I$ 向上，$V_A = 12 - 2I$。上节点电流方程：流入 $I + 4I$（左支与受控源），流出 $V_A/2$（$2\Omega$ 支路）与 $I_x$，即 $5I = (12-2I)/2 + I_x$，化简得 $I_x = 6I - 6$。

右支路：$V_C = RI_x$，且 $V_C = V_A - 4I_x - 2I = 12 - 4I - 4I_x$。代入 $I_x = 6I - 6$ 得 $R(6I-6) = 36 - 28I$，解得 $I_x = 24/(3R+14)$。

$R$ 的功率 $P = I_x^2 R = 576R/(3R+14)^2$。令 $dP/dR = 0$ 得 $3R + 14 - 6R = 0$，即 $R = 14/3\Omega$。此时 $I_x = 6/7\text{A}$，$P_{\max} = (6/7)^2 \times 14/3 = 24/7\text{W} \approx 3.43\text{W}$。

## 题组三：III. Sinusoidal steady state (12 points)

### 第10题

#### 题目

III. Take $i_R = 2\sqrt{2}\cos(\omega t)\text{A}$, $\omega = 3\sqrt{2} \times 10^3\text{rad/s}$. Find $i_1$, $i_C$ and $u$. Draw the phasor diagram of the circuit showing all the voltages and currents. (12 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2017-en-08.webp)

#### 答案与解析

**正确答案：$u = 400\sqrt{2}\cos(\omega t)\text{V}$，$i_1 = \frac{4}{3}\cos(\omega t - 90^{\circ})\text{A}$，$i_C = 12\cos(\omega t + 90^{\circ})\text{A}$；相量图以电压为参考，$\dot{I}_R$ 与电压同相，$\dot{I}_C$ 超前 $90^{\circ}$，$\dot{I}_1$（即电感电流）滞后 $90^{\circ}$**

$R = 200\Omega$ 两端电压即端口电压：$u = 200i_R = 400\sqrt{2}\cos(\omega t)\text{V}$，有效值相量 $\dot{U} = 400 \angle 0^{\circ}\text{V}$。

电容支路：$\dot{I}_C = j\omega C\dot{U} = j(3\sqrt{2} \times 10^3 \times 5 \times 10^{-6}) \times 400 = j6\sqrt{2}\text{A} = 6\sqrt{2} \angle 90^{\circ}\text{A}$，时域 $i_C = 12\cos(\omega t + 90^{\circ})\text{A}$。

电感支路（电流即 $i_1$）：$\dot{I}_1 = \dot{U}/(j\omega L) = 400/(j3\sqrt{2} \times 10^3 \times 0.1) = -j2\sqrt{2}/3\text{A} = (2\sqrt{2}/3) \angle {-90^{\circ}}\text{A}$，时域 $i_1 = (4/3)\cos(\omega t - 90^{\circ})\text{A}$。

相量图：以 $\dot{U}$ 为水平参考相量；$\dot{I}_R = 2 \angle 0^{\circ}\text{A}$ 与 $\dot{U}$ 同方向；$\dot{I}_C = 6\sqrt{2} \angle 90^{\circ}\text{A}$ 垂直向上；$\dot{I}_1 = (2\sqrt{2}/3) \angle {-90^{\circ}}\text{A}$ 垂直向下。总电流相量为三者之和。

## 题组四：IV. Active resistance network (12 points)

### 第11题

#### 题目

IV. $N$ is a linear active resistance network, a resistor $R$ is connected between terminal 2 and 2', terminal 1 and 1' is open. The voltage between 1 and 1' is $U_{1O}$ when $R$ is open, or is $U_{1S}$ when $R = 0$. The input resistance is $R_i$ as seen left from terminal 2 and 2'. Find the voltage between 1 and 1' for any resistor $R$. (12 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2017-en-09.webp)

#### 答案与解析

**正确答案：$U_1 = \dfrac{R_i U_{1S} + R U_{1O}}{R_i + R}$**

在 $1-1'$ 开路的固定条件下，从 $2-2'$ 看入的戴维南等效电路为开路电压 $U_{oc2}$ 与等效电阻 $R_i$ 的串联。接入 $R$ 后，$2-2'$ 端电压为分压结果 $V_2 = U_{oc2} R/(R_i + R)$。

由线性电路的叠加原理，$1-1'$ 开路电压 $V_1$ 与 $V_2$ 呈线性关系。$R = 0$ 时 $V_2 = 0$，$V_1 = U_{1S}$；$R$ 开路时 $V_2 = U_{oc2}$，$V_1 = U_{1O}$。故 $V_1 = U_{1S} + (U_{1O} - U_{1S})V_2/U_{oc2}$，代入 $V_2$ 表达式得 $V_1 = U_{1S} + (U_{1O} - U_{1S})R/(R_i + R) = (R_i U_{1S} + RU_{1O})/(R_i + R)$。$R \to \infty$ 时得 $U_{1O}$、$R = 0$ 时得 $U_{1S}$，与已知条件一致。
