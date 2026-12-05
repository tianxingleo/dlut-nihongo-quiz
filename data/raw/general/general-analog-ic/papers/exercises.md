# exercises

> 来源：`练习题.pdf`（共2页，6题；电流镜、基准与差分对计算，答案据`练习题答案.pdf`转写核对；第6题其余器件条件见答案卷）

## 题组一：计算题

### 第1题

#### 题目

电路如下图所示，设$I_{out}$实际值为$10\mu A$，计算所有器件都在饱和区时的输出电阻和最小输出电压。其中$\mu_n C_{ox} = 100\mu A/V^2$，$V_{TH} = 0.5V$，$\lambda = 0.1V^{-1}$，$\gamma = 0$。

![原卷附图](./banks/general/img/general-analog-ic/exercises-01.webp)

左支：$10\mu A$电流源经二极管连接的M1（5/1）与二极管连接的M2（5/1，源接地）到地；右支：M3（5/1，栅接M1栅）叠于M4（5/1，栅接M2栅，源接地）之上，M3漏极为$I_{OUT}$/$V_{OUT}$输出端。

#### 答案与解析

**正确答案：输出电阻$R_{OUT} = 100M\Omega$，最小输出电压$V_{OUT,min} = 0.9V$。**

由$I_{OUT} = I_{REF}$得$\frac{1}{2}\mu_n C_{ox}\frac{W}{L}(V_{GS4}-V_{TH})^2(1+\lambda V_{DS4}) = \frac{1}{2}\mu_n C_{ox}\frac{W}{L}(V_{GS3}-V_{TH})^2(1+\lambda V_{DS3})$，故$V_{GS4} = V_{GS3}$、$V_{DS4} = V_{DS3}$。记M1源端为X点、M3源端为Y点，则$V_X = V_Y = V_{GS4} \approx \sqrt{2I_{OUT}/[\mu_n C_{ox}(W/L)]}+V_{TH} = 0.7V$（过驱动电压$V_{OV} = 0.2V$），$V_{G3} = V_X+V_{GS3} = 1.4V$。

为保证M3处于饱和区，需$V_{OUT} \ge V_{G3}-V_{TH} = 2V_{OV}+V_{TH} = 0.9V$，即最小输出电压为0.9V。输出电阻：$g_m = 2I_{OUT}/V_{OV} = 100\mu S$，$r_{o1} = r_{o2} = 1/(\lambda I_{OUT}) = 1M\Omega$，$R_{OUT} = r_{o1}+(1+g_m r_{o1})r_{o2} \approx g_m r_{o1}r_{o2} = 100M\Omega$。

### 第2题

#### 题目

确定下图中的电路中$V_x$的值和$V_b$的允许范围。$\mu_n C_{ox} = 100\mu A/V^2$，$V_{TH} = 0.5V$，$\lambda = 0$，$\gamma = 0$。

![原卷附图](./banks/general/img/general-analog-ic/exercises-02.webp)

左支：$100\mu A$电流源经M1（20/1，栅接$V_b$）与M2（20/1，源接地）到地，M1漏极为$V_X$节点，M2栅漏短接；右支：M3（60/1，栅接$V_X$）叠于M4（60/1，栅接M2栅，源接地）之上，M3漏极为$I_{OUT}$输出端。

#### 答案与解析

**正确答案：$V_X \approx 0.816V$；$1.132V \lesssim V_b \lesssim 1.316V$。**

$V_X = V_{GS2} = \sqrt{2I_{D2}/[\mu_n C_{ox}(W/L)_2]}+V_{TH} \approx 0.816V$（$I_{D2} = 100\mu A$，$(W/L)_2 = 20/1$，过驱动电压约0.316V）。

M2饱和要求其漏电压$V_b - V_{GS1} \ge V_{OV2}$，即$V_b \ge V_{OV2}+V_{GS1} = \sqrt{2I_{D2}/[\mu_n C_{ox}(W/L)_2]}+\sqrt{2I_{D1}/[\mu_n C_{ox}(W/L)_1]}+V_{TH} \approx 1.132V$；M1饱和要求$V_{DS1} \ge V_{OV1}$，即$V_b \le V_X+V_{TH} = 1.316V$。

注：卷面下限第二项分母误写为$(W/L)_2$，因两管尺寸同为20/1且电流均为$100\mu A$，数值无影响，此处已据题意订正为$(W/L)_1$。

