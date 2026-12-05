# hw-ch4

> 来源：数字电路与系统第三版课后答案第四章组合逻辑电路（大书 p61～89），共 40 题。

## 题组一：组合电路分析（4.1～4.9）

### 第1题

#### 题目

4.1 分析题图 4.1 所示的电路，写出 $Y$ 的逻辑表达式。

[原卷附图：题图 4.1]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-01.webp)

#### 答案与解析

**正确答案：$Y=\bar{A}B+\bar{B}A=A\oplus B$。**

在图中标出各级输出 $T_1\sim T_4$（见下图），有

[原卷附图：4.1 解图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans01.webp)

$$T_1=\bar{A},\quad T_2=\bar{B}$$
$$T_3=\overline{T_1B}=\overline{\bar{A}B},\quad T_4=\overline{T_2A}=\overline{\bar{B}A}$$
$$Y=\overline{T_3T_4}=\bar{A}B+\bar{B}A=A\oplus B$$

即该电路实现异或功能。原卷正确。

### 第2题

#### 题目

4.2 求题图 4.2 所示电路中 $F$ 的逻辑表达式，化简成最简与或式，列出真值表，分析其逻辑功能，设计出全部改用与非门实现这一逻辑功能的电路。

[原卷附图：题图 4.2]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-02.webp)

#### 答案与解析

**正确答案：$F=\bar{A}\bar{B}\bar{C}+ABC$，三人一致电路；与非门实现见下图。**

在图中标出各级输出 $T_1\sim T_5$（见下图），有

[原卷附图：4.2 解图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans02.webp)

$$T_1=AC,\quad T_2=\bar{B},\quad T_3=A+C$$
$$T_4=\overline{T_1+T_2}=\overline{AC+\bar{B}}=(\bar{A}+\bar{C})B,\quad T_5=\overline{T_2T_3}=\overline{\bar{B}(A+C)}$$
$$F=T_4\oplus T_5=\bar{A}\bar{B}\bar{C}+ABC$$

真值表如下（$F=1$ 当且仅当 $ABC=000$ 或 $111$）：

| $A$ | $B$ | $C$ | $F$ |
|---|---|---|---|
| 0 | 0 | 0 | 1 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 |

显然此电路可实现三人一致功能。$F=\bar{A}\bar{B}\bar{C}+ABC=\overline{\overline{\bar{A}\bar{B}\bar{C}}\cdot\overline{ABC}}$，与非门逻辑电路如下：

[原卷附图：4.2 与非门电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans03.webp)

原卷正确。

### 第3题

#### 题目

4.3 分析题图 4.3 所示电路。

[原卷附图：题图 4.3]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-03.webp)

#### 答案与解析

**正确答案：$F_2=ABC$，$F_1=AB+C$。**

在图中标出各级输出 $T_1\sim T_7$（见下图），有

[原卷附图：4.3 解图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans04.webp)

$$T_1=T_2=AB$$
$$T_3=T_2C=ABC,\quad T_4=T_2+C=AB+C,\quad T_5=T_1C=ABC$$
$$F_2=T_1T_3=ABC$$
$$T_6=\bar{F}_2=\overline{ABC}$$

$T_7=T_4T_6=(AB+C)\overline{ABC}=ABC\bar{}+\bar{A}C+\bar{B}C$。注：原卷此处中间项印成 $\bar{A}\bar{C}$，系笔误（应为 $\bar{A}C$，否则 $F_1\neq AB+C$，且与原卷卡诺图不符）；已更正。

$$F_1=T_5+T_7=ABC+ABC\bar{}+\bar{A}C+\bar{B}C=AB+C$$

$F_1$ 卡诺图如下：

[原卷附图：4.3 $F_1$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans05.webp)

### 第4题

#### 题目

4.4 分析题图 4.4 所示电路，求输出 $F$ 的逻辑函数表达式并化简，用最少的或非门实现。

[原卷附图：题图 4.4]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-04.webp)

#### 答案与解析

**正确答案：$F=\bar{A}+\bar{B}=\overline{AB}$，或非门实现见下图。**

在图中标出各级输出 $T_1\sim T_3$（见下图），有

[原卷附图：4.4 解图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans06.webp)

$$T_1=\overline{A+B+C},\quad T_2=\overline{A+\bar{B}}$$
$$T_3=\overline{\bar{B}+T_1+T_2}$$
$$F=\bar{T}_3=\bar{B}+T_1+T_2=\bar{B}+\overline{A+B+C}+\overline{A+\bar{B}}=\bar{A}+\bar{B}$$

其或非门形式如下：

[原卷附图：4.4 或非门电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans07.webp)

原卷正确。

### 第5题

#### 题目

4.5 分析题图 4.5 所示电路，说明其逻辑功能。

[原卷附图：题图 4.5]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-05.webp)

#### 答案与解析

**正确答案：二位全加器；$S_0=A_0\oplus B_0$，$C_1=A_0B_0$，$S_1=A_1\oplus B_1\oplus C_1$，$C_2=A_1B_1+A_1C_1+B_1C_1$。**

在图中标出各级输出 $T_1\sim T_5$（见下图），有

[原卷附图：4.5 解图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans08.webp)

$$T_1=A_0\oplus B_0,\quad T_2=A_0B_0$$
$$T_3=A_1\oplus B_1,\quad T_4=A_1B_1$$
$$T_5=T_2T_3$$
$$S_0=T_1=A_0\oplus B_0$$
$$C_1=T_2=A_0B_0$$
$$S_1=T_2\oplus T_3=A_1\oplus B_1\oplus C_1$$
$$C_2=T_4+T_5=A_1B_1+A_1C_1+B_1C_1$$

此图可实现二位全加器的功能。原卷正确。

### 第6题

#### 题目

4.6 分析题图 4.6 所示电路（74138），说明其逻辑功能。

[原卷附图：题图 4.6]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-06.webp)

#### 答案与解析

**正确答案：一位比较器；$F_1=A\bar{B}$（$A>B$），$F_2=\bar{A}\bar{B}+AB$（$A=B$），$F_3=\bar{A}B$（$A<B$）。**

根据 74138 功能表，$A_2=0$，$A_1=A$，$A_0=B$，有

$$F_1=m_2|_{A_2=0}=\bar{A}_2A_1\bar{A}_0|_{A_2=0}=A\bar{B}$$
$$F_2=m_0+m_3=(\bar{A}_2\bar{A}_1\bar{A}_0+A_2A_1A_0)|_{A_2=0}=\bar{A}_1\bar{A}_0+A_1A_0=\bar{A}\bar{B}+AB$$
$$F_3=m_1|_{A_2=0}=\bar{A}_2\bar{A}_1A_0|_{A_2=0}=\bar{A}B$$

