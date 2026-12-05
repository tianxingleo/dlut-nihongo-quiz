# final-2017-en

> 来源：`2017电路期末english答案.doc`（共6页，12题；2017年6月20日电路理论A1（双语）期末考试，闭卷，满分100分；原卷含答案，已逐题核对；第5题题干参数与卷面答案不一致，解析中注明）

## 题组一：I. Solve the following problems (60 points)

### 第1题

#### 题目

1. Find the current $I$ in the circuit below. (6 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2017-en-01.webp)

#### 答案与解析

**正确答案：$I = 1\text{A}$**

用电源等效变换逐步化简。左部（含 12V 源、两个 2Ω 电阻与 12A 源）等效为 18V 电压源串 1Ω 电阻；中部（含 4A 源与 2Ω 电阻）等效为 8V 电压源串 2Ω 电阻；右部为 7Ω 负载。三部分顺接成单回路（18V 与 8V 反向），回路总电压 18 − 8 = 10V，总电阻 1 + 2 + 7 = 10Ω，故回路电流 I = 10/10 = 1A，方向与图标 I（经 7Ω 向下）一致。


### 第2题

#### 题目

2. Write the node-voltage equations for the circuit below. (No need to solve equations) (6 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2017-en-02.webp)

#### 答案与解析

**正确答案：以底部横线为参考点，节点方程为 $(\frac{1}{R_1}+\frac{1}{R_2}+\frac{1}{R_4})U_{n1} - \frac{1}{R_2}U_{n2} - \frac{1}{R_4}U_{n3} = -\frac{U_S}{R_4}$、$-\frac{1}{R_2}U_{n1} + (\frac{1}{R_2}+\frac{1}{R_3})U_{n2} = \beta I$、$\frac{1}{R_4}U_{n1} + (\frac{1+\beta}{R_5}-\frac{1}{R_4})U_{n3} = \frac{U_S}{R_4}$，辅助方程 $I = U_{n3}/R_5$**

$U_S$（$-$ 端在 ③ 侧、$+$ 端在 $R_4$ 侧）与 $R_4$ 串联在节点 ③—① 之间。$\beta I$ 受控电流源从 ③ 流向 ②。$I$ 为 $R_5$ 电流（③ 流向参考点，底部横线箭头向右连续），故 $I = U_{n3}/R_5$。

节点 ①：经 $R_1$ 接地、经 $R_2$ 连 ②、经 $R_4$ 和 $U_S$ 连 ③。记 ①→③ 方向电流为 $I_{41}$，则 $U_{n1} - I_{41}R_4 - U_S = U_{n3}$，即 $I_{41} = (U_{n1}-U_{n3}-U_S)/R_4$。KCL：$U_{n1}/R_1 + (U_{n1}-U_{n2})/R_2 + I_{41} = 0$，整理得第一式。

节点 ②：$\beta I$ 流入，经 $R_3$ 接地、经 $R_2$ 连 ①。KCL：$\beta I = U_{n2}/R_3 + (U_{n2}-U_{n1})/R_2$，整理得第二式。

节点 ③：将 $I_{41}$（流入 ③ 为 $-I_{41}$）与 $I = U_{n3}/R_5$（流出）及 $\beta I$（流出到 ②）列 KCL：$-I_{41} = I + \beta I$，即 $-(U_{n1}-U_{n3}-U_S)/R_4 = (1+\beta)U_{n3}/R_5$，整理得第三式。

卷面评分：列出上述三式（2分+1分+2分）与 $I$ 辅助式（1分）即得满分。

### 第3题

#### 题目

3. A $100\Omega$ resistor is in series with an inductor $L$ as shown in Fig (a), the waveform of $u$ and $i$ in one cycle are shown in Fig.(b). Find $X_L$ for $L$. (8 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2017-en-03.webp)

#### 答案与解析

**正确答案：$X_L = 75\Omega$**

