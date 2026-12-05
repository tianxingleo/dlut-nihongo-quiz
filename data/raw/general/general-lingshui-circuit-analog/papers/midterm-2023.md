# midterm-2023

> 来源：`2023春-电路理论1期中考试_-_答案.pdf`（共6页，22题；2023年春季电路理论1期中考试，单选20分、填空10分、简答10分、计算60分；原卷含答案，已逐题核对）

## 题组一：单选题（每题2分，共20分）

### 第1题

#### 题目

1. 图1所示电路中，电压源发出的功率为多少？

(A) −0.3W
(B) −0.42W
(C) 0.3W
(D) 0.42W

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-01.webp)

#### 答案与解析

**正确答案：B**

设下线为 0，上线 $1.4\text{V}$，右上节点为 $U_A$。KCL：$(1.4-U_A)/5 = U_A/6 + U_A/3 = U_A/2$，得 $U_A = 0.4\text{V}$。1.4V 源电流 $I_V = (1.4-0.4)/5 - 0.5 = -0.3\text{A}$（0.5A 源向上流入左上节点）。发出功率 $P = 1.4 \times (-0.3) = -0.42\text{W}$（负值表示实际吸收功率）。

### 第2题

#### 题目

2. 图2所示电路中，a、b 端口等效电阻Rab为多少？

(A) 25Ω
(B) 35Ω
(C) 45Ω
(D) 55Ω

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-02.webp)

#### 答案与解析

**正确答案：B**

外加电源法：a 端注入 $I$，$U$ 为 $20\Omega$ 电压。右支电流 $(U-2U)/100 = -U/100$。KCL：$I = U/20 - U/100 = U/25$。$U_{ab} = 10I + U = 1.4U$，故 $R_{ab} = 1.4 \times 25 = 35\Omega$。

### 第3题

#### 题目

3. 图3所示电路中，a、b 端口的短路电流为多少？

(A) 1/5A
(B) 1/4A
(C) 1/3A
(D) 1/2A

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-03.webp)

#### 答案与解析

**正确答案：C**

ab 短路（设 b 为 0，a $= 0$）。2V 源上端 $= 2\text{V}$，$I = (2-0)/6 = 1/3\text{A}$（向右流入 a）。a 节点 KCL：流入 $I + 3I = 4/3\text{A}$，经 1A 源（向左）流出 $1\text{A}$，故短路电流 $I_{sc} = 4/3 - 1 = 1/3\text{A}$。

### 第4题

#### 题目

4. 图4所示电路中，已知IS = 12A，US = 9V。当电流源IS单独作用时，I = 4A；当电流源IS和电压源US共同作用时，电流I值为多少？

(A) 1.5A
(B) 5.5A
(C) 2.5A
(D) −1.5A

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-04.webp)

#### 答案与解析

**正确答案：B**

IS 单独（US 短路）：设中节点 $U_M$，$I = U_M/R = 4$，$U_M(1/2+1/R+1/2) = 12$，得 $R = 2\Omega$、$U_M = 8\text{V}$。US 单独（IS 开路）：$(U_M'-9)/2 + U_M'/2 + U_M'/2 = 0$，得 $U_M' = 3\text{V}$，$I' = 1.5\text{A}$。共同 $I = 4 + 1.5 = 5.5\text{A}$。

### 第5题

#### 题目

5. 图5所示电路中，若使得电流I为0，那么电阻RX应为多少？

(A) 3Ω
(B) 3.5Ω
(C) 4Ω
(D) 4.5Ω

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-05.webp)

#### 答案与解析

**正确答案：A**

$I = 0$ 时右支无电流，顶部线电位 $U_T = 4\text{V}$（4V 源 $+$ 端，$-$ 端经无电流的 $2\Omega$ 接地为 0）。顶部 KCL：$2 = 4/6 + 4/R_X + 0$，得 $R_X = 3\Omega$。

### 第6题

#### 题目

6. 图6所示支路中，支路电流有效值为1A，此支路两端电压有效值为多少？

(A) 1V
(B) $\sqrt{2}$V
(C) $\sqrt{3}$V
(D) 2V

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-06.webp)

#### 答案与解析

**正确答案：B**

支路阻抗 $Z = 1 + j2 - j3 = 1 - j1\Omega$，模 $\sqrt{2}\Omega$。电压有效值 $U = \sqrt{2} \times 1 = \sqrt{2}\text{V}$。

### 第7题

#### 题目

7. 图7所示电路中，总电流的有效值为多少？

(A) 1A
(B) $\sqrt{2}$A
(C) $\sqrt{3}$A
(D) 2A

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-07.webp)

#### 答案与解析

**正确答案：B**