注：$F_3$ 门实际输入为 $\bar{Y}_1$、$\bar{Y}_4$，即 $F_3=m_1+m_4$，但 $A_2=0$ 时 $m_4\equiv 0$，故 $F_3=m_1$，结论正确。电路为一位比较器。原卷正确。

### 第7题

#### 题目

4.7 一个由 3 线-8 线译码器和与非门组成的电路如题图 4.7 所示，试写出 $Y_1$ 和 $Y_2$ 的逻辑表达式。

[原卷附图：题图 4.7]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-07.webp)

#### 答案与解析

**正确答案：$Y_1=\bar{A}\bar{C}+\bar{B}C$（原卷第二项 $\bar{B}\bar{C}$ 有误，已更正），$Y_2=\bar{A}B\bar{C}+A\bar{B}$。**

根据 74138 功能表（$A_2=A$，$A_1=B$，$A_0=C$），有

$$Y_1=\overline{\bar{Y}_0\bar{Y}_1\bar{Y}_2\bar{Y}_5}=m_0+m_1+m_2+m_5=\bar{A}\bar{C}+\bar{B}C$$
$$Y_2=\overline{\bar{Y}_2\bar{Y}_4\bar{Y}_5}=m_2+m_4+m_5=\bar{A}B\bar{C}+A\bar{B}$$

注：原卷 $Y_1=\bar{A}\bar{C}+B\bar{C}$ 有误——$B\bar{C}=m_2+m_6$ 含 $0$ 项 $m_6$ 且漏 $1$ 项 $m_1$、$m_5$；正确圈法为 $(m_0,m_2)+(m_1,m_5)$，即 $\bar{A}\bar{C}+\bar{B}C$。卡诺图如下：

[原卷附图：4.7 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans09.webp)

### 第8题

#### 题目

4.8 八选一数据选择器电路如题图 4.8 所示，其中 $ABC$ 为地址，$D_0\sim D_7$ 为数据输入，试写出输出 $Y$ 的逻辑表达式。

[原卷附图：题图 4.8]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-08.webp)

#### 答案与解析

**正确答案：$Y=m_1+m_4+m_5=\bar{B}C+A\bar{B}$。**

根据 74151 功能表（$A_2=A$，$A_1=B$，$A_0=C$；$D_1=D_4=D_5=1$，其余为 $0$），有

$$Y=m_1+m_4+m_5=\bar{B}C+A\bar{B}$$

卡诺图如下：

[原卷附图：4.8 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans10.webp)

原卷正确。

### 第9题

#### 题目

4.9 假如已知一个组合逻辑电路的输入 $A$、$B$、$C$ 和输出 $F$ 的波形如题图 4.9 所示，试用最少的逻辑门实现输出函数 $F$。

[原卷附图：题图 4.9]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-09.webp)

#### 答案与解析

**正确答案：$F=\sum_m(1,2,6,7)=\bar{A}\bar{B}C+B\bar{C}+AB$，与非门实现见下图。**

由波形图得到真值表如下：

| $A$ | $B$ | $C$ | $F$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |

$$F=\sum_m(1,2,6,7)=\bar{A}\bar{B}C+B\bar{C}+AB$$

卡诺图与逻辑图如下：

[原卷附图：4.9 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans11.webp)

[原卷附图：4.9 与非门电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans12.webp)

原卷正确。

## 题组二：组合电路设计（一）（4.10～4.18）

### 第10题

#### 题目

4.10 试用与非门设计一个组合电路，其输入 $A$、$B$、$C$ 及输出 $F_A$、$F_B$、$F_C$ 波形如题图 4.10 所示。

[原卷附图：题图 4.10]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-10.webp)

#### 答案与解析

**正确答案：$F_A=BC$，$F_B=AC$，$F_C=AB$；与非门实现见下图。**

由波形图得到真值表如下（$000$ 与 $111$ 未出现，作约束项）：

| $A$ | $B$ | $C$ | $F_A$ | $F_B$ | $F_C$ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | X | X | X |
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 |
| 1 | 1 | 1 | X | X | X |

卡诺图如下：

[原卷附图：4.10 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans13.webp)

$$F_A=BC,\quad F_B=AC,\quad F_C=AB$$

逻辑电路图如下：

[原卷附图：4.10 与非门电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans14.webp)

原卷正确。

### 第11题

#### 题目

4.11 组合电路有四个输入 $A$、$B$、$C$、$D$ 和一个输出 $Y$。当满足下面三个条件中任一个时，输出 $Y$ 都等于 1：（1）所有输入都等于 1；（2）没有一个输入等于 1；（3）奇数个输入等于 1。写出输出 $Y$ 的最简与或表达式。

#### 答案与解析

**正确答案：$Y=\bar{A}\bar{B}\bar{D}+\bar{A}\bar{B}\bar{C}+\bar{A}\bar{C}\bar{D}+\bar{B}\bar{C}\bar{D}+ABD+ABC+BCD+ACD$（原卷第二项漏非号，已更正）。**

根据题意写出真值表，$Y=\sum_m(0,1,2,4,7,8,11,13,14,15)$：

| $A$ | $B$ | $C$ | $D$ | $Y$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 0 | 0 | 1 | 1 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |

通过卡诺图化简得（$m_0$ 侧四个 2 圈 $(m_0,m_2)$、$(m_0,m_1)$、$(m_0,m_4)$、$(m_0,m_8)$ 与 $m_{15}$ 侧四个 2 圈 $(m_7,m_{15})$、$(m_{11},m_{15})$、$(m_{13},m_{15})$、$(m_{14},m_{15})$ 均为本质项）：

$$Y=\bar{A}\bar{B}\bar{D}+\bar{A}\bar{B}\bar{C}+\bar{A}\bar{C}\bar{D}+\bar{B}\bar{C}\bar{D}+ABD+ABC+BCD+ACD$$

[原卷附图：4.11 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans15.webp)

注：原卷第二项印成 $\bar{A}\bar{B}C$（含 $0$ 项 $m_3$），系 $C$ 上漏非号；$(m_0,m_1)$ 圈应为 $\bar{A}\bar{B}\bar{C}$，已更正。

### 第12题

#### 题目

4.12 试用与非门组成半加器，用与非门和非门组成全加器。

#### 答案与解析

