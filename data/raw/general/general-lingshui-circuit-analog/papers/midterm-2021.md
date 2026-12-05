# midterm-2021

> 来源：`2021春季电路理论期中考试及参考答案.pdf`（共10页，23题；2021年春季电路理论1期中考试，48学时第七周考试，客观题60分、主观题40分；原卷含答案，已逐题核对）

## 题组一：客观题（共计60分）

### 第1题

#### 题目

1. 某元件上流过的电荷情况如下所示，那么当 $t = 1\text{ms}$ 时，电流为多少 A，当 $t = 6\text{ms}$ 时，电流为多少 A，当 $t = 10\text{ms}$ 时，电流为多少 A。(3分)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-01.webp)

#### 答案与解析

**正确答案：$15\text{A}$，$0\text{A}$，$-7.5\text{A}$**

电流 $i = dq/dt$ 为 $q$—$t$ 曲线斜率。$0$–$2\text{ms}$ 段斜率 $30/2 = 15\text{A}$；$2$–$8\text{ms}$ 段电荷恒定，电流为 0；$8$–$12\text{ms}$ 段斜率 $-30/4 = -7.5\text{A}$。

### 第2题

#### 题目

2. 电路某元件上的电压和电流如下图所示，电压和电流是关联参考方向，那么在 $t = 1\text{s}$ 时，该元件的瞬时功率为多少 mW，在 $0 < t < 4\text{s}$ 期间，该元件吸收的总能量等于多少 J。(4分)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-02.webp)

#### 答案与解析

**正确答案：$150\text{mW}$，$0\text{J}$**

$t = 1\text{s}$ 时 $v = 5\text{V}$，$i = 30\text{mA}$（三角波上升段中点），瞬时功率 $p = vi = 150\text{mW}$。$0$–$2\text{s}$ 吸收能量 $5 \times (60\text{mA} \times 2/2) = 0.3\text{J}$，$2$–$4\text{s}$ 电压反向、吸收能量为 $-0.3\text{J}$，总能量为 0。

### 第3题

#### 题目

3. 电路及其电压和电流如下图所示，那么 $U_o = $ 多少 V；30V 电压源发出的功率为多少 W。(4分)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-03.webp)

#### 答案与解析

**正确答案：$U_o = 18\text{V}$，$180\text{W}$**

左回路 KVL：$30 = 12 + U_o$，得 $U_o = 18\text{V}$。30V 源电流为 $6\text{A}$（从 $+$ 端流出），发出功率 $P = 30 \times 6 = 180\text{W}$。

### 第4题

#### 题目

4. 一端口电路如下图所示，则一端口的等效阻抗的模为多少 $\Omega$，若已知端口电流的有效值为1A，那么端口电压有效值等于多少 V。（要求本填空题的答案保留3位有效数字）

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-04.webp)

#### 答案与解析

**正确答案：$2.83\Omega$，$2.83\text{V}$**

$j1\Omega$ 与 $-j2\Omega$ 并联：$j1 \parallel (-j2) = j1 \times (-j2)/(j1-j2) = j2\Omega$。等效阻抗 $Z = 2 + j2\Omega$，模 $|Z| = 2\sqrt{2} = 2.83\Omega$。电流有效值 $1\text{A}$ 时电压有效值 $U = |Z|I = 2.83\text{V}$。

### 第5题

#### 题目

5. 下图电路的等效电阻 $R_{ab} = $ 多少 $\Omega$。(2分)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-05.webp)

#### 答案与解析

**正确答案：$24\Omega$**

$c$、$f$ 两点被外框导线短接。$d$ 到 $cf$：$5 \parallel 20 = 4\Omega$；$e$ 到 $cf$：$6 \parallel 3 = 2\Omega$。故 $R_{ab} = 10 + 4 + 2 + 8 = 24\Omega$。

### 第6题

#### 题目

6. 电路如下图所示，流过20k$\Omega$电阻的电流为多少 A，20k$\Omega$电阻的功率为多少 W。(4分)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-06.webp)

#### 答案与解析

**正确答案：$0.1\text{A}$，$200\text{W}$**

$U_o = 5\text{mA} \times 10\text{k}\Omega = 50\text{V}$。受控电流源 $0.01U_o = 0.5\text{A}$。右端电压 $U = 0.5 \times (5\text{k} \parallel 20\text{k}) = 0.5 \times 4\text{k} = 2000\text{V}$。流过 20k$\Omega$ 的电流 $2000/20\text{k} = 0.1\text{A}$，功率 $2000 \times 0.1 = 200\text{W}$。

