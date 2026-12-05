# midterm-2018-en

> 来源：`2018电路期中english.doc`（共6页，11题；2018年5月2日电路理论A1（双语）期中考试，闭卷，满分100分；原卷无答案，本卷答案均为独立求解；原第6题因欠定弃题）

## 题组一：I. Solve the following problems (56 points)

### 第1题

#### 题目

1. Find the equivalent resistance seen from a and b. (7 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2018-en-01.webp)

#### 答案与解析

**正确答案：$R_{ab} = \frac{280}{9}\Omega \approx 31.1\Omega$**

左侧竖直导线把 $12\Omega$ 与 $60\Omega$ 的两端分别短接在一起，故 $12\Omega$ 与 $60\Omega$ 并联，等效为 $12 \parallel 60 = 10\Omega$。

记 $20\Omega$ 左端为 M、中部节点为 N、底部中间节点为 P、左右两端公共点为 O。N—P 之间有三条并联支路：$25\Omega$ 直连支路；$N \to O \to P$ 的 $30 + 10 = 40\Omega$ 支路；$N \to M \to O \to P$ 的 $20 + 10 + 10 = 40\Omega$ 支路。故 $R_{NP} = 25 \parallel 40 \parallel 40 = 25 \parallel 20 = 100/9\Omega$。

a—b 之间再串上 $5\Omega$ 和 $15\Omega$：$R_{ab} = 5 + 100/9 + 15 = 280/9\Omega \approx 31.1\Omega$。

### 第2题

#### 题目

2. Find the simplest circuit for the two-port network below. (7 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2018-en-02.webp)

#### 答案与解析

**正确答案：戴维南等效为 $26\text{V}$ 电压源（$+$ 端在 a 侧）与 $10\Omega$ 电阻的串联**

记中间横线节点为 M。M—b 之间 $1\Omega$ 电阻、下方 $2\text{A}$ 源都与 $6\text{V}$ 理想电压源并联，故 $V_M = 6\text{V}$（M 为 $+$ 端）恒成立。

a—b 开路时：a 端无电流，上方 $2\text{A}$ 源（M 流向 a）只能经 $10\Omega$ 电阻返回 M，即 $10\Omega$ 上有 $2\text{A}$ 电流（a 流向 M），压降 $20\text{V}$（a 端高）。开路电压 $U_{oc} = 20 + 6 = 26\text{V}$（a 为 $+$ 端）。

独立源置零（$6\text{V}$ 短路、电流源开路）后从 a—b 看入只有 $10\Omega$ 电阻，故等效电阻为 $10\Omega$。最简电路即 $26\text{V}$ 源串 $10\Omega$。

### 第3题

#### 题目

3. Determine the current $I$ using mesh current approach. (7 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2018-en-03.webp)

#### 答案与解析

**正确答案：$I = 2\text{A}$**

划分三个顺时针网孔：左孔（含 $5\text{A}$ 源，电流 $I_1$）、中上孔（$5\Omega$、$6\Omega$、$4\text{V}$，电流 $I_2$）、右孔（$6\Omega$、$8\Omega$、受控源 $5I$，电流 $I_3$）。待求 $I$ 即右孔底边电流（方向向左），故 $I = I_3$。注意 $6\Omega$ 上中上孔与右孔电流同向（都从左上节点流向右上节点）。

左孔电流由电流源确定：$I_1 = -5\text{A}$（$5\text{A}$ 源向上，与顺时针方向相反）。

中上孔：$5(I_2 - I_1) + 6(I_2 + I_3) - 4 = 0$。

右孔：$6(I_3 + I_2) + 8I_3 - 5I = 0$（经过受控源时从 $-$ 端走到 $+$ 端），其中 $I = I_3$。

代入 $I_1 = -5$ 得方程组 $11I_2 + 6I_3 = -21$、$6I_2 + 9I_3 = 0$，解得 $I_3 = 2\text{A}$，故 $I = 2\text{A}$。

### 第4题

#### 题目

4. Write node-voltage equations for the circuit below. (7 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2018-en-04.webp)

#### 答案与解析