**正确答案：半加器 $S=A\oplus B=\overline{\overline{A\bar{B}}\cdot\overline{\bar{A}B}}$，$C=AB=\overline{\overline{AB}}$；全加器 $S=\sum_m(1,2,4,7)$、$C_{i+1}=AB+BC_i+AC_i$ 的与非-与非式见下，逻辑图见下图。**

半加器

$$S=A\oplus B=\overline{\overline{A\bar{B}}\cdot\overline{\bar{A}B}}$$
$$C=AB=\overline{\overline{AB}}$$

全加器

$$S=A\oplus B\oplus C_i=\sum_m(1,2,4,7)=\overline{\bar{m}_1\bar{m}_2\bar{m}_4\bar{m}_7}$$
$$C_{i+1}=AB+BC_i+AC_i=\overline{\overline{AB}\cdot\overline{BC_i}\cdot\overline{AC_i}}$$

半加器和全加器的逻辑图分别如下左图和右图：

[原卷附图：4.12 逻辑图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans16.webp)

原卷正确。

### 第13题

#### 题目

4.13 试用与非门设计一个组合电路，输入是三位二进制数，输出是输入的平方。

#### 答案与解析

**正确答案：$F_1=AB$，$F_2=A\bar{B}+AC$，$F_3=\bar{A}BC+A\bar{B}C$，$F_4=\bar{A}B\bar{C}+AB\bar{C}$，$F_5=0$，$F_6=C$；逻辑图见下图。**

设输入为 $A,B,C$，输出为 $F_1,F_2,F_3,F_4,F_5,F_6$（$F_1$ 为最高位），则

| $A$ | $B$ | $C$ | $F_1$ | $F_2$ | $F_3$ | $F_4$ | $F_5$ | $F_6$ |
|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 | 0 | 1 | 0 | 0 | 1 |
| 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

从而

$$F_1=m_6+m_7=AB=\overline{\overline{AB}}$$
$$F_2=m_4+m_5+m_7=A\bar{B}+AC=\overline{\overline{A\bar{B}}\cdot\overline{AC}}$$
$$F_3=m_3+m_5=\bar{A}BC+A\bar{B}C=\overline{\overline{\bar{A}BC}\cdot\overline{A\bar{B}C}}$$
$$F_4=m_2+m_6=\bar{A}B\bar{C}+AB\bar{C}=\overline{\overline{\bar{A}B\bar{C}}\cdot\overline{AB\bar{C}}}$$
$$F_5=0$$
$$F_6=m_1+m_3+m_5+m_7=C$$

逻辑电路图如下（$F_5=0$，$F_6=C$ 直接引线）：

[原卷附图：4.13 逻辑图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans17.webp)

原卷正确。

### 第14题

#### 题目

4.14 试用与非门设计一个组合电路，输入是四位二进制数，输出是输入的补码。

#### 答案与解析

**正确答案：$Y_1=\bar{A}B+\bar{A}C+\bar{A}D+A\bar{B}\bar{C}\bar{D}$，$Y_2=\bar{B}C+\bar{B}D+B\bar{C}\bar{D}$，$Y_3=\bar{C}D+C\bar{D}$，$Y_4=D$；逻辑图见下图。**

设输入为 $A,B,C,D$，输出为 $Y_1,Y_2,Y_3,Y_4$，真值表为 $Y=(16-X)\bmod 16$（$X=0$ 时 $Y=0$），经核对 16 行全对。卡诺图如下：

[原卷附图：4.14 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans18.webp)

$$Y_1=\bar{A}B+\bar{A}C+\bar{A}D+A\bar{B}\bar{C}\bar{D}=\overline{\overline{\bar{A}B}\cdot\overline{\bar{A}C}\cdot\overline{\bar{A}D}\cdot\overline{A\bar{B}\bar{C}\bar{D}}}$$
$$Y_2=\bar{B}C+\bar{B}D+B\bar{C}\bar{D}=\overline{\overline{\bar{B}C}\cdot\overline{\bar{B}D}\cdot\overline{B\bar{C}\bar{D}}}$$
$$Y_3=\bar{C}D+C\bar{D}=\overline{\overline{\bar{C}D}\cdot\overline{C\bar{D}}}$$
$$Y_4=D$$

逻辑电路图如下：

[原卷附图：4.14 逻辑图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans19.webp)

原卷正确。

### 第15题

#### 题目

4.15 试用与非门设计三变量不一致电路（输入端只提供原变量）。

#### 答案与解析

**正确答案：$F=\bar{A}B+A\bar{C}+\bar{B}C=\overline{\overline{\bar{A}B}\cdot\overline{A\bar{C}}\cdot\overline{\bar{B}C}}$，逻辑图见下图。**

设输入为 $A,B,C$，输出为 $F$，则 $F=\sum_m(1,2,3,4,5,6)$（除 $000$、$111$ 外全 $1$）。卡诺图如下：

[原卷附图：4.15 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans20.webp)

$$F=\bar{A}B+A\bar{C}+\bar{B}C=\overline{\overline{\bar{A}B}\cdot\overline{A\bar{C}}\cdot\overline{\bar{B}C}}$$

逻辑电路图如下（反变量用与非门接成非门产生）：

[原卷附图：4.15 逻辑图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans21.webp)

原卷正确。

### 第16题

#### 题目

4.16 74148 是 8 线-3 线优先编码器，若电路连接如题图 4.16 时，输出 $W$、$Z$、$B_2$、$B_1$、$B_0$ 的状态各是高电平还是低电平？

[原卷附图：题图 4.16]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-11.webp)

#### 答案与解析

**正确答案：$W=1$（高），$Z=0$（低），$B_2B_1B_0=001$（原卷 $W$、$Z$ 颠倒，已更正）。**

$\bar{ST}=0$ 使能；低有效输入中 $\bar{I}_3=\bar{I}_4=\bar{I}_6=0$，最高优先为 $\bar{I}_6$，编码输出（反码）$B_2B_1B_0=001$。有编码请求时选通输出 $Y_S=0$、扩展输出 $Y_{EX}=1$，而 $Z$ 接 $Y_S$、$W$ 接 $Y_{EX}$，故 $Z=0$（低电平）、$W=1$（高电平）。原卷 $W=0$、$Z=1$ 颠倒，已更正。

### 第17题

#### 题目