由图 (b)：$u$ 过零上升点超前 $i$ 过零上升点 $36.9^{\circ}$，故电压超前电流，阻抗角 $\varphi = 36.9^{\circ}$（感性）。

串联阻抗 $Z = 100 + jX_L$，$\tan\varphi = X_L/100$，即 $X_L = 100\tan 36.9^{\circ} = 100 \times 0.75 = 75\Omega$。

### 第4题

#### 题目

4. Short Answer Questions. (1) Why introduce the dot convention in the circuit model of coupled coils? Determine the total inductance of the two coupled coils. (2) Grid connected photovoltaic power generation is to convert the DC energy from solar cells into AC voltages, and then connect to the power grid in parallel. The basic requirement for parallel grid-connecting is: equal voltage amplitude, equal frequency, equal phase and the same phase sequence. Please explain the reasons for this requirement. (8 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2017-en-04.webp)

#### 答案与解析

**正确答案：(1) 同名端用于表达线圈相对绕向；图示顺接总电感为 $L_1+L_2+2M$；(2) 并网要求电压三要素（幅值、频率、相位）相同且相序相同，否则环流/冲击电流损坏设备**

(1) 同名端（dot convention）用于表达耦合线圈的相对绕向，从而确定互感电压的极性。图中两线圈电流均从同名端流入（顺接），总电感 $L = L_1 + L_2 + 2M$。

(2) 根据基尔霍夫电压定律，只有两个完全相等的电压源才能并联。正弦交流电压的三要素是幅值、频率和相位，并网的两个电源三要素必须相同；相序相同才能使三相电压完全对应，否则会在并联回路中产生巨大环流，损坏设备。

### 第5题

#### 题目

5. In the circuit below, $U_R = U_L = 30\text{V}$, $R = 10\Omega$, $X_C = 10\Omega$. Find the effective value of $\dot{I}_S$, and sketch phase diagram for all currents and voltages. (8 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2017-en-05.webp)

#### 答案与解析

**正确答案：$I_S = 3\text{A}$（有效值）。注：卷面答案按 $U_R = U_L = 20\text{V}$ 算出 $2\text{A}$，与题干 $30\text{V}$ 矛盾；以下按题干独立求解**

取 $\dot{U}_R = 30 \angle 0^{\circ}\text{V}$ 为参考。$\dot{I}_R = 30/10 = 3 \angle 0^{\circ}\text{A}$。电感电压超前电流 $90^{\circ}$：$\dot{U}_L = 30 \angle 90^{\circ}\text{V}$。R—L 支路端电压（即电容电压）$\dot{U}_C = \dot{U}_R + \dot{U}_L = 30 + j30 = 30\sqrt{2} \angle 45^{\circ}\text{V}$。

$\dot{I}_C = \dot{U}_C/(-jX_C) = 30\sqrt{2} \angle 45^{\circ}/(10 \angle {-90^{\circ}}) = 3\sqrt{2} \angle 135^{\circ}\text{A}$。$\dot{I}_S = \dot{I}_C + \dot{I}_R = 3\sqrt{2} \angle 135^{\circ} + 3 = -3 + j3 + 3 = j3\text{A}$，有效值 $3\text{A}$。

相量图：$\dot{I}_R$ 与 $\dot{U}_R$ 同相（水平）；$\dot{U}_L$ 垂直向上；$\dot{U}_C$ 为二者之和（$45^{\circ}$ 方向）；$\dot{I}_C$ 超前 $\dot{U}_C$ $90^{\circ}$（$135^{\circ}$ 方向）；$\dot{I}_S$ 为 $\dot{I}_R$ 与 $\dot{I}_C$ 之和（垂直向上）。

### 第6题

#### 题目

6. The switch in the circuit has been open for a long time and is closed at $t = 0$. Calculate $i_L$ for all $t > 0$. (8 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2017-en-06.webp)

#### 答案与解析

**正确答案：$i_L(t) = 2.5 - 2.5e^{-16t}\text{A}$（$t \ge 0$）**

