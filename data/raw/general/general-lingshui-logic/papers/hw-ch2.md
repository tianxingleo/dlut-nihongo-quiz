# hw-ch2

> 来源：`第2章 逻辑门电路－习题答案.pdf`（共14页，25题）

## 题组一：门功能与波形分析（2.1～2.6）

### 第1题

#### 题目

（原题2.1）题图2.1(a)画出了几种两输入端的门电路，试对应题图2.1(b)中的A、B波形画出各门的输出$F_1\sim F_6$的波形。[原卷附图：6种两输入门电路与A、B输入波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-01.webp)

#### 答案与解析

**正确答案：$F_1=AB$，$F_2=A+B$，$F_3=\overline{AB}$，$F_4=\overline{A+B}$，$F_5=A\oplus B$，$F_6=A\odot B$；输出波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans01.webp)

6个门依次为与门、或门、与非门、或非门、异或门、同或门。分段对照A、B波形：$F_1$仅在A、B同为1时为1；$F_2$在A、B任一为1时为1；$F_3$、$F_4$分别为$F_1$、$F_2$取反；$F_5$在A、B相异时为1；$F_6$在A、B相同时为1。

### 第2题

#### 题目

（原题2.2）求题图2.2所示电路的输出逻辑函数$F_1$、$F_2$。[原卷附图：多级与/或/非门组合电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-02.webp)

#### 答案与解析

**正确答案：$F_1=xyz+(x+y+z)\cdot\overline{xz+xy+yz}$；$F_2=xz+xy+yz$。**

逐级写出：左上与门输出$xyz$；左中或门输出$x+y+z$；下方三个与门输出分别为$xz$、$xy$、$yz$，经或门得$F_2=xz+xy+yz$；$F_2$再经非门与$(x+y+z)$相与，最后与$xyz$相或，得$F_1=xyz+(x+y+z)\cdot\overline{xz+xy+yz}$。

### 第3题

#### 题目

（原题2.3）题图2.3中的电路均为TTL门电路，试写出各电路输出$Y_1\sim Y_8$状态。[原卷附图：8种TTL门接法]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-03.webp)

#### 答案与解析

**正确答案：$Y_1=0$，$Y_2=0$，$Y_3=$Hi-Z，$Y_4=0$，$Y_5=0$，$Y_6=0$，$Y_7=0$，$Y_8=0$。**

TTL输入悬空或经大电阻接地相当于高电平1（$5V/3.6V/3V/2V$为1，$0.3V$为0）。$Y_1$：与非门输入$1,1,1$，输出0。$Y_2$：与非门第三输入经$20k\Omega$接地约相当于1，输出$\overline{1\cdot 1\cdot 1}=0$。$Y_3$：三态门使能端无效，输出高阻Hi-Z。$Y_4$：三态门使能有效、数据全1，输出0。$Y_5$：或非门输入$0$与经$10k\Omega$接地端（约1），输出0。$Y_6$：或非门一输入悬空（约1），输出0。$Y_7$：或非门输入$3.6V(1)$与经$5.1k\Omega$接$5V$端（1），输出0。$Y_8$：与或非门上与项$5V\cdot 0.3V=0$、下与项悬空$\cdot$悬空$=1$，输出$\overline{0+1}=0$。

### 第4题

#### 题目

（原题2.4）题图2.4中各门电路为CMOS电路，试求各电路输出端$Y_1$、$Y_2$和$Y_3$的值。[原卷附图：3种CMOS门接法]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-04.webp)

#### 答案与解析

**正确答案：$Y_1=1$，$Y_2=0$，$Y_3=0$。（原题干“$Y_1$、$Y_2$和$Y$”照录，第三个输出即$Y_3$。）**

CMOS输入阻抗极高，经电阻所接即所得。$Y_1$：与非门输入$+5V(1)$与经$20k\Omega$接地端（0），输出$\overline{1\cdot 0}=1$。$Y_2$：或非门一输入经$20k\Omega$接$V_{CC}$（1），无论另一悬空端为何值，输出均为0。$Y_3$：与或非门上与项$+4V\cdot+4V=1$、下与项接地$\cdot$接地$=0$，输出$\overline{1+0}=0$。