### 第7题

#### 题目

7. 电路如下图所示，短路电流 $I_o = $ 多少 mA。(4分)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-07.webp)

#### 答案与解析

**正确答案：$0.8\text{mA}$**

左中点开路电压 $200 \times 20/90 = 44.44\text{V}$，等效电阻 $70 \parallel 20 = 15.56\text{k}\Omega$；右中点开路电压 $200 \times 5/35 = 28.57\text{V}$，等效电阻 $30 \parallel 5 = 4.286\text{k}\Omega$。短路电流 $I_o = (44.44-28.57)/(15.56+4.286) = 0.8\text{mA}$。

### 第8题

#### 题目

8. 电路如下图所示，已知 $R_{eq} = 50\Omega$，则电阻 $R_1 = $ 多少 $\Omega$。(2分)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-08.webp)

#### 答案与解析

**正确答案：$16\Omega$**

三个 $12\Omega$ 并联为 $4\Omega$。$10\Omega$ 上端经顶线连 $R_1$ 上端，故 $R_{eq} = 30 + [60 \parallel (10 + R_1 + 4)]$。由 $R_{eq} = 50$ 得 $60 \parallel (R_1+14) = 20$，即 $R_1 + 14 = 30$，$R_1 = 16\Omega$。

### 第9题

#### 题目

9. 电路如下图所示，其中 $I_1 = $ 多少 A，$I_2 = $ 多少 A。(4分)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-09.webp)

#### 答案与解析

**正确答案：$I_1 = 2\text{A}$，$I_2 = -0.7\text{A}$**

2A 源方向从右节点流向左节点。左节点 KCL：$4 + 2 = U_1/20 + U_1/10$，得 $U_1 = 40\text{V}$，$I_1 = 2\text{A}$。右节点 KCL：$0.6 = U_2/12 + U_2/12 + 2$，得 $U_2 = -8.4\text{V}$，$I_2 = -0.7\text{A}$（负号表示实际方向与图标相反）。

### 第10题

#### 题目

10. 电路如图所示，则 $U_o = $ 多少 V。(4分)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-10.webp)

#### 答案与解析

**正确答案：$50\text{V}$**

设 $1\Omega$ 上端节点电压为 $U_A$，$U_o$ 上端为 $U_o$（$4\Omega$ 上端）。50V 源 $+$ 端接地，$-$ 端经 $8\Omega$ 连 $U_o$ 端。节点 $U_o$：$(U_A-U_o)/2 + 12.5 = U_o/4 + (U_o+50)/8$。节点 $U_A$：$(100-U_A)/1 = (U_A-U_o)/2 + 12.5$。解得 $U_A = 75\text{V}$，$U_o = 50\text{V}$。

### 第11题

#### 题目

11. 电路如下图所示，则回路电流 $I_1 = $ 多少 A，$I_2 = $ 多少 A，2A 电流源两端的电压值为多少 V。(6分)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-11.webp)

#### 答案与解析

**正确答案：$I_1 = 1\text{A}$，$I_2 = 3\text{A}$，$15\text{V}$**

两回路均取顺时针，中支电流（向上）$= I_2 - I_1 = 2\text{A}$。左回路 KVL：$-20 + 2I_1 + U_{2A} + 3I_1 = 0$；右回路 KVL：$1 \times I_2 + 4I_2 - U_{2A} = 0$。解得 $I_1 = 1\text{A}$，$I_2 = 3\text{A}$，$U_{2A} = 15\text{V}$（上正下负）。

### 第12题

#### 题目

12. 电路如下图所示，计算得到 $U_1 = $ 多少 V，$U_2 = $ 多少 V。(4分)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-12.webp)

#### 答案与解析

**正确答案：$U_1 = -4\text{V}$，$U_2 = 5\text{V}$**

$4I_x$ 为受控电流源（方向向左，从 $U_2$ 节点流向 $U_1$ 节点），$I_x = U_1/0.5 = 2U_1$。节点 $U_1$：$20 + 4I_x = U_1/1 + I_x$，即 $20 + 8U_1 = 3U_1$，得 $U_1 = -4\text{V}$，$I_x = -8\text{A}$。节点 $U_2$：$0 = U_2/0.2 + 7 + 4I_x = 5U_2 + 7 - 32$，得 $U_2 = 5\text{V}$。

