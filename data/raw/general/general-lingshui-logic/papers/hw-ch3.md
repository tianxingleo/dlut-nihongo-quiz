# hw-ch3

> 来源：`作业答案/第3章习题答案.pdf`（第 3 章 逻辑代数基础，共 25 页）

## 题组一：标准式与最小最大项（3.1～3.3）

**3.1 标准与或式、标准或与式**

### 第1题

#### 题目

已知逻辑函数真值表如题表 3.1 所示，写出函数对应的标准与或表达式、标准或与表达式。

题表 3.1：

| $A$ | $B$ | $C$ | $F$ |
|---|---|---|---|
| 0 | 0 | 0 | 1 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 0 |

#### 答案与解析

**正确答案：标准与或式 $F=\sum(0,1,4,5)$，标准或与式 $F=\prod(2,3,6,7)$。**

使 $F=1$ 的是最小项 $m_0,m_1,m_4,m_5$：

$$F=\bar{A}\bar{B}\bar{C}+\bar{A}\bar{B}C+A\bar{B}\bar{C}+A\bar{B}C=\sum(0,1,4,5)$$

使 $F=0$ 的是最大项 $M_2,M_3,M_6,M_7$：

$$F=(A+\bar{B}+C)(A+\bar{B}+\bar{C})(\bar{A}+\bar{B}+C)(\bar{A}+\bar{B}+\bar{C})=\prod(2,3,6,7)$$

**3.2 标准与或式、标准或与式**

### 第2题

#### 题目

写出下列函数的标准与或式、标准或与式。

（1）$X=(A+B+D)(A+C+\bar{D})(\bar{B}+\bar{C}+D)$

（2）$X=BCD+A\bar{C}\bar{D}+\bar{A}\bar{C}\bar{D}+\bar{A}\bar{B}\bar{D}$

#### 答案与解析

**正确答案：（1）$X=\prod(0,1,2,5,6,14)=\sum(3,4,7,8,9,10,11,12,13,15)$；（2）$X=\sum(0,2,4,7,8,12,15)=\prod(1,3,5,6,9,10,11,13,14)$。**

（1）先求标准或与式。$(A+B+D)=M_0\cdot M_2$，$(A+C+\bar{D})=M_1\cdot M_5$，$(\bar{B}+\bar{C}+D)=M_6\cdot M_{14}$，故

$$X=\prod(0,1,2,5,6,14)=\sum(3,4,7,8,9,10,11,12,13,15)$$

注：原卷解漏写最大项 $M_5$（误把 $(A+C+\bar{D})$ 展开成 $M_1\cdot M_6$），此处已更正（$m_5=0101$ 使 $(A+C+\bar{D})=0$，故 $m_5$ 不在 $X$ 中）。

（2）先求标准与或式。$BCD=m_7+m_{15}$，$A\bar{C}\bar{D}=m_8+m_{12}$，$\bar{A}\bar{C}\bar{D}=m_0+m_4$，$\bar{A}\bar{B}\bar{D}=m_0+m_2$，故

$$X=ABCD+\bar{A}BCD+ABC\bar{D}\bar{D}+A\bar{B}\bar{C}\bar{D}+\bar{A}B\bar{C}\bar{D}+\bar{A}\bar{B}\bar{C}\bar{D}+\bar{A}\bar{B}C\bar{D}=\sum(0,2,4,7,8,12,15)$$

$$=\prod(1,3,5,6,9,10,11,13,14)$$

**3.3 最小项、最大项与变量组合**

### 第3题

#### 题目

分别指出下列逻辑函数的所有最大项和所有最小项，并说明哪些变量组合使得函数为 0，哪些变量组合使得函数为 1。

（1）$X=(\bar{A}+B)(B+\bar{C})(\bar{A}+C)(A+\bar{C})(\bar{B}+C)$

（2）$X=(A\oplus C)B+(A\oplus\bar{C})D$

（3）$X=\bar{A}\bar{C}+\bar{A}\bar{B}+B\bar{C}\bar{D}+BD+A\bar{B}\bar{D}+\bar{A}BC\bar{D}$

#### 答案与解析

**正确答案：（1）$X=\prod(1,2,3,4,5,6)=\sum(0,7)$；（2）$X=\sum(1,5,6,7,11,12,13,15)=\prod(0,2,3,4,8,9,10,14)$；（3）$X=\sum(0,1,2,3,4,5,6,7,8,10,12,13,15)=\prod(9,11,14)$。**

（1）$X=\prod(1,2,3,4,5,6)=\sum(0,7)$。使函数为 0 的组合（最大项）：$ABC=110,101,100,011,010,001$；使之为 1 的组合：$ABC=000,111$。

（2）$X=\sum(1,5,6,7,11,12,13,15)=\prod(0,2,3,4,8,9,10,14)$。使函数为 0 的组合：$ABCD=0000,0010,0011,0100,1000,1001,1010,1110$；使之为 1 的组合：$ABCD=0001,0101,0110,0111,1011,1100,1101,1111$。

（3）$X=\sum(0,1,2,3,4,5,6,7,8,10,12,13,15)=\prod(9,11,14)$。使函数为 0 的组合：$ABCD=1001,1011,1110$；使之为 1 的组合：$ABCD=0000,0001,0010,0011,0100,0101,0110,0111,1000,1010,1100,1101,1111$。

注：第（3）题题干分章小图上非号不清，据大书同源页补全为上式，并经答案的 $\sum m$ 验证（$m_{12}$ 只由 $B\bar{C}\bar{D}$ 覆盖，$m_8,m_{10}$ 只由 $A\bar{B}\bar{D}$ 覆盖，$m_6$ 只由 $\bar{A}BC\bar{D}$ 覆盖）。

## 题组二：对偶反演与门级形式（3.4～3.7）

**3.4 对偶式**

### 第4题

#### 题目

写出下列函数的对偶式。

（1）$F=(A+\bar{B})(\bar{A}+B)(B+C)(\bar{A}+C)$

（2）$F=A+\overline{B+\bar{C}}$

（3）$F=\overline{\bar{A}\cdot\overline{B+\bar{C}}}$

（4）$F=AB+BC+AC$

（5）$F=\bar{A}+\overline{BC}+D$

（6）$F=\overline{(A+\bar{C})(\bar{B}+\bar{C}+\bar{D})(A+\bar{B}+D)}+ABC$

（7）$F=(A+\bar{B})(\bar{A}+C)(B+C)$

（8）$F=AB\bar{C}\bar{C}+\bar{C}D+\bar{B}D+C$

（9）$F=A\cdot\overline{\bar{B}+C}+\bar{A}D$

#### 答案与解析

**正确答案：各式对偶式见下。**

（1）$F'=A\bar{B}+\bar{A}B+BC+\bar{A}C$；（2）$F'=A\cdot\overline{B\cdot\bar{C}}$；（3）$F'=\overline{\bar{A}+\overline{B\cdot\bar{C}}}$；（4）$F'=(A+B)(B+C)(A+C)$；（5）$F'=\bar{A}(\bar{B}+\bar{C})D$；（6）$F'=\overline{A\bar{C}+BCD+\bar{A}B\bar{D}}(A+B+C)$；（7）$F'=A\bar{B}+\bar{A}C+BC$；（8）$F'=(A+\bar{B}+C)(C+\bar{D})(B+\bar{D})C$；（9）$F'=(A+\overline{\bar{B}C})(\bar{A}+D)$。

对偶规则只交换与、或运算并交换 0、1，原变量与非号层次保持不动。以上各式均据此逐项核对无误。

**3.5 反函数**

### 第5题

#### 题目

写出下列函数的反函数。

（1）$F=\bar{A}\cdot\bar{B}\cdot C\cdot\overline{\bar{D}\cdot E}$

（2）$F=B[(\bar{C}\bar{D}+A)+\bar{E}]$

（3）$F=\bar{A}\bar{B}+\bar{C}D$

（4）$F=(A\oplus B)C+(B\oplus\bar{C})D$

（5）$F=(\bar{A}+\bar{B})(BCD+\bar{E})(\bar{C}+A)$

（6）$F=(\bar{A}+D)(\bar{B}+\bar{C}+\bar{D})(AB+C)$

（7）$F=BC+\bar{A}B+\bar{A}\bar{B}C$

（8）$F=\bar{A}+\overline{\bar{B}+\bar{D}+\bar{C}}$

#### 答案与解析

**正确答案：各式反函数见下。**

（1）$\bar{F}=\overline{\bar{A}\cdot\bar{B}\cdot C\cdot\overline{\bar{D}\cdot E}}$（可化简为 $A+B+\bar{C}+\bar{D}E$）；

（2）$\bar{F}=\bar{B}+(C+\bar{D})\bar{A}E$；

（3）$\bar{F}=(\bar{A}+B)(C+\bar{D})$；

（4）$\bar{F}=(A+\bar{B}+\bar{C})(\bar{A}+B+\bar{C})(\bar{B}+\bar{C}+\bar{D})(B+C+\bar{D})$；

（5）$\bar{F}=AB+(\bar{B}+\bar{C}+\bar{D})E+\bar{A}C$；

（6）$\bar{F}=A\bar{D}+BCD+(\bar{A}+\bar{B})\bar{C}$；

（7）$\bar{F}=(\bar{B}+\bar{C})(A+\bar{B})(A+B+\bar{C})$；

（8）$\bar{F}=A(\bar{B}+\bar{D}+\bar{C})$。

注：第（1）题原卷解 $\bar{A}\cdot\overline{\bar{B}\cdot C}\cdot\overline{\bar{D}E}$ 有误（把与项拆成了或），已按反演规则更正为上式。

**3.6 与非-与非式**

### 第6题

#### 题目

将下列函数写成与非-与非式。

（1）$XY+\bar{X}Z+\bar{Y}\bar{Z}$

（2）$XYZ+\bar{X}\bar{Y}\bar{Z}$

（3）$\overline{A+C+\bar{D}}+\bar{A}BCD+AB\bar{C}\bar{D}$

（4）$(\bar{A}+B)(\bar{B}+\bar{C}+\bar{D})(A+B+C)$

（5）$A[(B\bar{D}+C)+\bar{E}]$

（6）$A\oplus B\oplus C$

#### 答案与解析

**正确答案：各式与非-与非式见下。**

（1）$\overline{\overline{XY}\cdot\overline{\bar{X}Z}\cdot\overline{\bar{Y}\bar{Z}}}$；

（2）$\overline{\overline{XYZ}\cdot\overline{\bar{X}\bar{Y}\bar{Z}}}$；

（3）$\overline{\overline{\bar{A}\bar{C}D}\cdot\overline{\bar{A}BCD}\cdot\overline{AB\bar{C}\bar{D}}}$；

（4）$\overline{\overline{B\bar{C}}\cdot\overline{B\bar{D}}\cdot\overline{\bar{A}\bar{B}C}\cdot\overline{\bar{A}C\bar{D}}}$；

（5）$\overline{\overline{AB\bar{D}}\cdot\overline{AC}\cdot\overline{A\bar{E}}}$；

（6）$\overline{\overline{\bar{A}\bar{B}C}\cdot\overline{\bar{A}B\bar{C}}\cdot\overline{A\bar{B}\bar{C}}\cdot\overline{ABC}}$。

注：第（4）题原卷解 $B\bar{C}+B\bar{D}+\bar{A}BC$ 有误（含原函数为 0 的 $m_7$），已更正为 $B\bar{C}+B\bar{D}+\bar{A}\bar{B}C+\bar{A}C\bar{D}$ 的与非-与非式。

**3.7 或非-或非式**

### 第7题

#### 题目

将下列函数写成“或非-或非式”。

（1）$(\bar{A}+\bar{B})(B+C)$

（2）$(A+B+\bar{C})(\bar{A}+\bar{C}+D)(\bar{B}+C+\bar{D})$

