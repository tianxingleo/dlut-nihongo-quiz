# hw-ch7

> 来源：数字电路与系统第三版课后答案第七章习题（大书 p122～132），共 24 题（7.1～7.24）。

## 题组一：施密特触发器（7.1～7.5）

### 第1题

#### 题目

7.1 在 555 定时器构成的施密特触发器电路中，当控制输入 $V_{co}$ 悬空，$V_{cc}=15\text{V}$ 时，$V_{T+}$、$V_{T-}$、$\Delta V$ 分别等于多少？当 $V_{co}=6\text{V}$ 时，$V_{T+}$、$V_{T-}$、$\Delta V$ 分别等于多少？

#### 答案与解析

**正确答案：$V_{co}$ 悬空时 $V_{T+}=10\text{V}$、$V_{T-}=5\text{V}$、$\Delta V=5\text{V}$；$V_{co}=6\text{V}$ 时 $V_{T+}=6\text{V}$、$V_{T-}=3\text{V}$、$\Delta V=3\text{V}$。**

当 $V_{co}$ 悬空、$V_{cc}=15\text{V}$ 时，$V_{T+}=\frac{2}{3}V_{cc}=10\text{V}$，$V_{T-}=\frac{1}{3}V_{cc}=5\text{V}$，$\Delta V=V_{T+}-V_{T-}=5\text{V}$。当 $V_{co}=6\text{V}$ 时，$V_{T+}=V_{co}=6\text{V}$，$V_{T-}=\frac{1}{2}V_{co}=3\text{V}$，$\Delta V=3\text{V}$。原卷正确。

### 第2题

#### 题目

7.2 555 定时器构成的施密特触发器输入波形 $V_i$ 如题图 7.2 所示，试对应 $V_i$ 画出 $Q$ 端波形。

[原卷附图：题图 7.2]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-01.webp)

#### 答案与解析

**正确答案：$V_i$ 上升超过 $V_{T+}=5\text{V}$ 时 $Q$ 翻为低，下降低于 $V_{T-}=2.5\text{V}$ 时 $Q$ 翻回高；$Q$ 波形见下图。**

[原卷附图：7.2 解波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-ans01.webp)

原卷正确。

### 第3题

#### 题目

7.3 已知 CMOS 反相器构成的施密特触发器的输入波形如题图 7.3 所示，试对应画出触发器的输出波形。

[原卷附图：题图 7.3]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-02.webp)

#### 答案与解析

**正确答案：反相输出，$V_i$ 上升超过 $V_{T+}$ 时 $V_o$ 翻为低，下降低于 $V_{T-}$ 时 $V_o$ 翻回高；波形见下图。**

[原卷附图：7.3 解波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-ans02.webp)

原卷正确。

### 第4题

#### 题目

7.4 门电路构成的施密特触发器如图 7.4(a)所示，若 $V_{DD}=10\text{V}$，$R_1=3\text{k}\Omega$，$R_2=6\text{k}\Omega$，计算电路的 $V_{T+}$、$V_{T-}$ 和 $\Delta V$ 值。

#### 答案与解析

**正确答案：$V_{T+}=7.5\text{V}$，$V_{T-}=2.5\text{V}$，$\Delta V=5\text{V}$。**

$$V_{th}=\frac{1}{2}V_{DD}=5\text{V}$$
$$V_{T+}=\left(1+\frac{R_1}{R_2}\right)V_{th}=\left(1+\frac{3}{6}\right)\times 5=7.5\text{V}$$
$$V_{T-}=\left(1-\frac{R_1}{R_2}\right)V_{th}=\left(1-\frac{3}{6}\right)\times 5=2.5\text{V}$$
$$\Delta V=V_{T+}-V_{T-}=5\text{V}$$

注：原卷 $V_{th}$ 算式印成“$\frac{1}{2}V_{DD}=2\times 10=5\text{V}$”，“$2\times 10$”系笔误（应为 $\frac{1}{2}\times 10$），结果正确。

### 第5题

#### 题目

7.5 在图 7.4(a)的施密特触发器电路中，已知 $V_{DD}=12\text{V}$，若取 $R_1=5\text{k}\Omega$，$R_2=8\text{k}\Omega$，计算电路的 $V_{T+}$、$V_{T-}$ 和 $\Delta V$ 值，并画出其电压传输特性曲线（$V_o\sim V_i$）。