### 第3题

#### 题目

推导下图电路中$I_{RS}$的表达式，其中$(W/L)_1 = (W/L)_3 = W/L$，$(W/L)_2 = K(W/L)_4 = W/L$，忽略沟道调制效应。

![原卷附图](./banks/general/img/general-analog-ic/exercises-03.webp)

顶部M1、M3为PMOS电流镜（源接VDD），M1漏极经电阻$R_S$接M2漏极，M3漏极接M4漏极；底部M2、M4为NMOS管（源接地），M2与M4栅极相连；$R_S$支路电流即$I_{RS}$。

#### 答案与解析

**正确答案：$I_{RS} = \dfrac{2(1-\sqrt{K})^2}{\mu_n C_{ox}\dfrac{W}{L}R_S^2}$。**

$V_{GS2} = \sqrt{2I_{D2}/[\mu_n C_{ox}(W/L)_2]}+V_{TH} = \sqrt{2I_{RS}/[\mu_n C_{ox}(W/L)]}+V_{TH}$，$V_{GS4} = \sqrt{2I_{D4}/[\mu_n C_{ox}(W/L)_4]}+V_{TH} = \sqrt{2KI_{RS}/[\mu_n C_{ox}(W/L)]}+V_{TH}$。由回路$I_{RS}R_S = V_{GS4}-V_{GS2} = (\sqrt{K}-1)\sqrt{2I_{RS}/[\mu_n C_{ox}(W/L)]}$，解得$I_{RS} = 2(1-\sqrt{K})^2/[\mu_n C_{ox}(W/L)R_S^2]$。

注：设$K > 1$时$V_{GS4} > V_{GS2}$，回路方程实为$I_{RS}R_S = V_{GS4}-V_{GS2}$，平方后与卷面结果相同（卷面写成$V_{GS2}-V_{GS4} = (1-\sqrt{K})\sqrt{\cdots}$，仅差一负号）。

### 第4题

#### 题目

如下图所示，其中$R_1 = R_2$，当运放存在失调电压时，求出此时$V_{OUT}$的表达式。

![原卷附图](./banks/general/img/general-analog-ic/exercises-04.webp)

运放$A_1$同相端接X点（$R_1$上拉至输出、Q1发射结面积$A$下拉至地），反相端经失调电压源$V_{OS}$（+端在X侧）接Y点（$R_2$上拉至输出、$R_3$与Q2发射结面积$nA$串联下拉至地），运放输出同时为$V_{out}$并反馈至$R_1$、$R_2$上端。

#### 答案与解析

**正确答案：$V_{REF} = V_{BE2}+\left(1+\dfrac{R_2}{R_3}\right)\left[V_T \ln\left(\dfrac{R_2}{R_1} \cdot N\right)+V_{OS}\right]$（$R_1 = R_2$时括号内对数为$\ln N$）。**

由$V_{BE2}+I_2 R_3 = V_{BE1}+V_{OS}$得$I_2 = [V_T \ln((R_2/R_1)N)+V_{OS}]/R_3$，于是$V_{REF} = V_{BE2}+(1+R_2/R_3)[V_T \ln((R_2/R_1)N)+V_{OS}]$。其中$N$为Q2与Q1发射结面积比（题面$nA/A$即$n$）；失调电压$V_{OS}$被$(1+R_2/R_3)$倍增后计入输出。

### 第5题

#### 题目

设计下列电路$R_2$和$R_1$的比值，使输出电压$V_{out}$不受温度变化影响。其中$(W/L)_1 = (W/L)_2 = (W/L)_5$，$(W/L)_3 = (W/L)_4$，$A_{Q2} = 8A_{Q1}$，$R_2 = R_3$，$dV_{BE}/dT \approx -1.5\text{mV/K}$，$dV_T/dT \approx 0.087\text{mV/K}@300\text{K}$，忽略沟道调制效应及体效应。

![原卷附图](./banks/general/img/general-analog-ic/exercises-05.webp)

M1、M2、M5为PMOS电流镜（源接VDD），M3、M4为NMOS管；Q1、Q2为NPN管（基极相连，发射极接地），$R_1$、$R_2$、$R_3$构成偏置与取样网络，M5漏极经$R_4$接地并为$V_{OUT}$输出端。