（3）$\overline{(A+\bar{C})(A+C+D)}+ABC+\overline{A+B+D}$

（4）$A\oplus B\oplus C$

（5）$\bar{A}\bar{B}+\overline{B(C+D)}$

（6）$ABD+A\bar{C}D+\bar{C}\bar{D}+\bar{A}\bar{B}C+A\bar{C}\bar{D}$

（7）$\overline{AB\bar{C}\bar{C}\cdot B\bar{C}\bar{D}\cdot\bar{A}\bar{B}D}$

（8）题干多层非号无法辨认，弃置。

#### 答案与解析

**正确答案：各式或非-或非式见下；（7）恒为1；（8）弃置。**

（1）$\overline{\overline{(\bar{A}+\bar{B})}+\overline{(B+C)}}$；

（2）$\overline{\overline{(A+B+\bar{C})}+\overline{(\bar{A}+\bar{C}+D)}+\overline{(\bar{B}+C+\bar{D})}}$；

（3）$\overline{\overline{(\bar{A}+\bar{B})}+\overline{(\bar{A}+C)}+\overline{(C+\bar{D})}}$；

（4）$\overline{\overline{(A+B+C)}+\overline{(A+\bar{B}+\bar{C})}+\overline{(\bar{A}+B+\bar{C})}+\overline{(\bar{A}+\bar{B}+C)}}$；

（5）$\overline{\overline{(\bar{B}+\bar{C})}+\overline{(\bar{B}+\bar{D})}}$；

（6）$\overline{\overline{(A+\bar{D})}+\overline{(A+\bar{C})}+\overline{(\bar{B}+\bar{C}+D)}}$；

（7）原式恒为 1，或非-或非式为 1。

注：（3）原卷或与式第一项 $(\bar{A}+B)$ 漏写 $B$ 上非号，已更正为 $(\bar{A}+\bar{B})(\bar{A}+C)(C+\bar{D})$ 的或非-或非式。（5）原卷或与式 $(\bar{A}+\bar{B}+\bar{D})(\bar{A}+\bar{B}+\bar{C})$ 多出 $\bar{A}$（原函数 $=B\bar{}+\bar{C}\bar{D}$），已更正为 $(\bar{B}+\bar{C})(\bar{B}+\bar{D})$ 的或非-或非式。（6）原卷两项或与式有误，已更正为 $(A+\bar{D})(A+\bar{C})(\bar{B}+\bar{C}+D)$ 的或非-或非式。（7）三个相与的与项相乘含 $A\bar{A}$ 恒为 0，故原式恒为 1，原卷四项或与式错误。（8）题干多层非号无法确认，且原卷解与所有合理解读均矛盾，故弃置。

## 题组三：公式化简与异或证明（3.8～3.10）

**3.8 公式法化简为最简与或式**

### 第8题

#### 题目

用公式法化简下列逻辑函数成最简与或式。

（1）$\bar{A}\bar{B}+B\bar{C}+\bar{B}C+\bar{A}B$

（2）题干多层非号无法辨认，弃置。

（3）$(A+B)(B+D)(\bar{C}+\bar{D})(A+C+\bar{D})(\bar{B}+\bar{C}+D)$

（4）$\overline{\bar{C}\bar{D}}+\bar{A}+CD+AB$

（5）题干多层非号无法辨认，弃置。

（6）$\overline{AC+\bar{A}BC+B\bar{C}+A\bar{B}C}$

（7）$AB+A\bar{C}+\bar{B}\bar{C}+B\bar{C}+B\bar{D}+B\bar{D}+ADE(F+G)$

（8）$\overline{AB+A\bar{B}+\bar{A}\bar{B}}\cdot(\bar{A}\bar{B}+CD)$

（9）$(A+C+D)(A+C+\bar{D})(A+\bar{C}+D)(A+\bar{B})$

（10）题干多层非号无法辨认，弃置。

（11）$\overline{X+Y}\cdot\overline{\bar{X}\bar{Y}}$

（12）$ABC+\bar{A}\bar{B}\bar{C}+\bar{A}B\bar{C}+AB\bar{C}+\bar{A}\bar{B}\bar{C}$

（13）$\overline{\bar{A}+C+D}\cdot\overline{(A+\bar{C})(\bar{A}+B)(\bar{B}+C)}$

（14）$A(\bar{B}+C+D)(B+\bar{D})$

（15）$\bar{A}\bar{B}+(AB+A\bar{B}+\bar{A}\bar{B})C$

（16）$A\bar{B}(C+D)+B\bar{C}+\bar{A}\bar{B}+\bar{A}C+BC+\overline{BC\bar{D}}$

（17）$(A+B)(A+C)(A+\bar{C})$

（18）$\overline{(A+B\bar{C})(\bar{A}+\bar{D}E)}$

（19）$\bar{A}BCD+ABD+A\bar{C}D$

（20）题干与原卷解无法对应，弃置。

（21）$A\bar{B}(ACD+\overline{AD}+\overline{BC})(\bar{A}+B)$

（22）$\bar{C}\bar{D}+B\bar{C}D+\bar{B}\bar{C}D+\bar{A}B\bar{C}D$

#### 答案与解析

**正确答案：各小题化简结果见下；（2）（5）（10）（20）弃置。**

（1）$\bar{A}+B\bar{C}+\bar{B}C$；

（3）$A\bar{C}D+B\bar{C}\bar{D}$；

（4）$\bar{A}+C+D$；

（6）$F_6=\bar{C}$；

（7）$A+\bar{B}C+B\bar{D}+\bar{C}\bar{D}$；

（8）$F_8=\bar{A}\bar{B}$；

（9）$A+\overline{BCD}$；

（11）$0$；

（12）$BC+\bar{A}B+\overline{\bar{A}\bar{B}}$，答案二：$AB+\bar{A}\bar{B}+\bar{A}\bar{C}$；

（13）$A\bar{C}\bar{D}$；

（14）$A\bar{B}\bar{D}+ABC+ABD$；

（15）$\bar{A}\bar{B}+AC$；

（16）$1$；

（17）$A$；

（18）$\bar{A}\bar{B}+\bar{A}C+AD+A\bar{E}$；

（19）原式已是最简与或式（$\bar{A}BCD+ABD+A\bar{C}D$）；

（21）$0$；

（22）$\bar{C}$。

（1）原式 $=\bar{A}+B\bar{C}+\bar{B}C$（$\bar{A}$ 覆盖 $m_0\sim m_3$，$B\bar{C}$ 必需 covering $m_6$，$\bar{B}C$ 必需 covering $m_5$）。注：原卷两个答案（$\bar{B}\bar{C}+\bar{A}B+\bar{A}\bar{C}$ 与 $\bar{A}\bar{B}+B\bar{C}+\bar{A}\bar{C}$）分别在 $m(1,0,0)$ 与 $m(0,1,1)$ 处与原式不符，均有误，已更正。

（3）原卷对偶化简过程非法（把 $B\bar{C}\bar{D}$ 与 $BC\bar{D}$ 混淆），独立求解得原式 $=A\bar{C}D+B\bar{C}\bar{D}$（$=\{m_4,m_9,m_{12},m_{13}\}$，与原或与式逐点一致）。

（4）原式 $=\overline{\bar{C}\bar{D}}+\bar{A}+CD+AB=C+D+\bar{A}+CD+AB=\bar{A}+C+D$。注：原卷解 $\bar{A}\bar{C}+\bar{A}\bar{D}+CD+AB$ 展开第一步即非法，已更正。

（6）$F_6=\overline{AC+\bar{A}BC+B\bar{C}+A\bar{B}C}$，括号内 $=C+\bar{A}BC+A\bar{B}C=C$，故 $F_6=\bar{C}$（第四项经放大确认为 $A\bar{B}C$，$C$ 上无非号）。

（7）原式 $=A+\bar{B}C+B\bar{D}+\bar{C}\bar{D}$。注：原卷推导第 1、2 行非法（$AB\to A\bar{B}\bar{C}$ 等），结论正确，此处解析用正确推导：$AB+A\bar{C}=A(B+\bar{C})$，$\bar{B}\bar{C}+B\bar{C}=\bar{C}$，余类推。

（8）$\overline{AB+A\bar{B}+\bar{A}\bar{B}}=\overline{A+B}$，乘以 $(\bar{A}\bar{B}+CD)$ 得 $F_8=\bar{A}\bar{B}$。

（9）取对偶 $F'=ACD+A\bar{C}\bar{D}+\bar{A}\bar{C}D+\bar{A}\bar{B}=A(\bar{B}+C+D)$，再取对偶得原式 $=A+\overline{BCD}$。

（11）$\overline{X+Y}\cdot\overline{\bar{X}\bar{Y}}=\bar{X}\bar{Y}\cdot XY=0$。

（12）原式第 1、3 项合并得 $BC$，第 2、4 项合并，两种消项顺序得 $BC+\bar{A}B+\overline{\bar{A}\bar{B}}$ 或 $AB+\bar{A}\bar{B}+\bar{A}\bar{C}$（第 5 项为 $\bar{A}\bar{B}\bar{C}$，无整体非号）。

（13）原卷最终 $\bar{A}\bar{C}+\bar{A}B\bar{D}+B\bar{C}D$ 有误（在 $m_{12}$ 处与原式不符），独立求解得原式 $=A\bar{C}\bar{D}$。

（14）原式 $=A(\bar{B}\bar{D}+BC+\bar{C}\bar{D}+BD)=A(\bar{B}\bar{D}+BC+BD)=A\bar{B}\bar{D}+ABC+ABD$。注：原卷“答案二”$A\bar{B}\bar{D}+A\bar{C}\bar{D}+ABD$ 多出原式为 0 的 $m_{12}$，有误，略去。

（15）原式 $=\bar{A}\bar{B}+(A+\bar{A}\bar{B})C=\bar{A}\bar{B}+AC+\bar{B}C=\bar{A}\bar{B}+AC$（$\bar{B}C$ 被吸收）。注：原卷把 $\bar{B}C$ 误写成 $BC$，已更正。

（16）原式 $=A\bar{B}C+A\bar{B}D+B+\bar{A}\bar{B}+\bar{A}C+\overline{BC\bar{D}}=1$。

（17）取对偶 $F'=AB+AC+A\bar{C}=A$，故原式 $=A$。

（18）原式 $=\overline{A+B\bar{C}}+\overline{\bar{A}+\bar{D}E}=\bar{A}(\bar{B}+C)+A(D+\bar{E})=\bar{A}\bar{B}+\bar{A}C+AD+A\bar{E}$。

（19）原卷解 $AD$ 有误（把含 $\bar{A}$ 的项也提了公因子 $AD$，在 $m_{11}=1011$ 处不符）；三项分别必需 covering $m_7,m_{15},m_9$，故原式已是最简与或式。

（21）$A\bar{B}(\bar{A}+B)=0$，故原式 $=0$（第一项经放大确认为 $A\bar{B}$，$A$ 上无非号，否则解不为 0）。

（22）原式 $=\bar{C}\bar{D}+\bar{C}D(B+\bar{B}+\bar{A}B)=\bar{C}\bar{D}+\bar{C}D=\bar{C}$。注：原卷最终 $\bar{B}\bar{D}+\bar{A}\bar{D}+\bar{B}\bar{C}$ 有误（在 $m_{12}$ 处与原式不符），已更正。

（2）（5）（10）题干多层非号无法辨认、且原卷解行 1 与任一合理解读均不匹配，故弃置。（20）原卷解 $ABCD\bar{E}$ 与题干的任一合理解读（第一项恒为 0，第二项为 $BC\cdot\overline{\bar{B}+AD+CE}$）均矛盾，故弃置。

**3.9 异或运算公式证明**

### 第9题

#### 题目

