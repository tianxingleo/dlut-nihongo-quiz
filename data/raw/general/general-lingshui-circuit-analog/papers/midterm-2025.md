# midterm-2025

> 来源：`2025 期中- 电路与模拟电子技术 参考答案 (1).pdf`（共7页，14题；2025年电路与模拟电子技术期中考试，填空21分、计算79分；原卷含答案，已逐题核对；第五题电压U官方答案与图标参考方向矛盾，第七题电流i官方答案符号与图标参考方向相反，解析中注明）

## 题组一：填空题（每题3分，共21分）

### 第1题

#### 题目

1. 用图2所示的理想电压源模型等效图1所示的电路，电压源的电压US为多少，电阻R为多少。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2025-01.webp)

#### 答案与解析

**正确答案：$U_S = 2\text{V}$，$R = 2\Omega$**

a 端开路：左支 2A 流入 a 线，全部经中支向下。中支 $2\Omega$ 压降 $4\text{V}$（上 $+$），经 2V 源（$-$ 到 $+$，压升 $2\text{V}$）到 b，故 $U_{ab} = 4 - 2 = 2\text{V} = U_S$。源置零（2A 开路、2V 短路）：从 ab 看入即中支 $2\Omega$，$R = 2\Omega$。

### 第2题

#### 题目

2. 图3所示电路中，求电压源发出的功率为多少，电压U为多少。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2025-02.webp)

#### 答案与解析

**正确答案：电压源发出 $-8\text{W}$，$U = 14\text{V}$**

上横右段为导线，中节点 $M = 8\text{V}$。KCL（M）：$3 + I = 8/4 = 2$，得 $I = -1\text{A}$。$2\Omega$ 压降 $3 \times 2 = 6\text{V}$，$U = 8 + 6 = 14\text{V}$（U 为 3A 源电压，上 $+$）。8V 源电流从 $+$ 流出 $I = -1\text{A}$，发出功率 $8 \times (-1) = -8\text{W}$（负值表示实际吸收功率）。

### 第3题

#### 题目

3. 图4所示电路的等效电阻R为多少。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2025-03.webp)

#### 答案与解析

**正确答案：$35\Omega$**

上下两横各为 $30 + 40 = 70\Omega$ 支路，中 $30\Omega$ 跨接两中点。$30/30 = 40/40$，电桥平衡，中支无电流，$R = 70 \parallel 70 = 35\Omega$。

### 第4题

#### 题目

4. 补充图5所示电路的回路电流方程，回路l1方程：\_\_\_\_Il1 − 20Il2 = 4；回路l2方程：−20Il1 + 30Il2 + \_\_\_\_Il3 = −2。补充电压U方程：U = 10Il2 + \_\_\_\_Il3 + 2。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2025-04.webp)

#### 答案与解析

**正确答案：$30I_{l1} - 20I_{l2} = 4$；$-20I_{l1} + 30I_{l2} + 10I_{l3} = -2$；$U = 10I_{l2} + 15I_{l3} + 2$**

l1（左环）：自阻 $10 + 20 = 30$，与 l2 互阻 $-20$（中 $20\Omega$），电压源 $4\text{V}$。l2：自阻 $20 + 10 = 30$，与 l3 同向经过上右 $10\Omega$（$+10$），计入 2V 源得右侧 $-2$。$U$（0.1A 源电压）由 KVL 得 $U = 10I_{l2} + 15I_{l3} + 2$。

### 第5题

#### 题目

5. 图6所示电路中，已标明电流表的读数，试求电流i有效值多少，电压u有效值多少。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2025-05.webp)

#### 答案与解析

**正确答案：$i = 1\text{A}$，$u = 50\text{V}$**

$-j30\Omega$ 支路电流 $1\text{A}$（向下），并联电压 $V_0 = -j30\text{V}$。$j15\Omega$ 支路电流 $V_0/(j15) = -2\text{A}$。总电流 $i = -2 + 1 = -1\text{A}$，有效值 $1\text{A}$。$u = 40 \times (-1) + (-j30) = -40 - j30$，有效值 $\sqrt{40^2+30^2} = 50\text{V}$。

### 第6题

#### 题目

6. 图7所示含受控源电路的等效电阻 $R_{ab}$ 为多少。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2025-06.webp)

#### 答案与解析

**正确答案：$R_{ab} = 8/(6-r)$**

$I = U/2$（$2\Omega$ 电流向下）。右节点 $U_M = rI = rU/2$（受控源 $+$ 在上）。KCL（a）：$I_a = I + (U-U_M)/4 = U/2 + (U-rU/2)/4 = U(6-r)/8$。故 $R_{ab} = 8/(6-r)$。

### 第7题

#### 题目

7. 补充图8所示电路的节点电压方程，节点①方程：\_\_\_\_Un1 − 0.15Un2 = \_\_\_\_；节点②方程：−0.15Un1 + 0.25Un2 = \_\_\_\_。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2025-07.webp)

#### 答案与解析