$\dot{U} = 1 \angle 0^{\circ}\text{V}$。三并联支路电流：$1\text{A}$（电阻，同相）、$-j1\text{A}$（电感）、$j2\text{A}$（电容）。总电流 $\dot{I} = 1 - j1 + j2 = 1 + j1\text{A}$，有效值 $\sqrt{2}\text{A}$。

### 第8题

#### 题目

8. 图8所示的正弦电路中，Z = (40+j30)Ω，XC = 10Ω，有效值U2 = 100V，则总电压有效值U为多少？

(A) 113V
(B) 141V
(C) 80V
(D) 89V

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-08.webp)

#### 答案与解析

**正确答案：D**

电流 $I = 100/|Z| = 100/50 = 2\text{A}$。设 $\dot{I} = 2 \angle 0^{\circ}$，$\dot{U}_2 = 2(40+j30) = 80 + j60$，$\dot{U} = \dot{U}_2 - j10 \times 2 = 80 + j40$，有效值 $\sqrt{80^2+40^2} = 89.44 \approx 89\text{V}$。

### 第9题

#### 题目

9. 图9所示的正弦交流电路中，各白炽灯（阻性）亮度相同，当电源电压幅值不变、频率升高时，各灯泡亮度变化是什么？

(A) 灯泡A变亮
(B) 灯泡B变亮
(C) 灯泡C变亮
(D) 都保持不变

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-09.webp)

#### 答案与解析

**正确答案：B**

三条支路并联：R—A 支路电流不变（A 亮度不变）；C—B 支路容抗减小、电流增大（B 变亮）；L—C 支路感抗增大、电流减小（C 变暗）。

### 第10题

#### 题目

10. 图10所示电路中，N仅由电阻组成，当RL = 3Ω时，I = 0.5A，并且电阻RL上获得最大功率。当RL = 5Ω时，电流I变为多少？

(A) 1/8A
(B) 1/4A
(C) 3/8A
(D) 1/2A

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-10.webp)

#### 答案与解析

**正确答案：C**

最大功率时从 $R_L$ 看入的等效电阻 $R_{eq} = 3\Omega$。$0.5 = U_{oc}/(3+3)$ 得 $U_{oc} = 3\text{V}$。$R_L = 5\Omega$ 时 $I = 3/(3+5) = 3/8\text{A}$。

## 题组二：填空题（每题2分，共10分）

### 第11题

#### 题目

1. 图11所示电路中，已知电压源US的值和各个电阻的值。欲用支路电流法求解，列出的独立KCL方程数量为多少和独立KVL方程数量为多少。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-11.webp)

#### 答案与解析

**正确答案：独立KCL方程 3 个，独立KVL方程 3 个**

电路节点数 $n = 4$（上公共、下公共、左中、右中），独立 KCL 方程 $n - 1 = 3$ 个。支路数 $b = 6$（R1–R5 与 US），独立 KVL 方程 $b - n + 1 = 3$ 个。

### 第12题

#### 题目

2. 补充图12所示电路的节点电压方程，节点①方程：\_\_\_\_Un1 − 0.4Un2 = 6；节点②方程：−0.4Un1 + 0.5Un2 = \_\_\_\_。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-12.webp)

#### 答案与解析

**正确答案：$1.6U_{n1} - 0.4U_{n2} = 6$；$-0.4U_{n1} + 0.5U_{n2} = 6$**

节点①：$(U_{n1}-10)/1 + U_{n1}/5 + (U_{n1}-U_{n2})/5 + (U_{n1}-U_{n2}+20)/5 = 0$（上支 20V 源 $-$ 在左，电流 $(U_{n1}-U_{n2}+20)/5$），整理得 $1.6U_{n1} - 0.4U_{n2} = 6$。节点②：$(U_{n2}-U_{n1})/5 + (U_{n2}-U_{n1}-20)/5 + U_{n2}/10 - 2 = 0$（2A 源向上流入），整理得 $-0.4U_{n1} + 0.5U_{n2} = 6$。

### 第13题

#### 题目

3. 图13所示电路中，电流源两端电压U为多少。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-13.webp)

#### 答案与解析

**正确答案：$U = -2\text{V}$**

右节点 $N = 4\text{V}$（4V 源）。设中节点为 $M$、1A 源上端为 $P$。$3\Omega$ 电流 $(M-P)/3 = 1\text{A}$（流入 P 等于 1A 源流出），即 $M - P = 3$。KCL（M）：$1 + M/2 + (M-4)/2 = 0$，得 $M = 1\text{V}$，$P = -2\text{V}$。$U = P - 0 = -2\text{V}$（负号表示上端实际为负）。

### 第14题

#### 题目

4. 图14所示电路中，端口输入阻抗的阻抗角为多少。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-14.webp)