### 第5题

#### 题目

（原题2.5）6个门电路及A、B波形如题图2.5所示，试写出$F_1\sim F_6$的逻辑函数，并对应A、B波形画出$F_1\sim F_6$的波形。[原卷附图：6种TTL/CMOS门接法与A、B波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-05.webp)

#### 答案与解析

**正确答案：$F_1=\overline{AB}$，$F_2=1$，$F_3=1$，$F_4=\overline{AB}$，$F_5=\overline{A+B}=\bar{A}\bar{B}$（原解误作$\bar{B}$，已更正，见解析），$F_6=1$。$F_1\sim F_4$、$F_6$波形见下图，$F_5$以更正函数为准。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans05.webp)

$F_1$：TTL与非门，第三输入经$100k\Omega$接地约相当于1，$F_1=\overline{A\cdot B\cdot 1}=\overline{AB}$。$F_2$：TTL与非门第三输入经$100\Omega$接地约相当于0，$F_2=1$。$F_3$：CMOS与非门第三输入经$51k\Omega$接地为0，$F_3=1$。$F_4$：CMOS与非门第三输入经$47k\Omega$接$5V$为1，$F_4=\overline{AB}$。$F_6$：CMOS与非门第三输入经$500\Omega$接地为0，$F_6=1$。$F_5$：TTL与或非门，上与项为悬空端（约1）与A，下与项为B与经$47k\Omega$接地端（约1），故$F_5=\overline{1\cdot A+B\cdot 1}=\overline{A+B}$；原解把悬空端按0处理得$\bar{B}$，连同答案图中的$F_5$波形一并有误，更正后的$F_5$波形为A、B或非（仅A、B同为0时为1）。

### 第6题

#### 题目

（原题2.6）电路及输入波形分别如题图2.6(a)和2.6(b)所示，试对应A、B、C、x1、x2、x3波形画出F端波形。[原卷附图：三态门总线电路与输入波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-06.webp)

#### 答案与解析

**正确答案：$F=\overline{ABx_1}\cdot\overline{BCx_2}\cdot\overline{Cx_3}=\overline{ABx_1+BCx_2+Cx_3}$；F端波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans06.webp)

三个三态与非门输出线与：上门受$x_1$控制输出$\overline{ABx_1}$，中门受$x_2$控制输出$\overline{BCx_2}$，下门数据为C与1、受$x_3$控制输出$\overline{Cx_3}$，三者线与得$F=\overline{ABx_1+BCx_2+Cx_3}$。分段看波形：任一时刻只有使能有效的门决定F（$x_i=0$的门输出高阻不参与），把各段有效门的与非结果连成F波形，如答案图所示。

## 题组二：器件特性与应用（2.7～2.9）

### 第7题

#### 题目

（原题2.7）TTL与非门的扇出系数N是多少？它由拉电流负载个数决定还是由灌电流负载决定？

#### 答案与解析

**正确答案：$N\le 8$，N由灌电流负载个数决定。**

TTL与非门输出低电平时，负载门向本级灌入电流，灌电流负载能力是扇出瓶颈，$N\le 8$；输出高电平时是拉电流负载，允许个数更多，不起决定作用。故扇出系数由灌电流负载个数决定。

### 第8题

#### 题目

（原题2.8）题图2.8表示三态门用于总线传输的示意图，图中三个三态门的输出接到数据传输总线，D1D2、D3D4、…、DmDn为三态门的输入端，EN1、EN2、ENn分别为各三态门的片选输入端。试问：EN信号应如何控制，以便输入数据D1D2、D3D4、…、DmDn顺序地通过数据总线传输（画出EN1～ENn的对应波形）。[原卷附图：三态门总线传输示意图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-08.webp)

#### 答案与解析