**正确答案：$0.2U_{n1} - 0.15U_{n2} = 2$；$-0.15U_{n1} + 0.25U_{n2} = -1$**

中横为 $20\Omega$ 与 20V 源（$+$ 在左）串联在①②之间，电流 $(U_{n1}-U_{n2}-20)/20$。节点①：$1 = U_{n1}/20 + (U_{n1}-U_{n2})/10 + (U_{n1}-U_{n2}-20)/20$，即 $0.2U_{n1} - 0.15U_{n2} = 2$。节点②：$(U_{n2}-U_{n1})/10 + U_{n2}/10 + (U_{n2}-U_{n1}+20)/20 = 0$，即 $-0.15U_{n1} + 0.25U_{n2} = -1$。

## 题组二：计算题二（9分）

### 第8题

#### 题目

二、(9分) 下图电路中N为RLC组合二端网络，电压u = 4cos(314t−15°)V，i = 0.2cos(314t+45°)A。N可以等效为电阻和什么元件的串联，元件参数为多少？该网络吸收的有功和无功功率分别是多少？

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2025-08.webp)

#### 答案与解析

**正确答案：$10\Omega$ 电阻与 $184\mu\text{F}$ 电容串联；有功 $0.2\text{W}$，无功 $-0.346\text{var}$**

$Z = \dot{U}/\dot{I} = (4 \angle {-15^{\circ}})/(0.2 \angle 45^{\circ}) = 20 \angle {-60^{\circ}} = 10 - j17.32\Omega$，故等效为 $10\Omega$ 电阻与电容串联，$C = 1/(314 \times 17.32) = 184\mu\text{F}$。有效值 $U = 2\sqrt{2}\text{V}$、$I = 0.1\sqrt{2}\text{A}$，$\phi = -60^{\circ}$，$P = UI\cos\phi = 0.2\text{W}$，$Q = UI\sin\phi = -0.346\text{var}$。

## 题组三：计算题三（10分）

### 第9题

#### 题目

三、(10分) 下图示电路(a)中U2 = 10V，若将网络N短路，如图(b)所示，短路电流I = 22mA，试求网络N在AB端的戴维南等效电路。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2025-09.webp)

#### 答案与解析

**正确答案：$U_{OC} = 9\text{V}$（A 为 $+$），$R_{eq} = 0.5\text{k}\Omega$**

设 N 等效 $U_{oc}$（A 为 $+$）串 $R_{eq}$。图 (a)：左侧等效 $20\text{V}$ 串 $5\text{k}\Omega$，KCL（A）：$(20-10)/5 = (10-U_{oc})/R_{eq}$（mA、kΩ、V）。图 (b)：AB 短路，KCL（A）：$40/10 = U_{oc}/R_{eq} + 22$。联立得 $U_{oc}/R_{eq} = 18$、$(10-U_{oc})/R_{eq} = 2$，解得 $R_{eq} = 0.5\text{k}\Omega$、$U_{oc} = 9\text{V}$。

## 题组四：计算题四（10分）

### 第10题

#### 题目

四、(10分) 试用节点法计算图示电路中各节点电位。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2025-10.webp)

#### 答案与解析

**正确答案：$U_{n1} = 45.45\text{V}$，$U_{n2} = 10.9\text{V}$**

$I = U_{n1}/10$（①下 $10\Omega$ 电流）。节点①：$6 = U_{n1}/10 + (U_{n1}-U_{n2}-20)/10$，即 $0.2U_{n1} - 0.1U_{n2} = 8$。节点②：右支（$3\Omega$、2I 源、$2\Omega$）化简后等效电流 $(U_{n2}-2I)/5$ 流出，$(U_{n1}-U_{n2}-20)/10 = U_{n2}/10 + (U_{n2}-2I)/5$，即 $1.4U_{n1} - 4U_{n2} = 20$。解得 $U_{n1} = 45.45\text{V}$、$U_{n2} = 10.9\text{V}$。

## 题组五：计算题五（10分）

### 第11题

#### 题目

五、(10分) 试用叠加定理计算下图电路中的I、U。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2025-11.webp)

#### 答案与解析

**正确答案：$I = 1.8\text{A}$，$U = -6.9\text{V}$**

3A 单独（3V 短路）：右上节点 $V_R$ 满足 $3 = V_R/2 + V_R/3$，得 $V_R = 3.6\text{V}$，$I_{(1)} = 1.2\text{A}$，$U_{(1)} = -6.6\text{V}$。3V 单独（3A 开路）：$(3-V_R)/2 = V_R/3$ 得 $V_R = 1.8\text{V}$，$I_{(2)} = 0.6\text{A}$；左下 $V_L = 1.5\text{V}$，$U_{(2)} = 1.5 - 1.8 = -0.3\text{V}$。共同：$I = 1.8\text{A}$，$U = -6.9\text{V}$。注：按图标 U 参考方向（左上 $-$ 右上）3A 单独作用应得 $-0.6\text{V}$，与官方 $U_{(1)} = -6.6\text{V}$ 矛盾，疑原答案或图示标注有误；此处按官方答案转写。

