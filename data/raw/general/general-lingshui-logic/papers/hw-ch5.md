# hw-ch5

> 来源：`第5章 触发器-习题答案.pdf`（共13页，22题）

## 题组一：基本RS与时钟RS（5.1～5.4）

### 第1题

#### 题目

（原题5.1）画出如题图5.1所示的基本RS触发器输出端Q、$\bar{Q}$的电压波形图。$\bar{S}$和$\bar{R}$的电压波形如图5.1(b)所示。[原卷附图：与非型基本RS触发器与输入波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-01.webp)

#### 答案与解析

**正确答案：与非型基本RS触发器：$\bar{S}=0$置1、$\bar{R}=0$置0、两端同为1保持；Q、$\bar{Q}$波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans01.webp)

分段看输入：$\bar{S}$负脉冲到达时Q置1（$\bar{Q}$置0）；$\bar{R}$负脉冲到达时Q置0；两端同为1期间保持原态。按此规则逐段画出Q、$\bar{Q}$，如答案图所示。

### 第2题

#### 题目

（原题5.2）或门组成的基本RS触发器电路如题图5.2(a)所示，已知S和R的波形如题图5.2(b)所示。试画出Q、$\bar{Q}$的波形图。设触发器的初态Q=0。[原卷附图：或非型基本RS触发器与输入波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-02.webp)

#### 答案与解析

**正确答案：或非型基本RS触发器：S=1置1、R=1置0、两端同为0保持；初态Q=0，Q、$\bar{Q}$波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans02.webp)

从初态Q$=0$出发：S正脉冲把Q置1；R正脉冲把Q置0；S、R同为0期间保持。$\bar{Q}$始终与Q互补（除S、R同为1的非法瞬间外），如答案图所示。

### 第3题

#### 题目

（原题5.3）题图5.3所示为一个防抖动输出开关电路。当拨动开关K时，由于开关接通瞬间发生振颤，$\bar{R}$和$\bar{S}$的波形如图中所示，请画出Q和$\bar{Q}$端的对应波形。[原卷附图：RS防抖开关电路与抖动输入波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-03.webp)

#### 答案与解析

**正确答案：第一个$\bar{S}$负脉冲即把Q置1并锁定，后续抖动被屏蔽；$\bar{R}$负脉冲把Q置0并锁定；Q、$\bar{Q}$各干净翻转一次，波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans03.webp)

防抖原理：与非型基本RS触发器一旦被$\bar{S}=0$置1，只要$\bar{R}$保持1，后续$\bar{S}$的抖动（0/1跳变）不再改变状态；同理$\bar{R}$的第一个负脉冲把Q置0并锁定。因此尽管输入有多次振颤，Q、$\bar{Q}$只干净翻转一次，如答案图所示。

### 第4题

#### 题目

（原题5.4）有一时钟RS触发器如题图5.4所示，试画出它的输出端Q的波形。初态Q=0。[原卷附图：时钟RS触发器与CLK、S、R波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-04.webp)

#### 答案与解析

**正确答案：CLK=1期间S=1置1、R=1置0，CLK=0期间保持；初态Q=0，Q波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans04.webp)

时钟RS触发器只有CLK$=1$时才接收S、R：CLK$=1$期间S正脉冲把Q置1、R正脉冲把Q置0；CLK$=0$期间无论S、R如何变化Q都保持。从初态0出发逐段作图，如答案图所示。

## 题组二：JK/D触发器波形（5.5～5.11）

### 第5题

#### 题目

（原题5.5）设具有异步端的主从JK触发器的初始状态Q=0，输入波形如题图5.5所示，试画出输出端Q的波形。[原卷附图：CLK、J、K、异步置位复位波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-05.webp)

#### 答案与解析

**正确答案：异步端（低有效）优先立即置位/复位；同步按JK规则在CLK下降沿更新；初态Q=0，Q波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans05.webp)