**正确答案：分时使能：同一时刻只让一个EN有效，其余禁止，按EN1、EN2、…、ENn顺序轮流有效。传输对照如下表。**

| EN1 | EN2 | … | ENn | 传输数据 |
|---|---|---|---|---|
| 1 | 0 | … | 0 | D1D2 |
| 0 | 1 | … | 0 | D3D4 |
| … | … | … | … | … |
| 0 | 0 | … | 1 | DmDn |

三态门输出并联在总线上时，同一时刻只允许一个门处于工作态，其余必须为高阻态，否则总线冲突。EN波形为依次轮流的有效脉冲：EN1有效期间总线传输D1D2，然后EN1撤除、EN2有效传输D3D4，依此类推。

### 第9题

#### 题目

（原题2.9）某工厂生产的双互补对称反相器（4007）引出端如题图2.9所示，试分别连接成：（1）反相器；（2）三输入与非门；（3）三输入或非门。[原卷附图：4007引出端]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-09.webp)

#### 答案与解析

**正确答案：（1）取一对PMOS/NMOS接成反相器，$F_1=\bar{A}$；（2）PMOS并联、NMOS串联接成三输入与非门，$F=\overline{ABC}$；（3）PMOS串联、NMOS并联接成三输入或非门，$F=\overline{A+B+C}$。接线见下图。**

（1）反相器：

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans09a.webp)

（2）三输入与非门：

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans09b.webp)

（3）三输入或非门：

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans09c.webp)

4007内部含3对互补MOS管。接成反相器时PMOS源极接$E_D$、NMOS源极接地，两栅共输入、两漏共输出。接三输入与非门时3个PMOS并联上拉、3个NMOS串联下拉；接三输入或非门时3个PMOS串联上拉、3个NMOS并联下拉，具体引脚连接如答案图所示。

## 题组三：NMOS与OC门（2.10～2.12）

### 第10题

#### 题目

（原题2.10）按下列函数画出NMOS电路图。

$F_1=AB+CD+E(H+\bar{G})$

$F_2=(\bar{A}+B+CD)(AB+CD)$

$F_3=A\oplus B$

#### 答案与解析

**正确答案：见答案电路图。设计要点：NMOS门由 depletion 负载管上拉与增强管下拉网络构成，下拉网络按“与串联、或并联”实现函数后输出取反，$F_2$先化简为$F_2=AB+CD$再实现。**

（1）$F_1$电路：

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans10a.webp)

（2）$F_2$电路（$F_2=(\bar{A}+B+CD)(AB+CD)=AB+ABCD+BCD+CD=AB+CD$）：

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans10b.webp)

（3）$F_3$电路：

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans10c.webp)

NMOS逻辑门输出为下拉网络函数的反相。$F_1$的下拉网络实现$AB+CD+E(H+\bar{G})$（AB串、CD串、E与$(H+\bar{G})$串，三支路并），经输出反相级得原函数。$F_2$先用分配律化简为$AB+CD$（两串支并联）再实现。$F_3=A\oplus B=A\bar{B}+\bar{A}B$按两串支并联实现后反相。

### 第11题

#### 题目

（原题2.11）将两个OC门如题图2.11连接，试将各种组合下的输出电压$u_o$填入题表2.11中，并写出输出逻辑表达式。[原卷附图：两OC与非门线与电路与题表]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-11.webp)

#### 答案与解析

**正确答案：$u_o$依次为$3.6V,0.3V,3.6V,0.3V,3.6V,0.3V,0.3V,0.3V$；逻辑表达式$u_o=\overline{u_Au_B}\cdot\bar{u}_C=\overline{u_Au_B+u_C}$（表达式为独立求解，原卷只给数表）。**

| $u_A(V)$ | $u_B(V)$ | $u_C(V)$ | $u_o(V)$ |
|---|---|---|---|
| 0.3 | 0.3 | 0.3 | 3.6 |
| 0.3 | 0.3 | 3.6 | 0.3 |
| 0.3 | 3.6 | 0.3 | 3.6 |
| 0.3 | 3.6 | 3.6 | 0.3 |
| 3.6 | 0.3 | 0.3 | 3.6 |
| 3.6 | 0.3 | 3.6 | 0.3 |
| 3.6 | 3.6 | 0.3 | 0.3 |
| 3.6 | 3.6 | 3.6 | 0.3 |