## 题组六：计算题六（15分）

### 第12题

#### 题目

六、(15分) 下图所示电路，$\dot{U}_S = 100 \angle 0^{\circ}\text{V}$，$\dot{I}_S = 10\sqrt{2} \angle {-45^{\circ}}\text{A}$，$Z_1 = Z_3 = (10+j10)\Omega$，$Z_2 = (10-j10)\Omega$，试求ZL为多少时获得最大功率，并求其获得的最大功率（ZL的实部和虚部均可变）。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2025-12.webp)

#### 答案与解析

**正确答案：$Z_L = (15+j5)\Omega$ 时获最大功率，$P_{\max} = 708.33\text{W}$**

记 $Z_1$、$Z_3$ 交点为 M，$Z_L$ 上端为 N。ZL 开路：KCL（M）：$(100-M)/Z_1 = M/Z_3$（IS 流出经 $Z_2$ 流回），得 $M = 50\text{V}$。$N = M + \dot{I}_S Z_2 = 50 + (10-j10)(10-j10) = 50 - j200\text{V} = U_{OC}$。源置零：$Z_{eq} = Z_2 + Z_1 \parallel Z_3 = (10-j10) + (5+j5) = 15 - j5\Omega$。$Z_L = Z_{eq}^* = 15 + j5\Omega$ 时获最大功率，$P_{\max} = |U_{OC}|^2/(4 \times 15) = 42500/60 = 708.33\text{W}$。

## 题组七：计算题七（15分）

### 第13题

#### 题目

七、(15分) 图示电路中，已知 $u_C(0_-) = 0$，t = 0s时K1闭合，t = ln2s时K2又闭合，求 $u_C(t)$ 和 $i(t)$，并画出 $u_C(t)$ 和 $i(t)$ 波形图。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2025-13.webp)

#### 答案与解析

**正确答案：$u_C(t) = 4(1-e^{-t})\text{V}$（$t \ge 0$）；$i(t) = 4e^{-t}\text{A}$（$0 \le t < \ln 2$），$i(t) = 4e^{-t} + 4(1-e^{-(t-\ln 2)})\text{A}$（$t \ge \ln 2$，符号按官方答案，见注）**

$0 \le t < \ln 2$（K1 闭、K2 断）：RC 充电，$u_C(0_+) = 0$、$u_C(\infty) = 4\text{V}$、$\tau_1 = 1 \times 1 = 1\text{s}$，$u_C = 4(1-e^{-t})\text{V}$，电容电流 $4e^{-t}\text{A}$。$t = \ln 2$ 时 $u_C = 2\text{V}$、$i_C = 2\text{A}$。

$t \ge \ln 2$（K2 闭）：$u_C$ 波形不变（P 点被 4V 源钳位，RL 接入不影响 RC 支路）。RL 支路：$i_L(\ln 2_+) = 0$、$i_L(\infty) = 4\text{V}/1\Omega = 4\text{A}$、$\tau_2 = L/R = 1\text{s}$，$i_L = 4(1-e^{-(t-\ln 2)})\text{A}$。上支电流为两支路之和。注：图标 $i$ 参考方向向左（流向 4V $+$ 端），实际充电电流向右，按图标方向应为负值；官方答案取正值（$4e^{-t}$ 等），疑 $i$ 参考方向印刷有误，此处按官方答案转写。

波形：$u_C$ 从 0 按 $\tau = 1\text{s}$ 指数上升趋向 $4\text{V}$（$\ln 2$ 处无折点）；$i$ 从 $4\text{A}$ 指数衰减，$\ln 2$ 处叠加 RL 支路上升分量后趋向 $4\text{A}$。

## 题组八：计算题八（10分）

### 第14题

#### 题目

八、(10分) 下图示电路中故障分析：$u_S = 10\sqrt{2}\cos\omega_0 t\text{ V}$，$\omega_0 = 10^4\text{rad/s}$，L = 10mH，C = 1μF，由于发生一处故障导致交流电表读数如图所示。请判断发生故障的原因，简述判断依据。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2025-14.webp)

#### 答案与解析

**正确答案：$200\Omega$ 电阻短路**

$X_L = \omega_0 L = 100\Omega$，$X_C = 1/(\omega_0 C) = 100\Omega$。总电流为 0 说明总阻抗无穷大：$100\Omega$ 电阻与右侧单口网络有一个开路。$100\Omega$ 电压为 0 且电容两端有电压（$10\text{V}$），若 $100\Omega$ 开路则电容无电压，故 $100\Omega$ 正常、右侧网络开路。电压全加在右侧网络两端：$200\Omega$ 短路后 L 与 C 并联（上端共 P 点、下端共地），$X_L = X_C$ 发生并联谐振，阻抗无穷大，总电流为 0；L 支路 $0.1\text{A}$ 与 C 支路 $10\text{V}/100\Omega = 0.1\text{A}$ 反相抵消，自洽。