### 第13题

#### 题目

13. 电路如下图所示，当 $R_1 = 1\Omega$，$U_S = 1\text{V}$ 时，$U_o = $ 多少 V；当 $R_1 = 1\Omega$，$U_S = 10\text{V}$ 时，$U_o = $ 多少 V；当 $R_1 = 10\Omega$，$U_S = 10\text{V}$ 时，$U_o = $ 多少 V。(9分)（不能整除的保留两位有效数字）

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-13.webp)

#### 答案与解析

**正确答案：$0.5\text{V}$，$5\text{V}$，$7.55\text{V}$（原答案第三空作 7.6，系近似差异）**

设中间节点电压为 $U_M$。节点 $M$：$(U_S-U_M)/1 = U_M/1 + (U_M-U_o)/1$，即 $U_S = 3U_M - U_o$。右端节点：$(U_S-U_o)/1 + (U_M-U_o)/1 = U_o/R_1$，即 $U_S + U_M = U_o(2+1/R_1)$。联立得 $4U_S = U_o(5+3/R_1)$。$R_1 = 1\Omega$ 时 $U_o = U_S/2$（$0.5\text{V}$、$5\text{V}$）；$R_1 = 10\Omega$、$U_S = 10\text{V}$ 时 $U_o = 40/5.3 = 7.55\text{V}$。

### 第14题

#### 题目

14. 电路如图所示，利用叠加原理，当2A 电流源单独作用时，$U_o = $ 多少 V；当12V 电压源单独作用时，$U_o = $ 多少 V；当12V 电压源、19V 电压源和2A 电流源共同作用时，$U_o = $ 多少 V。(9分)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-14.webp)

#### 答案与解析

**正确答案：$5\text{V}$，$2\text{V}$，$-0.125\text{V}$**

记左节点为 A、右节点为 B，$U_o = U_A - U_B$，2A 源从 B 流向 A。

(1) 2A 单独（电压源短路）：A 端对地 $6 \parallel 3 = 2\Omega$，B 端对地 $12 \parallel 4 = 3\Omega$。$-U_A/2 + (U_B-U_A)/5 = -2$，$-U_B/3 + (U_A-U_B)/5 = 2$，解得 $U_A = 2\text{V}$、$U_B = -3\text{V}$，$U_o = 5\text{V}$。

(2) 12V 单独（电流源开路、19V 短路）：B 端对地 $3\Omega$。$(12-U_A)/6 = U_A/3 + (U_A-U_B)/5$，$(U_A-U_B)/5 = U_B/3$，解得 $U_A = 3.2\text{V}$、$U_B = 1.2\text{V}$，$U_o = 2\text{V}$。

(3) 19V 单独作用 $U_o = -7.125\text{V}$（A 端对地 $2\Omega$，解得 $U_A = 2.85\text{V}$、$U_B = 9.975\text{V}$）。共同作用 $U_o = 5 + 2 - 7.125 = -0.125\text{V}$。

### 第15题

#### 题目

15. 电路如图所示，负载电阻等于多少时，负载电阻可以获得最大功率？

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-15.webp)

#### 答案与解析

**正确答案：$7\Omega$**

从 $R_L$ 两端看入的等效电阻 $R_{eq} = (6 \parallel 3) + 5 = 7\Omega$。$R_L = R_{eq} = 7\Omega$ 时获最大功率。

### 第16题

#### 题目

16. 两个电流的瞬时值分别为 $i_1 = -4\sin(10t+55^{\circ})\text{A}$，$i_2 = 10\cos(10t-15^{\circ})\text{A}$，请问两个电流的角频率、幅值和相位分别满足下面哪个说法？

A. 角频率均为10Hz，电流 $i_1$ 的振幅值为4A，电流 $i_1$ 超前于电流 $i_2$
B. 角频率均为10rad/s，电流 $i_2$ 的振幅值为7.07A，电流 $i_1$ 滞后于电流 $i_2$
C. 角频率均为10rad/s，电流 $i_2$ 的振幅值为10A，电流 $i_1$ 滞后于电流 $i_2$
D. 角频率均为10rad/s，电流 $i_1$ 的振幅值为4A，电流 $i_1$ 超前于电流 $i_2$