两OC与非门输出线与：上门输出$\overline{u_Au_B}$，下门（单输入）输出$\bar{u}_C$。线与为低（$0.3V$）当且仅当任一门输出低，即$u_Au_B=1$或$u_C=1$；仅当两门输出皆高（$u_Au_B=0$且$u_C=0$）时$u_o$为高（$3.6V$）。故$u_o=\overline{u_Au_B}\cdot\bar{u}_C=\overline{u_Au_B+u_C}$。

### 第12题

#### 题目

（原题2.12）写出题图2.12的电路表达式，并对表达式进行简化。[原卷附图：OC门线与电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-12.webp)

#### 答案与解析

**正确答案：$Y=\overline{AB+ABC+C}=\overline{AB+C}$。**

三个OC门输出线与：上门为OC与非门输出$\overline{AB}$，中门为OC或非门输出$\overline{A+B+C}$，下门为OC非门输出$\bar{C}$。线与得$Y=\overline{AB}\cdot\overline{A+B+C}\cdot\bar{C}=\overline{AB+(A+B+C)+C}$，括号内$AB$被$A+B$吸收，$C$合并，得$Y=\overline{AB+C}$。

## 题组四：门电路综合应用（2.13～2.19）

### 第13题

#### 题目

（原题2.13）按下列函数画出CMOS电路图。

$F_1=AB+CD$

$F_2=A\oplus B$

#### 答案与解析

**正确答案：见答案电路图。设计要点：$F_1=AB+CD=\overline{\overline{AB}\cdot\overline{CD}}$，先用与非门得$\overline{AB}$、$\overline{CD}$再经与非门合成；$F_2=A\oplus B=\overline{\overline{A\bar{B}}\cdot\overline{\bar{A}B}}$，先得$A\bar{B}$、$\bar{A}B$的反相再合成。**

（1）$F_1$电路：

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans13a.webp)

（2）$F_2$电路：

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans13b.webp)

CMOS基本门输出带反相，复杂函数分两级实现。$F_1$第一级用两个与非门产生$\overline{AB}$、$\overline{CD}$，第二级与非门输出$\overline{\overline{AB}\cdot\overline{CD}}=AB+CD$。$F_2=A\bar{B}+\bar{A}B$，第一级产生$\overline{A\bar{B}}$、$\overline{\bar{A}B}$（需$\bar{A}$、$\bar{B}$，由反相器提供），第二级与非门输出$A\bar{B}+\bar{A}B=A\oplus B$。

### 第14题

#### 题目

（原题2.14）TTL与非门输入端悬空相当于什么电平？输入端阈值电压VT等于多少？输出端F=0时，能带动几个同类型TTL与非门？负载个数超出扇出系数越多，输出F变得越高还是越低？

#### 答案与解析

**正确答案：TTL与非门输入端悬空相当于高电平；输入端阈值电压$V_T=1.4V$；输出端F=0时能带动8个同类型TTL与非门；负载个数超出扇出系数越多，输出F变得越高。**

TTL输入悬空时输入级截止，等效高电平。电压传输特性的阈值（转折区中点）$V_T\approx 1.4V$。输出低电平时灌电流受限，扇出$N\le 8$。负载超过扇出时，输出级灌入电流过大、低电平上漂，输出F变得越高（低电平噪声容限恶化）。

### 第15题

#### 题目

（原题2.15）题图2.15中，G1为TTL三态门，G2为TTL非门，K为开关，电压表内阻为$200k\Omega$。求下列情况下，电压表读数F1和G2输出电压F2分别为多少？（1）$A=0.3V$，$B=0.3V$，$C=0.3V$，K接通。（2）$A=0.3V$，$B=3.6V$，$C=0.3V$，K断开。（3）$A=3.6V$，$B=0.3V$，$C=3.6V$，K接通。（4）$A=B=0V$，$C=3.6V$，K断开。（5）$A=B=3.63V$，$C=0.3V$，K接通。[原卷附图：三态门-开关-非门测量电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-15.webp)