#### 答案与解析

**正确答案：$V_{T+}=9.75\text{V}$，$V_{T-}=2.25\text{V}$，$\Delta V=7.5\text{V}$；传输特性见下图。**

$$V_{th}=\frac{1}{2}V_{DD}=6\text{V}$$
$$V_{T+}=\left(1+\frac{5}{8}\right)\times 6=9.75\text{V},\quad V_{T-}=\left(1-\frac{5}{8}\right)\times 6=2.25\text{V}$$
$$\Delta V=9.75-2.25=7.5\text{V}$$

[原卷附图：题解图 7.5]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-ans03.webp)

原卷正确。

## 题组二：单稳态触发器（7.6～7.15）

### 第6题

#### 题目

7.6 试计算题图 7.6 微分型单稳态触发器的最高工作频率。

[原卷附图：题图 7.6]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-03.webp)

#### 答案与解析

**正确答案：$f_{\max}=3.22\text{kHz}\sim 4.78\text{kHz}$。**

$$T_W=1.1RC=1.1\times 510\times 0.1\times 10^{-6}=56.1\mu\text{s}$$
$$T_R=(3\sim 5)RC=(3\sim 5)\times 510\times 0.1\times 10^{-6}=153\mu\text{s}\sim 255\mu\text{s}$$
$$T_{\min}=T_W+T_R=209\mu\text{s}\sim 311\mu\text{s}$$

所以 $f_{\max}=1/T_{\min}=4.78\text{kHz}\sim 3.22\text{kHz}$。原卷正确。

### 第7题

#### 题目

7.7 用 555 定时器组成的单稳态触发器对输入信号 $V_i$ 的负脉冲宽度有何要求？为什么？若 $V_i$ 的负脉冲宽度过大，应采取什么措施？

#### 答案与解析

**正确答案：$V_i$ 的负脉冲宽度应小于暂稳态时间 $T_W$，否则暂稳态不能正常回到稳态；若过大，应在 $V_i$ 和 555 的 $TR$ 端之间加一级微分电路。**

原卷正确。

### 第8题

#### 题目

7.8 题图 7.8 是 555 定时器构成的单稳态触发器及输入 $V_i$ 的波形，已知：$V_{cc}=10\text{V}$，$R=33\text{k}\Omega$，$C=0.1\mu\text{F}$，求：（1）输出电压 $V_o$ 的脉冲宽度 $T_W$；（2）对应 $V_i$ 画出 $V_c$、$V_o$ 的波形，并标明波形幅度。

[原卷附图：题图 7.8]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-04.webp)

#### 答案与解析

**正确答案：$T_W=3.63\text{ms}$；$V_c$、$V_o$ 波形见下图。**

（1）$T_W=1.1RC=1.1\times 33\times 10^3\times 0.1\times 10^{-6}=3.63\text{ms}$。

（2）波形如下（$V_c$ 充电至 $2V_{cc}/3$，$V_o$ 脉宽 $T_W$）：

[原卷附图：7.8 解波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-ans04.webp)

原卷正确。

### 第9题

#### 题目

7.9 用 555 定时器设计一个单稳态触发器，要求输出脉冲宽度在 $1\sim 10\text{s}$ 范围内连续可调（取定时电容 $C=8\mu\text{F}$）。

#### 答案与解析

**正确答案：定时电阻用可变电阻，阻值范围 $113.6\text{k}\Omega\sim 1136\text{k}\Omega$；电路见下图。**

$T_W=1\text{s}$ 时，$T_W=1.1RC=1.1\times R\times 8\times 10^{-6}=1\text{s}$，得 $R=1/(1.1\times 8\times 10^{-6})=113.6\text{k}\Omega$；$T_W=10\text{s}$ 时，$R'=1136\text{k}\Omega$。所以 555 构成的单稳态触发器可用可变电阻为定时电阻，可变电阻阻值范围为 $113.6\text{k}\Omega\sim 1136\text{k}\Omega$，即达到脉冲宽度 $1\sim 10$ 秒范围内连续可调。

[原卷附图：题解图 7.9]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-ans05.webp)