#### 答案与解析

**正确答案：D**

角频率均为 $10\text{rad/s}$。统一写成余弦：$i_1 = -4\sin(10t+55^{\circ}) = 4\cos(10t+145^{\circ})\text{A}$，振幅值 $4\text{A}$、初相 $145^{\circ}$；$i_2$ 初相 $-15^{\circ}$。$145^{\circ} > -15^{\circ}$，故 $i_1$ 超前于 $i_2$。

### 第17题

#### 题目

17. 电路如图所示，负载电阻 $R_L$ 等于多少 $\Omega$ 时，负载电阻 $R_L$ 可以获得最大功率？

A. 5
B. 3
C. 7
D. 9

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-16.webp)

#### 答案与解析

**正确答案：C**

从 $R_L$ 两端看入的等效电阻 $R_{eq} = (6 \parallel 3) + 5 = 7\Omega$。$R_L = 7\Omega$ 时获最大功率，对应选项 C。

### 第18题

#### 题目

18. 电压表读数如图所示，那么电容电压有效值和端口电流有效值分别为多少？

A. 10V，1A
B. 20V，2A
C. 30V，3A
D. 40V，4A

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-17.webp)

#### 答案与解析

**正确答案：C**

电阻电压 $U_R = 40\text{V}$（表 V1），端口电压 $U = 50\text{V}$（表 V2）。R—C 串联，$U_C = \sqrt{U^2-U_R^2} = \sqrt{50^2-40^2} = 30\text{V}$。端口电流 $I = U_C/10 = 3\text{A}$。对应选项 C。

### 第19题

#### 题目

19. 如果某电容上的电荷量变为原来的两倍，那么其储存的能量将如何变化？

A. 保持不变
B. 变为原来的一半
C. 变为原来的两倍
D. 变为原来的四倍

#### 答案与解析

**正确答案：D**

电容储能 $W = q^2/(2C)$，与电荷量的平方成正比。电荷量变为两倍时储能变为四倍。

## 题组二：主观题（共计40分）

### 第20题

#### 题目

Z1. 电路如下图所示，若参考点④的电位为零，利用节点法列方程，计算节点①、节点②和节点③的电位。(10分)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-18.webp)

#### 答案与解析

**正确答案：$U_{n1} = 132/7 = 18.86\text{V}$，$U_{n2} = 44/7 = 6.29\text{V}$，$U_{n3} = 13\text{V}$**

③ 经 13V 源接地（$+$ 在上），$U_{n3} = 13\text{V}$。$U_o$ 为 $0.25\Omega$ 电压，$U_o = U_{n2}$。①—② 间受控源 $2U_o$（$+$ 在 ① 侧），补充方程 $U_{n1} - U_{n2} = 2U_o = 2U_{n2}$，即 $U_{n1} = 3U_{n2}$。

对 ①② 超节点列 KCL：$2 = U_{n1}/1 + U_{n2}/0.25 + (U_{n1}-U_{n3})/0.5 + (U_{n2}-U_{n3})/0.125$，即 $3U_{n1} + 12U_{n2} = 132$。解得 $U_{n2} = 44/7 = 6.29\text{V}$，$U_{n1} = 132/7 = 18.86\text{V}$。

### 第21题

#### 题目

Z2. 利用戴维南定理，计算当电阻 $R = 4\Omega$ 时的电流 $I$。如果电阻 $R$ 的值可调，那么当 $R$ 为何值时，电阻 $R$ 可以获得最大功率，最大功率为多少？

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-19.webp)

#### 答案与解析

**正确答案：$R = 4\Omega$ 时 $I = -0.9375\text{A}$（负号表示实际方向与图标相反）；$R = 12\Omega$ 时获最大功率，$P_{\max} = 4.6875\text{W}$**

求 ab 左侧戴维南等效（以 b 为参考）。记底部左节点为 x。KCL（a）：18V 源电流（流出 a）$+$ 中支电流 $+ 2\text{A} = 0$；KCL（x）：左、中两 $12\Omega$ 电流流入，$x/6$ 流出。结合 $U_a - U_L = 18$（18V 源 $+$ 在 a 侧），解得 $U_a - U_x = -3$、$U_a - 9 = 2U_x$，故开路电压 $U_{oc} = U_a = -15\text{V}$。