主从JK触发器在CLK下降沿按$Q^{n+1}=J\bar{Q}^n+\bar{K}Q^n$更新（J=K=1翻转，J≠K置位/复位，J=K=0保持），且有一次变化特性；异步$\bar{S}_D$、$\bar{R}_D$低有效，不等时钟立即生效。图中开头的$\bar{R}_D$负脉冲先把Q复位为0，之后按时钟与J、K逐段作图，如答案图所示。

### 第6题

#### 题目

（原题5.6）设题图5.6的初始状态为$Q_2Q_1Q_0=000$，在脉冲CLK作用下，画出$Q_0$、$Q_1$、$Q_2$的波形（所用器件都是CD4013）。SD、RD分别是CD4013高电平有效的异步置1端，置0端。[原卷附图：三片CD4013计数器电路与CLK波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-06.webp)

#### 答案与解析

**正确答案：三片D触发器（上升沿）在CLK作用下按反馈连接计数，异步SD/RD高有效；初态000，$Q_0$、$Q_1$、$Q_2$波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans06.webp)

CD4013为上升沿D触发器。每个CLK上升沿各片按$Q\leftarrow D$更新（D端接法见题图反馈线），SD/RD高电平则异步置1/置0。从000出发逐个时钟推演状态，即得答案波形（$Q_0$每时钟翻转一次，$Q_1$、$Q_2$依次分频并在反馈作用下回零）。

### 第7题

#### 题目

（原题5.7）设题图5.7电路两触发器初态均为0，试画出$Q_1$、$Q_2$波形图。[原卷附图：两D触发器级联电路与输入波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-07.webp)

#### 答案与解析

**正确答案：两D触发器分别在CLK1、CLK2上升沿采样（兼异步$\bar{R}_D$复位）；初态均为0，$Q_1$、$Q_2$波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans07.webp)

第一片D接$\bar{Q}_1$（T'翻转接法），在CLK1上升沿翻转；第二片D接$Q_1$，在CLK2上升沿跟随$Q_1$；$\bar{R}_D$低电平时两片立即复位。从初态0出发，凡遇$\bar{R}_D$负脉冲Q清零，凡遇各自时钟上升沿按D更新，如答案图所示。

### 第8题

#### 题目

（原题5.8）已知CMOS边沿触发结构JK触发器CD4207各输入端的波形如题图5.8所示，试画出Q、$\bar{Q}$端的对应波形，设初态Q=0。SD为高电平置1端，RD为高电平置0端，电路为CLK上升沿触发。[原卷附图：边沿JK触发器与CLK、RD、J、K波形，SD恒0]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-08.webp)

#### 答案与解析

**正确答案：RD高电平异步置0优先；CLK上升沿按JK规则更新（J=K=1翻转）；初态Q=0，Q、$\bar{Q}$波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans08.webp)

边沿JK触发器无一次变化问题：每个CLK上升沿按当时的J、K取值$Q^{n+1}=J\bar{Q}^n+\bar{K}Q^n$；RD$=1$时不等时钟立即把Q清零（SD恒0不起作用）。图中开头的RD正脉冲先把Q置0，之后逐个上升沿推演，如答案图所示。

### 第9题

#### 题目

（原题5.9）如题图5.9所示，利用CMOS边沿触发器和同或门组成的脉冲分频器。试分析它在一系列CLK脉冲作用下的$Q_1$、$Q_2$和Y的波形（初始状态$Q_1=Q_2=0$）。[原卷附图：D触发器同或反馈分频器与CLK波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-09.webp)

#### 答案与解析

**正确答案：$D_1=\overline{Q_1\odot Q_2}$、$D_2=Q_1$，逐个CLK上升沿更新；初态00，$Q_1$、$Q_2$、Y波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans09.webp)

两片D触发器共用CLK（上升沿）：$D_2$直连$Q_1$，$D_1$经同或门反馈（$D_1=Q_1\odot Q_2$再取反，即异或关系）。从00出发：$D_1D_2=10$，第一沿后$Q_1Q_2=10$，依此类推循环；Y为同或门输出。逐沿推演即得答案波形。