证明下列异或运算公式。

（1）$A\oplus 0=A$；（2）$A\oplus 1=\bar{A}$；（3）$A\oplus A=0$；（4）$A\oplus\bar{A}=1$；（5）$AB\oplus A\bar{B}=A$。

#### 答案与解析

**正确答案：各式均成立，证明如下。**

（1）$A\oplus 0=\bar{A}\cdot 0+A\cdot\bar{0}=0+A=A$。

（2）$A\oplus 1=\bar{A}\cdot 1+A\cdot\bar{1}=\bar{A}+0=\bar{A}$。

（3）$A\oplus A=\bar{A}\cdot A+A\cdot\bar{A}=0$。

（4）$A\oplus\bar{A}=\bar{A}\cdot\bar{A}+A\cdot\overline{\bar{A}}=\bar{A}+A=1$。

（5）$AB\oplus A\bar{B}=\overline{AB}\cdot A\bar{B}+AB\cdot\overline{A\bar{B}}=(\bar{A}+\bar{B})\cdot A\bar{B}+AB\cdot(\bar{A}+B)=A\bar{B}+AB=A$。

**3.10 同或、异或关系证明**

### 第10题

#### 题目

证明下列等式成立。

（1）$A\odot B=\bar{A}\oplus B$；（2）$\bar{A}\oplus B=A\oplus\bar{B}$；（3）$A\oplus B\oplus C=A\odot B\odot C$。

#### 答案与解析

**正确答案：各式均成立，证明如下。**

（1）$\bar{A}\oplus B=\overline{\bar{A}}\cdot B+\bar{A}\cdot\bar{B}=A\cdot B+\bar{A}\cdot\bar{B}=A\odot B$。

（2）$\bar{A}\oplus B=\overline{\bar{A}}\cdot B+\bar{A}\cdot\bar{B}=A\cdot B+\bar{A}\cdot\bar{B}=A\cdot\bar{\bar{B}}+\bar{A}\cdot\bar{B}=A\oplus\bar{B}$。

（3）$A\oplus B\oplus C=\overline{\bar{A}B+A\bar{B}}\cdot C+(\bar{A}B+A\bar{B})\cdot\bar{C}=(A+\bar{B})(\bar{A}+B)C+\bar{A}B\bar{C}+A\bar{B}\bar{C}=ABC+\bar{A}\bar{B}C+\bar{A}B\bar{C}+A\bar{B}\bar{C}$；$A\odot B\odot C$ 展开得 $AB\bar{C}+A\bar{B}C+ABC+\bar{A}\bar{B}C$ 的对偶形式即同一标准式，两边相等。

## 题组四：卡诺图化简（3.11～3.18）

**3.11 化简为最简或与式**

### 第11题

#### 题目

化简下列各式为最简或与式。

（1）$X=(\bar{A}+B)(B+\bar{C})(\bar{A}+C)(A+\bar{C})(\bar{B}+C)$

（2）题干多层非号无法确认，弃置。

（3）$X=(B+C+D)(A+\bar{C}+\bar{D})(A+\bar{C}+\bar{D})(\bar{A}+\bar{B}+\bar{D})$

（4）题干与原卷解矛盾，弃置。

（5）$X=A\bar{B}(\bar{A}CD+\overline{AD+B\bar{C}})(\bar{A}+B)$

（6）题干层次无法确认，弃置。

（7）$X=A\bar{B}D+\bar{A}\bar{B}\bar{C}D+\bar{B}\bar{C}D+(\bar{A}\bar{B}+C)(B+D)$

（8）$X=AB\bar{C}\bar{C}D+A\bar{C}DE+\bar{B}D\bar{E}+A\bar{C}\bar{D}E$

#### 答案与解析

**正确答案：（1）$X=(\bar{A}+B)(A+\bar{C})(\bar{B}+C)$ 或 $(A+\bar{B})(\bar{A}+C)(B+\bar{C})$；（3）$X=(B+C+D)(A+\bar{C}+\bar{D})(\bar{A}+\bar{B}+\bar{D})$；（5）$X=0$；（7）$X=(B+D)(\bar{B}+C)$；（8）$X=(D+E)(\bar{B}+E)(A+\bar{E})(\bar{C}+\bar{E})$。**

（1）$X'=AB+BC\bar{C}+AC\bar{C}+A\bar{C}+B\bar{C}=\bar{A}B+A\bar{C}+\bar{B}C$，故 $X=(\bar{A}+B)(A+\bar{C})(\bar{B}+C)$，或 $(A+\bar{B})(\bar{A}+C)(B+\bar{C})$。

[原卷附图：3.11(1)卡诺图圈 0]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans01.webp)

（3）第二、三项重复，删去一项得 $X=(B+C+D)(A+\bar{C}+\bar{D})(\bar{A}+\bar{B}+\bar{D})$，三项分别必需 covering $m_1,m_{11},m_{12}$。注：原卷解 $(B+C+D)(\bar{C}+\bar{D})(\bar{A}+\bar{B}+\bar{D})$ 漏写第二项中的 $A$（在 $m_{11}$ 处不符），已更正。

（5）$X=A\bar{B}(\bar{A}+B)(\bar{A}CD+\overline{AD+B\bar{C}})=(A\bar{B}\bar{A}+A\bar{B}B)(\cdots)=0$。

（7）$X=\bar{B}D+BC+CD=(B+D)(\bar{B}+C)$（$\bar{B}D+BC+CD$ 与 $(B+D)(\bar{B}+C)$ 逐点一致，$\bar{B}\bar{C}D$ 等被吸收）。

[原卷附图：3.11(7)卡诺图圈 0]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans02.webp)

（8）$X=A\bar{C}E+\bar{B}D\bar{E}=(D+E)(\bar{B}+E)(A+\bar{E})(\bar{C}+\bar{E})$（$E=1$ 时 $A=1,C=0$；$E=0$ 时 $B=0,D=1$；$A\bar{B}\bar{C}D$ 被另三项吸收）。题干各与项非号据原卷解反推确定（任一其他读法均与解矛盾）。

[原卷附图：3.11(8)五变量卡诺图圈 0]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans03.webp)

（2）题干五组括号内非号均无法确认，原卷解 $X=(B+D)(A+\bar{D})C$ 与所有可能读法的化简结果均不匹配，故弃置。（4）原卷解 $(A+\bar{D})(A+\bar{C})(\bar{B}+D)$ 与题干第二项 $\bar{A}\bar{B}\bar{D}$ 已矛盾（在 $m_2$ 处），且卡诺图 1 分布与任一单与项解读均不匹配，故弃置。（6）题干第二项 $BC(\overline{(\bar{B}+AD)}+CE)$ 的非号层次无法确认（整体取非得 0、按解的读法得 $ABCD\bar{E}$），两种读法结论迥异，故弃置。

**3.12 化简下列各式**

### 第12题

#### 题目

化简下列各式。

（1）$G=\overline{AB+\bar{B}C+\bar{A}C}$

（2）$G=\overline{(A+\bar{C}+D)(\bar{B}+C+D)(\bar{A}+C+\bar{D})(\bar{A}+\bar{C}+D)}$

（3）$G=\overline{(A\oplus B)C+(B\oplus C)D}$

（4）$G=A+\overline{(B+\bar{C})(A+\bar{B}+C)(A+B+C)}$

（5）$G=B\bar{C}+A\bar{B}\bar{C}E+\bar{B}(\overline{AD+\bar{A}D})+B(A\bar{D}+\bar{A}D)$

（6）$G=AC+A\bar{C}D+\bar{A}\bar{B}\bar{E}F+B(D\oplus E)+B\bar{C}D\bar{E}+B\bar{C}\bar{D}E+AB\bar{E}F$

（7）$G=\bar{A}(\bar{C}\bar{D}+\bar{C}D)+B\bar{C}D+A\bar{C}D+A\bar{C}D$

（8）$G=\overline{(\bar{A}+\bar{B})D}+(\bar{A}B+BD)\bar{C}+\bar{A}\bar{B}C\bar{D}+\bar{D}$

#### 答案与解析

**正确答案：各式化简结果见下。**

（1）$G=\bar{A}B+\bar{B}\bar{C}$；

（2）$G=C\bar{D}+\bar{B}\bar{D}+A\bar{C}D$；

（3）$G=ABC+AB\bar{D}+\bar{A}\bar{B}\bar{D}+\bar{B}\bar{C}+\bar{C}\bar{D}$；

（4）$G=A+\bar{B}+\bar{C}$；

（5）$G=B\bar{C}+\bar{B}\bar{D}+A\bar{D}+\bar{A}BD$；

（6）$G=AC+AD+(A\odot B)\bar{E}F+BD\bar{E}+B\bar{D}E$；

（7）$G=\bar{A}\bar{C}\bar{D}+\bar{C}D$；

（8）$G=AB+\bar{D}+\bar{A}\bar{C}+B\bar{C}$。

（1）$G=\bar{A}\bar{B}\cdot\overline{\bar{B}C}=(\bar{A}+\bar{B})(B+\bar{C})=\bar{A}B+\bar{A}\bar{C}+\bar{B}\bar{C}=\bar{A}B+\bar{B}\bar{C}$（$\bar{A}\bar{C}$ 被吸收）。

（2）$G=\bar{A}CD\bar{}+B\bar{C}\bar{D}+A\bar{C}D+AC\bar{D}=C\bar{D}+B\bar{C}\bar{D}+A\bar{C}D=C\bar{D}+\bar{B}\bar{D}+A\bar{C}D$（$B\bar{C}\bar{D}\to\bar{B}\bar{D}$ 多出部分被 $C\bar{D}$ 吸收）。

（3）原卷解 $\bar{A}\bar{B}\bar{C}+AB\bar{D}+B\bar{C}+\bar{C}\bar{D}$ 有误（把 $(B\oplus C)'$ 写成 $B\oplus C$，又漏 $\bar{B}\bar{C}$、误删 $\bar{A}\bar{B}\bar{D}$），独立求解：$G=(AB+\bar{A}\bar{B}+\bar{C})(BC+\bar{B}\bar{C}+\bar{D})=ABC+AB\bar{D}+\bar{A}\bar{B}\bar{C}+\bar{A}\bar{B}\bar{D}+\bar{B}\bar{C}+\bar{C}\bar{D}=ABC+AB\bar{D}+\bar{A}\bar{B}\bar{D}+\bar{B}\bar{C}+\bar{C}\bar{D}$（$\bar{A}\bar{B}\bar{C}$ 被 $\bar{B}\bar{C}$ 吸收，余五项各自必需）。

（4）$\overline{(B+\bar{C})(A+\bar{B}+C)(A+B+C)}=\bar{B}C+\bar{A}C\bar{}=\bar{B}C+\bar{A}\bar{C}$，故 $G=A+\bar{B}C+\bar{A}\bar{C}=A+\bar{B}+\bar{C}$。注：原卷把反函数写成 $\bar{B}C$ 乘一长式（丢 $\bar{A}\bar{C}$），在 $m(0,1,0)$ 处不符，已更正。

（5）$\overline{AD+\bar{A}D}=(A+\bar{D})(\bar{A}+\bar{D})$，故 $G=B\bar{C}+A\bar{B}\bar{C}E+\bar{B}\bar{D}+B(A\bar{D}+\bar{A}D)=B\bar{C}+\bar{B}\bar{D}+A\bar{D}+\bar{A}BD$（$A\bar{B}\bar{C}E$ 被 $B\bar{C}$ 吸收）。注：原卷最终 $B\bar{C}+\bar{A}\bar{D}+\bar{A}D$ 漏 $\bar{B}\bar{D}$ 等，已更正。