源置零：$R_{eq} = (12 \parallel 12) + 6 = 12\Omega$。$R = 4\Omega$ 时 $I = U_{oc}/(R_{eq}+R) = -15/16 = -0.9375\text{A}$。$R = R_{eq} = 12\Omega$ 时获最大功率 $P_{\max} = U_{oc}^2/(4R_{eq}) = 225/48 = 4.6875\text{W}$。

### 第22题

#### 题目

Z3. 图(a)中 $N_a$ 为线性含独立源电阻网络，测得 $U_2 = 10\text{V}$，如果将 ab 端短路，如图(b)所示，测得电流 $I = 1\text{mA}$，那么请给出 $N_a$ 的戴维南等效电路。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-20.webp)

#### 答案与解析

**正确答案：$N_a$ 等效为 10V 电压源（正端在 b 侧）与 $-0.526\text{k}\Omega$ 电阻串联；若取 a 为正端，等效为 $-10\text{V}$ 串 $-0.526\text{k}\Omega$**

左侧电路戴维南等效为 10V 源串 $0.5\text{k}\Omega$。图(a)：$10 - 0.5J = U_2 = 10$，流入 $N_a$ 的电流 $J = 0$，故 $N_a$ 开路电压 $|U_{es}| = 10\text{V}$。

图(b)：ab 短路，左侧经上 $1\text{k}\Omega$ 向 a 点注入 $20\text{mA}$；短路电流 $I = 1\text{mA}$ 从 a 到 b，故流入 $N_a$ a 端的电流为 $19\text{mA}$，端口电压为 0。若 $N_a$ 等效源正端在 b 侧：$U_2 = -U_{es} + R_{eq}J_{Na}$，$0 = -10 + R_{eq} \times 19\text{mA}$，得 $R_{eq} = -0.526\text{k}\Omega$（负电阻，含源网络允许）。

### 第23题

#### 题目

Z4. 电路如图所示，正弦电压源的角频率为1000rad/s，已知 $\dot{U}_S = 50 \angle 0^{\circ}\text{V}$。(1) 求电流 $\dot{I}_L$、电压 $\dot{U}_3$，并在相量图中画出电流 $\dot{I}_L$、电压 $\dot{U}_3$；(2) 求电压 $\dot{U}_{ab}$ 和电流 $\dot{I}$，并在相量图中画出这两个电流和电压。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2021-21.webp)

#### 答案与解析

**正确答案：$\dot{I}_L = 2.5\sqrt{2} \angle {-45^{\circ}}\text{A}$，$\dot{U}_3 = 12.5\sqrt{2} \angle {-45^{\circ}}\text{V}$，$\dot{I} = 4.30 \angle {-35.54^{\circ}}\text{A}$，$\dot{U}_1 = 20 \angle 0^{\circ}\text{V}$，$\dot{U}_{ab} = 14.58 \angle 59.04^{\circ}\text{V}$**

$\omega L = 1000 \times 0.01 = 10\Omega$。

(1) 上支阻抗 $5 + 5 + j10\Omega$，$\dot{I}_L = 50/(10+j10) = 2.5 - j2.5 = 2.5\sqrt{2} \angle {-45^{\circ}}\text{A}$。$\dot{U}_3$ 为左 $5\Omega$ 电压（$+$ 在左），$\dot{U}_3 = 5\dot{I}_L = 12.5\sqrt{2} \angle {-45^{\circ}}\text{V}$。相量图：以 $\dot{U}_S$ 为水平参考，$\dot{I}_L$、$\dot{U}_3$ 均滞后 $45^{\circ}$。

(2) 下支电流 $50/(20+30) = 1\text{A}$，$\dot{U}_1 = 20 \times 1 = 20 \angle 0^{\circ}\text{V}$。总电流 $\dot{I} = \dot{I}_L + 1 = 3.5 - j2.5 = 4.30 \angle {-35.54^{\circ}}\text{A}$（原答案角度未标负号，按计算应为 $-35.54^{\circ}$）。$\dot{U}_{ab} = \dot{U}_1 - \dot{U}_3 = 20 - (12.5-j12.5) = 7.5 + j12.5 = 14.58 \angle 59.04^{\circ}\text{V}$。相量图：$\dot{I}$ 滞后 $\dot{U}_S$ 约 $35.5^{\circ}$，$\dot{U}_{ab}$ 超前约 $59^{\circ}$。