### 第10题

#### 题目

（原题5.10）设题图5.10中各个触发器的初始状态皆为Q=0，试画出每个触发器Q端波形。[原卷附图：12种D/JK触发器接法与CLK波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-10.webp)

#### 答案与解析

**正确答案：D接1首沿置1后保持，D接$\bar{Q}$每沿翻转，D接Q保持0，JK接11每沿翻转、JK接00保持；$Q_1\sim Q_{12}$波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans10.webp)

规律：D$=1$的（$Q_1$、$Q_2$）第一个有效沿后置1并保持；D接Q（$Q_3$、$Q_4$）保持初态0；D接$\bar{Q}$（$Q_5$、$Q_6$）每有效沿翻转；JK$=00$（$Q_7$、$Q_8$）保持0；JK$=11$（$Q_9$、$Q_{10}$）每沿翻转；J接$\bar{Q}$、K接Q（$Q_{11}$、$Q_{12}$）等效J=K=1恒翻转。上升沿与下降沿触发之分决定翻转时刻在上沿还是下沿，如答案图所示。

### 第11题

#### 题目

（原题5.11）电路如题图5.11所示。试对应CLK1画出CLK2、$Q_1$、$Q_2$和Y的波形（初态$Q_1=Q_2=0$）。CLK1为连续脉冲。[原卷附图：双D触发器或输出电路与CLK1波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-11.webp)

#### 答案与解析

**正确答案：CLK2为CLK1经非门反相；$Q_1$、$Q_2$分别在CLK1、CLK2上升沿按$D_1=Q_2$、$D_2=Q_1$更新；$Y=Q_1+Q_2$；波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans11.webp)

CLK2是CLK1的反相（经一个非门）。$D_1$接$Q_2$、$D_2$接$Q_1$：$Q_1$在CLK1上升沿跟随$Q_2$，$Q_2$在CLK2上升沿（即CLK1下降沿）跟随$Q_1$；Y为$Q_1$、$Q_2$的或。从00出发交替采样，即得答案波形。

## 题组三：触发器转换与应用（5.12～5.15）

### 第12题

#### 题目

（原题5.12）试将T触发器分别转换成D触发器和JK触发器。

#### 答案与解析

**正确答案：1）T→D：$T=D\oplus Q^n$；2）T→JK：$T=(J\bar{Q}^n+\bar{K}Q^n)\oplus Q^n=J\bar{Q}^n+KQ^n$（原卷化简误作$JQ^n+K\bar{Q}^n$，已更正）。转换电路见下图。**

T→D电路（$T=D\oplus Q^n$，D与Q经异或门接T端）：

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans12a.webp)

T→JK电路（$J\bar{Q}^n$、$\bar{K}Q^n$经两与门、或门、异或门接T端）：

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans12b.webp)

比较特性方程：T触发器$Q^{n+1}=T\oplus Q^n$，D触发器$Q^{n+1}=D$，令$T\oplus Q^n=D$得$T=D\oplus Q^n$。JK触发器$Q^{n+1}=J\bar{Q}^n+\bar{K}Q^n$，令$T\oplus Q^n=J\bar{Q}^n+\bar{K}Q^n$得$T=(J\bar{Q}^n+\bar{K}Q^n)\oplus Q^n$；代入$Q^n=0$得$T=J$、$Q^n=1$得$T=K$，故正确化简为$T=J\bar{Q}^n+KQ^n$，原卷的$JQ^n+K\bar{Q}^n$把J、K位置写反了。电路按未化简式接线（两与门求$J\bar{Q}^n$、$\bar{K}Q^n$，或门求和后再与$Q^n$异或），接法正确。

### 第13题

#### 题目