#### 答案与解析

**正确答案：（1）F1=3.6V，F2=0V；（2）F1=3.6V，F2=0V；（3）F1=3.6V，F2=0V（原卷C值疑为笔误，见解析）；（4）F1无读数，F2=0V；（5）F1=0V，F2=3.6V。**

G1为使能低有效的三态与非门（数据A、B，使能$\overline{EN}=C$）。（1）使能有效，F1$=\overline{0\cdot 0}=1$即$3.6V$，K接通，F2$=\bar{1}=0V$。（2）使能有效，F1$=\overline{0\cdot 1}=1$即$3.6V$，K断开则G2输入悬空约相当于1，F2$=0V$。（4）$\overline{EN}=3.6V$禁止，G1高阻，K又断开，电压表无读数，G2输入悬空，F2$=0V$。（5）使能有效，F1$=\overline{1\cdot 1}=0V$，F2$=3.6V$。（3）按卷面$C=3.6V$使能应禁止、F1应无确定高电平读数，与卷面答案F1$=3.6V$矛盾；仅当$C=0.3V$（使能有效）时F1$=\overline{1\cdot 0}=1$即$3.6V$、F2$=0V$，故原卷（3）的C值疑为笔误，照录卷面答案。

### 第16题

#### 题目

（原题2.16）电路如题图2.16(a)所示，试对应2.16(b)的输入波形画出F1、F2的对应波形。[原卷附图：三态门组合电路与B、A、EN输入波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-16.webp)

#### 答案与解析

**正确答案：EN=0时$F_1=\overline{A+\bar{B}}$，$F_2=\overline{A\cdot\bar{B}}=\bar{A}+B$；EN=1时$F_1=1$，$F_2=\bar{A}$。波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans16.webp)

三态门受EN控制：EN$=0$时工作，输出参与后级运算得$F_1=\overline{A+\bar{B}}$、$F_2=\bar{A}+B$；EN$=1$时高阻，后级输入悬空约相当于1，得$F_1=1$、$F_2=\bar{A}$。分EN$=0/1$两段，分别按对应函数对照A、B波形画出F1、F2，如答案图所示。

### 第17题

#### 题目

（原题2.17）写出题图2.17中NMOS电路的逻辑表达式。[原卷附图：3种NMOS门电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-17.webp)

#### 答案与解析

**正确答案：（a）$Y_1=\overline{\bar{A}+\bar{B}+\bar{C}}=ABC$；（b）$Y_2=\overline{\overline{A+B}}=A+B$；（c）$Y_3=\overline{\overline{A\oplus B}}=A\oplus B$。**

NMOS门输出为下拉网络函数的反相。（a）下拉三支路并联，导通条件为$\bar{A}+\bar{B}+\bar{C}$，输出再经反相级得$Y_1=ABC$。（b）第一级输出$\overline{A+B}$，第二级反相得$Y_2=A+B$。（c）第一级输出$\overline{A\oplus B}$（同或），第二级反相得$Y_3=A\oplus B$。

### 第18题

#### 题目

（原题2.18）写出题图2.18(a)～(c)中各TTL电路的输出逻辑表达式F1、F2和F3，并对应题图2.18(d)所示的输入A、B、C波形画出F1、F2、F3波形。[原卷附图：传输门组合电路与A、B、C输入波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-18.webp)

#### 答案与解析

**正确答案：（a）$C=1$时$F_1=A\oplus C=\bar{A}$，$C=0$时$F_1=1\oplus 0=1$，即$F_1=\overline{AC}=\bar{A}+\bar{C}$；（b）$C=1$时$F_2=\overline{AB}$，$C=0$时$F_2=\bar{A}$，即$F_2=\bar{A}+\bar{B}C$；（c）$F_3\equiv 1$。波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans18.webp)