注：原卷 $1\text{s}$ 算式中电容印成“$20\times 10^{-6}$”（应为 $8\times 10^{-6}$），系笔误，结果正确。

### 第10题

#### 题目

7.10 用 555 定时器设计一个输入 $V_i$ 和输出 $V_o$ 对应波形如题图 7.10 所示的电路（设定时电阻 $R=500\Omega$）。

[原卷附图：题图 7.10]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-05.webp)

#### 答案与解析

**正确答案：单稳态，$T_W=0.5\text{s}$，$C=909\mu\text{F}$；电路见下图。**

根据题图 7.10 所示波形可知：$T_W=0.5\text{s}=1.1\times 500C$，$C=0.5/1.1\times 500=909\mu\text{F}$。所设计电路如解题图 7.10 所示：

[原卷附图：题解图 7.10]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-ans06.webp)

原卷正确。

### 第11题

#### 题目

7.11 题图 7.11 是用 555 定时器组成的开机延时电路，若 $R=90\text{k}\Omega$，$C=20\mu\text{F}$，$V_{cc}=6\text{V}$，试计算常闭开关 $K$ 断开后经过多长的延时时间，输出端 $Q$ 才由低电平到高电平跳变，实现开机。

[原卷附图：题图 7.11]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-06.webp)

#### 答案与解析

**正确答案：$T_W=RC\ln 3\approx 1.98\text{s}$（原卷 $730\text{ms}$ 计算有误，已独立求解更正）；波形见下图。**

$K$ 断开前，$V_c=0$，$V_6=V_2=V_{cc}>2V_{cc}/3$；$K$ 断开后，$V_{cc}\to C\to R\to$ 地充电。$V_c$ 由 $0\text{V}$ 指数上升，$V_R$ 由 $V_{cc}$ 指数下降。当 $V_c\ge 2V_{cc}/3$、$V_R\le V_{cc}/3$ 时，$Q$ 由 $0\to 1$。开关 $K$ 断开到实现开机的延时 $T_W$ 由下式求出：

$$T_W=RC\ln\frac{V_R(\infty)-V_R(0)}{V_R(\infty)-V_R(T_W)}=RC\ln\frac{0-V_{cc}}{0-\frac{1}{3}V_{cc}}=RC\ln 3$$

$$T_W=90\times 10^3\times 20\times 10^{-6}\times 1.0986\approx 1.98\text{s}$$

注：原卷 $730\text{ms}$ 有误（$RC=1.8\text{s}$，$\ln 3\approx 1.10$，乘积约 $1.98\text{s}$；$730\text{ms}$ 相当于误用了 $\ln 1.5$）。波形如下：

[原卷附图：7.11 解波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-ans07.webp)

### 第12题

#### 题目

7.12 用 555 定时器构成单稳态触发器时（如图 7.15(a)），对输入脉冲的宽度是否有限制？当输入脉冲的低电平持续时间过长时，电路应如何修改？

#### 答案与解析

**正确答案：输入脉冲的宽度应远远小于暂稳态的持续时间 $T_W$，否则暂稳态不能回到稳定状态；若低电平持续时间过长，应在输入信号前增加微分电路，以缩短输入脉冲的低电平持续时间。**

原卷正确。

### 第13题

#### 题目

7.13 用集成单稳态触发器 74121 设计一个能产生脉冲宽度 $4\text{ms}$ 的脉冲信号，若使用内部电阻 $R=2\text{k}\Omega$，求外接电容 $C$ 的大小，并画出电路连接图。

#### 答案与解析

**正确答案：$C=2.86\mu\text{F}$；$V_i$ 接脉冲下降沿，$Q$ 端输出；接线见下图。**

74121 暂稳态持续时间 $T_W\approx 0.7RC$。$C=T_W/0.7R=4\times 10^{-3}/0.7\times 2\times 10^3=2.86\times 10^{-6}\text{F}$。电路连接如解题图 7.13，$V_i$ 接脉冲下降沿，$Q$ 端输出。

[原卷附图：题解图 7.13]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-ans08.webp)

原卷正确。

### 第14题

#### 题目

7.14 利用 74121 设计脉冲电路，要求输入、输出波形的对应关系如题图 7.12（7.14）所示，画出所设计的电路，计算器件参数。设 $C_1=5000\text{pF}$，$C_2=2000\text{pF}$。