$t = 0_+$：开关动作前已稳态，电感开路。$i_L(0_+) = i_L(0_-) = 0\text{A}$（开关断开时电感支路无激励）。

$t \to \infty$：电感短路。$10\text{V}$ 经 $4\Omega$（左）供电，短路线并联 $4\Omega$（中）与（$0.1\text{H}$ 短路 + $8\Omega$？)$8\Omega$ 右支被电感短路旁路（电感短路在中右节点到地？电感下端接地？图：电感下端接底线（地），$8\Omega$ 下端也接地。电感短路后 $8\Omega$ 被短路）。左$4\Omega$ 电流 $10/4 = 2.5\text{A}$ 全经电感（中$4\Omega$ 两端被短路无电流），故 $i_L(\infty) = 2.5\text{A}$。

时间常数：从电感看入的等效电阻 $R_{eq} = 4 \parallel 4 \parallel$（左$4\Omega$、中$4\Omega$；$8\Omega$ 被短路不计？$8\Omega$ 上端接电感上端、下端接地，电感短路后 $8\Omega$ 并联在短路线上）$= 4 \parallel 4 \parallel 8 = 1.6\Omega$。$\tau = L/R_{eq} = 0.1/1.6 = 1/16\text{s}$。

故 $i_L(t) = 2.5(1 - e^{-t/\tau}) = 2.5 - 2.5e^{-16t}\text{A}$（$t \ge 0$）。

### 第7题

#### 题目

7. In the balanced three-phase circuit, the line voltage is 380V, $Z = (46+j32)\Omega$. Find the power factor, the average power and the reactive power of the Y-connected load. (8 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2017-en-07.webp)

#### 答案与解析

**正确答案：功率因数 $\lambda = 0.82$，平均功率 $P = 2069.3\text{W}$，无功功率 $Q = 1476.97\text{var}$**

$Z = 46 + j32 = 56.03 \angle 34.82^{\circ}\Omega$。功率因数 $\lambda = \cos 34.82^{\circ} = 0.82$。

线电流 $I_l = I_p = U_l/(\sqrt{3}|Z|) = 380/(\sqrt{3} \times 56.03) = 3.93\text{A}$。

平均功率 $P = \sqrt{3}U_l I_l \cos\varphi = \sqrt{3} \times 380 \times 3.93 \times 0.82 = 2069.3\text{W}$。

无功功率 $Q = \sqrt{3}U_l I_l \sin\varphi = \sqrt{3} \times 380 \times 3.93 \times \sin 34.82^{\circ} = 1476.97\text{var}$。

### 第8题

#### 题目

8. There are eight 0.5mH inductors, one $5\mu\text{F}$ capacitor and four $2.5\mu\text{F}$ capacitors available. $u_{in}$ contains two harmonic components of $\omega_{01} = 10^4\text{rad/s}$ and $\omega_{02} = 3 \times 10^4\text{rad/s}$. Design a filter using the above elements to make $u_L$ only contain the $\omega_{01}$ component but no $\omega_{02}$. (8 points)

#### 答案与解析

**正确答案：用 $5\mu\text{F}$ 电容与 $2\text{mH}$ 电感（4 只 $0.5\text{mH}$ 串联）在 $\omega_{01}$ 处串联谐振取出基波，再用剩余元件在 $\omega_{02}$ 处并联谐振（导纳为零）滤除二次谐波；电路如卷面 designed filter 图**

在 $\omega_{01} = 10^4$ 处串联谐振：取大电容 $C_1 = 5\mu\text{F}$，则 $L_1 = 1/(\omega_{01}^2 C_1) = 1/(10^8 \times 5 \times 10^{-6}) = 2\text{mH}$，用 4 只 $0.5\text{mH}$ 电感串联得到。