（6）$A\bar{C}D\to AD$（多出 $ACD$ 被 $AC$ 吸收），$BD\bar{E},B\bar{D}E$ 分别吸收 $B\bar{C}D\bar{E},B\bar{C}\bar{D}E$，$\bar{A}\bar{B}\bar{E}F+AB\bar{E}F=(A\odot B)\bar{E}F$。注：原卷末项“$AEF$”连笔难辨，按 $(A\odot B)\bar{E}F$ 理解。

（7）$G=\bar{A}\bar{C}\bar{D}+\bar{A}\bar{C}D+B\bar{C}D+A\bar{C}D=\bar{A}\bar{C}\bar{D}+\bar{C}D$（第四、五项均为 $A\bar{C}D$，系重复项）。

（8）$G=AB+\bar{D}+\bar{A}B\bar{C}+B\bar{C}D+\bar{A}\bar{B}C\bar{D}=AB+\bar{D}+\bar{A}\bar{C}+B\bar{C}$。注：原卷最后一步删去 $B\bar{C}$ 非法（$B\bar{C}$ 在 $m(0,1,0,1)$ 处独立），已更正为上式。

**3.13 卡诺图中相邻项**

### 第13题

#### 题目

指出下列逻辑函数项在卡诺图中的相邻项有哪些？

（1）$\bar{W}\bar{X}YZ$；（2）$\bar{W}XYZ\bar{}$；（3）$WXY\bar{Z}\bar{}$；（4）$WXYZ$；（5）$ABCDE$；（6）$AB\bar{C}\bar{C}DE$；（7）$\bar{A}BCD\bar{E}$；（8）$ABCD\bar{D}\bar{E}$。

#### 答案与解析

**正确答案：各相邻项见下。**

（1）$W\bar{X}YZ,\bar{W}XYZ,\bar{W}\bar{X}\bar{Y}Z,\bar{W}\bar{X}Y\bar{Z}$；

（2）$WXYZ=0100,0010,0111,1110$（原项为 $0110$）；

（3）$WXYZ=0100,1101,1110,1000$（原项为 $1100$）；

（4）$WXYZ=1101,0111,1011,1110$（原项为 $1111$）；

（5）$ABCDE=11101,11011,10111,11110,01111$（原项为 $11111$）；

（6）$ABCDE=00011,11011,10001,10111,10010$（原项为 $10011$）；

（7）$ABCDE=00101,01100,01111,01001,11101$（原项为 $01101$）；

（8）$ABCDE=01100,11000,11101,10100,11110$（原项为 $11100$）。

每项的相邻项即与其汉明距离为 1 的全部最小项，上式均据此逐项核对无误。

**3.14 卡诺图与函数关系**

### 第14题

#### 题目

画出下列函数的卡诺图，分析每组函数间的关系。

（1）$F_1=X\bar{Y}+\bar{X}Z$，$F_2=(X+Z)(\bar{X}+\bar{Y})$。

（2）$G_2$ 题干非号无法确认，弃置（$G_1=\bar{A}\bar{B}\bar{C}+\bar{A}BC+AB\bar{D}+A\bar{B}\bar{D}$，结论 $G_1=\bar{G}_2$ 的卡诺图对照成立，但 $G_2$ 按图面读出的 0 集 $\{m_0,m_{11},m_{15},m_2,m_6\}$ 与卡诺图 0 集全然不同，无法确认题干原意）。

#### 答案与解析

**正确答案：（1）$F_1=F_2$。**

（1）$F_1=X\bar{Y}+\bar{X}Z$ 覆盖 $\{m(10,0),m(10,1),m(00,1),m(01,1)\}$；$F_2=(X+Z)(\bar{X}+\bar{Y})$ 为 0 当且仅当 $X\bar{Z}+XY$ 为 1，即 $\{m(00,0),m(01,0),m(11,0),m(11,1)\}$，故 $F_2=1$ 的集合与 $F_1$ 完全相同，$\therefore F_1=F_2$。

[原卷附图：3.14(1) $F_1,F_2$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans04.webp)

**3.15 卡诺图求最简与或式（一）**

### 第15题

#### 题目

用卡诺图化简下列函数，并求出最简与或表达式。

（1）$F_1(X,Y,Z)=\sum(2,3,6,7)$

（2）$F_2(A,B,C,D)=\sum(7,13,14,15)$

（3）$F_3(A,B,C,D)=\sum(1,3,4,6,7,9,11,12,14,15)$

（4）$F_4(X,Y,Z)=\sum m(0,1,2,5,6,7)$

（5）$F_5(A,B,C,D)=\sum m(0,1,2,3,4,6,7,8,9,10,11,14)$

（6）$F_6(A,B,C,D)=\sum m(0,1,4,6,8,9,10,12,13,14,15)$

（7）$F_7(A,B,C,D)=M_1\cdot M_2$

（8）五变量，弃置。

（9）$F_9(A,B,C,D)=\sum m(0,2,3,4,6,7,10,11,13,14,15)$

（10）$F_{10}(A,B,C,D)=\sum m(4,5,6,7,8,9,10,11,12,13)$

#### 答案与解析

**正确答案：各式最简与或式见下；（8）弃置。**

（1）$F_1=Y$；

（2）$F_2=ABC+BCD+ABD$；

（3）$F_3=\bar{B}D+B\bar{D}+BC$ 或 $F_3=\bar{B}D+B\bar{D}+CD$；

（4）$F_4=\bar{X}\bar{Y}+Y\bar{Z}+XZ$；

（5）$F_5=\bar{B}+CD\bar{}+\bar{A}C+\bar{A}\bar{D}$；

（6）$F_6=AB+\bar{B}\bar{C}+B\bar{D}+A\bar{B}\bar{D}$；

（7）$F_7=A+B+\bar{C}\bar{D}+CD$；

（9）$F_9=C+\bar{A}\bar{D}+ABD$；

（10）$F_{10}=\bar{A}B+A\bar{B}+B\bar{C}}$，答案二：$F_{10}=\bar{A}B+A\bar{B}+A\bar{C}$。

（1）$\{m_2,m_3,m_6,m_7\}=\{Y=1\}$，故 $F_1=Y$。

[原卷附图：3.15(1) $F_1$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans05.webp)

（2）$ABC=\{m_{14},m_{15}\}$，$BCD=\{m_7,m_{15}\}$，$ABD=\{m_{13},m_{15}\}$，并为 $\{m_7,m_{13},m_{14},m_{15}\}$。

[原卷附图：3.15(2) $F_2$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans06.webp)

（3）$\bar{B}D=\{m_1,m_3,m_9,m_{11}\}$，$B\bar{D}=\{m_4,m_6,m_{12},m_{14}\}$，$BC=\{m_6,m_7,m_{14},m_{15}\}$（或 $CD=\{m_3,m_7,m_{11},m_{15}\}$），两种圈法都覆盖题干 10 个最小项。

[原卷附图：3.15(3) $F_3$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans07.webp)

（4）$\bar{X}\bar{Y}=\{m_0,m_1\}$，$Y\bar{Z}=\{m_2,m_6\}$，$XZ=\{m_5,m_7\}$，并为题干集合。注：原卷“答案二”卡诺图把 1 标在 $m_3,m_4$（题干并无此两项）而漏 $m_2,m_5$，图画错，略去。

[原卷附图：3.15(4)答案一 $F_4$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans08.webp)

（5）$\bar{B}=\{m_0,m_1,m_2,m_3,m_8,m_9,m_{10},m_{11}\}$，$C\bar{D}=\{m_2,m_6,m_{10},m_{14}\}$，$\bar{A}C=\{m_2,m_3,m_6,m_7\}$，$\bar{A}\bar{D}=\{m_0,m_2,m_4,m_6\}$，并为题干 12 个最小项（$m_4$ 只由 $\bar{A}\bar{D}$ 覆盖，$m_7$ 只由 $\bar{A}C$ 覆盖，$m_{14}$ 只由 $C\bar{D}$ 覆盖，无冗余）。

[原卷附图：3.15(5) $F_5$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans09.webp)

（6）$AB=\{m_{12},m_{13},m_{14},m_{15}\}$，$\bar{B}\bar{C}=\{m_0,m_1,m_8,m_9\}$，$B\bar{D}=\{m_4,m_6,m_{12},m_{14}\}$，$A\bar{B}\bar{D}=\{m_8,m_{10}\}$，并为题干 10 个最小项（末项据覆盖 $m_{10}$ 反推为 $A\bar{B}\bar{D}$）。

（7）$F_7=M_1\cdot M_2=\overline{m_1+m_2}=\overline{\bar{A}\bar{B}(\bar{C}D+C\bar{D})}=A+B+(C\odot D)=A+B+\bar{C}\bar{D}+CD$。注：原卷卡诺图上 0 位置与最大项 $M_1,M_2$（0 应在 $m_1,m_2$ 处）不一致，图疑误，略去。

（9）$C=\{m_2,m_3,m_6,m_7,m_{10},m_{11},m_{14},m_{15}\}$，$\bar{A}\bar{D}=\{m_0,m_2,m_4,m_6\}$，$ABD=\{m_{13},m_{15}\}$，并为题干 10 个最小项。

[原卷附图：3.15(9) $F_9$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans10.webp)

（10）$\bar{A}B=\{m_4,m_5,m_6,m_7\}$，$A\bar{B}=\{m_8,m_9,m_{10},m_{11}\}$，$B\bar{C}=\{m_4,m_5,m_{12},m_{13}\}$（答案二用 $A\bar{C}=\{m_8,m_9,m_{12},m_{13}\}$），两种圈法都覆盖 $\{m_4\sim m_{13}\}$。

[原卷附图：3.15(10) $F_{10}$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans11.webp)

（6）卡诺图跨第 12、13 两页，略去。（8）$F_8(A,B,C,D,E)=\sum m(0,3,4,6,7,8,11,15,16,17,20,22,25,27,29,30,31)$，原式后四项非号无法确认（$m_{17}$ 不能被任一四变量与项覆盖而不含函数外点，六项读法无法自洽覆盖题干集合），故弃置。

**3.16 卡诺图求最简与或式（二）**

### 第16题

#### 题目

用卡诺图化简下列函数，并求出最简与或式。

（1）$F_1=ABD+\bar{A}\bar{C}\bar{D}+\bar{A}B+\bar{A}CD+A\bar{B}\bar{D}$

（2）题干与原卷解不匹配，弃置。

（3）$F_3=BDE+\bar{B}\bar{C}\bar{D}+CDE+\bar{A}\bar{B}\bar{C}E+\bar{A}\bar{B}\bar{C}+\bar{B}\bar{C}\bar{D}\bar{E}$

（4）$F_4(A,B,C,D)=(A+D)(\bar{B}+\bar{C}+\bar{D})(AB+\bar{C})$

（5）$F_5(A,B,C,D,E)=(\bar{A}+\bar{B})(BCD+\bar{E})(\bar{B}+\bar{C}+\bar{E})(\bar{A}+\bar{C})$

（6）$F_6(A,B,C,D)=A\cdot\overline{\bar{B}+C}+\bar{A}D$

（7）$F_7(A,B,C,D)=(A\oplus B)\bar{C}+(B\oplus\bar{C})D$

（8）$F_8=\overline{(A+C)(B+\bar{C}+D)(A+\bar{B}+D)}+ABC$

（9）$F_9(A,B,C,D)=(A+\bar{B})(\bar{A}+C)(B+C)(\bar{C}+D)$

（10）$F_{10}(A,B,C,D)=\prod(6,7,9,12)$

#### 答案与解析

**正确答案：各式最简与或式见下；（2）弃置。**

（1）$F_1=\bar{A}\bar{C}\bar{D}+A\bar{B}\bar{D}+\bar{A}CD+\bar{A}B+ABD$（或 $\bar{B}\bar{C}\bar{D}+A\bar{B}\bar{D}+\bar{A}CD+\bar{A}B+ABD$）；