传输门TG由C、$\bar{C}$控制通断，相当于C控制的二选一。（a）$C=1$时TG导通，$F_1$为A经异或非门（另一输入C$=1$）即$\bar{A}$；$C=0$时TG截止，后级输入悬空约1，输出1；合并$F_1=C\bar{A}+\bar{C}=\bar{A}+\bar{C}=\overline{AC}$。（b）$C=1$时$F_2=\overline{AB}$，$C=0$时$F_2=\bar{A}$，合并$F_2=C\overline{AB}+\bar{C}\bar{A}=\bar{A}+\bar{B}C$。（c）C取何值输出恒1。按各函数对照A、B、C波形即得答案波形。

### 第19题

#### 题目

（原题2.19）题图2.19中，G1、G2为“线与”的两个TTL OC门，G3、G4、G5为三个TTL与非门，若G1、G2皆输出低电平时，允许灌入的电流IOL为15mA；G1、G2门皆输出高电平时允许的IOH小于200μA。G3、G4和G5它们的低电平输入电流为IIL=1.1mA，高电平输入电流IIH=5μA。Ec（VCC）=5V，要求OC门输出的高电平VOH≥3.2V，低电平VOL≤0.4V，求负载电阻RL应选多大。[原卷附图：OC线与带载电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-19.webp)

#### 答案与解析

**正确答案：$0.39k\Omega\le R_L\le 3.27k\Omega$，可取$R_L=1\sim 2k\Omega$。**

输出高时$R_L$电流向$n=2$个OC门漏入与$m=3$个负载灌入：$R_{Lmax}=(V_{CC}-V_{OHmin})/(nI_{OH}+mI_{IH})=(5.0-3.2)/(2\times 0.2+3\times 0.05)\times 10^3=3.27k\Omega$。输出低时$R_L$电流与负载灌电流一并流入导通OC门：$R_{Lmin}=(V_{CC}-V_{OLmax})/(I_{OL}-mI_{IL})=(5.0-0.4)/(15-3\times 1.1)\times 10^3=0.39k\Omega$。$R_L$须介于两者之间，取$1\sim 2k\Omega$。

## 题组五：电路分析与变换（2.20～2.25）

### 第20题

#### 题目

（原题2.20）写出题图2.20(a)～(c)各TTL门电路的输出逻辑表达式F1、F2和F3。[原卷附图：3种TTL门内部电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-20ab.webp)

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-20c.webp)

#### 答案与解析

**正确答案：（a）$F_1=\overline{A+A'}$；（b）$F_2=\overline{A_1A_2A_3+A_1'A_2'A_3'}$（原卷误写作$F_1$，应为$F_2$）；（c）$F_3=\overline{AB}\cdot\overline{\overline{AB}}=(\bar{A}+\bar{B})(A+B)=A\bar{B}+\bar{A}B=A\oplus B$。**

（a）输入级或结构：任一输入高则对应管导通，输出低，故$F_1=\overline{A+A'}$（恒为0，常用于说明或非接法）。（b）上下两组输入管分别构成$A_1A_2A_3$与$A_1'A_2'A_3'$的与或非关系，$F_2=\overline{A_1A_2A_3+A_1'A_2'A_3'}$。（c）两与非门线与（内接线与结构）：$F_3=\overline{AB}\cdot\overline{\overline{AB}}$，展开$(\bar{A}+\bar{B})(A+B)=A\bar{B}+\bar{A}B=A\oplus B$。

### 第21题

#### 题目

（原题2.21）写出题图2.21中CMOS电路的输出逻辑表达式F1和F2。[原卷附图：2种CMOS复杂门电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-21.webp)

#### 答案与解析

**正确答案：$F_1=A+B+C$；$F_2=xyz$。**

CMOS复杂门：下拉NMOS网络“串为与、并为或”，输出为下拉函数取反后再视级数而定。（a）下拉网络导通条件经两级反相化简得$F_1=A+B+C$。（b）下拉网络为$x,y,z$三管串联再经两级反相，得$F_2=xyz$。

### 第22题

#### 题目

（原题2.22）画出实现下列逻辑函数的CMOS电路。

$F_1(A、B、C)=AB+C$

$F_2(A、B、C)=AB+CD$（原卷如此，$F_2$含未列入自变量的$D$，照录）

#### 答案与解析

**正确答案：见答案电路图。设计要点：$F_1=AB+C=\overline{\overline{AB+C}}$，下拉网络实现$\overline{AB+C}$后反相；$F_2=AB+CD$按两与项或结构分两级实现。**

1．$F_1$电路：

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans22a.webp)

2．$F_2$电路：

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans22b.webp)

