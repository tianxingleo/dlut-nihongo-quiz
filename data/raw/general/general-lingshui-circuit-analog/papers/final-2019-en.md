# final-2019-en

> 来源：`2019 电路期末 English.pdf`（问卷）与`电路理论A_期末2019_A_答案.docx`（中文参考答案）（共7页，11题；2019年6月22日电路理论A1期末考试，闭卷，满分100分；答案来自中文版，已逐题核对）

## 题组一：I. Solve the following problems (48 points)

### 第1题

#### 题目

1. (8 points) Find the current $I$ in the following circuit.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2019-en-01.webp)

#### 答案与解析

**正确答案：$I = -2\text{A}$（负号表示实际方向与图标 $I$ 反向）**

解一（网孔法）：设三个网孔电流为 $I_1$、$I_2$、$I_3$（均取顺时针）。左、右网孔电流由电流源确定：$I_1 = -2\text{A}$（$2\text{A}$ 源向上，与顺时针方向相反），$I_2 = -8\text{A}$（$8\text{A}$ 源向下？按卷面 $I_2 = -8$）。中间网孔方程：$-(1+2)I_1 + I_2 + (1+2+4)I_3 = 8I$，且 $I = I_3$。代入解得 $I = -2\text{A}$。

解二（节点法）：设节点电压 $U_{n1}$、$U_{n2}$、$U_{n3}$。$U_{n1} = 8I$（$8I$ 受控源 $+$ 端节点约束），$-U_{n1} + (1+1/2)U_{n2} - (1/2)U_{n3} = 8$，$-(1/2)U_{n2} + (1/2+1/4)U_{n3} = -2$，辅助方程 $4I = U_{n3}$。解得 $I = -2\text{A}$。两种方法结果一致。

### 第2题

#### 题目

2. (8 points) In the circuit below, $R = 3\Omega$, $C = 1\text{mF}$, the gyration resistance of the gyrator is $r = 2\Omega$, and $u_S(t) = 10\sqrt{2}\cos 1000t\text{ V}$. Find the voltage $u_C(t)$.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2019-en-02.webp)

#### 答案与解析

**正确答案：$u_C(t) = 4\sqrt{2}\cos(1000t - 53.13^{\circ})\text{V}$**

回转器实现阻抗变换：电容经回转器变换为等效电感 $Z = j\omega C r^2 = j \times 1000 \times 0.001 \times 2^2 = j4\Omega$。

$\dot{U}_C = r\dot{I}_1 = r\dot{U}_S/(R+Z) = 2 \times 10 \angle 0^{\circ}/(3+j4) = 4 \angle {-53.13^{\circ}}\text{V}$（有效值相量）。故 $u_C(t) = 4\sqrt{2}\cos(1000t-53.13^{\circ})\text{V}$。

### 第3题

#### 题目

3. (8 points) In the circuit below, $\dot{I}_S = 10 \angle 0^{\circ}\text{A}$, $\dot{U}_S = 20 \angle 90^{\circ}\text{V}$. (1) Find the node voltages using nodal analysis; (2) Calculate the current $\dot{I}_C$.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2019-en-03.webp)

#### 答案与解析

**正确答案：$\dot{U}_a = 4+j2 = 4.47 \angle 26.57^{\circ}\text{V}$，$\dot{U}_b = 6+j8 = 10 \angle 53.13^{\circ}\text{V}$，$\dot{I}_C = 6-j2 = 6.32 \angle {-18.43^{\circ}}\text{A}$**

设节点电压 $\dot{U}_a$、$\dot{U}_b$（参考点为底部横线）。节点方程：$(1 + 1/(-j))\dot{U}_a - (1/(-j))\dot{U}_b = \dot{I}_S$，$-(1/(-j))\dot{U}_a + (1/2+1/2+1/(-j))\dot{U}_b = \dot{U}_S/2$。

化简得 $(1+j)\dot{U}_a - j\dot{U}_b = 10$，$-j\dot{U}_a + (1+j)\dot{U}_b = 10 \angle 90^{\circ}$。解得 $\dot{U}_a = 4+j2$，$\dot{U}_b = 6+j8$。

电容电流 $\dot{I}_C = (\dot{U}_a - \dot{U}_b)/(-j) = (-2-j6)/(-j) = 6-j2 = 6.32 \angle {-18.43^{\circ}}\text{A}$。

### 第4题

#### 题目