4.17 在优先编码器 74148 电路中（参见题图 4.16），当 $(ST,\bar{I}_7,\bar{I}_6,\bar{I}_5,\bar{I}_4,\bar{I}_3,\bar{I}_2,\bar{I}_1,\bar{I}_0)=(0,1,0,1,0,1,0,1,1)$ 时，给出其输出代码 $(Y_S,\bar{Y}_{EX},\bar{Y}_2\bar{Y}_1\bar{Y}_0)$。

#### 答案与解析

**正确答案：$(Y_S,\bar{Y}_{EX},\bar{Y}_2\bar{Y}_1\bar{Y}_0)=(0,0,0,0,1)$（原卷 $Y_S=1$ 有误，已更正）。**

$ST=0$ 使能；低有效输入 $\bar{I}_6=\bar{I}_4=\bar{I}_2=0$，最高优先为 $\bar{I}_6$，故 $\bar{Y}_2\bar{Y}_1\bar{Y}_0=001$；有编码请求时 $Y_S=0$，$Y_{EX}=1$（即 $\bar{Y}_{EX}=0$）。原卷 $Y_S=1$ 有误，已更正。

### 第18题

#### 题目

4.18 某产品有 $A$、$B$、$C$、$D$ 四项质量指标。规定：$A$ 必须满足要求，其它三项中只要有任意两项满足要求，产品算合格。试设计一个组合电路以实现上述功能。

#### 答案与解析

**正确答案：$F=\sum_m(11,13,14,15)=ABD+ABC+ACD$，逻辑图略。**

设 $A$、$B$、$C$、$D$ 满足要求为 $1$，产品合格 $F$ 为 $1$。$F=1$ 当且仅当 $A=1$ 且 $B$、$C$、$D$ 中至少两项为 $1$，即 $F=\sum_m(11,13,14,15)$。卡诺图如下：

[原卷附图：4.18 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans22.webp)

$$F=ABD+ABC+ACD$$

三个 2 圈 $(m_{11},m_{15})$、$(m_{13},m_{15})$、$(m_{14},m_{15})$ 均为本质项，最简。逻辑电路图略。原卷正确。

## 题组三：译码器与数据选择器应用（4.19～4.32）

### 第19题

#### 题目

4.19 现有 $A$、$B$、$C$ 三台用电设备，每台用电量均为 $10\text{kW}$，由两台发电机组供电，$Y_1$ 发电机组的功率为 $20\text{kW}$，$Y_2$ 发电机组的功率为 $10\text{kW}$。设计一个供电控制系统，当三台用电设备同时工作时，$Y_2$、$Y_1$ 均启动；两台用电设备工作时，$Y_1$ 启动；一台用电设备工作时，$Y_2$ 启动。试用 3 线-8 线译码器 74138 实现。

#### 答案与解析

**正确答案：$Y_1=\sum_m(3,5,6,7)$，$Y_2=\sum_m(1,2,4,7)$，138 接线见下图。**

设 $A$、$B$、$C$ 工作为 $1$，否则为 $0$；$Y_1$、$Y_2$ 启动为 $1$，否则为 $0$，则

| $A$ | $B$ | $C$ | $Y_1$ | $Y_2$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 |

$$Y_1=\sum_m(3,5,6,7)=\overline{\bar{m}_3\bar{m}_5\bar{m}_6\bar{m}_7}$$
$$Y_2=\sum_m(1,2,4,7)=\overline{\bar{m}_1\bar{m}_2\bar{m}_4\bar{m}_7}$$

逻辑电路图如下：

[原卷附图：4.19 逻辑图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans23.webp)

原卷正确。

### 第20题

#### 题目

4.20 有一个车间，有红、黄两个故障指示灯，用来表示三台设备的工作情况。当有一台设备出现故障时，黄灯亮；两台设备出现故障时，红灯亮；三台设备都出现故障时，红灯、黄灯都亮。试用与非门设计一个控制灯亮的逻辑电路。

#### 答案与解析

**正确答案：$R=\sum_m(3,5,6,7)=AB+BC+AC$，$Y=\sum_m(1,2,4,7)=\bar{A}\bar{B}C+\bar{A}B\bar{C}+A\bar{B}\bar{C}+ABC$；逻辑图见下图。**

设 $A,B,C$ 三台故障为 $1$，否则为 $0$；红（$R$）黄（$Y$）灯亮为 $1$，否则为 $0$，则

| $A$ | $B$ | $C$ | $R$ | $Y$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 |

$$R=\sum_m(3,5,6,7)=AB+BC+AC=\overline{\overline{AB}\cdot\overline{BC}\cdot\overline{AC}}$$
$$Y=\sum_m(1,2,4,7)=\bar{A}\bar{B}C+\bar{A}B\bar{C}+A\bar{B}\bar{C}+ABC=\overline{\overline{\bar{A}\bar{B}C}\cdot\overline{\bar{A}B\bar{C}}\cdot\overline{A\bar{B}\bar{C}}\cdot\overline{ABC}}$$

卡诺图与逻辑电路图如下：

[原卷附图：4.20 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans24.webp)

[原卷附图：4.20 逻辑图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans25.webp)

原卷正确。

### 第21题

#### 题目

4.21 旅客列车分为特快、直快和慢车，它们的优先顺序为特快、直快、慢车。同一时间内只能有一种列车从车站开出，即只能给出一个开车信号。试用 3 线-8 线译码器 74138 设计一个满足上述要求的排队电路。

#### 答案与解析

**正确答案：$T=\sum_m(4,5,6,7)$，$K=\sum_m(2,3)$，$M=\sum_m(1)$；138 接线见下图。**

设特快、直快、慢车开车申请分别为 $Q_t,Q_k,Q_m=1$，否则为 $0$；特快、直快、慢车允许通行信号为 $T,K,M=1$，否则为 $0$，则

| $Q_t$ | $Q_k$ | $Q_m$ | $T$ | $K$ | $M$ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 |

$$T=\sum_m(4,5,6,7),\quad K=\sum_m(2,3),\quad M=\sum_m(1)=m_1$$

逻辑电路如图（$M$ 用单输入与非门对 $\bar{Y}_1$ 取反）：

[原卷附图：4.21 逻辑图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans26.webp)

原卷正确。

### 第22题

#### 题目

4.22 设计一个组合逻辑电路，电路有两个输出，其输入为 8421BCD 码。当输入所表示的十进制数为 2、4、6、8 时，输出 $X=1$；当输入数 $\ge 5$ 时，输出 $Y=1$。试用与非门实现电路并画出逻辑图。

#### 答案与解析

**正确答案：$X=C\bar{D}+B\bar{D}+A\bar{D}$；$Y=A+\bar{A}BD+\bar{A}BC$（原卷 $Y=A+BD+BC$ 在 $m_3$ 处为 1，有误，已独立求解更正）。**