（原题5.13）设计一个四人抢答电路，要求如下：（1）每个参加者控制一个按键，用其发出抢答信号。（2）主持人有一个控制按键，用于将电路复位。（3）开始后，先按动按钮者将其对应的发光二极管点亮，其他三人对该电路不起作用。

#### 答案与解析

**正确答案：4个D触发器CP端分别接抢答键KA～KD（上升沿），D恒1；先到者Q置1点亮LED，并经与门封锁其余三路CP；主持人键KZ接异步复位$\bar{R}_D$。电路见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans13.webp)

设计思想：每人一路D触发器，D接高电平，谁先按键谁的CP先出现上升沿、Q先置1。4路$\bar{Q}$（或Q）经与门形成封锁信号：一旦某路Q$=1$，其余各路CP被钳制，即使再按键也不再翻转；对应LED经限流电阻点亮。主持人按下KZ，$\bar{R}_D$有效把4路全部复位，开始新一轮抢答。

### 第14题

#### 题目

（原题5.14）电路如题图5.14所示，初态$Q_1=Q_2=0$，试根据CLK、J1的波形画出$Q_1$、$Q_2$的波形。[原卷附图：D-JK级联电路与CLK、J1波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-14.webp)

#### 答案与解析

**正确答案：FF1输出$Q_1$送FF2的D端（答案图中D2=Q1行即$Q_1$波形），FF2在CLK作用下跟随；初态00，$Q_1$、$Q_2$波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans14.webp)

FF1为D触发器（$D_1$接法见题图，含$Q_1$反馈与J1相关逻辑），FF2为JK接成的D触发器（$D_2=Q_1$）。$Q_1$在CLK上升沿按$D_1$更新，$Q_2$随后跟随$Q_1$。从00出发逐沿推演：J1有效段$Q_1$置1并移入$Q_2$，J1无效段$Q_1$回0、$Q_2$随后回0，如答案图所示。

### 第15题

#### 题目

（原题5.15）试画出JK、D、T三种触发器的状态图。

#### 答案与解析

**正确答案：D触发器$Q^{n+1}=D$，T触发器$Q^{n+1}=T\oplus Q^n$，JK触发器$Q^{n+1}=J\bar{Q}^n+\bar{K}Q^n$；状态图见下图。**

D-FF状态图（D=0指向0态，D=1指向1态）：

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans15a.webp)

T-FF状态图（左，T=0自环保持、T=1转移翻转）与JK-FF状态图（右）：

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans15b.webp)

D触发器次态只取决于D：两弧（D$=0$）指向0态、两弧（D$=1$）指向1态。T触发器T$=0$保持（自环）、T$=1$翻转（交叉弧）。JK触发器：0态下J$=1$（$1\varphi$）转1态、J$=0$自环；1态下K$=1$（$\varphi 1$）转0态、K$=0$自环（$\varphi$为任意）。

## 题组四：综合波形分析（5.16～5.20）

### 第16题

#### 题目

（原题5.16）电路如题图5.16所示，试根据CLK、$\bar{R}_D$、A、B波形画出Q端波形。[原卷附图：D=AB的D触发器电路与输入波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-16.webp)

#### 答案与解析

**正确答案：$D=AB$，CLK上升沿采样，$\bar{R}_D=0$异步复位；Q波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans16.webp)

D端经与门接$D=AB$。先由A、B波形作出$D=AB$波形（答案图中$\overline{AB}=D$行画的是D的反相参考，注意以D原波形为准）；每个CLK上升沿Q取当时的D值；开头的$\bar{R}_D$负脉冲把Q异步清零。逐沿采样即得答案Q波形。

### 第17题

#### 题目

（原题5.17）电路图如题图5.17所示，试根据CLK、$\bar{R}_D$、A端的波形画出Q端的波形。[原卷附图：T=Q⊙A的T触发器电路与输入波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-17.webp)

#### 答案与解析

**正确答案：$T=Q\odot A$（同或反馈），CLK上升沿按$Q^{n+1}=T\oplus Q^n$更新，$\bar{R}_D=0$异步复位；Q波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans17.webp)

