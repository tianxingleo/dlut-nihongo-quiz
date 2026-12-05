# final-2024

> 来源：`2024_期末_删减.pdf`（共5页，20题；2024年6月电路理论1期末考试删减版，单选16分、填空20分、故障排查10分、计算44分；本卷无答案，全部独立求解；原卷无第六大题，题号从五直接到七）

## 题组一：单选题（每题2分，共16分）

### 第1题

#### 题目

1. 图示两个二端网络等效，那么电压源US为多少？

A. 2V
B. −2V
C. 10V
D. −10V

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-01.webp)

#### 答案与解析

**正确答案：A（独立求解）**

左网络开路电压：A 端开路，上横线无电流。上节点 KCL：0.5A 源流入 $=$ $8\Omega$ 流出，上节点 $= 4\text{V}$。$U_A = 4 - 6 = -2\text{V}$（6V 源 $+$ 在左），故 $U_{AB} = -2\text{V}$。右网络 A 开路，$8\Omega$ 无电流，上节点 $= 0$，$U_{AB} = -U_S$。等效则 $-U_S = -2$，$U_S = 2\text{V}$。（两网络等效电阻均为 $8\Omega$，一致。）

### 第2题

#### 题目

2. 左下图电路，如果电阻R3突然烧毁，那么电路的时间常数将如何变化？

A. 增大
B. 减小
C. 保持不变

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-02.webp)

#### 答案与解析

**正确答案：B（独立求解）**

$\tau = L/R_{eq}$，$R_{eq}$ 为从电感两端看入的等效电阻。正常时 $R_{eq} = (R_1 \parallel R_2) + (R_3 \parallel R_4)$。$R_3$ 烧毁开路后右中点看入电阻变为 $R_4 > R_3 \parallel R_4$，$R_{eq}$ 增大，故 $\tau$ 减小。

### 第3题

#### 题目

3. 右上图电路，当负载电阻 $R_L$ 在4Ω基础上增加时，它消耗的功率将如何变化？

A. 单调增加
B. 单调减小
C. 先增加后减小
D. 先减小后增加

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-03.webp)

#### 答案与解析

**正确答案：A（独立求解）**

戴维南等效：开路电压 $U_{OC}$ 满足 $(15-U_{OC})/12 + 0.5 = U_{OC}/18$，得 $U_{OC} = 12.6\text{V}$；$R_{eq} = 12 \parallel 18 = 7.2\Omega$。$R_L = 4\Omega < 7.2\Omega$，在此基础上增加是向匹配点靠近，功率单调增加（直到 $7.2\Omega$ 达最大）。

### 第4题

#### 题目

4. 左下图含耦合电感电路中，随着线圈L1和L2距离变大，电流i的有效值将如何变化？

A. 增大
B. 减小
C. 不变
D. 先增大后减小

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-04.webp)

#### 答案与解析

**正确答案：A（独立求解）**

距离变大则互感 $M$ 减小，副边反射到原边的阻抗 $(\omega M)^2/Z_{22}$ 减小，原边总阻抗减小，故电流 $i$ 有效值增大。

### 第5题

#### 题目

5. 右上图中阻抗对应的频率是50Hz，若频率变为25Hz，那么电流的有效值I将如何变化？

A. 增大
B. 减小
C. 保持不变

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-05.webp)

#### 答案与解析

**正确答案：A（独立求解）**

50Hz 时导纳 $Y = 1/10 + 1/(j20) + 1/(-j30) = 0.1 - j/60$，$|Y| = 0.1014\text{S}$。25Hz 时感抗减半（$j10$）、容抗加倍（$-j60$），$Y = 0.1 + 1/(j10) + 1/(-j60) = 0.1 - j0.0833$，$|Y| = 0.1302\text{S}$。导纳模增大，电流有效值增大。

### 第6题

#### 题目

6. 从形式上看，下面表达式正确的是哪个？

A. 正弦电流 $\dot{I} = 3 \angle 20^{\circ}\text{A} = 3\sqrt{2}\cos(\omega t+20^{\circ})\text{A}$
B. R与jX并联的阻抗是 $\frac{jRX}{R+jX}$
C. 无功功率 $Q = UI\sin(-90^{\circ}) = 240\text{var}$
D. 视在功率 $S = \frac{P}{\cos\varphi} = 300\text{W}$

#### 答案与解析

**正确答案：B（独立求解）**

A 错：相量不能等于时域表达式。B 对：$R \parallel jX = R \cdot jX/(R+jX)$。C 错：$\sin(-90^{\circ}) = -1$，$Q = -UI \ne 240\text{var}$。D 错：视在功率单位是 VA 不是 W。

### 第7题

#### 题目

7. 对称三相电源A相的相电压 $u_A = 100\sqrt{2}\cos(\omega t+30^{\circ})\text{V}$，相序为正序，当电源星形联结时，线电压 $u_{AB}$ 为哪个？

