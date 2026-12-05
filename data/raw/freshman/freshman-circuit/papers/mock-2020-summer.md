# mock-2020-summer

> 来源：`exam/（8月4日）电信学部2019-2020学年春季学期模拟考试-电路.pdf`（共 3 页，11 题；原卷一.6因条件不足弃题）

## 题组一：2019-2020学年春季学期期末模拟测试（2020年7月29日）

### 第1题

#### 题目

一、1．求电流 $I$。（6 分）

[原卷附图：3A电流源串4Ω接顶部母线，中部3Ω串6Ω支路，右侧2Ω、3Ω、4Ω桥式网络，I为右竖线电流向上]
![原卷附图](./banks/freshman/img/freshman-circuit/mock-2020-summer-01.webp)

#### 答案与解析

**正确答案：$I=-1.8\mathrm{A}$（参考方向向上，实际向下1.8A）**

设顶部母线电压为 $V_T$，a、b 点电压为 $V_a$、$V_b$。列节点方程：$3=(V_T-V_a)/3+(V_T-V_b)/2$，$(V_T-V_a)/3=V_a/6+(V_a-V_b)/3$，$(V_T-V_b)/2+(V_a-V_b)/3=V_b/4$，解得 $V_T=10.8\mathrm{V}$、$V_a=V_b=7.2\mathrm{V}$。$2\mathrm{\Omega}$ 电流 $(10.8-7.2)/2=1.8\mathrm{A}$ 自上而下流过右竖线，与 $I$ 参考方向相反，故 $I=-1.8\mathrm{A}$。

### 第2题

#### 题目

2．求电流 $\dot I_1$ 和 $\dot I_2$。（8 分）

[原卷附图：28V源串4Ω接理想变压器原边，变比2:1，副边串2Ω接j4Ω耦合线圈，右侧j4Ω线圈串4Ω负载，互感j2Ω]
![原卷附图](./banks/freshman/img/freshman-circuit/mock-2020-summer-02.webp)

#### 答案与解析

**正确答案：$\dot I_1=(-1+j)\mathrm{A}=1.414\angle135^\circ\mathrm{A}$，$\dot I_2=(2-j2)\mathrm{A}=2.828\angle-45^\circ\mathrm{A}$**

理想变压器两绕组电流流入同名端满足 $\dot I_2=-2\dot I_1$。右回路耦合方程给出副边回路等效阻抗，副边电压 $\dot U_2=\dot I_2(2.5+j3.5)$，原边 $\dot U_1=2\dot U_2$。原边回路方程 $\dot U_1=4\dot I_1+28$，联立解得 $\dot I_1(-14-j14)=28$，即 $\dot I_1=(-1+j)\mathrm{A}$，$\dot I_2=(2-j2)\mathrm{A}$。校验功率：电源发出 $28\mathrm{W}$，各电阻吸收 $8+16+4=28\mathrm{W}$，平衡。

### 第3题

#### 题目

3．在如图所示电路中，已知 $X_L=200\mathrm{\Omega}$，$X_C=100\mathrm{\Omega}$，三个电压表读数均为 100V，求阻抗 Z。（6 分）

[原卷附图：交流电源串jXL电感，V1测电感电压，右侧-jXC电容与Z及V2电压表并联，V测总电压]
![原卷附图](./banks/freshman/img/freshman-circuit/mock-2020-summer-03.webp)

#### 答案与解析

**正确答案：$Z=(57.74+j100)\mathrm{\Omega}$（取无源解）**

$V_1=100\mathrm{V}$ 跨在 $j200\mathrm{\Omega}$ 上，总电流 $I=0.5\mathrm{A}$。取电流为参考相量，电感电压 $j100\mathrm{V}$，并联部分电压 $\dot U_2$ 满足 $|\dot U_2|=100$ 且 $|j100+\dot U_2|=100$，得 $\dot U_2=100\angle-30^\circ\mathrm{V}$（无源解）。电容电流 $\dot I_C=\dot U_2/(-j100)=0.5+j0.866\mathrm{A}$，$Z$ 支路电流 $\dot I_Z=0.5-\dot I_C=-j0.866\mathrm{A}$，故 $Z=\dot U_2/\dot I_Z=(57.74+j100)\mathrm{\Omega}$（另一数学解实部为负，舍去）。

### 第4题

#### 题目

4．对称三相电路，三相负载作星形连接，各相负载阻抗 $Z=3+j4\mathrm{\Omega}$，设对称三相电源的线电压 $u_{AB}=380\sqrt{2}\cos(314t+60^\circ)\mathrm{V}$，试求各相负载电流的瞬时表达式。（8 分）

#### 答案与解析

**正确答案：$i_A=43.88\sqrt{2}\cos(314t-23.13^\circ)\mathrm{A}$，$i_B=43.88\sqrt{2}\cos(314t-143.13^\circ)\mathrm{A}$，$i_C=43.88\sqrt{2}\cos(314t+96.87^\circ)\mathrm{A}$（按正序）**