T端经同或门接Q与A的反馈：$T=Q\odot A$，$T=1$（Q、A相同时）下个上升沿翻转，$T=0$保持。开头的$\bar{R}_D$负脉冲把Q清零，之后每个CLK上升沿比较Q与A：相同则翻转、相异则保持；中间的$\bar{R}_D$负脉冲再次清零。如答案图所示。

### 第18题

#### 题目

（原题5.18）电路图如题图5.18所示，触发器的初态$Q_1=Q_2=0$，试画出CLK信号下$Q_1$，$Q_2$，VO的对应波形。[原卷附图：或非反馈双D触发器电路与CLK波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-18.webp)

#### 答案与解析

**正确答案：$D_1=D_2=V_O=\overline{Q_1+Q_2}$；FF1在CLK上升沿更新，FF2在CLK下降沿更新；初态00，$Q_1$、$Q_2$、$V_O$波形见下图。（本电路与2025卷第五题同构，结论一致。）**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans18.webp)

或非门$V_O=\overline{Q_1+Q_2}$同时送$D_1$、$D_2$。初态00、$V_O=1$：第1个CLK上升沿$Q_1\leftarrow 1$（$V_O$变0），下降沿$Q_2\leftarrow 0$；第2个CLK上升沿$Q_1\leftarrow 0$（$V_O$变1），下降沿$Q_2\leftarrow 1$；第3个CLK上升沿$Q_1$保持0，下降沿$Q_2\leftarrow 0$；第4个CLK上升沿$Q_1\leftarrow 1$。状态以3个CLK为周期循环，$V_O$为$Q_1+Q_2$取反，如答案图所示。

### 第19题

#### 题目

（原题5.19）触发器组成题图5.19所示电路。图中FF1为维持-阻塞D触发器，FF2分别为边沿JK触发器和主从JK触发器（图中未画出），试画出在时钟CLK作用下Q1、Q2的波形。[原卷附图：D-JK级联电路]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-19.webp)

#### 答案与解析

**正确答案：Q1随CLK上升沿翻转；边沿JK时Q2仅在Q1=1期间的CLK下降沿翻转（见图a）；主从JK时因一次变化问题，Q2由1变0提前到CLK2、CLK4、CLK6、CLK8的下降沿（见图b）。设Q1、Q2初态均为0。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans19.webp)

由触发器特性可知，Q1将随CLK的上升沿而翻转（FF1接成T'）；Q2状态是否改变与Q1有关：若Q1$=1$，Q2在CLK下降沿处翻转，当Q1$=0$时Q2维持不变。当FF2为边沿JK触发器时波形见图(a)。当FF2为主从JK触发器时波形见图(b)：Q1与图(a)相同，但Q2由1变0出现在CLK2、CLK4、CLK6、CLK8的下降沿处，而不像图(a)中出现在CLK3、CLK7的下降沿处。理由是主从JK触发器存在一次变化问题：CLK2上升沿到达时Q1$=1$不会马上回0，而要经过一个D触发器的延迟时间，在这段时间内JK触发器的K端为1，主触发器接收K$=1$而翻转，尽管K$=1$只保留短暂瞬间便回到0，主触发器状态不再变化，因而CLK2下降沿到达时次态由1变0；CLK4、CLK6、CLK8情况相同。

### 第20题

#### 题目