#### 答案与解析

**正确答案：$-45^{\circ}$**

$j2 \parallel (-j1) = j2 \times (-j1)/(j2-j1) = -j2\Omega$。输入阻抗 $Z = 2 - j2\Omega$，阻抗角 $-45^{\circ}$。

### 第15题

#### 题目

5. 图15所示正弦电路中，Z为某一阻抗，XC为某一容抗，已知U = 220V，$\dot{U}_1$ 超前 $\dot{U}$ 为90°，$\dot{U}_1$ 超前 $\dot{I}$ 为30°，那么电压U1为多少。（保留小数点后两位）

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-15.webp)

#### 答案与解析

**正确答案：$U_1 = 127.02\text{V}$（原答案作 127.01，系舍入差异）**

以 $\dot{I} = 1 \angle 0^{\circ}$ 为参考，$\dot{U}_1 = U_1 \angle 30^{\circ}$，$\dot{U} = 220 \angle {-60^{\circ}} = 110 - j190.5$。实部：$U_1\cos 30^{\circ} = 110$，得 $U_1 = 127.02\text{V}$（$\dot{U}_1$ 与 $\dot{U}$ 夹角 $90^{\circ}$ 自洽）。

## 题组三：简答题（每题5分，共10分）

### 第16题

#### 题目

1. 观察下图，根据电压表读数，分析电路发生故障的原因，即指出某元件开路或短路，并通过分析验证你的判断。$u_s = 10\sqrt{2}\cos(314t+30^{\circ})\text{V}$，电感电压表读数 6V，电容电压表读数 16V。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-16.webp)

#### 答案与解析

**正确答案：电阻R短路**

R、L、C 串联，L 和 C 电压反相，总电压有效值 $|16 - 6| = 10\text{V}$ 恰等于电源电压 $10\text{V}$，故电阻 R 两端电压有效值为 0。回路电流显然不为 0（L、C 有电压），只能 $R = 0$，即电阻 R 短路。

### 第17题

#### 题目

2. 电路“等效”与电路“置换（替代）”有何异同，请举例说明。

#### 答案与解析

**正确答案：相同点是不改变外电路电压电流、简化分析；不同点是等效对任意外电路成立，置换只对某一特定外电路状态成立**

相同点：不改变外电路中的电压和电流，使电路分析简化。不同点：等效对于任意外电路（任何状态/电压电流）均成立；置换只对应外电路某一状态（电压电流）。例：线性含源一端口网络可用戴维南电路等效，与外接电阻大小无关；而对某一特定电阻值，该网络可用电压源或电流源置换——把 $3\Omega$ 换成其他元件后，替代结果就错误了，但等效电路依然成立。

## 题组四：计算题四（10分）

### 第18题

#### 题目

四、(10分) 下图所示电路中，已知IS = 5A。试问：(1) 当R1 = 1Ω，R2 = 1Ω，R3 = 2Ω，R4 = 1Ω，RX = 0.8Ω 时，电流I为多少？(2) R1、R2、R3和R4应满足什么关系，使得RX无论多大，其两端电压始终为零？

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-17.webp)

#### 答案与解析

**正确答案：(1) $I = 0.5\text{A}$；(2) $R_1R_4 = R_2R_3$（电桥平衡）**

(1) 开路电压 $U_{OC} = [R_3(R_1+R_2) - R_1(R_3+R_4)]/(R_1+R_2+R_3+R_4) \times I_S = (2 \times 2 - 1 \times 3)/5 \times 5 = 1\text{V}$。等效电阻 $R_{eq} = (R_1+R_3) \parallel (R_2+R_4) = 3 \parallel 2 = 1.2\Omega$。$I = U_{OC}/(R_X+R_{eq}) = 1/2 = 0.5\text{A}$。(2) 电桥平衡 $R_1R_4 = R_2R_3$ 时 $U_{OC} = 0$，RX 取任意值其两端电压恒为零。

## 题组五：计算题五（10分）

### 第19题

#### 题目

五、(10分) 下图所示电路中，N为无独立电源线性电阻网络。已知U1 = 2V，U2 = 3V 时，U3 = 1V；U1 = 3V，U2 = 2V 时，U3 = 2V；当U1 = 10V，U2 = 10V 时，U3应等于多少？

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-18.webp)

#### 答案与解析

**正确答案：$U_3 = 6\text{V}$**

根据叠加定理设 $U_3 = k_1U_1 + k_2U_2$。代入：$2k_1 + 3k_2 = 1$，$3k_1 + 2k_2 = 2$，解得 $k_1 = 0.8$、$k_2 = -0.2$。$U_1 = U_2 = 10\text{V}$ 时 $U_3 = 8 - 2 = 6\text{V}$。