4. (8 points) In the circuit below, $u_{S1} = 30\sqrt{2}\cos\omega t\text{ V}$, $U_{S2} = 24\text{V}$, $R = 6\Omega$, $\omega L = 8\Omega$. Determine the ammeter reading and the power absorbed by the resistor $R$.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2019-en-04.webp)

#### 答案与解析

**正确答案：电流表读数 $5\text{A}$，电阻 $R$ 吸收功率 $150\text{W}$**

(1) $u_{S1}$ 单独作用（$U_{S2}$ 短路）：$\dot{I}_1 = \dot{U}_S/(R+j\omega L) = 30 \angle 0^{\circ}/(6+j8) = 3 \angle {-53.13^{\circ}}\text{A}$。电阻 $R$ 功率 $P_1 = RI_1^2 = 6 \times 3^2 = 54\text{W}$。

(2) $U_{S2}$ 单独作用（直流，电感短路、电容开路）：$I_2 = -24/6 = -4\text{A}$（方向与参考方向相反）。电阻 $R$ 功率 $P_2 = 6 \times (-4)^2 = 96\text{W}$。

(3) 两源共同作用：交流与直流频率不同，电流有效值 $I = \sqrt{3^2+(-4)^2} = 5\text{A}$，即电流表读数。电阻功率可叠加（不同频率分量正交）：$P = P_1 + P_2 = 150\text{W}$。

### 第5题

#### 题目

5. (8 points) The pulse voltage $u_S(t)$ in Figure (a) is shown in Figure (b). Find the voltage $u_2(t)$ and sketch the waveform.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2019-en-05.webp)

#### 答案与解析

**正确答案：$0 \le t \le 10^{-5}\text{s}$ 时 $u_2(t) = 5 + 5e^{-t/\tau}\text{V}$；$t \ge 10^{-5}\text{s}$ 时 $u_2(t) = -3.16e^{-(t-10^{-5})/\tau}\text{V}$，其中 $\tau = 10^{-5}\text{s}$；波形如图 (c)**

分段求解。(1) $t = 0_-$ 时 $u_C(0_-) = 0$，故 $u_C(0_+) = 0$。(2) $0 < t < 10^{-5}\text{s}$（脉冲高电平 $10\text{V}$）：$u_2(0_+) = u_S - u_C(0_+) = 10\text{V}$，$u_2(\infty) = u_S/2 = 5\text{V}$（两 $200\text{k}\Omega$ 均压），$\tau = R_{eq}C = (200\text{k} \parallel 200\text{k}) \times 100\text{pF} = 10^{-5}\text{s}$。$u_2(t) = 5 + 5e^{-t/\tau}$，$u_C(t) = 5(1-e^{-t/\tau})$。

(3) $t \ge 10^{-5}\text{s}$（$u_S = 0$）：$u_C(10^{-5}_+) = u_C(10^{-5}_-) = 3.16\text{V}$，$u_2(10^{-5}_+) = -u_C = -3.16\text{V}$，$u_2(\infty) = 0$，同上 $\tau = 10^{-5}\text{s}$。$u_2(t) = -3.16e^{-(t-10^{-5})/\tau}\text{V}$。波形如图 (c)（先跳 $10\text{V}$ 指数降至 $6.84\text{V}$，再跳至 $-3.16\text{V}$ 指数回零）。

也可用单位阶跃响应法：$s(t) = (0.5+0.5e^{-t/\tau})\varepsilon(t)$，$u_S(t) = 10[\varepsilon(t)-\varepsilon(t-10^{-5})]$，代入叠加得同样结果。

### 第6题

#### 题目

6. (8 points) $R_L$ is a variable resistor, determine the resistance of $R_L$ that absorbs the maximum power, and what is the maximum power?

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2019-en-06.webp)

#### 答案与解析

**正确答案：$R_L = 5\Omega$ 时功率最大，$P_{\max} = 1.25\text{W}$**

(1) 求开路电压：$R_L$ 开路时由伏安关系 $U_1 = 1 \times (2 + 0.5U_1)$，得 $U_1 = 4\text{V}$。$U_{OC} = 0.5 \times 0.5U_1 + U_1 = 5\text{V}$。

(2) 求等效电阻（外加电源法）：$U = 2I + 1.5(I + 0.5U_1)$，$U_1 = I + 0.5U_1$（即 $U_1 = 2I$），得 $R_{eq} = U/I = 5\Omega$。

(3) $R_L = R_{eq} = 5\Omega$ 时获最大功率 $P_{\max} = U_{OC}^2/(4R_L) = 25/20 = 1.25\text{W}$。

## 题组二：II. Answer the following questions (8 points)

### 第7题

#### 题目