A. $100\sqrt{2}\cos(\omega t+60^{\circ})\text{V}$
B. $100\sqrt{6}\cos(\omega t+30^{\circ})\text{V}$
C. $100\sqrt{6}\cos(\omega t)\text{V}$
D. $100\sqrt{6}\cos(\omega t+60^{\circ})\text{V}$

#### 答案与解析

**正确答案：D（独立求解）**

星形正序，线电压有效值为相电压的 $\sqrt{3}$ 倍、相位超前 $30^{\circ}$：$u_{AB} = \sqrt{3} \times 100\sqrt{2}\cos(\omega t+30^{\circ}+30^{\circ}) = 100\sqrt{6}\cos(\omega t+60^{\circ})\text{V}$。

### 第8题

#### 题目

8. 已知非正弦电流 $i(t) = (10 + 10\sqrt{2}\cos 2\omega t)\text{A}$，它的有效值为哪个？

A. $20\sqrt{2}\text{A}$
B. $10\sqrt{2}\text{A}$
C. 20A
D. $10\sqrt{3}\text{A}$

#### 答案与解析

**正确答案：B（独立求解）**

直流分量 $10\text{A}$，交流分量有效值 $10\text{A}$，$I = \sqrt{10^2+10^2} = 10\sqrt{2}\text{A}$。

## 题组二：填空题（每空2分，共20分）

### 第9题

#### 题目

1. 左下图电路中电流 $I = 1.5\text{A}$，当将6V电压源置零后电流 $I = 3\text{A}$。含独立源网络的戴维南等效电阻为多少。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-06.webp)

#### 答案与解析

**正确答案：$4\Omega$（独立求解）**

设网络等效 $U_{oc}$（上 $+$）串 $R_{eq}$。回路方程：$U_{oc} = 1.5R_{eq} + 6$；6V 置零（短路）：$U_{oc} = 3R_{eq}$。解得 $1.5R_{eq} = 6$，$R_{eq} = 4\Omega$（$U_{oc} = 12\text{V}$）。

### 第10题

#### 题目

2. 右上图电路原处于稳态，C = 2mF，某时刻开关突然闭合，换路后电容电压的初始值是多少，时间常数是多少。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-07.webp)

#### 答案与解析

**正确答案：$u_C(0_+) = 9\text{V}$，$\tau = 8\text{ms}$（独立求解）**

S 断开稳态：上支 $4\Omega$ 与右 $6\Omega$ 悬空无电流，1.5A 全部经 $2\Omega$、$6\Omega$，$u_C(0_-) = 1.5 \times 6 = 9\text{V}$（C 在中节点与下线之间），故 $u_C(0_+) = 9\text{V}$。S 闭合后从 C 看入（电流源开路）：$6\Omega \parallel (2+4+6)\Omega = 4\Omega$，$\tau = 4 \times 2\text{mF} = 8\text{ms}$。

### 第11题

#### 题目

3. 左下图电路中，节点电压方程分别是：\_\_\_\_Un1 − 0.5Un2 = 3；−0.5Un1 + 5.5Un2 = \_\_\_\_。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-08.webp)

#### 答案与解析

**正确答案：$1.0U_{n1} - 0.5U_{n2} = 3$；$-0.5U_{n1} + 5.5U_{n2} = 3$（独立求解）**

节点②：$(U_{n2}-U_{n1})/2 + 3U_{n2} + 2(U_{n2}-1) - 1 = 0$（横 $2\Omega$、$3\text{S}$ 到地、$2\text{S}$ 经 1V 源到地、1A 源流入），整理得 $-0.5U_{n1} + 5.5U_{n2} = 3$。注：节点①方程给定自导 $1.0$，与图示竖向 $3\Omega$、$2\Omega$ 串联（自导应为 $0.7$）不符，疑图示竖向电阻印刷有误；此处按给定方程转写。

### 第12题

#### 题目

4. 右上图电路中，应用叠加定理，电压u = \_\_\_\_sint + \_\_\_\_e$^{-t}$V。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-09.webp)

#### 答案与解析

**正确答案：$u = 2\sin t + 2e^{-t}\text{V}$（独立求解）**

$6\sin t$ 源单独（电流源开路）：记左、中、右上节点 A、B、C，A $= 6\sin t$。$(A-B)/1 = B/3$ 得 $B = 4.5\sin t$；$(A-C)/2 = C/1$ 得 $C = 2\sin t$，$u' = 2\sin t$。$3e^{-t}$ 源单独（电压源短路，A $= 0$）：KCL（B）：$B/1 + B/3 + 3e^{-t} = 0$ 得 $B = -2.25e^{-t}$；KCL（C）：$3e^{-t} + (0-C)/2 = C/1$ 得 $C = 2e^{-t}$，$u'' = 2e^{-t}$。叠加得 $u = 2\sin t + 2e^{-t}\text{V}$。