## 题组六：计算题六（10分）

### 第20题

#### 题目

六、(10分) 在图示电路中，已知 $u_i = 210\sqrt{2}\cos(314t)\text{V}$，$R_2 = X_L = 80\Omega$，开关S在位置1时测得输出电压有效值 $U_{O1} = 120\text{V}$，求当S拨到位置2时电压 $u_{o2}$。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-19.webp)

#### 答案与解析

**正确答案：$u_{o2} = 168\sqrt{2}\cos(314t+36.9^{\circ})\text{V}$（原答案误写作 $\sin(314t+36.9^{\circ})$，应为余弦）**

S 在 1：$I = U_{O1}/R_2 = 1.5\text{A}$，$R_1 = (U_i-U_{O1})/I = (210-120)/1.5 = 60\Omega$。S 在 2：$|Z| = \sqrt{60^2+80^2} = 100\Omega$，$\varphi = \arccos(60/100) = 53.1^{\circ}$，$I = 210/100 = 2.1\text{A}$，$U_{O2} = 80 \times 2.1 = 168\text{V}$。电感电压超前电流 $90^{\circ}$、电流滞后 $u_i$ $53.1^{\circ}$，故 $u_{o2}$ 超前 $u_i$ $36.9^{\circ}$：$u_{o2} = 168\sqrt{2}\cos(314t+36.9^{\circ})\text{V}$。

## 题组七：计算题七（15分）

### 第21题

#### 题目

七、(15分) 图示电路采用工频交流电供电，U2 = 200V，I1 = 10A，I2 = $10\sqrt{3}$A，U = $200\sqrt{3}$V，求：(1) 电阻R和电容C；(2) 电流I；(3) 电压U1；(4) 电感L。（保留小数点后两位）

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-20.webp)

#### 答案与解析

**正确答案：(1) $R = 11.55\Omega$，$C = 159.24\mu\text{F}$；(2) $I = 20\text{A}$；(3) $U_1 = 400\text{V}$；(4) $L = 63.69\text{mH}$**

(1) $R = U_2/I_2 = 200/(10\sqrt{3}) = 11.55\Omega$，$X_C = U_2/I_1 = 20\Omega$，$C = 1/(\omega X_C) = 1/(314 \times 20) = 159.24\mu\text{F}$。(2) $\dot{I}_1$ 超前 $\dot{U}_2$ $90^{\circ}$、$\dot{I}_2$ 与 $\dot{U}_2$ 同相，二者垂直，$I = \sqrt{10^2+(10\sqrt{3})^2} = 20\text{A}$。(3)(4) 相量分析：$\dot{I} = 10\sqrt{3} + j10$（以 $\dot{U}_2$ 为参考），$\dot{U}_1 = jX_L\dot{I}$，$\dot{U} = \dot{U}_1 + \dot{U}_2 = j200\sqrt{3}$，即 $\dot{U}$ 超前 $\dot{U}_2$ $90^{\circ}$，$U_1 = \sqrt{U^2+U_2^2} = 400\text{V}$，$X_L = 400/20 = 20\Omega$，$L = 20/314 = 63.69\text{mH}$。

## 题组八：计算题八（15分）

### 第22题

#### 题目

八、(15分) 图示电路中，电阻R1可调，其他电阻固定不变。当IS = 5A，R1 = 0Ω 时，I1 = 2A，U = 4V；当IS = 10A，R1为无穷大时，U1 = 12V，U = 9V。求当IS = 5A，R1 = 3Ω 时的电压U。

![原卷附图](./banks/general/img/general-lingshui-circuit-analog/midterm-2023-21.webp)

#### 答案与解析

**正确答案：$U = 4.25\text{V}$**

将 $R_1$ 提出，剩余为仅含一个独立源的含源一端口，满足齐性定理。IS $= 5\text{A}$、$R_1 = 0$ 时短路电流 $I_{SC} = I_1 = 2\text{A}$；IS $= 10\text{A}$、$R_1 = \infty$ 时开路电压 $U_{OC} = U_1 = 12\text{V}$。齐性得 IS $= 5\text{A}$ 时 $U_{OC} = 6\text{V}$，$R_{eq} = 6/2 = 3\Omega$。$R_1 = 3\Omega$ 时 $I_1 = 6/(3+3) = 1\text{A}$。

用电流源 $I_1$ 置换 $R_1$，由叠加定理设 $U = k_1I_1 + k_2I_S$。代入 $4 = 2k_1 + 5k_2$、$9 = 0 \times k_1 + 10k_2$，得 $k_1 = -0.25$、$k_2 = 0.9$。$I_1 = 1\text{A}$、IS $= 5\text{A}$ 时 $U = -0.25 + 4.5 = 4.25\text{V}$。