II. Answer the following questions (4 points for each). (1) What is the difference between the 1.5V battery in reality and the 1.5V voltage source in circuit model? (2) Explain the advantages of three-phase power system, at least from two aspects of power generation, transmission, distribution and consumption.

#### 答案与解析

**正确答案：(1) 干电池有内阻、电流单向、能量有限，理想电压源电压恒定、电流可双向、无功率限制；(2) 三相系统在发电容量、输电经济性、配电灵活性和用电平稳性方面占优，至少答对两方面**

(1) ①电压：干电池有内阻，输出电压小于 $1.5\text{V}$ 且随负载变化；理想电压源输出恒为 $1.5\text{V}$，与负载无关。②电流：干电池电流只能从正极流出；理想电压源电流可正可负。③功率：干电池能量有限、用完即竭；理想电压源无功率限制，可吸收也可发出功率。

(2) ①发电：相同尺寸下三相发电机输出功率更大。②输电：节省有色金属、线路损耗小、施工维护成本低。③配电：三相变压器经济性好，可同时接入三相与单相负载。④用电：三相瞬时功率恒定，电动机运转平稳。

## 题组三：III. Design Type problem (10 points)

### 第8题

#### 题目

III. (10 points) Design Type problem. The input voltage $u_i$ contains two components: one is the signal $u_S = 2\cos 5000t\text{ V}$ to be transmitted, the other is the noise $u_n = 2\cos 10000t\text{ V}$. There are one 10mH inductor and three capacitors with values of $1\mu\text{F}$, $2\mu\text{F}$ and $3\mu\text{F}$ respectively. Design a filter to make $u_o = u_S$ using the given elements.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2019-en-07.webp)

#### 答案与解析

**正确答案：$5000\text{rad/s}$ 处串联谐振（$10\text{mH}$ 配 $4\mu\text{F}$，即 2 只 $2\mu\text{F}$ 并联）取出信号；$10000\text{rad/s}$ 处并联谐振（等效 $C = 4/3\mu\text{F}$，即 3 只 $1\mu\text{F}$ 串联再并 1 只 $1\mu\text{F}$）滤除噪声；输出取自电阻，$u_o = u_S$**

信号经串联谐振输出到电阻：谐振频率 $\omega_0 = 5000 = 1/\sqrt{LC}$，取 $L = 10\text{mH}$，则 $C = 1/(\omega_0^2 L) = 4\mu\text{F}$，用 2 只 $2\mu\text{F}$ 电容并联得到。

噪声经并联谐振滤除：$\omega_1 = 10000$ 处导纳 $Y(j\omega_1) = j\omega_1 C + 1/(j\omega_1 L) = 0$，需等效电容 $C = 4/3\mu\text{F}$，即 3 只 $1\mu\text{F}$ 串联（$1/3\mu\text{F}$）再并 1 只 $1\mu\text{F}$。备选方案（$2\mu\text{F}$ 配 $20\text{mH}$ 等）只要谐振参数正确、连接正确即得分。只求对串联谐振参数且电路连接正确得 5 分。

## 题组四：IV. Transient analysis (10 points)

### 第9题

#### 题目

IV. (10 points) The switch K is open for a long time and closed at $t = 0$ suddenly. $R_1 = 30\Omega$, $R_2 = 240\Omega$, $L = 100\mu\text{H}$. Find the current $i_1(t)$ and $i_2(t)$, $t \ge 0$.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2019-en-08.webp)

#### 答案与解析

**正确答案：$i_1(t) = 0.8 - 0.5333e^{-t/\tau}\text{A}$，$i_2(t) = 0.1333e^{-t/\tau}\text{A}$（$t \ge 0$），$\tau = 5\mu\text{s}$**

$t = 0_-$ 时开关断开，电感电流 $i_L(0_-) = 0$，故 $i_L(0_+) = 0$。$t \ge 0$ 开关闭合，$R_2$ 被等效为 $R_3 = R_2/2^2 = 240/4 = 60\Omega$（理想变压器 $1:2$ 折算）。

初始值：$i_1(0_+) = i_3(0_+) = 24/(R_1+R_3) = 24/90 = 0.2667\text{A}$。稳态值：$i_1(\infty) = 24/30 = 0.8\text{A}$（电感短路），$i_3(\infty) = 0$。时间常数 $\tau = L/(R_1 \parallel R_3) = 100\mu/(30 \parallel 60) = 5\mu\text{s}$。