**正确答案：节点 ③ 电压被 $U_{S2}$ 锁定（$V_3 = U_{S2}$）；节点 ① 与 $10\Omega$ 左端构成超节点，方程为 $(\frac{1}{2}+\frac{1}{5})V_1 - \frac{1}{5}V_2 + \frac{V_1 + U_{S1} - U_{S2}}{10} = 0.5I$、$-\frac{1}{5}V_1 + (\frac{1}{5}+\frac{1}{2})V_2 = \frac{U_{S2}}{2} - I_S$，辅助方程 $I = (V_2 - U_{S2})/2$**

$U_{S2}$（$+$ 端朝上）直接接在节点 ③ 与参考点之间，故 $V_3 = U_{S2}$，③ 不是独立节点。$2\Omega$ 电阻电流 $I$（② 流向 ③）$= (V_2 - U_{S2})/2$。

$U_{S1}$ 接在节点 ① 与 $10\Omega$ 左端（记为节点 ④）之间，$V_4 - V_1 = U_{S1}$，①④构成超节点。超节点电流方程：① 经 $5\Omega$、$2\Omega$ 流出，④ 经 $10\Omega$ 流向 ③，$0.5I$ 受控源流入 ①，即 $(V_1-V_2)/5 + V_1/2 + (V_4 - U_{S2})/10 = 0.5I$，将 $V_4 = V_1 + U_{S1}$ 代入整理即得第一式。

节点 ②：$(V_2-V_1)/5 + (V_2-U_{S2})/2 + I_S = 0$，整理即得第二式。联立辅助方程 $I = (V_2-U_{S2})/2$ 即可求解。

### 第5题

#### 题目

5. Find the Thevenin equivalent circuit for the circuit below, given that $u_S(t) = 10\sqrt{2}\cos 3t\text{ V}$. (7 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2018-en-05.webp)

#### 答案与解析

**正确答案：原卷电容未标值，记为 $C$。有效值相量域：开路电压 $\dot{U}_{oc} = \dfrac{10}{1+j3C}\text{V}$，等效阻抗 $Z_{eq} = j3 + \dfrac{1}{1+j3C}\Omega$；时域 $u_{oc}(t) = \dfrac{10\sqrt{2}}{\sqrt{1+9C^2}}\cos(3t - \arctan 3C)\text{V}$**

角频率 $\omega = 3\text{rad/s}$，$1\text{H}$ 电感阻抗为 $j3\Omega$，电容阻抗为 $1/(j3C)$，电源有效值相量 $\dot{U}_S = 10 \angle 0^{\circ}\text{V}$。

a—b 开路时电感支路无电流，中间节点 M 对 b 的电压由电容与（$1\Omega$ $+$ 电源）支路分压决定：$(V_M - 10)/1 + V_M/(1/j3C) = 0$，解得 $\dot{U}_{oc} = V_M = 10/(1+j3C)\text{V}$，模为 $10/\sqrt{1+9C^2}$，相角为 $-\arctan 3C$，对应时域表达式如上。

电源短路后从 a—b 看入：$j3\Omega$ 与（电容 $||$ $1\Omega$）串联，即 $Z_{eq} = j3 + [1 \parallel 1/(j3C)] = j3 + 1/(1+j3C)\Omega$。

### 第6题

#### 题目

7. The rated voltage and power of the precision instruments 1 and 2 is 9V/45mW and 24V/480mW, respectively. A 24V voltage source and some resistors are available. Design a circuit to supply power to both instruments, and give the resistance value of the selected resistors. (7 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2018-en-06.webp)

#### 答案与解析

**正确答案：将仪器 2 直接并在 $24\text{V}$ 电源上；仪器 1 串一只 $3\text{k}\Omega$ 电阻后再并到电源上；总电流 $25\text{mA}$，$60\text{mA}$ 保险丝安全**

仪器 1 额定电流 $45/9 = 5\text{mA}$，等效电阻 $9/0.005 = 1.8\text{k}\Omega$；仪器 2 额定电流 $480/24 = 20\text{mA}$，电源电压恰为其额定电压，可直接并联供电。