依据题意，$X=\sum_m(2,4,6,8)+\sum_d(10,11,12,13,14,15)$，$Y=\sum_m(5,6,7,8,9)+\sum_d(10,11,12,13,14,15)$，真值表经核对无误。利用卡诺图化简得

$$X=C\bar{D}+B\bar{D}+A\bar{D}=\overline{\overline{C\bar{D}}\cdot\overline{B\bar{D}}\cdot\overline{A\bar{D}}}$$
$$Y=A+\bar{A}BD+\bar{A}BC=\overline{\bar{A}\cdot\overline{\bar{A}BD}\cdot\overline{\bar{A}BC}}$$

注：原卷 $Y=A+BD+BC$ 有误——$BD$ 在 $m_3=0011$（$B=1$、$D=1$）处为 1，而 $m_3$ 处 $Y$ 应为 0。正确圈法为 8 圈 $A$（$m_8\sim m_{15}$）加 2 圈 $(m_5,m_7)=\bar{A}BD$ 加 2 圈 $(m_6,m_7)=\bar{A}BC$，均为本质项。原卷 $Y$ 卡诺图圈法与此不符，此处不收该图，化简过程见上。逻辑电路图略。

### 第23题

#### 题目

4.23 某设备有开关 $A$、$B$、$C$，要求：只有开关 $A$ 接通的条件下，开关 $B$ 才能接通；开关 $C$ 只有在开关 $B$ 接通的条件下才能接通。违反这一规程，则发出报警信号。设计一个由与非门组成的能实现这一功能的报警控制电路。

#### 答案与解析

**正确答案：$F=\sum_m(1,2,3,5)=\bar{A}B+\bar{B}C$，逻辑图见下图。**

设开关接通为 $1$，否则为 $0$；$F$ 报警为 $1$，否则为 $0$，则

| $A$ | $B$ | $C$ | $F$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 0 |

$$F=\sum_m(1,2,3,5)=\bar{A}B+\bar{B}C=\overline{\overline{\bar{A}B}\cdot\overline{\bar{B}C}}$$

卡诺图与逻辑电路图如下：

[原卷附图：4.23 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans27.webp)

[原卷附图：4.23 逻辑图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans28.webp)

原卷正确。

### 第24题

#### 题目

4.24 利用 3 线-8 线译码器电路，设计一个路灯控制电路。要求由四个开关在不同的地方都能控制路灯的亮和灭，当一个开关动作后灯亮，另一个开关动作后灯灭。

#### 答案与解析

**正确答案：$F=A\oplus B\oplus C\oplus D=\sum_m(1,2,4,7,8,11,13,14)$，两片 138 扩展为 4-16 译码器后加与非门实现，见下图。**

设 $A,B,C,D$ 分别为开关动作为 $1$，否则为 $0$；$F$ 为灯状态改变。灯状态由四个开关的异或决定：

$$F=A\oplus B\oplus C\oplus D=\sum_m(1,2,4,7,8,11,13,14)$$

真值表经核对无误（$1$ 对应奇数个开关动作）。卡诺图（8 个孤 $1$，无化简）如下：

[原卷附图：4.24 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans29.webp)

先扩展 3 线-8 线译码器到 4 线-16 线译码器，再结合与非门电路实现之，逻辑电路图如下：

[原卷附图：4.24 逻辑图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans30.webp)

原卷正确。

### 第25题

#### 题目

4.25 试用 3 线-8 线译码器 74138 和与非门实现下列函数：

$$F_1(A,B,C)=\sum_m(0,3,6,7)$$
$$F_2(A,B,C)=\sum_m(1,3,5,7)$$

#### 答案与解析

**正确答案：$F_1=\overline{\bar{m}_0\bar{m}_3\bar{m}_6\bar{m}_7}$，$F_2=\overline{\bar{m}_1\bar{m}_3\bar{m}_5\bar{m}_7}$，逻辑图略。**

将上两式变形为

$$F_1(A,B,C)=m_0+m_3+m_6+m_7=\overline{\bar{m}_0\bar{m}_3\bar{m}_6\bar{m}_7}$$
$$F_2(A,B,C)=m_1+m_3+m_5+m_7=\overline{\bar{m}_1\bar{m}_3\bar{m}_5\bar{m}_7}$$

逻辑电路图略（参考 4.21 题）。原卷正确。

### 第26题

#### 题目

4.26 试用 3 线-8 线译码器 74138 和与非门实现下列函数：

$$Y_1(A,B,C)=AB\bar{C}+\bar{A}(B+C)$$
$$Y_2(A,B,C)=(A+\bar{C})(\bar{A}+B+C)$$
$$Y_3(A,B,C)=AB+AC+BC$$

#### 答案与解析

**正确答案：$Y_1=\sum_m(1,2,3,6)$，$Y_2=\sum_m(0,2,5,6,7)$（原卷漏 $m_7$，已更正），$Y_3=\sum_m(3,5,6,7)$；逻辑图略。**

将上式变形为最小项之和形式：$Y_1=AB\bar{C}+\bar{A}B+\bar{A}C=\sum_m(1,2,3,6)$；$Y_2$ 的 $0$ 点为 $m_1$、$m_3$（$A+\bar{C}=0$）与 $m_4$（$\bar{A}+B+C=0$），故 $Y_2=\sum_m(0,2,5,6,7)$；$Y_3=\sum_m(3,5,6,7)$。即

$$Y_1(A,B,C)=\sum_m(1,2,3,6)=\overline{\bar{m}_1\bar{m}_2\bar{m}_3\bar{m}_6}$$
$$Y_2(A,B,C)=\sum_m(0,2,5,6,7)=\overline{\bar{m}_0\bar{m}_2\bar{m}_5\bar{m}_6\bar{m}_7}$$
$$Y_3(A,B,C)=\sum_m(3,5,6,7)=\overline{\bar{m}_3\bar{m}_5\bar{m}_6\bar{m}_7}$$

注：原卷 $Y_2=\sum_m(0,2,5,6)$ 漏 $m_7$——$m_7$ 处 $(A+\bar{C})=1$、$(\bar{A}+B+C)=1$，$Y_2=1$；已更正，与非式相应增加 $\bar{m}_7$ 一项。逻辑电路图略（参考 4.21 题）。

### 第27题

#### 题目