题面未注明相序，按正序求解。A 相电压 $\dot U_{AN}=380\angle60^\circ/(\sqrt{3}\angle30^\circ)=219.39\angle30^\circ\mathrm{V}$，$Z=5\angle53.13^\circ\mathrm{\Omega}$，$\dot I_A=43.88\angle-23.13^\circ\mathrm{A}$；B、C 相依次滞后 $120^\circ$，写成瞬时表达式即得答案。

### 第5题

#### 题目

5．求图示双口网络的 H 参数矩阵。（6 分）

[原卷附图：双口网络，输入端并R1电阻，经串联电阻R接输出端，输出端并gmU1受控电流源]
![原卷附图](./banks/freshman/img/freshman-circuit/mock-2020-summer-04.webp)

#### 答案与解析

**正确答案：$H=\begin{bmatrix}R_1R/(R_1+R) & R_1/(R_1+R) \\\ (g_mR-1)R_1/(R_1+R) & (1+g_mR_1)/(R_1+R)\end{bmatrix}$**

入口列方程 $\dot I_1=\dot U_1/R_1+(\dot U_1-\dot U_2)/R$，得 $\dot U_1=[R_1R/(R_1+R)]\dot I_1+[R_1/(R_1+R)]\dot U_2$，即 $h_{11}$、$h_{12}$。出口列方程 $\dot I_2=g_m\dot U_1-(\dot U_1-\dot U_2)/R$，代入 $\dot U_1$ 表达式得 $h_{21}=(g_mR-1)R_1/(R_1+R)$、$h_{22}=(1+g_mR_1)/(R_1+R)$。

### 第6题

#### 题目

7．正弦稳态电路如下图所示，求电压 U0。（8 分）

[原卷附图：100V源串3Ω接j4Ω线圈，中部j10Ω线圈接地，右侧j100Ω线圈串10Ω开路输出Uo，三个互感分别为j5、j10、j15]
![原卷附图](./banks/freshman/img/freshman-circuit/mock-2020-summer-05.webp)

#### 答案与解析

**正确答案：$\dot U_o=200\angle36.87^\circ\mathrm{V}$（有效值相量，即 $(160+j120)\mathrm{V}$）**

输出开路，右支路电流为零。设左回路电流为 $\dot I_1$（顺时针）：$j4$ 支路压降（自感 $j4$ 减去与 $j10$ 的互感 $j5$）为 $-j\dot I_1$，$j10$ 支路压降为 $j5\dot I_1$，回路方程 $100=(3+j4)\dot I_1$ 得 $\dot I_1=12-j16\mathrm{A}$。$\dot U_o$ 等于中点电压 $j5\dot I_1$ 加上 $j100$ 上感应电压 $(j15-j10)\dot I_1$，即 $\dot U_o=j10\dot I_1=160+j120=200\angle36.87^\circ\mathrm{V}$。

### 第7题

#### 题目

8．电路如图所示，用图中所示节点列写节点电压方程，并求独立电流源发出的功率。（8 分）

[原卷附图：5V源串1Ω接节点①，节点①经1Ω接地、经1Ω接节点②，节点②接1Ω串2I受控源支路与1Ω串6A源支路，节点③接地]
![原卷附图](./banks/freshman/img/freshman-circuit/mock-2020-summer-06.webp)

#### 答案与解析

**正确答案：节点方程 $3U_1-U_2=5$、$-3U_1+2U_2=-4$（其中 $I=U_1-5$），$U_1=2\mathrm{V}$、$U_2=1\mathrm{V}$；6A独立电流源发出功率 $-30\mathrm{W}$（实际吸收30W）**

$1\mathrm{\Omega}$ 支路电流 $I=(U_1-5)/1$。节点①：$I+U_1+(U_1-U_2)=0$，即 $3U_1-U_2=5$；节点②：$(U_2-U_1)+(U_2-2I)-6=0$，代入 $I$ 得 $-3U_1+2U_2=-4$。解得 $U_1=2\mathrm{V}$、$U_2=1\mathrm{V}$。6A 源上端电压为 $U_2-6=-5\mathrm{V}$，电流由 0V 端流向 $-5\mathrm{V}$ 端，吸收 $30\mathrm{W}$，即发出 $-30\mathrm{W}$。

### 第8题

#### 题目

二、求下图所示电路中 4V 电压源的功率。（10 分）

[原卷附图：顶部4Ω、16Ω、10Ω与50I受控源，中部2A源与1.5U1受控源，底部2Ω与4V源，I为16Ω电流向上]
![原卷附图](./banks/freshman/img/freshman-circuit/mock-2020-summer-07.webp)

#### 答案与解析

**正确答案：4V电压源发出4W**