$F_1=AB+C$：第一级CMOS复杂门下拉网络实现$\overline{AB+C}$（AB串支与C支并联），第二级反相器得原函数。$F_2=AB+CD$：第一级产生$\overline{AB}$、$\overline{CD}$（各为一与非门），第二级与非门输出$\overline{\overline{AB}\cdot\overline{CD}}=AB+CD$；注意原卷$F_2$自变量写作$(A、B、C)$却含$D$，实现时按四变量$(A、B、C、D)$接线。

### 第23题

#### 题目

（原题2.23）简述CMOS电路驱动TTL电路和TTL电路驱动CMOS电路的技术要求。

#### 答案与解析

**正确答案：1．CMOS驱动TTL：CC4000系列可直接驱动CT4000系列（电平与电流均匹配）；不能直接驱动CT1000系列（$I_{OL}<I_{IL}$），需电平变换电路（如CC4049、CC4050）或输出端加电流放大器。2．TTL驱动CMOS：TTL的$V_{OH}$小于CMOS的$V_{IH}$，不能直接驱动，应加接上拉电阻$R_{UF}$提高输出高电平（CT1000系列$R_{UF}$取$209\Omega\sim 4.7k\Omega$）；若CMOS电源$E_D>5V$则须加电平变换电路。上拉接法见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans23.webp)

接口匹配原则：驱动门的高低电平要落入负载门的输入电平范围，且驱动电流要覆盖负载电流。CMOS的$V_{OH}=4.95V>V_{IH}(2V)$、$V_{OL}=0.05V<V_{IL}(0.8V)$、$I_{OH}=0.5mA>I_{IH}(20\mu A)$，满足CT4000要求可直接驱动；但$I_{OL}<I_{IL}$不满足CT1000要求，需变换或放大。TTL驱动CMOS的主要矛盾是$V_{OH}$不够高，加接上拉电阻$R_{UF}$到$E_D$可把高电平提上去，如答案图所示（TTL输出经$R_{UF}$上拉后接CMOS输入）。

### 第24题

#### 题目

（原题2.24）把题图2.24所示的或非门电路变成与或门电路。[原卷附图：或非门构成的逻辑电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-24.webp)

#### 答案与解析

**正确答案：变换后的与或门电路见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans24.webp)

变换依据：偶数级或非等效于与或（两级求反还原），奇数级或非等效于或非。把原电路中相邻两级或非门改画为一级与门后跟一级或门（注意输入端取反圈的移动与抵消），逐级替换即得与或门电路，如答案图所示，变换前后逻辑功能不变。

### 第25题

#### 题目

（原题2.25）把题图2.25所示的门电路变换成与非门电路。[原卷附图：与/或/非门构成的逻辑电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-25.webp)

#### 答案与解析

**正确答案：变换后的与非门电路见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch2-ans25.webp)

变换依据：与或结构加三圈（与门输出加圈、或门输入加圈、或门输出加圈）即化为与非-与非结构，非门用与非门接成反相器代替。把原电路的与门、或门按此规则替换为与非门，输入变量的反变量同样用与非门接成的反相器产生，即得全与非门电路，如答案图所示。（原文件该页右侧有一条“设置格式”审阅批注，与题目无关，转写时略去。）