[原卷附图：题图 7.14]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-07.webp)

#### 答案与解析

**正确答案：$T_{W1}=50\mu\text{s}$ 取 $R_1=14.28\text{k}\Omega$；$T_{W2}=3\mu\text{s}$ 取 $R_2=2.14\text{k}\Omega$；$Q_1$、$Q_2$ 波形与电路见下图。**

器件值计算：$T_{W1}=50\mu\text{s}=0.7R_1C_1$，取 $C_1=5000\text{pF}$，$R_1=50\times 10^{-6}/0.7\times 5000\times 10^{-12}=14.28\text{k}\Omega$；$T_{W2}=3\mu\text{s}=0.7R_2C_2$，取 $C_2=2000\text{pF}$，$R_2=3\times 10^{-6}/0.7\times 2000\times 10^{-12}=2.14\text{k}\Omega$。所设计的电路图如解题图 7.14(b)，$Q_1$、$Q_2$ 波形如解题图 7.14(a)。

[原卷附图：题解图 7.14]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-ans09.webp)

原卷正确。

### 第15题

#### 题目

7.15 电路及输入波形 $V_i$ 如题图 7.15 所示，对应 $V_i$ 画出 $Q_1$、$Q_2$ 波形，并计算 $T_W$。

[原卷附图：题图 7.15]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-08.webp)

#### 答案与解析

**正确答案：$Q_1$、$Q_2$ 波形幅度高电平 $3.6\text{V}$、低电平 $0.1\text{V}$；$Q_1$ 负脉冲宽度 $<5\text{ms}$，周期 $T_1=70\text{ms}$；$Q_2$ 正脉冲宽度 $T_W=44\text{ms}$，周期 $T_2=70\text{ms}$；波形见下图。**

555(I)接成施密特触发器（$V_{T+}=8\text{V}$，$V_{T-}=4\text{V}$，$V_{cc}=12\text{V}$），555(II)接成单稳态触发器，$T_W=1.1RC=1.1\times 10\times 10^3\times 4\times 10^{-6}=44\text{ms}$。波形如解题图 7.15：

[原卷附图：题解图 7.15]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-ans10.webp)

原卷正确。

## 题组三：多谐振荡器及应用（7.16～7.24）

### 第16题

#### 题目

7.16 若需要使用振荡周期为 $5\text{s}$，占空比为 $\frac{3}{4}$ 的 $CLK$ 脉冲，试用 555 定时器设计满足需要的多谐振荡器。

#### 答案与解析

**正确答案：取 $C=10\mu\text{F}$，$R_2=179\text{k}\Omega$，$R_1=2R_2=358\text{k}\Omega$；电路见下图。**

$$\because q=\frac{R_1+R_2}{R_1+2R_2}=\frac{3}{4},\quad \therefore R_1=2R_2$$
$$T=0.7(R_1+2R_2)C=0.7\times 4R_2\times 10\times 10^{-6}=5\text{s}$$
$$\therefore R_2=179\text{k}\Omega,\quad R_1=2R_2=358\text{k}\Omega$$

[原卷附图：题解图 7.16]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-ans11.webp)

原卷正确。

### 第17题

#### 题目

7.17 用 555 定时器设计一脉冲电路，该电路振荡 $0.2\text{s}$ 停 $0.1\text{s}$，如此循环下去。

#### 答案与解析

**正确答案：第(I)级 $R_1=R_2=143\text{k}\Omega$（$C_1=1\mu\text{F}$，$T_1=0.3\text{s}$，$q_1=2/3$）；第(II)级 $R_3=R_4=5.7\text{k}\Omega$（$C_2=1\mu\text{F}$，$T_2=8\text{ms}$，$q_2=1/2$）；电路见下图。**