（原题5.20）题图5.20(a)电路的输入波形如图5.20(b)所示，试画输出Q1、Q2波形。设初始状态均为0。[原卷附图：T'-D级联电路与A、B输入波形]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-20.webp)

#### 答案与解析

**正确答案：FF1是T'触发器（时钟为A波形，上升沿触发）；FF2是由JK接成的D触发器（输入Q1，时钟为B波形，下降沿触发）；Q1、Q2波形见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans20.webp)

分段说明：（1）$t\le t_0$时Q1$=$Q2$=0$，处于初始状态。（2）$t<t_1$时A无上升沿，Q1继续为0；Q1$=0$故Q2保持0。（3）$t=t_1$时A上升沿到达，此时Q2$=0$即FF1的$\bar{R}_D$为1、复位不起作用，FF1翻转为1；$t_1^-$时刻Q1$=0$故Q2仍为0。（4）$t=t_2$时B下降沿到达，FF1的1状态移入FF2使Q2$=1$，同时Q2经$\bar{R}_D$把FF1复位为Q1$=0$。（5）$t=t_3$时B下降沿又到达，此时Q1$=0$故Q2变0；FF1无时钟上升沿保持0。以下类同。

## 题组五：特性方程与功能表（5.21～5.22）

### 第21题

#### 题目

（原题5.21）试画出JK触发器转换成AB触发器的逻辑图。AB触发器的特性表如题表5.21所示。要求写出设计过程。

题表5.21（$Q^{n+1}$）：

| A | B | $Q^{n+1}$ |
|---|---|---|
| 0 | 0 | $\bar{Q}^n$ |
| 0 | 1 | 1 |
| 1 | 0 | $Q^n$ |
| 1 | 1 | 0 |

#### 答案与解析

**正确答案：AB触发器特性方程$Q^{n+1}=\bar{A}\bar{Q}^n+\bar{A}BQ^n+A\bar{B}Q^n=\bar{A}\bar{Q}^n+(\bar{A}B+A\bar{B})Q^n$；对照JK特性方程得驱动方程$J=\bar{A}$，$K=A\odot B$；卡诺图与转换电路见下图。**

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-ans21.webp)

将特性表转换成卡诺图（图a）：AB$=00$时$Q^{n+1}=\bar{Q}^n$（取反），AB$=01$时恒1，AB$=10$时保持，AB$=11$时恒0。由卡诺图得特性方程$Q^{n+1}=\bar{A}\bar{Q}^n+\bar{A}BQ^n+A\bar{B}Q^n$。与JK特性方程$Q^{n+1}=J\bar{Q}^n+\bar{K}Q^n$比较：$J=\bar{A}$，$\bar{K}=\bar{A}B+A\bar{B}=A\oplus B$即$K=A\odot B$。转换电路（图b）：A经非门接J端，A、B经同或门接K端。

### 第22题

#### 题目

（原题5.22）题图5.22所示为XY触发器的状态转换图。根据状态图中状态及其次态间的激励条件，写出XY触发器的特性方程，并写出其功能表。[原卷附图：XY触发器状态转换图]

![原卷附图](./banks/general/img/general-lingshui-logic/hw-ch5-22.webp)

#### 答案与解析

**正确答案：功能表见下表；特性方程$Q^{n+1}=XY+\bar{X}Q^n$（等价式$Q^{n+1}=( \bar{X}+Y)Q^n+XY\bar{Q}^n$；原卷写作$XY+XQ^n$漏了$\bar{X}$的非号，已更正）。**

| X | Y | $Q^n$ | $Q^{n+1}$ | 功能 |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 保持 |
| 0 | 0 | 1 | 1 | 保持 |
| 0 | 1 | 0 | 0 | 保持 |
| 0 | 1 | 1 | 1 | 保持 |
| 1 | 0 | 0 | 0 | 保持 |
| 1 | 0 | 1 | 0 | 置0 |
| 1 | 1 | 0 | 1 | 置1 |
| 1 | 1 | 1 | 1 | 保持 |

由状态图：0态下XY$=1$转1态、否则自环；1态下$X\bar{Y}=1$转0态、否则自环。逐项列出$X,Y,Q^n$组合的次态即得功能表。$Q^{n+1}=1$的组合为001、011（$\bar{X}Q^n$）、110、111（$XY$），故特性方程$Q^{n+1}=XY+\bar{X}Q^n$；原卷写作$XY+XQ^n$，在$X=1,Y=0,Q^n=1$时给出1而功能表为0，系漏非号笔误。