### 第13题

#### 题目

5. 左下图电路中，I1 = 2A，那么电流I2 = 多少。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-10.webp)

#### 答案与解析

**正确答案：$I_2 = 2.4\text{A}$（独立求解）**

受控源 $3I_1 = 6\text{V}$（上 $+$）。记中节点为 M：$I_2 = (6-M)/2$（$2\Omega$），$3\Omega$ 电流 $M/3$。KCL（M）：$I_2 = 2 + M/3$。联立得 $M = 1.2\text{V}$，$I_2 = 2.4\text{A}$。

### 第14题

#### 题目

6. 右上图电路中N为RLC组合二端网络，电压u = 4cos(314t+45°)V，i = 0.2cos(314t−15°)A。N可等效为多少Ω电阻和多少H电感的串联。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-11.webp)

#### 答案与解析

**正确答案：$10\Omega$ 电阻和 $0.0552\text{H}$（$55.2\text{mH}$）电感串联（独立求解）**

$Z = \dot{U}/\dot{I} = (4 \angle 45^{\circ})/(0.2 \angle {-15^{\circ}}) = 20 \angle 60^{\circ} = 10 + j17.32\Omega$。$R = 10\Omega$，$L = 17.32/314 = 0.0552\text{H}$。

## 题组三：故障排查题（各电路只有一个元件开路或短路，每题5分，共10分）

### 第15题

#### 题目

1. 根据图示电路直流电压表和电流表读数，分析电路发生什么故障，说明判断依据并加以验证。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-12.webp)

#### 答案与解析

**正确答案：$R_1$ 短路（独立求解）**

正常时 $R_2 \parallel R_3 = 6\text{k}\Omega$，总电流 $12/18\text{k} = 0.667\text{mA}$，并联电压 $4\text{V}$。实测电压表 $12\text{V} =$ 电源电压，说明 $R_1$ 无压降、电流表 $2.0\text{mA}$。判断 $R_1$ 短路：短路后总电阻 $6\text{k}\Omega$，电流 $12/6\text{k} = 2.0\text{mA}$，并联电压 $12\text{V}$，与实测一致。

### 第16题

#### 题目

2. 根据图示电路交流电压表和电流表读数，分析电路发生什么故障，说明判断依据并加以验证。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-13.webp)

#### 答案与解析

**正确答案：$L_2$ 开路（独立求解）**

$f = 1\text{MHz}$，$\omega L = 2\pi \times 10^6 \times 100\mu = 628.3\Omega$。右端电压表 $0\text{V}$，且中节点电压 $8.47\text{V}$、电流表 $8.47\text{mA}$ 满足 $8.47\text{V}/1\text{k}\Omega = 8.47\text{mA}$（即 $L_1$ 电流全部经 $R_2$ 入地，$L_2$ 支路无电流），判断 $L_2$ 开路。验证：$L_1$ 压降 $628.3 \times 8.47\text{mA} = 5.32\text{V}$（超前 $90^{\circ}$），与 $8.47\text{V}$ 垂直合成 $\sqrt{5.32^2+8.47^2} = 10\text{V} =$ 电源电压，自洽。

## 题组四：计算题四（10分）

### 第17题

#### 题目

四、(10分) 对图示LC串联谐振电路，试求：(1) 谐振频率；(2) 谐振时uL与uS的振幅之比；(3) 以uout为输出，虚线框部分属于哪类滤波器？

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-14.webp)

#### 答案与解析

**正确答案：(1) $f_0 = 23.22\text{kHz}$（$\omega_0 = 145.86\text{krad/s}$）；(2) $28.6$；(3) 带阻滤波器（独立求解）**

(1) $\omega_0 = 1/\sqrt{LC} = 1/\sqrt{10\text{mH} \times 4.7\text{nF}} = 145.86\text{krad/s}$，$f_0 = 23.22\text{kHz}$。(2) $Q = \omega_0L/R = 145860 \times 0.01/51 = 28.6$，谐振时 $U_{Lm}/U_{Sm} = Q = 28.6$。(3) LC 串联谐振时阻抗为零（$u_{out} = 0$），偏离谐振阻抗增大（$u_{out} \to u_S$），故虚线框为带阻（陷波）滤波器。

## 题组五：计算题五（10分）

### 第18题

#### 题目

五、(10分) 图示电路，已知 $u_S = 4\cos(100t)\text{V}$，$i_S = 2\cos(200t)\text{A}$。(1) 求电流i；(2) 求1Ω电阻消耗的功率。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-15.webp)

#### 答案与解析

**正确答案：(1) $i = 2\sqrt{2}\cos(100t+45^{\circ})\text{A}$；(2) $4\text{W}$（独立求解）**