4.27 4 线-16 线译码器 74154 接成题图 4.27 所示电路，图中 $\bar{G}_1$、$\bar{G}_2$ 为使能端，工作时为 0。写出函数 $F_1(A,B,C,D)$、$F_2(A,B,C,D)$ 的最简表达式。

[原卷附图：题图 4.27]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-12.webp)

#### 答案与解析

**正确答案：$F_1=\sum_m(0,4,7,9,13,15)=\bar{A}\bar{C}\bar{D}+A\bar{C}D+BCD$（原卷第一项 $\bar{B}\bar{C}\bar{D}$ 含 $0$ 项 $m_8$，已更正）；$F_2=\sum_m(5,7,8,9,13,15)=BD+A\bar{B}\bar{C}$。**

根据 74154 功能表（$A_3=A$，$A_2=B$，$A_1=C$，$A_0=D$），有

$$F_1(A,B,C,D)=\sum_m(0,4,7,9,13,15)=\bar{A}\bar{C}\bar{D}+A\bar{C}D+BCD$$
$$F_2(A,B,C,D)=\sum_m(5,7,8,9,13,15)=BD+A\bar{B}\bar{C}$$

注：原卷 $F_1$ 第一项 $\bar{B}\bar{C}\bar{D}=m_0+m_8$ 含 $0$ 项 $m_8$，有误；$(m_0,m_4)$ 圈应为 $\bar{A}\bar{C}\bar{D}$。原卷 $F_1$ 卡诺图把 $m_8$ 误标为 $1$，此处不收该图。$F_2$ 卡诺图如下（4 圈 $BD$ 加 2 圈 $(m_8,m_9)$，正确）：

[原卷附图：4.27 $F_2$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans31.webp)

### 第28题

#### 题目

4.28 分析题图 4.28 所示电路，写出输出函数表达式。

[原卷附图：题图 4.28]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-13.webp)

#### 答案与解析

**正确答案：$F_1=AB\bar{C}+\bar{B}C$，$F_2=\bar{A}\bar{B}\bar{C}+BC$。**

根据 74153 功能表（地址 $A_1A_0=AB$），$1Y$ 通道数据为 $1D_0=C$、$1D_1=0$、$1D_2=C$、$1D_3=\bar{C}$，$2Y$ 通道数据为 $2D_0=\bar{C}$、$2D_1=C$、$2D_2=0$、$2D_3=C$，有

$$F_1=\sum_{i=0}^{3}D_im_i=Cm_0+Cm_2+\bar{C}m_3=\bar{A}\bar{B}C+A\bar{B}C+AB\bar{C}=AB\bar{C}+\bar{B}C$$
$$F_2=\sum_{i=0}^{3}D_im_i=\bar{C}m_0+Cm_1+Cm_3=\bar{A}\bar{B}\bar{C}+\bar{A}BC+ABC=\bar{A}\bar{B}\bar{C}+BC$$

原卷正确。

### 第29题

#### 题目

4.29 用八选一数据选择器 74151 实现下列函数：

$$Z_1(A,B,C)=\sum_m(0,1,4,7)$$
$$Z_2(A,B,C)=A+BC$$
$$Z_3(A,B,C)=(A+\bar{B})(\bar{A}+C)$$

#### 答案与解析

**正确答案：$Z_1=\sum_m(0,1,4,7)$，$Z_2=\sum_m(3,4,5,6,7)$，$Z_3=\sum_m(0,1,5,7)$；151 数据端按最小项系数接 $0$/$1$，见下图。**

将以上各式化成最小项之和的形式：$Z_1$ 已是最小项和；$Z_2=A+BC=m_3+m_4+m_5+m_6+m_7$；$Z_3=(A+\bar{B})(\bar{A}+C)=AC+\bar{A}\bar{B}+\bar{B}C=m_0+m_1+m_5+m_7$。逻辑电路图如下（地址 $A_2A_1A_0=ABC$，三列分别为 $Z_3$、$Z_2$、$Z_1$ 的 $D_0\sim D_7$ 接法）：

[原卷附图：4.29 逻辑图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans32.webp)

原卷正确。

### 第30题

#### 题目

4.30 用八选一数据选择器 74151 实现下列函数：

$$G_1(A,B,C,D)=\sum_m(0,1,6,8,12,15)$$
$$G_2(A,B,C,D)=A+BCD$$
$$G_3(A,B,C,D)=(A+\bar{B}+D)(\bar{A}+C)$$

#### 答案与解析

**正确答案：$G_1=m_0+\bar{D}m_3+\bar{D}m_4+\bar{D}m_6+Dm_7$，$G_2=m_4+m_5+m_6+m_7+Dm_3$，$G_3=m_0+m_1+Dm_2+Dm_3+m_6+m_7$（原卷 $G_3$ 的 $D_5$、$D_6$ 颠倒，已更正）；接线见下图。**

将以上各式化成最小项之和的形式，并将四变量的最小项转化为三变量形式（地址 $ABC$，$D$ 作数据），有

$$G_1=m_0+\bar{D}m_3+\bar{D}m_4+\bar{D}m_6+Dm_7$$
$$G_2=m_4+m_5+m_6+m_7+Dm_3$$
$$G_3=m_0+m_1+Dm_2+Dm_3+m_6+m_7$$

注：$G_3$ 的 $0$ 点为 $m_4$、$m_6$（$A+\bar{B}+D=0$）与 $m_8\sim m_{11}$（$\bar{A}+C=0$），故 $ABC=101$（$m_{10}$、$m_{11}$）全 $0$ 得 $D_5=0$，$ABC=110$（$m_{12}$、$m_{13}$）全 $1$ 得 $D_6=1$；原卷 $D_5=1$、$D_6=0$ 颠倒，且所附与或式 $\bar{A}\bar{B}+\bar{A}\bar{D}+AC+\bar{B}C+CD$ 在 $m_4$ 处为 1（$m_4$ 应为 0），均有误，已更正（此处不收该式）。逻辑电路图如下（$G_3$ 列 $D_5$、$D_6$ 请按更正值 $0$、$1$ 接线，看图时注意）：

[原卷附图：4.30 逻辑图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans33.webp)

$G_1$、$G_2$ 原卷正确。

### 第31题

#### 题目

4.31 用三个半加器实现下列函数：

$$X_1(A,B,C)=A\oplus B\oplus C$$
$$X_2(A,B,C)=\bar{A}BC+A\bar{B}C$$
$$X_3(A,B,C)=AB\bar{C}+(\bar{A}+\bar{B})C$$
$$X_4(A,B,C)=ABC$$

#### 答案与解析