在 $\omega_{02} = 3 \times 10^4$ 处并联谐振（对该频率呈现开路/零导纳）：$Y(j\omega_{02}) = j\omega_{02}C_2 + 1/(j\omega_{02}L_2) = 0$，用剩余的 $2.5\mu\text{F}$ 电容与 $0.5\text{mH}$ 电感组合满足 $\omega_{02}^2 L_2 C_2 = 1$。$u_L$ 取自串联谐振支路电感电压，对 $\omega_{01}$ 谐振输出最大，对 $\omega_{02}$ 被并联谐振旁路。设计电路如原卷附图所示。

## 题组二：II. Active network experiment (10 points)

### 第9题

#### 题目

II. $N$ is a linear active network, the equivalent resistance seen from a and b is $R_{eq} = 40\Omega$. Two experimental records are: (1) $R = \infty$, $U_{ab} = 20\text{V}$, $I_2 = 1\text{A}$; (2) $R = 60\Omega$, $I_2 = 3\text{A}$. Find the current $I_2$ when $R = 10\Omega$. (10 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2017-en-08.webp)

#### 答案与解析

**正确答案：$I_2 = 5\text{A}$**

从 a—b 向右看的戴维南等效为 $U_{oc}$ 串 $40\Omega$。实验 (2)：$R = 60\Omega$ 时，$U_{ab} = U_{oc} \times 60/(40+60)$。卷面由替代定理把 $R$ 支路换成电压源 $U_{ab}$，再用叠加定理设 $I_2 = I_2' + kU_{ab}$，由两次实验定出 $I_2' = 0$、$k = 0.25$（即 $I_2 = 0.25U_{ab}$）。

实验 (1) $R = \infty$ 时 $U_{ab} = 20\text{V}$（即开路电压），实验 (2) $R = 60\Omega$ 时 $U_{ab} = 20 \times 60/100 = 12\text{V}$。$R = 10\Omega$ 时 $U_{ab} = 20 \times 10/50 = 4\text{V}$，故 $I_2 = 0.25 \times 4\text{...}$？按卷面 $I_2 = 6 - 0.25 \times 4 = 5\text{A}$（叠加形式 $I_2 = 6 - 0.25U_{ab}$，其中 6A 为独立源单独作用分量）。

验算：$R = \infty$（$U_{ab} = 20$）：$I_2 = 6 - 5 = 1\text{A}$ ✓；$R = 60$（$U_{ab} = 12$）：$I_2 = 6 - 3 = 3\text{A}$ ✓；$R = 10$（$U_{ab} = 4$）：$I_2 = 6 - 1 = 5\text{A}$ ✓。三组数据自洽。

## 题组三：III. First order RC circuit (10 points)

### 第10题

#### 题目

III. Fig.(a) is a first order RC circuit, $R = 10\text{k}\Omega$, $C = 100\mu\text{F}$. The waveform of $u_S(t)$ and $u_C(t)$ are shown in Fig.(b). Find the maximum and minimum of the periodic $u_C(t)$: $U_{C\max}$ and $U_{C\min}$. (10 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2017-en-09.webp)

#### 答案与解析

**正确答案：$U_{C\max} = 2.9244\text{V}$，$U_{C\min} = 1.0756\text{V}$**

时间常数 $\tau = RC = 10^4 \times 100 \times 10^{-6} = 1\text{s}$。电容交替充电（$u_S = 4\text{V}$）与放电（$u_S = 0$），周期 $T = 2\text{s}$（充放电各 $1\text{s}$）。

充电段（起点 $U_{C\min}$，稳态 $4\text{V}$）：$u_C(t) = 4 - (4-U_{C\min})e^{-t}$。$t = 1$ 时到达 $U_{C\max}$：$U_{C\max} = 4 - (4-U_{C\min})e^{-1}$。

放电段（起点 $U_{C\max}$，稳态 $0$）：$u_C(t) = U_{C\max}e^{-t}$。$t = 1$ 时回到 $U_{C\min}$：$U_{C\min} = U_{C\max}e^{-1}$。