仪器 1 需把 $24\text{V}$ 降到 $9\text{V}$：串联电阻分担 $15\text{V}$、流过 $5\text{mA}$，阻值为 $15/0.005 = 3\text{k}\Omega$。支路总电阻 $4.8\text{k}\Omega$，电流 $24/4800 = 5\text{mA}$，仪器分得 $9\text{V}$，恰为额定值。该电阻功耗 $75\text{mW}$，选用 $1/8\text{W}$ 以上规格。

电源总电流 $5 + 20 = 25\text{mA}$，小于保险丝额定 $60\text{mA}$，电路安全。

### 第7题

#### 题目

8. $N_A$ and $N_B$ are linear active networks, determine the voltage $U$. (7 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2018-en-07.webp)

#### 答案与解析

**正确答案：$U = 2\text{V}$**

$U$ 是 $3\Omega$ 电阻电压，$+$ 端记为 X，$-$ 端电压被 $6\text{V}$ 源固定为 $6\text{V}$。$N_B$ 只通过 $4\Omega$ 连到 $6\text{V}$ 固定节点，不影响 $U$；$N_A$ 接在 $2\text{A}$ 源左端，而 $2\text{A}$ 源是串联支路，流入 X 的电流恒为 $2\text{A}$，与 $N_A$ 无关。故 $N_A$、$N_B$ 均为干扰信息。

对 X 点列电流方程：流入 $2\text{A}$，经 $6\Omega$ 流出 $V_X/6$，经 $3\Omega$ 流出 $(V_X-6)/3$，即 $2 = V_X/6 + (V_X-6)/3$，解得 $V_X = 8\text{V}$。于是 $U = V_X - 6 = 2\text{V}$。

## 题组二：II. Superposition theorem (10 points)

### 第8题

#### 题目

II. Using superposition theorem to find the voltage $U$ and current $I$. (10 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2018-en-08.webp)

#### 答案与解析

**正确答案：$U = 1.5\text{V}$，$I = 1.25\text{A}$**

左、中上节点由导线连通，记电压为 $U$（即中部 $0.5\Omega$ 电压，$+$ 端朝上）；记右上节点为 C。按叠加定理把 $4\text{V}$ 源与 $2\text{A}$ 源单独作用（受控源 $0.5U$ 保留在每次计算中），两组分量相加即得全响应；直接列方程为：上节点 $(U-4)/0.5 + U/0.5 + 2 = 0$，解得 $U = 1.5\text{V}$。

右上节点 C：流入 $2\text{A}$，经受控源流出 $0.5U = 0.75\text{A}$，经 $0.25\Omega$ 流出 $I$，即 $2 = 0.75 + I$，得 $I = 1.25\text{A}$（此时 $V_C = 0.3125\text{V}$）。按叠加法分步计算（$4\text{V}$ 单独作用得 $U' = -0.5\text{V}$、$I' = 0.25\text{A}$；$2\text{A}$ 单独作用得 $U'' = 2\text{V}$、$I'' = 1\text{A}$）相加结果一致。

## 题组三：III. Maximum power transfer (12 points)

### 第9题

#### 题目

III. For the circuit below, find the value of $R_L$ for maximum power to $R_L$, and determine the maximum power. (12 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2018-en-09.webp)

#### 答案与解析

**正确答案：$R_L = 5\Omega$ 时功率最大，最大功率为 $1036.8\text{W}$**

$R_L$ 接在节点 M（$1\Omega$、$4\Omega$、$3\Omega$ 交点）与节点 P（右端）之间，记 $3\Omega$、$4I_1$ 源、$2\Omega$ 交点为 N，$I_1$ 为 $4\Omega$ 电流（向下）。

$M-P$ 开路时 $2\Omega$ 无电流，$V_P = V_N$。N 点：$(V_M - V_N)/3 + 4I_1 = 0$，其中 $I_1 = V_M/4$，得 $V_N = 4V_M$。M 点：$(12-V_M)/1 = V_M/4 + (V_M - V_N)/3 = -3V_M/4$，解得 $V_M = 48\text{V}$，$V_N = 192\text{V}$，开路电压 $U_{oc} = V_M - V_P = -144\text{V}$。