**正确答案：$X_1=(A\oplus B)\oplus C$，$X_2=(A\oplus B)C$，$X_3=(AB)\oplus C$，$X_4=(AB)C$；三半加器接线见下图。**

对以上各式依据半加器的函数功能（$\Sigma=A\oplus B$，$CO=AB$）进行转化，有

$$X_1=A\oplus B\oplus C=(A\oplus B)\oplus C$$
$$X_2=(A\oplus B)C$$
$$X_3=AB\bar{C}+\overline{ABC}=(AB)\oplus C$$
$$X_4=(AB)C$$

逻辑电路如下（半加器 1 取 $A$、$B$，其 $\Sigma$、$CO$ 分别与 $C$ 送入半加器 2、半加器 3）：

[原卷附图：4.31 逻辑图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans34.webp)

原卷正确。

### 第32题

#### 题目

4.32 分别用双四选一数据选择器 74153 及 3 线-8 线译码器 74138 设计全加器。

#### 答案与解析

**正确答案：$S=\sum_m(1,2,4,7)=m_0C_i+m_1\bar{C}_i+m_2\bar{C}_i+m_3C_i$，$C_{i+1}=\sum_m(3,5,6,7)=m_1C_i+m_2C_i+m_3$；两种接线见下图。**

设全加器输入为 $A,B,C_i$，输出为 $S,C_{i+1}$，则 $S=\sum_m(1,2,4,7)$，$C_{i+1}=\sum_m(3,5,6,7)$。用 74153 方案（地址 $A_1A_0=BC_i$ 的二变量最小项形式）：

$$S=\bar{A}\bar{B}C_i+\bar{A}B\bar{C}_i+A\bar{B}\bar{C}_i+ABC_i=m_0C_i+m_1\bar{C}_i+m_2\bar{C}_i+m_3C_i$$
$$C_{i+1}=\bar{A}BC_i+A\bar{B}C_i+AB\bar{C}_i+ABC_i=m_1C_i+m_2C_i+m_3$$

用 74138 方案：

$$S=\overline{\bar{m}_1\bar{m}_2\bar{m}_4\bar{m}_7}$$
$$C_{i+1}=\overline{\bar{m}_3\bar{m}_5\bar{m}_6\bar{m}_7}$$

逻辑电路图如下：

[原卷附图：4.32 逻辑图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans35.webp)

原卷正确。

## 题组四：判别、变换与竞争冒险（4.33～4.40）

### 第33题

#### 题目

4.33 $A$、$B$、$C$、$D$ 是四位二进制数，试设计满足下述要求的判断电路。（1）它们中间没有 1；（2）它们中间有两个 1；（3）它们中间有奇数个 1。

#### 答案与解析

**正确答案：$F_1=m_0=\bar{A}\bar{B}\bar{C}\bar{D}$，$F_2=\sum_m(3,5,6,9,10,12)$，$F_3=\sum_m(1,2,4,7,8,11,13,14)$；逻辑图略。**

设满足以上条件的输出分别为 $F_1,F_2,F_3$，真值表经核对无误，则

$$F_1=m_0=\bar{A}\bar{B}\bar{C}\bar{D}$$
$$F_2=\sum_m(3,5,6,9,10,12)$$
$$F_3=\sum_m(1,2,4,7,8,11,13,14)$$

逻辑电路图可以用译码器或基本门实现（略）。原卷正确。

### 第34题

#### 题目

4.34 用与非门实现将余 3BCD 码转换为 8421BCD 码的电路。

#### 答案与解析

**正确答案：$F_1=AB+ACD$，$F_2=\bar{B}\bar{C}+\bar{B}\bar{D}+BCD$，$F_3=\bar{C}D+C\bar{D}$，$F_4=\bar{D}$；逻辑图略。**

设余 3BCD 码为 $A,B,C,D$，输出 8421BCD 码为 $F_1,F_2,F_3,F_4$，真值表（$0000\sim0010$ 与 $1101\sim1111$ 为约束项）经核对无误。利用卡诺图进行化简，有

$$F_1=AB+ACD=\overline{\overline{AB}\cdot\overline{ACD}}$$
$$F_2=\bar{B}\bar{C}+\bar{B}\bar{D}+BCD=\overline{\overline{\bar{B}\bar{C}}\cdot\overline{\bar{B}\bar{D}}\cdot\overline{BCD}}$$
$$F_3=\bar{C}D+C\bar{D}=\overline{\overline{\bar{C}D}\cdot\overline{C\bar{D}}}$$
$$F_4=\bar{D}$$

卡诺图如下（$F_1$、$F_3$、$F_4$；注：原卷 $F_2$ 卡诺图把 $1$ 项 $m_{10}$ 漏标、把约束项 $m_{14}$ 误标为 $1$，此处不收该图，$F_2$ 化简见上式）：

[原卷附图：4.34 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans36.webp)

逻辑电路图略。原卷四式正确。

### 第35题

#### 题目

4.35 用与非门设计一个七段显示译码器，要求显示“Y”、“E”、“S”三个符号。

#### 答案与解析

**正确答案：$a=A+B$，$b=\bar{A}\bar{B}$，$c=\bar{B}$，$d=1$，$e=B$，$f=g=1$；逻辑图略。**

显示三个符号需要两位译码输入，七位输出，列出输入输出关系表：

| $A$ | $B$ | $a$ | $b$ | $c$ | $d$ | $e$ | $f$ | $g$ | 显示 |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 1 | 0 | 1 | 1 | Y |
| 0 | 1 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | E |
| 1 | 0 | 1 | 0 | 1 | 1 | 0 | 1 | 1 | S |
| 1 | 1 | X | X | X | X | X | X | X | X |

借助卡诺图，可以得到以下方程：

$$a=A+B,\quad b=\bar{A}\bar{B},\quad c=\bar{B},\quad d=1,\quad e=B,\quad f=g=1$$

逻辑电路图略。原卷正确。

### 第36题

#### 题目

4.36 为使 74LS138 译码器的第 10 引脚输出为低电平，请标出各输入端应置的逻辑电平。

#### 答案与解析

**正确答案：地址 $A_2A_1A_0=101$，$S_A=1$，$\bar{S}_B=\bar{S}_C=0$；接线见下图。**

74LS138 的第 10 引脚输出为 $\bar{Y}_5$，则地址输入端应为 $A_2A_1A_0=101$，选中 $\bar{Y}_5$ 为低电平的各输入端见下图：

[原卷附图：4.36 接线图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans37.webp)

原卷正确。

### 第37题