设 $16\mathrm{\Omega}$ 电流 $I$（向上）、$2\mathrm{\Omega}$ 电压 $U_1$（右正）。中节点方程 $I+2=1.5U_1$；沿底部与右支路串联关系 $U_1=(50I-4)/23$。联立解得 $I=1\mathrm{A}$、$U_1=2\mathrm{V}$。流过 4V 源的电流为 $1\mathrm{A}$（由负极流向正极），故 4V 源发出功率 $4\times1=4\mathrm{W}$。

### 第9题

#### 题目

三、如图所示电路，$e_1=100\mathrm{V}$，$e_2=60\sqrt{2}\sin3\omega_1t\mathrm{V}$，$\omega_1L_1=\omega_1L_2=\omega_1M=10\mathrm{\Omega}$，$R=10\mathrm{\Omega}$，$1/(\omega_1C)=18\mathrm{\Omega}$，$\omega_1L_3=2\mathrm{\Omega}$。求电流 $i_{L3}$ 及电路中的平均功率。（11 分）

[原卷附图：左侧L3与C并联接顶部节点，节点经e1源、R、L2接地，右侧L1与e2源成回路并与L2耦合，同名端均在上端]
![原卷附图](./banks/freshman/img/freshman-circuit/mock-2020-summer-08.webp)

#### 答案与解析

**正确答案：$i_{L3}(t)=10-10\sqrt{2}\cos3\omega_1t\mathrm{A}$；电路总平均功率 $1000\mathrm{W}$**

直流作用（$e_2$ 短路）：电感短路、电容开路，顶部节点被 $L_3$ 钳位在零电位，$R$ 支路电流 $10\mathrm{A}$，$i_{L3,dc}=10\mathrm{A}$，$R$ 消耗 $1000\mathrm{W}$。三次谐波作用（$e_1$ 短路）：$C$ 与 $L_3$ 阻抗分别为 $-j6$ 与 $j6\mathrm{\Omega}$ 并联谐振，$R$ 支路电流为零，右回路 $j30I_S=E_2$ 得顶部节点电压 $60\mathrm{V}$（正弦有效值相量），$i_{L3,3}=-j10\mathrm{A}$ 即 $-10\sqrt{2}\cos3\omega_1t\mathrm{A}$，该频率下电阻无电流。叠加得 $i_{L3}$，总平均功率 $1000\mathrm{W}$。

### 第10题

#### 题目

四、求下图所示双口网络的传输参数 T 矩阵。（11 分）

[原卷附图：输入端串10Ω接理想变压器1:2，变压器公共端经10Ω接地，副边再级联4S回转器接输出端]
![原卷附图](./banks/freshman/img/freshman-circuit/mock-2020-summer-09.webp)

#### 答案与解析

**正确答案：$T=\begin{bmatrix}100 & 0.125 \\\\ 8 & 0\end{bmatrix}$（A无量纲，B单位Ω，C单位S，D无量纲）**

> ⚠ 待核对：回转器箭头方向对应的符号按国内常用教材约定（$u_1=-ri_2$、$u_2=ri_1$）取值；若约定相反则 T 矩阵整体差一个负号。

三级级联相乘。串联 $10\mathrm{\Omega}$：$T_A=[[1,10],[0,1]]$。变压器级（变比 1:2，公共端经 $10\mathrm{\Omega}$ 接地）：$U_1=0.5U_2+5(-I_2)$、$I_1=2(-I_2)$，即 $T_B=[[0.5,5],[0,2]]$。回转器（$G=4\mathrm{S}$）：$U_1=(-I_2)/4$、$I_1=4U_2$，即 $T_C=[[0,0.25],[4,0]]$。总矩阵 $T=T_AT_BT_C=[[100,0.125],[8,0]]$。

### 第11题

#### 题目

五、一电路的节点电压方程组可以用下列矩阵方程表示，请画出该电路的电路图。（10 分）

$$\begin{bmatrix}\dfrac{1}{R_1}+G_2 & -G_2 & 0 \\\ -G_2 & G_2+G_3+G_4 & -G_3 \\\ 0 & g-G_3 & G_3+\dfrac{1}{R_5}\end{bmatrix}\begin{bmatrix}U_1 \\\ U_2 \\\ U_3\end{bmatrix}=\begin{bmatrix}I_S \\\ 0 \\\ 0\end{bmatrix}$$

#### 答案与解析

**正确答案：3个独立节点加参考点。节点1经R1接地、经电导G2连节点2，电流源Is注入节点1；节点2经电导G3连节点3、经电导G4接地；节点3经R5接地；另有从节点3流向参考点的压控电流源gU2（控制电压为节点2电压）**

由互导 $-G_2$、$-G_3$ 知节点 1—2 间接 $1/G_2$ 电阻、节点 2—3 间接 $1/G_3$ 电阻；自导多出部分对应接地支路 $R_1$、$G_4$、$R_5$；右侧向量第一行为 $I_S$ 即节点 1 有独立电流源注入。第三行第二列非常值 $-G_3$ 而是 $g-G_3$，多出的 $gU_2$ 项只出现在节点 3 方程中，故为从节点 3 流向参考点的压控电流源 $gU_2$。