（3）$F_3=\bar{A}\bar{B}+A\bar{B}\bar{D}+BDE$；

（4）$F_4=AB\bar{D}+\bar{C}D+A\bar{C}$；

（5）$F_5=\bar{A}\bar{E}+\bar{B}\bar{C}\bar{E}$；

（6）$F_6=\bar{A}D+AB\bar{C}$；

（7）$F_7=\bar{A}B\bar{C}+A\bar{B}\bar{C}+BCD+\bar{B}\bar{C}D$，答案二：$F_7=\bar{A}B\bar{C}+A\bar{B}\bar{C}+BCD+\bar{A}\bar{C}D$；

（8）$F_8=\bar{A}\bar{C}+ABC+\bar{B}C\bar{D}+\bar{A}B\bar{D}$；

（9）$F_9=ACD+\bar{B}CD$；

（10）答案一：$\bar{A}\bar{C}+AC+\bar{A}\bar{B}C+\bar{B}\bar{C}\bar{D}+ABD$；答案二：$\bar{A}\bar{C}+AC+\bar{A}\bar{B}C+\bar{B}\bar{C}\bar{D}+B\bar{C}D$；答案三：$\bar{A}\bar{B}+\bar{A}\bar{C}+AC+\bar{B}\bar{C}\bar{D}+ABD$；答案四：$\bar{A}\bar{B}+\bar{A}\bar{C}+AC+\bar{B}\bar{C}\bar{D}+B\bar{C}D$。

（1）原式五项分别必需 covering $m_{13},m_0,m_5,m_3,m_8$，已是最简。注：原卷解尾多出一项 $BD$（被 $\bar{A}B+ABD$ 吸收的冗余项），已删去。

[原卷附图：3.16(1) $F_1$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans12.webp)

（3）原式 $=\{m_0\sim m_7,m_{11},m_{15},m_{16},m_{17},m_{20},m_{21},m_{27},m_{31}\}=\bar{A}\bar{B}+A\bar{B}\bar{D}+BDE$（三项各自必需）。注：原卷解 $\bar{B}\bar{C}E+\bar{B}\bar{C}\bar{D}+\bar{A}\bar{B}\bar{C}+DE$ 含原式为 0 的 $m_{19},m_{23}$，有误，已更正；原卷 VEM 图圈法与更正结论不一致，略去。

（4）$F_4=(A+D)(AB+\bar{C})(\bar{B}+\bar{C}+\bar{D})=(AB+A\bar{C}+\bar{C}D)(\bar{B}+\bar{C}+\bar{D})=A\bar{C}+AB\bar{D}+\bar{C}D$（首项据覆盖 $m_{14}$ 确为 $AB\bar{D}$）。

[原卷附图：3.16(4) $F_4$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans13.webp)

（5）$(BCD+\bar{E})(\bar{B}+\bar{C}+\bar{E})=\bar{E}$，故 $F_5=(\bar{A}+\bar{B})(\bar{A}+\bar{C})\bar{E}=\bar{A}\bar{E}+\bar{B}\bar{C}\bar{E}$（两项各自必需）。注：原卷解尾多出一项 $\bar{A}BCD$（在 $m(0,1,1,1,1)$ 处独立于前两项之外），已删去；原卷五变量卡诺图圈法与更正结论不一致，略去。

（6）$A\cdot\overline{\bar{B}+C}=A\cdot B\bar{C}$，故 $F_6=AB\bar{C}+\bar{A}D$。

[原卷附图：3.16(6) $F_6$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans14.webp)

（7）$(A\oplus B)\bar{C}=A\bar{B}\bar{C}+\bar{A}B\bar{C}$，$(B\oplus\bar{C})D=(B\odot C)D=BCD+\bar{B}\bar{C}D$，故答案一成立；答案二把 $\bar{B}\bar{C}D=\{m_1,m_9\}$ 换成 $\bar{A}\bar{C}D=\{m_1,m_5\}$（$m_9$ 被 $A\bar{B}\bar{C}$ 覆盖，$m_5$ 被 $\bar{A}B\bar{C}$ 覆盖），同样覆盖全集且 $m_1$ 只由末项覆盖，故也是最简式。

[原卷附图：3.16(7)答案一 $F_7$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans15.webp)

[原卷附图：3.16(7)答案二 $F_7$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans16.webp)

（8）$F_8=\bar{A}\bar{C}+\bar{B}C\bar{D}+\bar{A}B\bar{D}+ABC$（四项各自必需 covering $m_0,m_{15}$ 及另两点）。注：原卷解 $\bar{A}\bar{C}+ABC+\bar{B}C\bar{D}$ 漏 $\bar{A}B\bar{D}$（在 $m_5$ 处独立），已补上；原卷卡诺图圈法与更正结论不一致，略去。

（9）$F_9=(A+\bar{B})(C+\bar{A}B)(\bar{C}+D)=(A+\bar{B})(\bar{C}+D)(C+\bar{A}B)=ACD+\bar{B}CD$。注：原卷卡诺图把 $m_3$ 误标 0、漏标 $m_{12},m_{14}$ 的 0，图有误，略去。

（10）$F_{10}=\sum m(0,1,2,3,4,5,8,10,11,13,14,15)$，四种圈法（$\bar{A}\bar{B}$ 与 $\bar{A}\bar{B}C$ 二选一 covering $\{m_2,m_3\}$，$ABD$ 与 $B\bar{C}D$ 二选一 covering $m_{13}$）均为最简式，各与项非号据覆盖关系反推确定。

[原卷附图：3.16(10) $F_{10}$ 卡诺图（0 分布）]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans17.webp)

（2）$F_2=\bar{X}Z+\bar{W}WXY+W(XY+\bar{X}\bar{Y})$：第二项 $\bar{W}WXY$ 恒为 0 疑有笔误，且原卷解 $X\bar{Y}+\bar{X}Z+W\bar{X}\bar{Y}$ 在 $m(X=0,Y=0,Z=1)$ 处与题干不符，故弃置。

**3.17 卡诺图求最简或与式**

### 第17题

#### 题目

用卡诺图化简下列函数，并求出最简或与式。

（1）$F_1(A,B,C)=\prod(0,1,4,5)$

（2）$F_2(A,B,C,D)=\prod(0,1,2,3,4,10,11)$

（3）$F_3(W,C,Y,Z)=\prod(1,3,5,7,13,15)$

（4）$F_4(X,Y,Z)=\sum m(0,1,3,5,6,7)$

（5）$F_5(A,B,C,D,E)=(\bar{A}+\bar{B})(BCD+\bar{E})(\bar{B}+\bar{C}+\bar{E})(\bar{A}+\bar{C})$

（6）$F_6(A,B,C,D)=A\cdot\overline{\bar{B}+C}+\bar{A}D$

（7）$F_7(X,Y,Z,W)=\prod(0,1,4,5,7,13,15)$

（8）$F_8=\overline{(\bar{A}+\bar{B})D}+(\bar{A}B+BD)\bar{C}+\bar{A}\bar{B}C\bar{D}+D$

#### 答案与解析

**正确答案：各式最简或与式见下。**

（1）$F_1=B$；

（2）$F_2=(A+B)(B+\bar{C})(A+C+D)$；

（3）$F_3=(W+\bar{Z})(\bar{C}+\bar{Z})$；

（4）$F_4=(X+\bar{Y}+Z)(\bar{X}+Y+Z)$；

（5）$F_5=(\bar{A}+\bar{B})(\bar{A}+\bar{C})\bar{E}$；

（6）$F_6=(A+D)(\bar{A}+B)(\bar{A}+\bar{B}+\bar{C})$；

（7）$F_7=(X+Z)(\bar{Y}+\bar{W})$；

（8）$F_8=1$。

（1）0 集 $\{m_0,m_1,m_4,m_5\}=\{B=0\}$，故 $F_1=B$。

[原卷附图：3.17(1) $F_1$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans18.webp)

（2）$F_2'=\bar{A}\bar{B}+A\bar{B}C+\bar{A}BC\bar{D}\bar{}$ 化简圈 0 得 $(A+B)(B+\bar{C})(A+C+D)$（$\{m_2,m_3\}$ 被 $(A+B)$ 覆盖，$m_4$ 被 $(A+C+D)$ 覆盖，逐点验证一致）。

[原卷附图：3.17(2) $F_2$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans19.webp)

（3）$F_3'=(\bar{W}+C)Z$（$Z=1$ 且 $W=0$ 或 $C=1$ 恰为 0 集），故 $F_3=(W+\bar{Z})(\bar{C}+\bar{Z})$。

[原卷附图：3.17(3) $F_3$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans20.webp)

（4）0 集 $=\{m_2,m_4\}$，故 $F_4=\overline{m_2}\cdot\overline{m_4}=(X+\bar{Y}+Z)(\bar{X}+Y+Z)$（即原卷“改为”后的式子，原先的 $(\bar{Y}+Z)(\bar{X}+Z)$ 在 $m_6$ 处不符）。注：原卷卡诺图把 1 标在 $m_4$（应为 0）而漏 $m_1$，图有误，略去。

（5）由 3.16(5) $F_5=\bar{A}\bar{E}+\bar{B}\bar{C}\bar{E}=\bar{E}(\bar{A}+\bar{B}\bar{C})=(\bar{A}+\bar{B})(\bar{A}+\bar{C})\bar{E}$（三项各自必需）。注：原卷五项或与式多出 $\bar{A}DBC$（在 $m(0,1,1,1,1)$ 处独立），已更正；原卷五变量卡诺图圈法与更正结论不一致，略去。

（6）$F_6=AB\bar{C}+\bar{A}D$，1 集 $=\{m_1,m_3,m_5,m_7,m_{12},m_{13}\}$，圈 0 得 $F_6=(A+D)(\bar{A}+B)(\bar{A}+\bar{B}+\bar{C})$（三项各自必需）。注：原卷解 $\bar{A}(\bar{C}+D)(B+D)$（无论理解为与还是或）均与原函数不符，已更正；原卷卡诺图圈法与更正结论不一致，略去。

（7）0 集 $=\{X\bar{Z}\bar{}\}\cup\{YW\}$，故 $F_7=(X+Z)(\bar{Y}+\bar{W})$。

[原卷附图：3.17(7) $F_7$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans21.webp)

（8）$\overline{(\bar{A}+\bar{B})D}=AB+\bar{D}$，与末项 $D$ 相或恒为 1（本题末项 $D$ 为正，与 3.12(8)题干差 $D$ 上非号）。

**3.18 最简与或式、最简或与式**

### 第18题

#### 题目

用卡诺图化简下列各式，并求出函数的最简与或式、最简或与式。

（1）$F_1=\bar{X}\bar{Z}+\bar{Y}\bar{Z}+Y\bar{Z}+XYZ$

（2）$F_2=(A+\bar{B}+D)(\bar{A}+B+D)(\bar{A}+B+\bar{D})(B+\bar{C}+\bar{D})$

（3）$F_3=(\bar{A}+\bar{B}+D)(\bar{A}+D)(A+B+\bar{D})(A+\bar{B}+C+D)$

（4）$F_4(A,B,C)=(\bar{A}+B)(A+\bar{B})C+\overline{BC}$

（5）$F_5(A,B,C)=\overline{AB\bar{C}\bar{C}+A\bar{B}C+\bar{A}BC}$

（6）$F_6(A,B,C,D)=\overline{AB\bar{C}\bar{C}+A\bar{B}C+\bar{A}BC}+B\bar{D}$

（7）题干、解式、卡诺图三者互不一致，弃置。

（8）题干、解式、卡诺图三者互不一致，弃置。

#### 答案与解析

**正确答案：各式最简与或式与或与式见下；（7）（8）弃置。**