$i_1(t) = 0.8 + (0.2667-0.8)e^{-t/\tau} = 0.8 - 0.5333e^{-t/\tau}\text{A}$，$i_3(t) = 0.2667e^{-t/\tau}\text{A}$。$i_2 = i_3/2 = 0.1333e^{-t/\tau}\text{A}$（变压器变比关系），$t \ge 0$。

## 题组五：V. Three-phase circuit (12 points)

### 第10题

#### 题目

V. (12 points) In the balanced three-phase circuit below, the line voltage $\dot{U}_{AB} = 380 \angle 30^{\circ}\text{V}$, the line impedance $Z_1 = 3+j4\Omega$, the load impedance $Z_2 = 4+j3\Omega$, $\omega = 314\text{rad/s}$. (1) Find the average power delivered to the load $Z_2$. (2) Find the value of capacitor $C$ to raise the power factor to 0.92.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2019-en-09.webp)

#### 答案与解析

**正确答案：(1) 负载吸收有功 $P = 5925\text{W}$；(2) 补偿电容 $C = 55.03\mu\text{F}$**

(1) 三相化单相，设 $\dot{U}_{AN} = 220 \angle 0^{\circ}\text{V}$。$\dot{I}_A = \dot{U}_{AN}/(Z_1+Z_2) = 220 \angle 0^{\circ}/(7+j7) = 22.22 \angle {-45^{\circ}}\text{A}$。负载 $Z_2$ 的电阻为 $4\Omega$，三相有功 $P = 3 \times 4 \times I_A^2 = 3 \times 4 \times 22.22^2 = 5925\text{W}$。

(2) $Z_2$ 端电压 $\dot{U} = Z_2\dot{I}_A = (4+j3) \times 22.22 \angle {-45^{\circ}} = 111.11 \angle {-8.13^{\circ}}\text{V}$。按功率因数提高公式 $C = P(\tan\varphi_1-\tan\varphi_2)/(\omega U^2) = 1975(\tan 36.87^{\circ}-\tan 23.07^{\circ})/(3 \times 314 \times 111.115^2) = 55.03\mu\text{F}$（其中 $\varphi_1 = 36.87^{\circ}$ 为原阻抗角，$\varphi_2 = 23.07^{\circ}$ 对应 $\cos\varphi_2 = 0.92$）。也可用补偿后导纳角 $\phi_y = -23.07^{\circ}$ 由 $Y = 1/4 + j(\omega C - 3/25)$ 求得同一结果。

## 题组六：VI. Wireless power transfer (12 points)

### 第11题

#### 题目

VI. (12 points) The contactless power transfer can be realized by using magnetic coupling phenomena, in which series resonant circuit is widely used. The following is a simplified circuit model, and the primary and the secondary side are all in resonance. $u_S = 18\sqrt{2}\cos 10000t\text{ V}$, $L_1 = 10\text{mH}$, $L_2 = 10\text{mH}$, $M = 8\text{mH}$, $R_1 = 5\Omega$, $R_2 = 5\Omega$, $R_L = 15\Omega$. Please calculate: (1) the value of $C_1$ and $C_2$; (2) the average power transferred to $R_L$; (3) the power transfer efficiency.

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2019-en-10.webp)

#### 答案与解析

**正确答案：(1) $C_1 = C_2 = 1\mu\text{F}$；(2) 负载功率 $P_{RL} = 0.736\text{W}$；(3) 传输效率 $\eta = 73.84\%$**

(1) 原边谐振 $\omega L_1 - 1/(\omega C_1) = 0$，得 $C_1 = 1\mu\text{F}$；副边谐振 $\omega L_2 - 1/(\omega C_2) = 0$，得 $C_2 = 1\mu\text{F}$。

(2) 副边反射到原边的阻抗 $Z_{22} = (\omega M)^2/(R_2+R_L) = (10000 \times 0.008)^2/20 = 320\Omega$。原边电流 $\dot{I}_1 = \dot{U}_S/(5+Z_{22}) = 18 \angle 0^{\circ}/325 = 55.38 \angle 0^{\circ}\text{mA}$。副边电流 $\dot{I}_2 = j\omega M\dot{I}_1/(R_2+R_L) = 221.54 \angle 90^{\circ}\text{mA}$。负载功率 $P_{RL} = R_L I_2^2 = 15 \times 0.22154^2 = 0.736\text{W}$（去耦等效电路列 KVL 方程可得同样结果）。

(3) 电源发出功率 $P_{us} = U_S I_1 = 18 \times 0.05538 = 0.9968\text{W}$，效率 $\eta = P_{RL}/P_{us} = 73.84\%$。