$M-P$ 短路（设同为 $V$）时：N 点 $(V-V_N)/3 + V = (V_N - V)/2$，得 $V_N = 2.2V$；M 点 $12 - V = V/4 + (V - V_N)(1/3 + 1/2)$，解得 $V = 48\text{V}$，短路电流（M 流向 P）$I_{sc} = -28.8\text{A}$。等效电阻 $R_{eq} = U_{oc}/I_{sc} = 5\Omega$（外加电源法验算一致）。

故 $R_L = 5\Omega$ 时获最大功率 $P_{\max} = U_{oc}^2/(4R_{eq}) = 144^2/20 = 1036.8\text{W}$。

## 题组四：IV. Active two-terminal network (12 points)

### 第10题

#### 题目

IV. A resistor $R$ is connected to the active two-terminal network $N$. If $R = R_1$, then $U = 5\text{V}$, $I = 0.1\text{A}$. If $R = R_2$, then $U = 4\text{V}$, $I = 0.2\text{A}$. Find the voltage $U$ in the circuit containing $N$ shown in figure (b). (12 points)

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2018-en-10.webp)

#### 答案与解析

**正确答案：$U = 15\text{V}$**

图 (a) 中电流 $I$ 定义为流入 $N$ 上端。设 $N$ 的戴维南等效为开路电压 $U_{oc}$（上 $+$）与内阻 $R_{eq}$，则 $U = U_{oc} + R_{eq}I$。代入两次测量：$5 = U_{oc} + 0.1R_{eq}$，$4 = U_{oc} + 0.2R_{eq}$，解得 $R_{eq} = -10\Omega$（有源网络可呈负电阻），$U_{oc} = 6\text{V}$。

图 (b) 中记 $10\Omega$、受控源、$20\Omega$ 交点为 X。$I_1$（经 $20\Omega$ 向左）$= (12 - V_X)/20$。X 点电流方程：$I_1 = 4I_1 + I$（$4I_1$ 向下流出，$I$ 经 $10\Omega$ 流向 $N$），得 $I = -3I_1$。又有 $V_X = U + 10I = 6 - 10I + 10I = 6\text{V}$，故 $I_1 = (12-6)/20 = 0.3\text{A}$，$I = -0.9\text{A}$，$U = 6 - 10 \times (-0.9) = 15\text{V}$。

## 题组五：V. Draw circuit from equations (10 points)

### 第11题

#### 题目

V. The following is the node voltage equations of a circuit, draw the circuit diagram. (10 points)

$$\begin{bmatrix} \frac{1}{R_1}+G_2+G_6 & -G_2 & -G_6 \\ -G_2 & G_2+G_3+G_4 & -G_3 \\ g-G_6 & -G_3 & G_3+G_6+\frac{1}{R_5} \end{bmatrix} \begin{bmatrix} U_1 \\ U_2 \\ U_3 \end{bmatrix} = \begin{bmatrix} I_S \\ 0 \\ 0 \end{bmatrix}$$

#### 答案与解析

**正确答案：三节点电路——节点 1 经 $R_1$ 接地、经 $G_2$ 连节点 2、经 $G_6$ 连节点 3，电流源 $I_S$ 注入节点 1；节点 2 经 $G_3$ 连节点 3、经 $G_4$ 接地；节点 3 经 $R_5$ 接地，另有从节点 3 流向参考点的压控电流源 $gU_1$**

由自导系数读出各节点所连支路：节点 1 连 $R_1$（接地）、$G_2$（连节点 2）、$G_6$（连节点 3）；节点 2 连 $G_3$（连节点 3）、$G_4$（接地）；节点 3 连 $R_5$（接地）。互导 $-G_2$、$-G_3$、$-G_6$ 与上述连接一致。

第三行第一列系数为 $g - G_6$ 而非 $-G_6$，多出的 $+g$ 对应一个与 $U_1$ 成正比、从节点 3 流出到参考点的压控电流源 $gU_1$。右端列向量说明只有节点 1 有独立电流源 $I_S$ 注入，节点 2、3 无独立源。按以上连接画出电路即得满分答案。