#### 题目

4.37 题图 4.37 所示组合电路是否存在冒险现象？属于哪一种冒险现象？

[原卷附图：题图 4.37]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-14.webp)

#### 答案与解析

**正确答案：无冒险现象（原卷表达式与结论均有误，已独立求解更正）。**

由逻辑图写出逻辑表达式：左上或非门 $T_1=\overline{A+B}$；中间或非门 $T_2=\overline{T_1+B+C}$；左下或非门 $T_3=\overline{A+C}$；右或非门 $Z=\overline{T_2+T_3}$。故

$$Z=(T_1+B+C)(A+C)=(\bar{A}+B+C)(A+C)=AB+C$$

$Z=AB+C$ 是最简与或式，相邻 $1$ 对 $(m_6,m_7)$ 被 $AB$ 覆盖、$(m_1,m_3)$、$(m_3,m_7)$、$(m_5,m_7)$ 被 $C$ 覆盖，无相切 $1$ 圈，故无冒险现象。注：原卷 $Z=(\bar{A}+B)(A+C)$ 在 $B=C=0$ 时 $Z=\bar{A}A$、称“1 态冒险”，但该式与题图连线不符（中间门输入为 $T_1$、$B$、$C$ 三端，原卷列式漏 $B$ 且化简错），已更正。

### 第38题

#### 题目

4.38 下列函数是否存在冒险现象。

$$Y_1=AB+\bar{A}C+\bar{B}C+\bar{A}\bar{B}\bar{C}$$
$$Y_2=(A+B)(\bar{B}+\bar{C})(\bar{A}+\bar{C})$$

#### 答案与解析

**正确答案：两个函数都存在冒险现象（$Y_1$ 为 0 态冒险，$Y_2$ 为 1 态冒险）。**

由卡诺图看出，两个函数都存在冒险现象。卡诺图如下：

[原卷附图：4.38 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans38.webp)

$Y_1=\sum_m(0,1,3,5,6,7)$：$1$ 圈 $\bar{A}\bar{B}\bar{C}$（$m_0$）与 $1$ 圈 $\bar{A}C$、$\bar{B}C$ 在 $m_0$–$m_1$ 处相切，存在 0 态冒险。$Y_2$ 的 $0$ 点为 $\sum_m(0,1,3,5,7)$：$0$ 圈 $(A+B)$（$m_0$、$m_1$）与 $0$ 圈 $(\bar{A}+\bar{C})$（$m_1$、$m_3$、$m_5$、$m_7$ 上的圈）在 $m_1$–$m_5$ 处相切，存在 1 态冒险。原卷结论正确，冒险类型为本转写补充。

### 第39题

#### 题目

4.39 判断下列逻辑函数中哪些函数无冒险现象。

（1）$F=\bar{B}\bar{C}+AC+\bar{A}B$
（2）$F=\bar{A}\bar{C}+BC+A\bar{B}$
（3）$F=\bar{A}\bar{C}+BC+A\bar{B}+\bar{A}B$
（4）$F=\bar{B}\bar{C}+AC+\bar{A}B+BC+A\bar{B}+\bar{A}\bar{C}$
（5）$F=\bar{B}\bar{C}+AC+\bar{A}B+A\bar{B}$

#### 答案与解析

**正确答案：（1）（2）（3）（5）有 0 态冒险；（4）也有 0 态冒险（原卷称无冒险，有误，已更正）；（5）原卷缺结论，补充为 0 态冒险。**

画出各函数的卡诺图，按函数形式画圈。五个函数都是 $F=\sum_m(0,2,3,4,5,7)$。

（1）$1$ 圈 $\bar{B}\bar{C}$（$m_0$、$m_4$）与 $1$ 圈 $\bar{A}B$（$m_2$、$m_3$）在 $m_0$–$m_2$ 处相切，0 态冒险。（2）$1$ 圈 $\bar{A}\bar{C}$（$m_0$、$m_2$）与 $1$ 圈 $A\bar{B}$（$m_4$、$m_5$）在 $m_0$–$m_4$ 处相切，0 态冒险。（3）同（2），$m_0$–$m_4$ 处相切，0 态冒险。（4）虽增加冗余圈覆盖了 $m_0$–$m_2$、$m_0$–$m_4$ 对，但 $1$ 圈 $A\bar{B}$（$m_4$、$m_5$）与 $1$ 圈 $BC$、$AC$（$m_3$、$m_7$）在 $m_5$–$m_7$ 处相切（$m_5$ 只在 $A\bar{B}$ 圈中，$m_7$ 只在 $BC$、$AC$ 圈中），仍存在 0 态冒险；原卷“无圈相切，无冒险”有误，已更正。（5）$1$ 圈 $\bar{B}\bar{C}$ 与 $1$ 圈 $\bar{A}B$ 在 $m_0$–$m_2$ 处相切，0 态冒险（原卷缺该小题结论，本转写补充）。

卡诺图如下：

[原卷附图：4.39（1）（2）卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans39.webp)

[原卷附图：4.39（3）（4）卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans40.webp)

[原卷附图：4.39（5）卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans41.webp)

### 第40题

#### 题目

4.40 判断下列式是否存在冒险现象？属于哪一种冒险现象？试用修改设计的方法将冒险覆盖掉。

$$N_1(A,B,C)=A\bar{C}+BC$$
$$N_2(A,B,C)=(A+\bar{C})(B+C)$$

#### 答案与解析

**正确答案：$N_1$ 有 0 态冒险，加 $AB$ 项覆盖为 $N_1=A\bar{C}+BC+AB$；$N_2$ 有 1 态冒险，加 $(A+B)$ 项覆盖为 $N_2=(A+\bar{C})(B+C)(A+B)$。**

对 $N_1(A,B,C)$，其卡诺图如下，有相切 $1$ 圈（$m_2$–$m_3$ 分属 $A\bar{C}$ 圈与 $BC$ 圈），存在 0 态冒险，加入红圈覆盖。从而，$N_1(A,B,C)=A\bar{C}+BC+AB$。对 $N_2(A,B,C)$，其卡诺图如下（$0$ 点为 $m_0$、$m_1$、$m_3$、$m_4$），有相切 $0$ 圈（$m_0$–$m_1$ 分属 $(B+C)$ 圈与 $(A+\bar{C})$ 圈），存在 1 态冒险，加入红圈覆盖。从而，$N_2(A,B,C)=(A+\bar{C})(B+C)(A+B)$。

[原卷附图：4.40 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch4-ans42.webp)

原卷正确。