#### 答案与解析

**正确答案：$\dfrac{R_2}{R_1} = \dfrac{1.5}{0.087\ln 8} \approx 8.29$。**

因$V_{GS1} = V_{GS2} = V_{GS5}$且$(W/L)_1 = (W/L)_2 = (W/L)_5$，故$I_{D3} = I_{D4}$；由$\frac{1}{2}\mu_n C_{ox}(W/L)_3(V_{GS3}-V_{TH})^2 = \frac{1}{2}\mu_n C_{ox}(W/L)_4(V_{GS4}-V_{TH})^2$得$V_{S3} = V_{S4} = V_{BE2}$。于是$I_{R1}R_1 = V_{BE1}-V_{BE2} = V_T \ln 8$（两支路电流镜像相等，面积比$A_{Q2}/A_{Q1} = 8$），$I_{R2} = V_{BE2}/R_2$，$V_{OUT} = R_4(I_{R1}+I_{R2}) = R_4(V_T \ln 8/R_1+V_{BE2}/R_2)$。

令$\partial V_{OUT}/\partial T = 0$，即$0.087\ln 8/R_1-1.5/R_2 = 0$，得$R_2/R_1 = 1.5/(0.087\ln 8) \approx 8.29$。

注：卷面将$I_{R1}R_1$写成$V_{BE2}-V_{BE1} = V_T \ln(A_{Q1}/A_{Q2}) = V_T \ln 8$，符号与对数自变量前后不一致（按面积比应为$-\ln 8$）；正确关系为$I_{R1}R_1 = V_{BE1}-V_{BE2} = V_T \ln 8$，最终比值不变，此处已订正。

### 第6题

#### 题目

是在图所示的电路中，$(W/L)_{1,2} = 50/0.5$，$I_{SS} = 0.5mA$。（a）分析输入电压的共模范围；（b）如果$V_{in,CM} = 1.2V$，求最大允许的输出电压摆幅；（c）求满足（b）条件下的电压增益。

（其余器件条件据答案卷补列：$V_{DD} = 3.3V$，$\mu_n C_{ox} = 134\mu A/V^2$，NMOS阈值电压为0.7V，$\lambda = 0$，$\gamma = 0$。）

![原卷附图](./banks/general/img/general-analog-ic/exercises-06.webp)

M1、M2为NMOS差分输入对（栅分别为$V_{in1}$、$V_{in2}$，源相连经尾电流管M3偏置$I_{SS}$到地，M3栅接$V_b$），漏极各经$R_D$接$V_{DD}$，漏端分别为输出X、Y。

#### 答案与解析

**正确答案：(a) $V_{GS1}+(V_{GS3}-V_{TH3}) \le V_{in,CM} \le \min[V_{DD}-R_D I_{SS}/2+V_{TH}, V_{DD}]$；(b) 单端$0.5V \sim 3.3V$，双端峰峰摆幅$5.6V$；(c) $A_v \approx -14.5$。**

(a) 输入共模范围：$V_{GS1}+(V_{GS3}-V_{TH3}) \le V_{in,CM} \le \min[V_{DD}-R_D I_{SS}/2+V_{TH}, V_{DD}]$。下限由M3维持饱和决定，上限由M1、M2维持饱和决定。因题面未给M3尺寸与$R_D$，卷面未代入数值，保留表达式。

(b) $V_{out} \le V_{DD}$；为保证M1、M2饱和需$V_{out}-V_P \ge V_{in,CM}-V_P-V_{TH,N}$，即$V_{out} \ge 1.2-0.7 = 0.5V$，故$3.3 \ge V_{out} \ge 0.5$。单端摆幅$0.5V \sim 3.3V$，双端峰峰摆幅$2 \times (3.3-0.5) = 5.6V$。

(c) $A_v = -g_m R_D$，$g_m = \sqrt{2\mu_n C_{ox}(W/L)(I_{SS}/2)} = \sqrt{0.134\text{m} \times 100 \times 0.5\text{m}} \approx 2.59\text{mA/V}$。取输出共模为摆幅中点$1.9V = (0.5+3.3)/2 = V_{DD}-I_{SS}R_D/2$，得$R_D = 5.6k\Omega$，故$A_v = -2.59 \times 5.6 \approx -14.5$（$R_D$题面未给，此处按最大摆幅偏置假设求出）。