根据题意，须设计一个 $T=0.3\text{s}$、每振荡 $0.2\text{s}$ 停 $0.1\text{s}$ 的多谐振荡器，用 555 定时器的 $R_D$ 来控制不振荡；$Q_1$ 高电平为 $0.2\text{s}$，低电平 $0.1\text{s}$，周期 $T=0.3\text{s}$，占空比 $q=0.2/0.3=2/3$。第(I)级：$q_1=(R_1+R_2)/(R_1+2R_2)=2/3$，$\therefore R_1=R_2$，取 $C_1=1\mu\text{F}$，$T_1=0.7(R_1+2R_2)C=0.7\times 3R_1\times 1\times 10^{-6}=0.3\text{s}$，$\therefore R_1=R_2=143\text{k}\Omega$。第(II)级：$T_2=8\text{ms}$，$C_2=1\mu\text{F}$，占空比 $q_2=R_3/(R_3+R_4)=1/2$，$\therefore R_3=R_4$（占空比可调的多谐振荡器）；$T_2=0.7(R_3+R_4)C_2=0.7\times 2R_3C_2$，$8\text{ms}=0.7\times 2R_3\times 1\times 10^{-6}$，$\therefore R_3=R_4=5.7\text{k}\Omega$。根据以上设计，画出的电路如解题图 7.17：

[原卷附图：题解图 7.17]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-ans12.webp)

原卷正确。

### 第18题

#### 题目

7.18 555 定时器组成的占空比可调的多谐振荡器如题图 7.16（7.18）所示，电位器 $R'$ 滑动触点位于中心点时，$R_1=R_2=500\Omega$，求此时振荡输出波形的频率 $f$ 以及占空比 $q$；当电位器 $R'=400\Omega$ 的滑动触点从上滑到下时，占空比 $q$ 的变化范围是多少？

[原卷附图：题图 7.18]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-09.webp)

#### 答案与解析

**正确答案：$f=143\text{Hz}$，$q=1/2$；占空比变化范围 $0.3\sim 0.7$。**

$R'$ 触点位于中央时，$R_1=R_2=500\Omega$：$T=0.7(R_1+R_2)C=0.7\times 10^3\times 10^{-5}=7\text{ms}$，$f=1/T=143\text{Hz}$，$q=R_1/(R_1+R_2)=1/2$。$R'$ 触点在上时：$R_1=300\Omega$，$R_2=700\Omega$，$q_1=300/1000=0.3$；$R'$ 触点在下时：$R_1=700\Omega$，$R_2=300\Omega$，$q_2=0.7$。所以占空比的变化范围在 $0.3\sim 0.7$。原卷正确。

### 第19题

#### 题目

7.19 简述题图 7.19 所示电路的工作原理。若要求扬声器 $TH$ 在开关 $K$ 瞬间按下后以 $f=0.2\text{kHz}$ 的频率响 $3\text{s}$，试计算图中 $R_1$、$R_2$ 的值。

[原卷附图：题图 7.19]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-10.webp)

#### 答案与解析

**正确答案：555(I)是单稳态触发器（定时 $3\text{s}$），555(II)是多谐振荡器（$0.2\text{kHz}$）；$R_1=136\text{k}\Omega$，$R_2=27.5\text{k}\Omega$。**

555(I)是单稳态触发器，555(II)是多谐振荡器。$Q_1=1$ 时，(II)片 $R_D$（4 脚）为高电平，(II)振荡，$TH$ 响；$Q_1=0$ 时，(II)片停振，$TH$ 不响。开关 $K$ 断开时，(I)片 2 脚为高电平 $V_{cc}$；$K$ 按下后，2 脚由 $V_{cc}\to 0$（下降沿触发(I)片，$Q_1$ 由 $0\to 1$，(II)片起振，$TH$ 发声，经过时间 $T_W=1.1R_1C_1=3\text{s}$ 后，$Q_1$ 由 $1\to 0$，(II)片停振。(I)：$T_W=1.1R_1C_1$，$3=1.1R_1\times 20\times 10^{-6}$，$R_1=136\text{k}\Omega$。(II)：$f=0.2\text{kHz}$，$T=1/f=0.005\text{s}$；$T=0.7(R_2+2R_3)C$，$0.005=0.7\times (R_2+2\times 2.5\times 10^3)\times 0.22\times 10^{-6}$，$R_2=27.5\text{k}\Omega$。原卷正确。

### 第20题

#### 题目

7.20 已知 555 定时器的 6 脚和 2 脚连在一起作为输入端 $A$，4 脚作为输入端 $B$，3 脚为输出端 $F$，如题图 7.20(a)所示。$A$ 和 $B$ 输入波形如题图 7.20(b)所示，对应画出输出端 $F$ 的波形。