四条支路并联，电压被 $u_S$ 钳位。$i$ 所在支路阻抗（$\omega = 100$）：$1/(j100 \times 0.01) + 1 = 1 - j1\Omega$。$u_S$ 单独：幅值相量 $\dot{I}_m = 4/(1-j1) = 2\sqrt{2} \angle 45^{\circ}$，$i' = 2\sqrt{2}\cos(100t+45^{\circ})$。$i_S$ 单独（$u_S$ 短路）：$i$ 支路被短路，$i'' = 0$。故 $i = 2\sqrt{2}\cos(100t+45^{\circ})\text{A}$，有效值 $2\text{A}$，1Ω 功率 $1 \times 2^2 = 4\text{W}$。

## 题组六：计算题七（12分）

### 第19题

#### 题目

七、(12分) 图示电路，已知电源电压有效值U = 60V，ω = 1000rad/s，阻抗Z的功率因数是cosφ = 0.5（φ > 0），I1 = 15A。(1) 如果电源的额定电流为30A，试采用相量图法（如应用余弦定理）分析还能并联多大的电阻R？(2) 求并联电阻后功率表读数和电路的功率因数；(3) 将并联电阻后的功率因数提高到1，需并联多大的电容？

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-16.webp)

#### 答案与解析

**正确答案：(1) $R = 3.07\Omega$；(2) 功率表 $1622.4\text{W}$，功率因数 $0.901$；(3) $C = 216.5\mu\text{F}$（独立求解）**

Z 感性，$\varphi = 60^{\circ}$，$\dot{I}_1 = 15 \angle {-60^{\circ}}$（以 $\dot{U}$ 为参考）。$P_1 = 60 \times 15 \times 0.5 = 450\text{W}$，$Q_1 = 60 \times 15 \times \sin 60^{\circ} = 779.4\text{var}$。

(1) 设 R 电流 $I_R$（同相）。$|\dot{I}|^2 = (15\cos 60^{\circ}+I_R)^2 + (15\sin 60^{\circ})^2 = 30^2$，即 $(7.5+I_R)^2 = 900 - 168.7$，$I_R = 19.54\text{A}$，$R = 60/19.54 = 3.07\Omega$（相量图：$\dot{I}$ 为 $\dot{I}_1$ 与 $\dot{I}_R$ 之和，用余弦定理同样求得）。

(2) 功率表读数 $P = 450 + 60 \times 19.54 = 1622.4\text{W}$，功率因数 $\lambda = 1622.4/(60 \times 30) = 0.901$。

(3) 补偿 $Q_1 = 779.4\text{var}$：$C = Q/(U^2\omega) = 779.4/(60^2 \times 1000) = 216.5\mu\text{F}$。

## 题组七：计算题八（12分）

### 第20题

#### 题目

八、(12分) 图示电路开关闭合时电路已达稳态。t = 0时开关打开，求开关打开后电流i，画出t > 0后iL的波形。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/final-2024-17.webp)

#### 答案与解析

**正确答案：$i(t) = i_L(t) = -0.359e^{-3000t}\sin(5568t)\text{A}$（$t \ge 0$）；$i_L$ 波形为从 0 开始的负向欠阻尼振荡衰减（独立求解）**

S 闭合稳态：L 短路、C 开路，中横线节点 $X = 4\text{V}$（$(8-2-X)/2 = X/4$），$i_L(0_-) = 0$（L—C 串联支路被 C 隔断），$u_C(0_-) = 8 - 4 = 4\text{V}$（$+$ 在上）。故 $i_L(0_+) = 0$，$u_C(0_+) = 4\text{V}$。

$t > 0$（S 打开，8V 断开）：二阶电路。从 LC 看入 $R = 2 + 4 = 6\Omega$，$\alpha = R/(2L) = 3000$，$\omega_0 = 1/\sqrt{LC} = 6325$，欠阻尼，$\omega_d = 5568\text{rad/s}$。$i_L(\infty) = 0$（C 隔直）。0+ 时刻：$i_C(0_+) = i_L(0_+) = 0$，故中横线电流 $i(0_+) = 0$；KCL（上节点 Y）：$(Y-2-X)/2 = 0$；KCL（X）：$0 = X/4$，得 $X = 0$、$Y = 2\text{V}$；$u_L(0_+) = Y - X - u_C = -2\text{V}$，$di_L/dt(0_+) = -2000$。故 $i_L(t) = -0.359e^{-3000t}\sin(5568t)\text{A}$。中横线电流 $i = i_C = i_L$（KCL：C 上节点 $i_L = i_C$，C 下节点 $i_C = i$）。波形：$t = 0$ 从 0 出发负向振荡、包络按 $e^{-3000t}$ 衰减，振荡角频率 $5568\text{rad/s}$。