（1）与或：$F_1=\bar{Z}+XY$；或与：$F_1=(X+\bar{Z})(Y+\bar{Z})$；

（2）与或：$F_2=\bar{A}\bar{B}\bar{D}+\bar{A}\bar{B}\bar{C}+BD+AB$ 或 $\bar{A}\bar{B}\bar{D}+\bar{A}\bar{C}D+BD+AB$；或与：$F_2=(B+\bar{C}+\bar{D})(A+\bar{B}+D)(\bar{A}+B)$；

（3）与或：$F_3=BD+AD+\bar{A}\bar{B}\bar{D}+\bar{A}BC\bar{}$ 或 $BD+AD+\bar{A}\bar{B}\bar{D}+\bar{A}\bar{C}\bar{D}$；或与：$F_3=(\bar{A}+D)(A+B+\bar{D})(A+\bar{B}+\bar{C}+D)$；

（4）与或：$F_4=\bar{B}+C$；或与：$F_4=(\bar{B}+C)$；

（5）与或：$F_5=\bar{A}\bar{B}+\bar{B}\bar{C}+\bar{A}\bar{C}+ABC$；或与：$F_5=(\bar{A}+\bar{B}+C)(A+\bar{B}+\bar{C})(\bar{A}+B+\bar{C})$；

（6）与或：$F_6=\bar{A}\bar{B}+AB+\bar{A}B\bar{C}+BC\bar{D}$；或与：$F_6=(\bar{A}+B)(A+\bar{B}+\bar{C}+\bar{D})$。

（1）$F_1=\bar{Z}(\bar{X}+\bar{Y}+Y)+XYZ=\bar{Z}+XYZ=\bar{Z}+XY=(X+\bar{Z})(Y+\bar{Z})$。

[原卷附图：3.18(1) $F_1$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans22.webp)

（2）或与式反函数 $=\bar{B}CD+\bar{A}B\bar{D}+A\bar{B}$，与题干的或与反函数一致；两种与或式 covering 同一集合（$m_1$ 由 $\bar{A}\bar{B}\bar{C}$ 或 $\bar{A}\bar{C}D$ 覆盖，$m_0$ 被 $\bar{A}\bar{B}\bar{D}$ 覆盖，$m_5$ 被 $BD$ 覆盖），均为最简。

[原卷附图：3.18(2) $F_2$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans23.webp)

（3）两种与或式 covering 同一集合（$\bar{A}BC\bar{}=\{m_4,m_5\}$ 与 $\bar{A}\bar{C}\bar{D}=\{m_0\}$ 可互换：$m_5$ 被 $BD$ 覆盖，$m_4$ 被 $\bar{A}\bar{C}\bar{D}$ 覆盖，$m_0$ 被 $\bar{A}\bar{B}\bar{D}$ 覆盖）。注：原卷或与式 $(A+B+\bar{D})(\bar{B}+C+D)(\bar{A}+D)$ 在 $m_4$ 处为 0（原函数为 1），有误，已更正为 $(\bar{A}+D)(A+B+\bar{D})(A+\bar{B}+\bar{C}+D)$（三项各自必需）；原卷 $F_3$ 卡诺图圈 0 圈法与更正结论不一致，略去。

（4）$F_4=(\bar{A}+B)(A+\bar{B})C+\bar{B}+C=\bar{B}+C$（单或项即是最简或与式）。注：原卷三项与或式与单项或与式均与原函数不符（$A+\bar{B}+C$ 在 $m(1,1,0)$ 处不符），已更正；原卷卡诺图圈法与更正结论不一致，略去。

（5）$F_5=\prod(3,5,6)=\sum m(0,1,2,4,7)=\bar{A}\bar{B}+\bar{B}\bar{C}+\bar{A}\bar{C}+ABC$（四项各自必需），或与式 $=(A+\bar{B}+\bar{C})(\bar{A}+B+\bar{C})(\bar{A}+\bar{B}+C)$。

[原卷附图：3.18(5) $F_5$ 卡诺图（原卷误标 $F_4$）]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans24.webp)

（6）$\bar{F}_6=(A\bar{B}\bar{C}+A\bar{B}C+\bar{A}BC)(\bar{B}+D)=A\bar{B}\bar{C}+A\bar{B}C+\bar{A}BCD=\{m_7,m_8,m_9,m_{10},m_{11}\}$，故 $F_6=\sum m(0,1,2,3,4,5,6,12,13,14,15)=\bar{A}\bar{B}+AB+\bar{A}B\bar{C}+BC\bar{D}$（四项各自必需），或与式 $=(\bar{A}+B)(A+\bar{B}+\bar{C}+\bar{D})$。注：原卷与或式含原函数为 0 的 $m_8$、或与式亦不符，均有误，已更正；原卷卡诺图圈法与更正结论不一致，略去。

（7）$F_7=\overline{AC+\bar{A}B+BC}+BC+AD$ 按任一非号读法的 1 集（如 $\{m_0\sim m_3,m_6\sim m_9,m_{11}\sim m_{15}\}$）与原卷三项解式及卡诺图 1 集 $\{m_2,m_3,m_6,m_7,m_{10},m_{14},m_{15}\}$ 均互不一致，故弃置。（8）$F_8=AB\bar{C}\bar{C}+\bar{A}C+\overline{BC\bar{}+\bar{A}\bar{D}}$ 按任一非号读法与原卷四项解式及卡诺图 1 集 $\{m_1,m_2,m_3,m_6,m_7,m_8,m_9,m_{10},m_{12},m_{13},m_{14}\}$ 均互不一致（解首项任一二变量读法都不被卡诺图包含），且“或者”式、或与式亦各不相同，故弃置。

## 题组五：门实现、逻辑图与约束化简（3.19～3.24）

**3.19 最少与非门实现**

### 第19题

#### 题目

试用最少与非门实现下列逻辑函数。

（1）$Y=\bar{A}\bar{C}+A\bar{B}\bar{C}+\bar{A}B\bar{C}$

（2）$Y=\bar{A}\bar{B}\bar{D}+B\bar{C}\bar{D}+A\bar{B}\bar{D}+BCD+\bar{A}\bar{C}$

（3）$Y=\overline{AB+AC+\bar{A}BC}$

（4）题干与卡诺图不一致，弃置。

（5）$Y(A,B,C,D)=\bar{C}\bar{D}+B\bar{C}\bar{D}+\bar{B}C\bar{D}+\bar{A}BC\bar{D}$

（6）原卷缺本题题号。

（7）$Y(A,B,C,D)=(A+B+C)(\bar{B}+\bar{D})(\bar{A}+\bar{C})$

（8）$Y(A,B,C,D)=M_1\cdot M_5\cdot M_8\cdot M_9$

#### 答案与解析

**正确答案：各式与非门实现见下；（4）弃置；（6）原卷缺号。**

（1）$Y=\overline{\overline{\bar{A}\bar{C}}\cdot\overline{\bar{B}\bar{C}}}$（3 个与非门）；

（2）$Y_2=\overline{\overline{\bar{B}\bar{D}}\cdot\overline{BD}\cdot\overline{\bar{A}\bar{C}}}$（4 个与非门）；

（3）$Y=\overline{A\cdot\overline{\bar{B}\bar{C}}}$（2 个与非门）；

（5）$Y=\overline{\overline{\bar{C}\bar{D}}\cdot\overline{\bar{A}\bar{D}}\cdot\overline{\bar{B}\bar{D}}}$（4 个与非门，电路图略）；

（7）$Y=\overline{\overline{A\bar{B}\bar{C}}\cdot\overline{\bar{A}B\bar{D}}\cdot\overline{B\bar{C}\bar{D}}\cdot\overline{\bar{A}\bar{B}C}}$（5 个与非门，电路图略）；

（8）$Y=\overline{\overline{AB}\cdot\bar{C}\cdot\overline{\bar{A}\bar{D}}}$（4 个与非门，电路图略）。

（1）$Y=\bar{A}\bar{C}+\bar{B}\bar{C}=\overline{\overline{\bar{A}\bar{C}}\cdot\overline{\bar{B}\bar{C}}}$。

[原卷附图：3.19(1) $Y_1$ 与非门电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans25.webp)

（2）$\bar{A}\bar{B}\bar{D}+A\bar{B}\bar{D}=\bar{B}\bar{D}$，$B\bar{C}\bar{D}+BCD=BD$，故 $Y_2=\bar{B}\bar{D}+BD+\bar{A}\bar{C}=\overline{\overline{\bar{B}\bar{D}}\cdot\overline{BD}\cdot\overline{\bar{A}\bar{C}}}$。

[原卷附图：3.19(2) $Y_2$ 与非门电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans26.webp)

（3）$Y=\overline{AB+AC+\bar{A}BC}=\overline{AB+C(A+\bar{A}B)}=\overline{AB+AC+BC}=\bar{A}+\bar{B}\bar{C}$ 的反？直接化简：$AB+AC+\bar{A}BC=AB+C(A+\bar{A}B)=AB+AC+BC$，$\overline{AB+AC+BC}=(\bar{A}+\bar{B})(\bar{A}+\bar{C})(\bar{B}+\bar{C})=\bar{A}+\bar{B}\bar{C}$。故 $Y=\bar{A}+\bar{B}\bar{C}=\overline{A\cdot\overline{\bar{B}\bar{C}}}$，只需 2 个与非门。注：原卷把 $\bar{A}BC$ 换成 $\bar{B}C$（在 $m(0,1,1)$ 处不符），已更正；原卷 $Y_3$ 电路图实现的是错解，略去。

（5）$Y=\bar{D}(\bar{C}+\bar{B}C+\bar{A}BC+B\bar{C})=\bar{D}(\bar{C}+\bar{B}+\bar{A})=\bar{C}\bar{D}+\bar{A}\bar{D}+\bar{B}\bar{D}$（三项各自必需 covering $m_{12},m_6,m_{10}$）。注：原卷解 $B\bar{C}\bar{D}+\bar{A}\bar{D}+\bar{B}\bar{D}$ 正确但非最简（7 个字母），已换成 6 字母的 $\bar{C}\bar{D}+\bar{A}\bar{D}+\bar{B}\bar{D}$；原卷卡诺图圈法与更正结论不一致，略去。

（7）$Y=(A+B+C)(\bar{B}+\bar{D})(\bar{A}+\bar{C})=(A\bar{C}+\bar{A}B+B\bar{C}+\bar{A}C)(\bar{B}+\bar{D})=A\bar{B}\bar{C}+\bar{A}B\bar{D}+B\bar{C}\bar{D}+\bar{A}\bar{B}C$（四项各自必需 covering $m_9,m_5,m_{12},m_1$；$\bar{A}C\bar{D}$ 等被吸收）。注：原卷解 $A\bar{C}\bar{D}+AB\bar{C}+\bar{A}\bar{B}\bar{D}+\bar{A}BC$ 含原式为 0 的 $m(1,1,0,1)$，有误，已更正；原卷卡诺图圈法与更正结论不一致，略去。

（8）$Y=\prod(1,5,8,9)=\sum m(0,2,3,4,6,7,10,11,12,13,14,15)=AB+C+\bar{A}\bar{D}=\overline{\overline{AB}\cdot\bar{C}\cdot\overline{\bar{A}\bar{D}}}$。

[原卷附图：3.19(8) $Y$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans27.webp)

（4）$Y=AD+A\bar{B}\bar{D}+\bar{A}\bar{B}\bar{C}\bar{D}$ 按任一非号读法的 1 集与原卷卡诺图 1 集 $\{m_0,m_2,m_6,m_7,m_{10},m_{14},m_{15}\}$ 不一致（$AD$ 含图外点 $m_9,m_{11},m_{13}$），且解式首项任一二变量读法都不被卡诺图包含，故弃置。