[原卷附图：题图 7.20]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-11.webp)

#### 答案与解析

**正确答案：电路为施密特触发器；$B$ 为低时 $F=0$，$B$ 为高时 $F=\bar{A}$；$F$ 波形见下图。**

[原卷附图：题解图 7.20]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-ans13.webp)

原卷正确。

### 第21题

#### 题目

7.21 说明书中图 7.31 所示多谐振荡器电路的振荡频率 $f$ 与哪些参量有关？

#### 答案与解析

**正确答案：电路的振荡频率 $f$ 与电阻 $R_{F1}$、$R_{F2}$ 和电容 $C_1$、$C_2$ 的值及非门的相关参数（如 $R_1$、$V_{OH}$、$V_{IK}$、$V_{TH}$ 等）有关。**

原卷正确（纯文字题，无配图）。

原卷正确。

### 第22题

#### 题目

7.22 说明石英晶体振荡器电路的振荡频率 $f$ 与哪些参量有关？电路的特点是什么？

#### 答案与解析

**正确答案：石英晶体多谐振荡器的振荡频率取决于石英晶体的固有谐振频率 $f_0$，而与外接电阻、电容无关；石英晶体的谐振频率由石英晶体的结晶方向和外形尺寸所决定；电路的特点是频率稳定性好，其频率稳定度（$\Delta f_0/f_0$）可达 $10^{-11}\sim 10^{-10}$。**

原卷正确。

### 第23题

#### 题目

7.23 题图 7.23 示出了由施密特触发器组成的占空比可调的振荡器。已知：$R_1=10\text{k}\Omega$，$R_2=6\text{k}\Omega$，$C=10\text{pF}$，$V_{T+}=6\text{V}$，$V_{T-}=3\text{V}$，画出 $V_c$ 和 $Q$ 的对应波形，并计算振荡周期 $T$。

[原卷附图：题图 7.23]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-13.webp)

#### 答案与解析

**正确答案：$T_1=0.7\mu\text{s}$，$T_2=0.42\mu\text{s}$，$T=T_1+T_2=1.12\mu\text{s}$（原卷按 $\mu\text{F}$ 算成 $70\text{ms}$、$42\text{ms}$、$112\text{ms}$，单位有误，已独立求解更正）；波形见下图。**

$$T_1=0.7R_1C=0.7\times 10\times 10^3\times 10\times 10^{-12}=0.7\mu\text{s}$$
$$T_2=0.7R_2C=0.7\times 6\times 10^3\times 10\times 10^{-12}=0.42\mu\text{s}$$
$$T=T_1+T_2=1.12\mu\text{s}$$

注：原卷把 $C=10\text{pF}$ 误作 $10\mu\text{F}$ 代入，得 $T_1=70\text{ms}$、$T_2=42\text{ms}$、$T=112\text{ms}$，数值差 $10^6$ 倍；已按题干 $C=10\text{pF}$ 更正。波形如解题图 7.23 所示：

[原卷附图：题解图 7.23]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-ans14.webp)

### 第24题

#### 题目

7.24 555 定时器和 74LS14 组成题图 7.24 所示电路。已知 74LS14 的 $V_{T+}=1.7\text{V}$，$V_{T-}=0.9\text{V}$，$V_{OH}=3.6\text{V}$，$V_{OL}=0.3\text{V}$。电路元件参数为 $R_1=R_2=10\text{k}\Omega$，$C_1=C_2=0.2\mu\text{F}$，$V_R=3.6\text{V}$。（1）74LS14 和 $R_1$、$C_1$ 组成何种功能电路？并求其电路主要参数。（2）555 定时器组成何种功能电路？并求其电路主要参数。（3）说明电路中 $V_R$ 和 $R_d$、$C_d$ 的作用。

[原卷附图：题图 7.24]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch7-14.webp)

#### 答案与解析

**正确答案：（1）多谐振荡器，$T=2.39\text{ms}$，$q=29.3\%$；（2）555 定时器组成单稳态触发器，$T_W=2.2\text{ms}$；（3）$V_R$ 保证 $\overline{TR}$ 稳态时为高电平，$R_d$、$C_d$ 的作用是把 $V_{o1}$ 宽脉冲变为窄脉冲（微分电路）。**

原卷正确。