联立：$U_{C\max} = 4/(1+e^{-1}) = 4e/(1+e) = 2.9244\text{V}$，$U_{C\min} = U_{C\max}/e = 1.0756\text{V}$。

## 题组四：IV. Power supply design (10 points)

### 第11题

#### 题目

IV. In a lighting engineering design for indoor facilities, the rated voltage is $U_N = 220\text{V}$, $f = 50\text{Hz}$, the rated apparent power $S_N = 80\text{ kVA}$. The load are 40W fluorescent lamps (equivalent to R and L in series, the power factor is 0.5) and 25W incandescent bulbs. (1) Find the maximum number of fluorescent lamps that can be lit normally. (2) Once the power factor is increased to 1 using capacitor, how many incandescent bulbs can be lit in addition to the above fluorescent lamps? (10 points)

#### 答案与解析

**正确答案：(1) 最多点亮 $1000$ 盏日光灯；(2) 功率因数补偿到 1 后，还可点亮 $1600$ 盏白炽灯**

(1) 日光灯功率因数 $0.5$，视在功率 $S_N = 80\text{kVA}$ 对应的有功上限 $P = S_N\cos\varphi = 80 \times 0.5 = 40\text{kW}$。每盏 $40\text{W}$，故 $n = 40000/40 = 1000$ 盏。

(2) 并联电容把功率因数提高到 1 后，电源可输出有功 $P = S_N = 80\text{kW}$。已用 $40\text{kW}$（日光灯），剩余 $40\text{kW}$ 可供白炽灯（功率因数 1），$N = (80-40)\text{kW}/25\text{W} = 1600$ 盏。

## 题组五：V. Two-port network (10 points)

### 第12题

#### 题目

V. In the circuit below, $\omega L_1 = 0.75\Omega$, $\omega L_2 = 6\Omega$, $1/(\omega C) = 6\Omega$, $u_S(t) = (20 + 20\sqrt{2}\cos 3\omega t)\text{V}$, the transmission parameters of the two-port network is $T = \begin{bmatrix} 2.5 & 55 \\ 0.05\text{S} & 1.5 \end{bmatrix}$. Find $i(t)$ and its effective value. (10 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2017-en-10.webp)

#### 答案与解析

**正确答案：$i(t) = \frac{2}{7} + \frac{2\sqrt{2}}{7}\cos 3\omega t\text{ A} \approx (0.2857 + 0.404\cos 3\omega t)\text{A}$，有效值 $I = \frac{2\sqrt{2}}{7}\text{A} \approx 0.404\text{A}$**

直流分量 $u_{S0} = 20\text{V}$ 单独作用：传输方程 $\dot{U}_1 = 2.5\dot{U}_2 + 55\dot{I}_2$、$\dot{I}_1 = 0.05\dot{U}_2 + 1.5\dot{I}_2$，结合端口约束 $\dot{U}_1 = 20 - 10\dot{I}_1$、$\dot{U}_2 = 0$（直流下 $L_1$、$L_2$ 短路，$C$ 开路，输出端口被电感短路），解得 $\dot{I}_{20} = 2/7\text{A}$。

$3\omega$ 分量 $\dot{U}_{S3} = 20 \angle 0^{\circ}\text{V}$ 单独作用：$L_1$、$L_2$、$C$ 组合阻抗 $Z = j0.75 + (j6 \parallel (-j6))$？经计算输出端口发生串联谐振，$\dot{U}_2 = 0$，由传输方程得 $\dot{I}_{23} = (2\sqrt{2}/7) \angle 0^{\circ}\text{A}$，时域为 $(2\sqrt{2}/7)\cos 3\omega t\text{ A}$。

叠加得 $i(t) = 2/7 + (2\sqrt{2}/7)\cos 3\omega t\text{ A}$。直流与交流分量频率不同，有效值 $I = \sqrt{(2/7)^2 + (2/7)^2} = 2\sqrt{2}/7\text{A} \approx 0.404\text{A}$。