**3.20 逻辑图写表达式并化简**

### 第20题

#### 题目

写出题图 3.20 中各逻辑图的逻辑函数式，并化简为最简与或式。

[原卷附图：题图 3.20(a)(b)]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-01.webp)

#### 答案与解析

**正确答案：（a）$Y=A\bar{B}+\bar{C}$；（b）$F_1=AB+AC+BC$，$F_2=\bar{A}\bar{B}C+\bar{A}B\bar{C}+A\bar{B}\bar{C}+ABC$。**

（a）$Y=\overline{A\bar{B}\cdot\bar{B}\bar{C}\cdot C}=A\bar{B}+\bar{B}\bar{C}+\bar{C}=A\bar{B}+\bar{C}$。

（b）$F_1=AB+(A\oplus B)C=AB+A\bar{B}C+\bar{A}BC=AB+AC+BC$；$F_2=A\oplus B\oplus C=(A\bar{B}+\bar{A}B)\bar{C}+(\bar{A}\bar{B}+AB)C=\bar{A}\bar{B}C+\bar{A}B\bar{C}+A\bar{B}\bar{C}+ABC$。

**3.21 利用随意状态化简**

### 第21题

#### 题目

利用函数的随意状态化简函数，并求出最简与或式。

（1）$G=\bar{Y}+\bar{X}\bar{Z}$，$d=YZ+XY$

（2）$G=\bar{B}\bar{C}\bar{D}+BC\bar{D}+AB\bar{C}D$，$d=\bar{B}C\bar{D}+\bar{A}\bar{B}\bar{C}D$

（3）$G(A,B,C,D)=\sum m(0,1,5,7,8,11,14)+\sum d(3,9,15)$

（4）$G(A,B,C,D)=\sum m(0,2,3,4,5,6,11,12)+\sum d(8,9,10,13,14,15)$

（5）$G(A,B,C,D)=\overline{A+C+D}+\bar{A}\bar{B}C\bar{D}+A\bar{B}\bar{C}D$，$d=AB+AC$

（6）$G(A,B,C,D)=\sum m(0,1,3,5,8)+\sum d(10,11,12,13,14,15)$

（7）$G(A,B,C,D)=\sum m(0,1,2,4,7,8,9)+\sum d(10,11,12,13,14,15)$

（8）$G(A,B,C,D)=\sum m(2,3,4,7,12,13,14)+\sum d(5,6,8,9,10,11)$

#### 答案与解析

**正确答案：各式最简与或式见下。**

（1）$G_1=1$；

（2）$G_2=\bar{B}\bar{D}+C\bar{D}+AB\bar{C}$；

（3）$G_3=\bar{B}\bar{C}+\bar{A}D+CD+ABC$ 或 $\bar{B}\bar{C}+\bar{A}D+ABC+\bar{B}D$；

（4）$G=\bar{B}\bar{D}+\bar{A}B\bar{C}+\bar{A}\bar{B}C+BC\bar{D}+AB\bar{C}$；

（5）$G=\bar{A}\bar{B}\bar{D}+AD$；

（6）$G=\bar{A}\bar{B}\bar{C}+\bar{A}\bar{B}D+\bar{A}\bar{C}D+A\bar{B}\bar{D}$；

（7）$G=\bar{B}\bar{C}+\bar{B}C\bar{D}+B\bar{C}\bar{D}+BCD$；

（8）$G=\bar{A}\bar{B}C+\bar{A}B+AB\bar{C}+AB\bar{D}$（末项可换 $BC\bar{D}$ 或 $A\bar{C}\bar{D}$）。

（1）$G+d=\bar{Y}+\bar{X}\bar{Z}+YZ+XY=1$，故 $G_1=1$。

[原卷附图：3.21(1) $G_1$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans28.webp)

（2）$G=\{m_0,m_2,m_3,m_4,m_8\}$？按题干 $G=\bar{B}\bar{C}\bar{D}+BC\bar{D}+AB\bar{C}D=\{m_0,m_8,m_6,m_{14},m_{11}\}$，$d=\{m_1,m_2,m_{10}\}$，圈得 $G_2=\bar{B}\bar{D}+C\bar{D}+AB\bar{C}$（三项各自必需 covering $m_0,m_6,m_{11}$）。注：原卷解 $\bar{B}\bar{D}+C\bar{D}+\bar{B}\bar{C}D$ 含既非 1 又非 $d$ 的 $m_9$，有误，已更正；原卷卡诺图圈法与更正结论不一致，略去。

（3）$G_3=\bar{B}\bar{C}+\bar{A}D+CD+ABC$（四项 covering $\{m_0,m_1,m_5,m_7,m_8,m_{11},m_{14}\}$，利用 $d=\{m_3,m_9,m_{15}\}$，不含 0 集点）成立；或解把 $CD$ 换成 $\bar{B}D=\{m_1,m_3,m_9,m_{11}\}$ 同样成立，两种均为最简。

[原卷附图：3.21(3) $G_3$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans29.webp)

（4）0 集 $=\{m_1,m_7\}$，圈得 $G=\bar{B}\bar{D}+\bar{A}B\bar{C}+\bar{A}\bar{B}C+BC\bar{D}+AB\bar{C}$（五项各自必需；$A\bar{D}$ 被 $AB\bar{C}$ 覆盖而多余）。注：原卷解 $A+\bar{D}+BC+\bar{A}BC$ 含 0 集点 $m_7$，有误，已更正；原卷卡诺图圈法与更正结论不一致，略去。

（5）$G=\bar{A}\bar{C}\bar{D}+\bar{A}\bar{B}C\bar{D}+A\bar{B}\bar{C}D=\{m_0,m_2,m_9\}$，$d=AB+AC=\{m_{10}\sim m_{15}\}$，圈得 $G=\bar{A}\bar{B}\bar{D}+AD$（两项各自必需）。注：原卷解 $AD+\bar{A}\bar{C}\bar{D}+ABD$ 漏 $m_2$，有误，已更正；原卷卡诺图圈法与更正结论不一致，略去。

（6）0 集 $=\{m_2,m_4,m_6,m_7,m_9\}$，圈得 $G=\bar{A}\bar{B}\bar{C}+\bar{A}\bar{B}D+\bar{A}\bar{C}D+A\bar{B}\bar{D}$（四项各自必需 covering $m_0,m_3,m_5,m_8$）。注：原卷解 $\bar{B}\bar{C}D+\bar{A}\bar{C}D+\bar{A}\bar{B}D$ 漏 $m_0,m_8$，有误，已更正；原卷卡诺图圈法与更正结论不一致，略去。

（7）0 集 $=\{m_3,m_5,m_6\}$，圈得 $G=\bar{B}\bar{C}+\bar{B}C\bar{D}+B\bar{C}\bar{D}+BCD$（四项各自必需 covering $m_1,m_2,m_4,m_7$；$\bar{A}\bar{B}\bar{D}$ 被 $\bar{B}\bar{C}+\bar{B}C\bar{D}$ 覆盖而多余）。注：原卷解 $\bar{C}\bar{D}+B\bar{C}+B\bar{D}+BCD$ 含 0 集点 $m_5,m_6$，有误，已更正；原卷卡诺图圈法与更正结论不一致，略去。

（8）0 集 $=\{m_0,m_1,m_{15}\}$，圈得 $G=\bar{A}\bar{B}C+\bar{A}B+AB\bar{C}+AB\bar{D}$（四项各自必需；末项 covering $m_{14}$ 的圈可换 $BC\bar{D}$ 或 $AC\bar{D}$）。注：原卷解 $\bar{C}\bar{D}+B\bar{C}+AC$ 含 0 集点 $m_0,m_{15}$，有误，已更正；原卷卡诺图圈法与更正结论不一致，略去。

**3.22 化简为最简与或式（含约束）**

### 第22题

#### 题目

化简下列逻辑函数为最简与或式。

（1）$Z_1=\bar{A}\bar{C}+\bar{A}\bar{B}$，$d=AB+AC$

（2）$Z_2=\bar{B}\bar{C}\bar{D}+\bar{A}B\bar{C}\bar{D}+\bar{A}\bar{B}C+\bar{A}\bar{B}\bar{D}$，$d=AB+AC$

（3）$Z_3=\bar{A}\bar{C}\bar{D}+\bar{A}BCD+\bar{A}\bar{B}D+\bar{A}\bar{B}\bar{C}D$，$d=AB+AC$

（4）$Z_4(A,B,C,D)=\sum m(3,5,6,7)+\sum d(2,4)$

（5）$Z_5(A,B,C,D)=\sum m(0,2,7,8,13,15)+\sum d(1,5,6,9,10,11,12)$

（6）$Z_6(A,B,C,D)=\sum m(0,4,8,13)+\sum d(1,5,6,9,10,11)$（原卷注：更改题目，删除最小项中的 6）

（7）$Z_7(A,B,C,D)=\sum m(0,1,8,10)+\sum d(2,3,4,5,11)$

（8）$Z_8(A,B,C,D)=\sum m(0,2,6,8,10,14)+\sum d(5,7,13,15)$

（9）$Z_9(A,B,C,D)=\sum m(1,4,5,6,7,9)+\sum d(10,11,12,13,14,15)$

#### 答案与解析

**正确答案：各式最简与或式见下。**

（1）$Z_1=\bar{A}\bar{B}+\bar{A}\bar{C}$；

（2）$Z_2=\bar{A}\bar{C}\bar{D}+\bar{B}\bar{C}\bar{D}+\bar{A}\bar{B}C$；

（3）$Z_3=\bar{A}\bar{C}\bar{D}+\bar{A}\bar{B}D+\bar{A}CD$；

（4）$Z_4=\bar{A}B+\bar{A}C$；

（5）$Z_5=BD+\bar{B}\bar{D}$；

（6）$Z_6=\bar{A}\bar{C}\bar{D}+A\bar{B}\bar{C}+\bar{C}D$；

（7）$Z_7=\bar{A}\bar{B}\bar{C}+A\bar{B}\bar{D}$；

（8）$Z_8=\bar{B}\bar{D}+BC$，答案二：$Z_8=\bar{B}\bar{D}+C\bar{D}$；

（9）$Z_9=B+\bar{C}D$。

（1）$G=\{m_0,m_1,m_2\}$，$d=AB+AC=\{m_5,m_6,m_7\}$，约束无用，$Z_1=\bar{A}\bar{B}+\bar{A}\bar{C}$（两项各自必需）。注：原卷解 $\bar{A}\bar{C}+B$ 含 0 集点 $m_3$，有误，已更正；原卷卡诺图圈法与更正结论不一致，略去。

（2）$G=\{m_0,m_2,m_3,m_4,m_8\}$，$d=\{m_{10}\sim m_{15}\}$，圈得 $Z_2=\bar{A}\bar{C}\bar{D}+\bar{B}\bar{C}\bar{D}+\bar{A}\bar{B}C$（三项各自必需）。注：原卷解 $\bar{A}\bar{B}\bar{C}+\bar{C}\bar{D}+\bar{B}\bar{D}$ 含 0 集点 $m_1$，有误，已更正；原卷卡诺图圈法与更正结论不一致，略去。

（3）$G=\{m_0,m_1,m_3,m_4,m_7\}$，$d=\{m_{10}\sim m_{15}\}$，圈得 $Z_3=\bar{A}\bar{C}\bar{D}+\bar{A}\bar{B}D+\bar{A}CD$（三项各自必需；$\bar{A}\bar{B}\bar{C}$ 被另两项覆盖而多余）。注：原卷解 $\bar{A}\bar{C}\bar{D}+\bar{B}\bar{D}+CD$ 含 0 集点 $m_2,m_8$，有误，已更正；原卷卡诺图圈法与更正结论不一致，略去。

（4）$Z_4=\bar{A}B+\bar{A}C$（$\bar{A}B=\{m_4,m_5,m_6,m_7\}$，$\bar{A}C=\{m_2,m_3,m_6,m_7\}$，并覆盖 $G$ 并利用 $d=\{m_2,m_4\}$，两项各自必需）。

[原卷附图：3.22(4) $Z_4$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans30.webp)

（5）$Z_5=BD+\bar{B}\bar{D}$（$BD=\{m_5,m_7,m_{13},m_{15}\}$，$\bar{B}\bar{D}=\{m_0,m_2,m_8,m_{10}\}$，并覆盖 $G$ 并利用 $d$ 中 $m_5,m_{10}$，两项各自必需）。

[原卷附图：3.22(5) $Z_5$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans31.webp)

（6）0 集 $=\{m_2,m_3,m_7,m_{12},m_{14},m_{15}\}$，圈得 $Z_6=\bar{A}\bar{C}\bar{D}+A\bar{B}\bar{C}+\bar{C}D$（三项各自必需 covering $m_0,m_8,m_{13}$；$\bar{A}\bar{B}\bar{C}$ 被 $\bar{A}\bar{C}\bar{D}+\bar{C}D$ 覆盖而多余）。注：原卷解 $\bar{A}\bar{B}+\bar{C}\bar{D}+\bar{A}\bar{C}$ 含 0 集点 $m_2,m_3,m_{12}$，有误，已更正；原卷卡诺图圈法与更正结论不一致，略去。

（7）0 集 $=\{m_6,m_7,m_9,m_{12},m_{13},m_{14},m_{15}\}$，圈得 $Z_7=\bar{A}\bar{B}\bar{C}+A\bar{B}\bar{D}$（两项各自必需）。注：原卷解 $\bar{A}\bar{C}+B\bar{D}$ 含 0 集点 $m_6,m_{12},m_{14}$，有误，已更正；原卷卡诺图圈法与更正结论不一致，略去。

（8）$G=\{m_0,m_2,m_6,m_8,m_{10},m_{14}\}$，$d=\{m_5,m_7,m_{13},m_{15}\}$，$Z_8=\bar{B}\bar{D}+BC$（$BC$ 利用 $d$ 中 $m_7,m_{15}$）成立；答案二 $Z_8=\bar{B}\bar{D}+C\bar{D}$（$C\bar{D}=\{m_2,m_6,m_{10},m_{14}\}$ 不利用 $d$）同样成立，两种均为最简。

[原卷附图：3.22(8) $Z_8$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans32.webp)

[原卷附图：3.22(8)答案二 $Z_8$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans33.webp)

（9）$Z_9=B+\bar{C}D$（$B=\{m_4,m_5,m_6,m_7,m_{12},m_{13},m_{14},m_{15}\}$，$\bar{C}D=\{m_1,m_5,m_9,m_{13}\}$，并覆盖 $G$ 并利用 $d$，两项各自必需）。

[原卷附图：3.22(9) $Z_9$ 卡诺图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans34.webp)

**3.23 VEM 化简（一）**

### 第23题

#### 题目

用 VEM 化简逻辑函数。

（1）$X=\bar{A}B\bar{C}+\bar{A}BC+AB\bar{C}+A\bar{B}\bar{C}$，将变量 $C$ 作为引入卡诺图的变量。

（2）$X=\bar{A}\bar{B}\bar{C}\bar{D}+\bar{A}\bar{B}\bar{C}D+A\bar{B}\bar{C}\bar{D}+A\bar{B}\bar{C}D+\bar{A}BC\bar{D}+\bar{A}BCD$，将变量 $D$ 作为引入卡诺图的变量。

（3）$X=BDE+\bar{B}\bar{C}\bar{D}+CDE+\bar{A}\bar{B}\bar{C}E+\bar{A}\bar{B}\bar{C}+\bar{B}\bar{C}\bar{D}\bar{E}$，将变量 $E$ 作为引入变量。

（4）$X=ABCD\bar{D}\bar{E}+\bar{A}\bar{B}D\bar{E}+\bar{A}\bar{C}DE+\bar{A}\bar{C}BE+\bar{C}\bar{D}$，将变量 $E$ 作为引入变量。

（5）$X(A,B,C,D)=\overline{A+C+D}+\bar{A}\bar{B}C\bar{D}+A\bar{B}\bar{C}D$，$d=AB+AC$，将变量 $D$ 作为引入变量。

（6）$X(A,B,C,D)=\sum m(0,1,5,7,8,11,14)+\sum d(3,9,15)$，将变量 $D$ 作为引入变量。

#### 答案与解析

**正确答案：各式VEM化简结果见下。**

（1）$X_1=\bar{A}B+A\bar{C}$；

（2）$X_2=\bar{B}\bar{C}+\bar{A}BC$；

（3）$X=\bar{A}\bar{B}+A\bar{B}\bar{D}+BDE$；

（4）$X=\bar{C}\bar{D}+\bar{A}\bar{B}D\bar{E}+ABCD\bar{D}\bar{E}+\bar{A}\bar{C}E(B+D)$；

（5）$X=AD+\bar{A}\bar{B}\bar{D}$；

（6）$X=\bar{D}(\bar{B}\bar{C}\bar{D}+ABC\bar{D})+D(CD+\bar{A}D+\bar{B}\bar{C}D)$。

（1）$X=\bar{A}B(\bar{C}+C)+A\bar{C}(B+\bar{B})=\bar{A}B+A\bar{C}$（VEM 以 $C$ 为引入变量：$AB=01\to 1$，$AB=10,11\to\bar{C}$）。

（2）$X=\bar{A}\bar{B}\bar{C}+A\bar{B}\bar{C}+\bar{A}BC=\bar{B}\bar{C}+\bar{A}BC$（$D$ 与 $\bar{D}$ 成对出现被吸收）。

（3）由 3.16(3) $X=\bar{A}\bar{B}+A\bar{B}\bar{D}+BDE$（以 $E$ 为引入变量即 $X=(\bar{A}\bar{B}+A\bar{B}\bar{D})+(BD)E$）。注：原卷 VEM 答案 $DE+\bar{A}\bar{B}E+B\bar{C}E+\bar{B}\bar{C}\bar{D}+\bar{A}\bar{B}\bar{C}$ 含原式为 0 的 $m_{19},m_{23}$，有误，已更正；原卷 VEM 图圈法与更正结论不一致，略去。

（4）$X=\bar{C}\bar{D}+\bar{A}\bar{B}D\bar{E}+ABCD\bar{D}\bar{E}+\bar{A}\bar{C}E(B+D)$（以 $E$ 为引入变量：$\bar{E}$ 系数为 $\bar{A}\bar{B}D+ABCD\bar{D}$，$E$ 系数为 $\bar{A}\bar{C}(B+D)$，另加与 $E$ 无关的 $\bar{C}\bar{D}$）。注：原卷答案 $\bar{A}\bar{B}D\bar{E}+\bar{A}\bar{C}DE+ABCD\bar{D}\bar{E}$ 漏 $\bar{A}\bar{C}BE$ 与 $\bar{C}\bar{D}$ 两项，有误，已更正；原卷 VEM 图圈法与更正结论不一致，略去。

（5）由 3.21(5) $X=AD+\bar{A}\bar{B}\bar{D}$（以 $D$ 为引入变量即 $X=\bar{D}(\bar{A}\bar{B})+D(A)$）。注：原卷答案 $AD+\bar{A}\bar{C}\bar{D}+\bar{A}\bar{B}\bar{D}$ 中的 $\bar{A}\bar{C}\bar{D}$ 含 0 集点 $m_4$，有误，已更正；原卷 VEM 图圈法与更正结论不一致，略去。

（6）由 3.21(3) $X=\bar{B}\bar{C}+\bar{A}D+CD+ABC$，以 $D$ 为引入变量：$X(D=0)=\bar{B}\bar{C}\bar{D}+ABC\bar{D}$，$X(D=1)=CD+\bar{A}D+\bar{B}\bar{C}D$，故 $X=\bar{D}(\bar{B}\bar{C}\bar{D}+ABC\bar{D})+D(CD+\bar{A}D+\bar{B}\bar{C}D)$。注：原卷情况一、二答案分别含 0 集点 $m_4,m_{12}$ 与 $m_2,m_4,m_6,m_{12}$，均有误，已更正为同一 VEM 式；原卷 VEM 图圈法与更正结论不一致，略去。

（1）（2）原卷 VEM 图跨第 23、24 两页，图样被截断，略去。

**3.24 VEM 化简（二）**

### 第24题

#### 题目

用 VEM 化简下列逻辑函数，将变量 $C$、$D$ 作为引入卡诺图的变量。

（1）$Y=\bar{A}\bar{B}\bar{C}\bar{D}+\bar{A}\bar{B}\bar{C}D+\bar{A}\bar{B}C\bar{D}+\bar{A}BCD+A\bar{B}CD+ABCD$

（2）$Y=\bar{A}\bar{B}CD+A\bar{B}\bar{C}D+AB\bar{C}\bar{D}+AB\bar{C}\bar{D}+\bar{A}BCD+\bar{A}\bar{B}C\bar{D}+\bar{A}\bar{B}\bar{C}D+ABCD$

（3）$Y(A,B,C,D)=A\bar{B}D+B\bar{C}\bar{D}+\bar{A}\bar{B}\bar{D}+B\bar{C}\bar{D}+\bar{A}\bar{C}$

#### 答案与解析

**正确答案：各式VEM化简结果见下。**

（1）$Y_1=\bar{A}\bar{B}\bar{C}+\bar{A}\bar{B}\bar{D}+ACD+BCD$；

（2）$Y_2=\bar{A}\bar{B}C+\bar{B}\bar{C}D+BCD+AB\bar{C}\bar{D}$；

（3）$Y=\bar{A}\bar{B}+\bar{A}B\bar{C}+B\bar{C}\bar{D}$。

（1）$Y=\{m_0,m_1,m_2,m_7,m_{11},m_{15}\}=\bar{A}\bar{B}\bar{C}+\bar{A}\bar{B}\bar{D}+ACD+BCD$（四项各自必需；VEM 以 $C,D$ 为引入变量：$AB=00\to\bar{C}+\bar{D}$，$AB=01,10,11\to CD$ 的相应组合）。

[原卷附图：3.24(1) $Y_1$ VEM 图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch3-ans35.webp)

（2）$Y=\{m_1,m_2,m_3,m_7,m_9,m_{12},m_{15}\}$（$AB\bar{C}\bar{D}$ 重复），圈得 $Y_2=\bar{A}\bar{B}C+\bar{B}\bar{C}D+BCD+AB\bar{C}\bar{D}$（四项各自必需；$\bar{A}\bar{B}D$ 被 $\bar{A}\bar{B}C+\bar{B}\bar{C}D$ 覆盖而多余）。注：原卷解 $\bar{A}\bar{B}\bar{C}D+AC+BCD+AB$ 含原式为 0 的 $m_{10},m_{11},m_{13},m_{14}$，有误，已更正；原卷 VEM 图圈法与更正结论不一致，略去。

（3）$Y=\bar{A}\bar{B}D+B\bar{C}\bar{D}+\bar{A}\bar{B}\bar{D}+B\bar{C}\bar{D}+\bar{A}\bar{C}=\{m_0,m_1,m_2,m_3,m_4,m_5,m_{12}\}$，圈得 $Y=\bar{A}\bar{B}+\bar{A}B\bar{C}+B\bar{C}\bar{D}$（三项各自必需）。注：原卷答案 $A\bar{C}+AD+\bar{B}D+AB\bar{D}$ 含原式为 0 的 $m_8,m_9,m_{11},m_{13},m_{14},m_{15}$，有误，已更正；原卷 VEM 图圈法与更正结论不一致，略去。


