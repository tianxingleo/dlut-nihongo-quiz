# exam-combined

> 来源：`复习资料全/真题和例题/热统考试题（合）.pdf`（共7页，含7套试卷，67题）

## 题组一：2008年7月A卷（共9题）

### 第1题

#### 题目

（2008A简答1，7分）简述在 $T \to 0K$ 下玻色气体和费米气体的异同。

#### 答案与解析

**正确答案：相同点是两者熵都趋于零，满足热力学第三定律；不同点是玻色气体全部凝聚到零能级，能量、压强、熵均为零，而费米气体填满费米球，有巨大的零点内能和简并压。**

相同点：在绝对零度下，玻色气体和费米气体都处在唯一的基态微观态，熵都等于零，满足热力学第三定律。不同点源于统计性质：玻色子不受泡利原理限制，$T = 0$ 时全部粒子凝聚到 $\varepsilon = 0$ 的最低能级，系统的能量、压强、熵均为零；费米子受泡利不相容原理限制，只能从低到高逐个填满费米球，即使在绝对零度仍有很大的零点内能 $U_0 = \frac{3}{5}N\varepsilon_F$ 和简并压 $p_0 = \frac{2U_0}{3V}$，动量分布在费米面处从1突变为0。

### 第2题

#### 题目

（2008A简答2，6分）什么是一级相变？什么是二级相变？写出两相平衡共存的条件。

#### 答案与解析

**正确答案：一级相变是相变点化学势连续、一阶偏导数突变的相变；二级相变是化学势及一阶偏导数连续、二阶偏导数突变的相变；两相平衡共存条件是两相温度、压强、化学势分别相等。**

一级相变在相变点两相化学势连续，但熵和体积（一阶偏导数）突变，有相变潜热和体积突变，如水气相变。二级相变在相变点化学势及一阶偏导数都连续，只有二阶偏导数突变，无潜热和体积突变，但定压热容、体胀系数、等温压缩系数突变，如零磁场超导转变。两相平衡共存的条件是热平衡 $T^\alpha = T^\beta$、力学平衡 $p^\alpha = p^\beta$、相变平衡 $\mu^\alpha = \mu^\beta$，即两相的温度、压强和化学势分别相等。

### 第3题

#### 题目

（2008A简答3，9分）什么是统计系综？写出常用的三种系综的条件及其分布。简述他们之间的关系。

#### 答案与解析

**正确答案：统计系综是大量结构完全相同、处于相同宏观条件下、各自独立的系统集合；常用微正则（孤立系，等概率分布）、正则（$T,V,N$ 一定，玻尔兹曼因子分布）、巨正则（$T,V,\mu$ 一定，巨正则分布）三种系综；宏观热力学量上三者等价。**

统计系综是为计算宏观量而引入的大量假想系统的集合，其中每个系统与所研究系统结构完全相同、处于相同的宏观条件。常用的三种系综为：微正则系综，条件是孤立系（$E,V,N$ 一定），分布为等概率分布 $\rho_s = 1/\Omega$；正则系综，条件是与大热源接触、温度体积粒子数一定（$T,V,N$ 一定），分布为 $\rho_s = e^{-\beta E_s}/Z$；巨正则系综，条件是与大热源和大粒子源接触（$T,V,\mu$ 一定），分布为 $\rho_{N,s} = e^{-(\alpha N + \beta E_{N,s})}/\Xi$。三者之间的关系：正则系综可看作微正则系综的子系统，巨正则系综可看作正则系综粒子数可变的推广；在热力学极限下三种系综给出的宏观热力学量相同，称为系综等价，实际计算时选用最方便的系综。

### 第4题

#### 题目

（2008A简答4，8分）由热力学第二定律的数学表达式证明平衡判据。

(1) 孤立系统，稳定的平衡态 $S$ 最大。

(2) 在 $T,V$ 不变的情形下，稳定的平衡态 $F$ 最小。

#### 答案与解析

**正确答案：由克劳修斯不等式 $dS \ge đQ/T$ 出发：孤立系 $đQ = 0$ 得 $\Delta S \ge 0$，平衡态熵最大；$T,V$ 不变时不等式化为 $dF \le 0$，平衡态自由能最小。**

热力学第二定律的数学表达式是克劳修斯不等式 $dS \ge đQ/T$。(1) 对孤立系统，与外界无热量交换 $đQ = 0$，故 $\Delta S \ge 0$，即孤立系的实际过程熵永不减少，达到平衡态时熵取极大值，这就是熵增加原理（熵判据）。(2) 在温度体积不变的情形下，由热力学第一定律 $đQ = dU + pdV = dU$（$dV = 0$），不等式化为 $dS \ge dU/T$，即 $dU - TdS \le 0$；$T$ 不变时 $dU - TdS = d(U - TS) = dF$，故 $dF_{T,V} \le 0$，即等温等容过程自由能永不增加，稳定的平衡态自由能最小，这就是自由能判据。

### 第5题

#### 题目

（2008A计算1，10分）已知某种气体的 $\alpha = \frac{1}{PV}\left(R + \frac{2bP}{T^3}\right)$，$\kappa = \frac{RT}{P^2 V}$，其中 $b$ 为常数，试求其状态方程。

#### 答案与解析

**正确答案：物态方程为 $V = \dfrac{RT}{P} - \dfrac{b}{T^2} + C$（$C$ 为积分常数，常取为零，即 $P\left(V + \dfrac{b}{T^2}\right) = RT$）。**

由定义 $\left(\frac{\partial V}{\partial T}\right)_P = V\alpha = \frac{R}{P} + \frac{2b}{T^3}$，$\left(\frac{\partial V}{\partial P}\right)_T = -V\kappa_T = -\frac{RT}{P^2}$。检验相容性：$\frac{\partial}{\partial P}\left(\frac{R}{P} + \frac{2b}{T^3}\right) = -\frac{R}{P^2} = \frac{\partial}{\partial T}\left(-\frac{RT}{P^2}\right)$，恰当微分条件满足。写出 $dV = \left(\frac{R}{P} + \frac{2b}{T^3}\right)dT - \frac{RT}{P^2}dP$，积分得 $V = \frac{RT}{P} - \frac{b}{T^2} + C$，其中 $C$ 为积分常数。取 $C = 0$ 即得 $P\left(V + \frac{b}{T^2}\right) = RT$，$b \to 0$ 时回到理想气体物态方程。

### 第6题

#### 题目

（2008A计算2，18分）对于封闭的 $P,V$ 系统：(1) 写出 $U$、$H$、$F$、$G$ 的全微分关系；(2) 导出麦氏关系；(3) 证明 $S = \int\left[\frac{C_V}{T}dT + \left(\frac{\partial P}{\partial T}\right)_V dV\right] + S_0$。

#### 答案与解析

**正确答案：(1) $dU = TdS - PdV$，$dH = TdS + VdP$，$dF = -SdT - PdV$，$dG = -SdT + VdP$；(2) 四个麦克斯韦关系 $\left(\frac{\partial T}{\partial V}\right)_S = -\left(\frac{\partial P}{\partial S}\right)_V$、$\left(\frac{\partial T}{\partial P}\right)_S = \left(\frac{\partial V}{\partial S}\right)_P$、$\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial P}{\partial T}\right)_V$、$\left(\frac{\partial S}{\partial P}\right)_T = -\left(\frac{\partial V}{\partial T}\right)_P$；(3) 由 $dS = \frac{C_V}{T}dT + \left(\frac{\partial P}{\partial T}\right)_V dV$ 积分即得。**

(1) 由基本关系 $dU = TdS - PdV$，利用 $H = U + PV$、$F = U - TS$、$G = U - TS + PV$ 求微分即得四个全微分关系。(2) 由全微分恰当、二阶混合偏导数与求导次序无关，从 $dU$ 得 $\left(\frac{\partial T}{\partial V}\right)_S = -\left(\frac{\partial P}{\partial S}\right)_V$，从 $dH$ 得 $\left(\frac{\partial T}{\partial P}\right)_S = \left(\frac{\partial V}{\partial S}\right)_P$，从 $dF$ 得 $\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial P}{\partial T}\right)_V$，从 $dG$ 得 $\left(\frac{\partial S}{\partial P}\right)_T = -\left(\frac{\partial V}{\partial T}\right)_P$，这就是四个麦克斯韦关系。(3) 以 $(T,V)$ 为变量，$dS = \left(\frac{\partial S}{\partial T}\right)_V dT + \left(\frac{\partial S}{\partial V}\right)_T dV$，其中 $\left(\frac{\partial S}{\partial T}\right)_V = C_V/T$，由麦氏关系 $\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial P}{\partial T}\right)_V$，故 $dS = \frac{C_V}{T}dT + \left(\frac{\partial P}{\partial T}\right)_V dV$，积分即得 $S = \int\left[\frac{C_V}{T}dT + \left(\frac{\partial P}{\partial T}\right)_V dV\right] + S_0$。

### 第7题

#### 题目

（2008A计算3，15分）气柱的高度为 $H$，处在重力场中，其中装有 $N$ 个质量为 $m$ 的单原子气体分子，试利用正则分布计算此气柱的内能、比热、熵。

#### 答案与解析

**正确答案：设气柱底面积为 $A$（原卷未给），记 $y = mgH/kT$、$\lambda = h/\sqrt{2\pi mkT}$；内能 $U = \dfrac{5}{2}NkT - \dfrac{NmgH}{e^{y} - 1}$；比热 $C = Nk\left[\dfrac{5}{2} - \dfrac{y^2 e^{y}}{(e^{y} - 1)^2}\right]$；熵 $S = Nk\left\{\ln\dfrac{A(kT/mg)(1 - e^{-y})}{N\lambda^3} + \dfrac{7}{2} - \dfrac{y}{e^{y} - 1}\right\}$。**

单分子能量 $\varepsilon = p^2/2m + mgz$，单分子配分函数 $Z_1 = \frac{1}{h^3}\int e^{-\beta\varepsilon}d^3p\,d^3q = \frac{A}{\lambda^3}\cdot\frac{kT}{mg}(1 - e^{-\beta mgH})$，系统配分函数 $Z = Z_1^N/N!$。内能 $U = -\partial\ln Z/\partial\beta = \frac{5}{2}NkT - \frac{NmgH}{e^{mgH/kT} - 1}$，$H \to \infty$ 时 $U \to \frac{5}{2}NkT$（动能 $\frac{3}{2}NkT$ 加重力势能 $NkT$），$H \to 0$ 时 $U \to \frac{3}{2}NkT + \frac{1}{2}NmgH$。比热 $C = (\partial U/\partial T)_{A,H} = Nk\left[\frac{5}{2} - \frac{y^2 e^{y}}{(e^{y} - 1)^2}\right]$，高气柱趋于 $\frac{5}{2}Nk$、矮气柱趋于 $\frac{3}{2}Nk$。自由能 $F = -kT\ln Z$，熵 $S = (U - F)/T$ 整理即得上式。

### 第8题

#### 题目

（2008A计算4，10分）金属中自由电子做三维运动，导出三维自由粒子在 $\varepsilon$ 到 $\varepsilon + d\varepsilon$ 能量范围内的量子态数，计算体系费米能、内能和简并压。

#### 答案与解析

**正确答案：$\varepsilon \sim \varepsilon + d\varepsilon$ 内量子态数 $\dfrac{4\pi V}{h^3}(2m)^{3/2}\varepsilon^{1/2}d\varepsilon$；$T = 0K$ 时费米能 $\varepsilon_F = \left(\dfrac{3Nh^3}{8\pi V}\right)^{2/3}\dfrac{1}{2m}$，内能 $U_0 = \dfrac{3}{5}N\varepsilon_F$，简并压 $p_0 = \dfrac{2U_0}{3V} = \dfrac{2N\varepsilon_F}{5V}$。**

相空间体积元 $d^3q\,d^3p$ 对应量子态数 $d^3q\,d^3p/h^3$，计入自旋简并 $g = 2$ 并对坐标积分得 $2V\,d^3p/h^3$。动量球壳 $4\pi p^2dp$，由 $\varepsilon = p^2/2m$ 换元得 $\varepsilon \sim \varepsilon + d\varepsilon$ 内量子态数 $\frac{4\pi V}{h^3}(2m)^{3/2}\varepsilon^{1/2}d\varepsilon$。$T = 0K$ 时电子填满费米球，$N = \frac{4\pi V(2m)^{3/2}}{h^3}\int_0^{\varepsilon_F}\varepsilon^{1/2}d\varepsilon = \frac{8\pi V(2m)^{3/2}}{3h^3}\varepsilon_F^{3/2}$，解得费米能 $\varepsilon_F = \left(\frac{3Nh^3}{8\pi V}\right)^{2/3}\frac{1}{2m}$。内能 $U_0 = \frac{4\pi V(2m)^{3/2}}{h^3}\int_0^{\varepsilon_F}\varepsilon^{3/2}d\varepsilon = \frac{3}{5}N\varepsilon_F$，简并压 $p_0 = -\left(\frac{\partial U_0}{\partial V}\right)_N = \frac{2U_0}{3V}$。

### 第9题

#### 题目

（2008A计算5，17分）一个三维谐振子的能级 $\varepsilon_n = \left(n + \frac{1}{2}\right)\frac{h}{2\pi}\omega$。试求 $N$ 个谐振子组成的定域系统不考虑其能级简并度时的内能、自由能、熵，$C_V$。

#### 答案与解析

**正确答案：记 $\hbar = h/2\pi$；内能 $U = \dfrac{N\hbar\omega}{2} + \dfrac{N\hbar\omega}{e^{\beta\hbar\omega} - 1}$；自由能 $F = \dfrac{N\hbar\omega}{2} + NkT\ln\left(1 - e^{-\beta\hbar\omega}\right)$；熵 $S = Nk\left[\dfrac{\beta\hbar\omega}{e^{\beta\hbar\omega} - 1} - \ln\left(1 - e^{-\beta\hbar\omega}\right)\right]$；$C_V = Nk\dfrac{(\beta\hbar\omega)^2 e^{\beta\hbar\omega}}{(e^{\beta\hbar\omega} - 1)^2}$。**

不计简并度时每个谐振子按单频率振子计，单振子配分函数 $Z_1 = \sum_{n=0}^{\infty}e^{-\beta\hbar\omega(n+1/2)} = \frac{e^{-\beta\hbar\omega/2}}{1 - e^{-\beta\hbar\omega}}$。定域系统 $Z = Z_1^N$，自由能 $F = -NkT\ln Z_1 = \frac{N\hbar\omega}{2} + NkT\ln\left(1 - e^{-\beta\hbar\omega}\right)$。内能 $U = -N\frac{\partial\ln Z_1}{\partial\beta} = \frac{N\hbar\omega}{2} + \frac{N\hbar\omega}{e^{\beta\hbar\omega} - 1}$，第一项是零点能。熵 $S = (U - F)/T$ 整理即得上式。定容热容 $C_V = \left(\frac{\partial U}{\partial T}\right)_V = Nk\frac{(\beta\hbar\omega)^2 e^{\beta\hbar\omega}}{(e^{\beta\hbar\omega} - 1)^2}$，高温趋于 $Nk$（单个振子能量均分值），低温指数趋于零。

## 题组二：2008年7月B卷（共9题）

### 第10题

#### 题目

（2008B简答1，9分）什么是孤立系统？简述孤立系统的熵增加原理、等概率原理，写出等概率原理的数学表达式。

#### 答案与解析

**正确答案：孤立系统是与外界无任何相互作用（无能量交换、无物质交换、无功交换）的系统；熵增加原理指孤立系实际过程熵永不减少，平衡态熵最大；等概率原理指平衡态孤立系各可能微观态出现概率相等，数学表达式 $\rho_s = 1/\Omega$。**

孤立系统是与外界完全隔绝的系统，能量、体积、粒子数都保持不变。熵增加原理：孤立系统的实际宏观过程总是朝着熵增加的方向进行，$\Delta S \ge 0$，可逆过程取等号、不可逆过程取大于号，平衡态时熵取极大值。等概率原理是平衡态统计物理的基本假设：处于平衡状态的孤立系统，系统各个可能的微观状态出现的概率都是相等的；数学表达式为 $\rho_s = 1/\Omega$，其中 $\Omega$ 是系统在给定宏观条件下的微观状态总数，$\rho_s$ 是微观态 $s$ 出现的概率。等概率原理是微正则系综的基础，其正确性由它推出的种种结论与客观实际相符而得到肯定。

### 第11题

#### 题目

（2008B简答2，7分）已知声子的能量动量关系为 $\varepsilon = c_1 p$，$c_1$ 为声速，导出在体积 $V$ 内在 $P$ 到 $P + dP$ 范围内三维粒子的量子态数。

#### 答案与解析

**正确答案：在 $P \sim P + dP$ 内三维粒子的量子态数为 $\dfrac{4\pi V P^2}{h^3}dP$（每支；声子计三支偏振则为 $\dfrac{12\pi V P^2}{h^3}dP$）。**

动量在 $d^3p$ 范围、坐标在体积 $V$ 内的量子态数为 $V\,d^3p/h^3$。动量大小 $P \sim P + dP$ 对应动量空间中半径 $P$、厚度 $dP$ 的球壳，体积为 $4\pi P^2dP$，故量子态数为 $\frac{4\pi V P^2}{h^3}dP$。对声子 $\varepsilon = c_1 P$，换元可得能量表象的态密度；实际晶体中声子有三支声学支（一纵两横），总量子态数还应乘以3，即 $\frac{12\pi V P^2}{h^3}dP$，这是德拜理论的态密度基础。

### 第12题

#### 题目

（2008B简答3）写出近独立粒子的三种分布，简述他们的区别和联系。

#### 答案与解析

**正确答案：玻尔兹曼分布 $a_l = \omega_l e^{-\alpha - \beta\varepsilon_l}$、玻色分布 $a_l = \omega_l/(e^{\alpha + \beta\varepsilon_l} - 1)$、费米分布 $a_l = \omega_l/(e^{\alpha + \beta\varepsilon_l} + 1)$；区别在于粒子可否分辨及占据数是否受限，经典极限下三者趋于一致。**

近独立粒子的三种最概然分布为：玻尔兹曼分布 $a_l = \omega_l e^{-\alpha - \beta\varepsilon_l}$（定域系或经典极限），玻色分布 $a_l = \frac{\omega_l}{e^{\alpha + \beta\varepsilon_l} - 1}$（玻色子），费米分布 $a_l = \frac{\omega_l}{e^{\alpha + \beta\varepsilon_l} + 1}$（费米子）。区别：玻尔兹曼系统粒子可分辨（定域）或经典极限下全同性影响可忽略，微观状态数 $W_{MB} = \frac{N!}{\prod a_l!}\prod\omega_l^{a_l}$；玻色子不可分辨且单态占据数不限，$W_{BE} = \prod\frac{(\omega_l + a_l - 1)!}{a_l!(\omega_l - 1)!}$；费米子不可分辨且单态至多一个粒子（泡利原理），$W_{FD} = \prod\frac{\omega_l!}{a_l!(\omega_l - a_l)!}$。联系：在经典极限条件 $e^\alpha \gg 1$（$a_l \ll \omega_l$）下，$W_{BE} = W_{FD} = W_{MB}/N!$，玻色分布、费米分布都趋于玻尔兹曼分布。

### 第13题

#### 题目

（2008B简答4）由热力学第二定律的数学表达式证明平衡判据。（6分）

(1) 孤立系统，稳定的平衡态 $S$ 最大。

(2) 在 $S,V$ 不变的情形下，稳定的平衡态 $U$ 最小。（8分）

#### 答案与解析

**正确答案：由 $dS \ge đQ/T$ 出发：孤立系 $đQ = 0$ 得 $\Delta S \ge 0$，平衡态熵最大；$S,V$ 不变时不等式化为 $dU \le 0$，平衡态内能最小。**

(1) 孤立系统 $đQ = 0$，克劳修斯不等式 $dS \ge đQ/T$ 给出 $\Delta S \ge 0$，即孤立系实际过程熵永不减少，稳定的平衡态熵取极大值。(2) 在熵和体积不变的情形下，由热力学第一定律 $đQ = dU + PdV = dU$（$dV = 0$），不等式 $dS \ge đQ/T$ 化为 $0 = dS \ge dU/T$，即 $dU_{S,V} \le 0$，故熵体积不变的过程内能永不增加，稳定的平衡态内能最小，这就是内能判据。内能判据与熵判据等价，只是独立变量不同：熵判据以 $(U,V)$ 为变量，内能判据以 $(S,V)$ 为变量。

### 第14题

#### 题目

（2008B计算1，10分）已知某种气体的 $\alpha = \frac{1}{T}\left(1 + \frac{3a}{VT^2}\right)$，$\kappa = \frac{1}{p}\left(1 + \frac{a}{VT^2}\right)$，其中 $a$ 为常数，试求其状态方程。

#### 答案与解析

**正确答案：物态方程为 $P\left(V + \dfrac{a}{T^2}\right) = RT$（$R$ 为积分常数，即气体常量）。**

由定义 $\left(\frac{\partial V}{\partial T}\right)_P = V\alpha = \frac{V}{T} + \frac{3a}{T^3}$，$\left(\frac{\partial V}{\partial P}\right)_T = -V\kappa_T = -\frac{V}{P} - \frac{a}{PT^2}$。检验恰当性：$\frac{\partial}{\partial P}\left(\frac{V}{T} + \frac{3a}{T^3}\right) = \frac{1}{T}\left(-\frac{V}{P} - \frac{a}{PT^2}\right) = -\frac{V}{PT} - \frac{a}{PT^3}$，$\frac{\partial}{\partial T}\left(-\frac{V}{P} - \frac{a}{PT^2}\right) = -\frac{1}{P}\left(\frac{V}{T} + \frac{3a}{T^3}\right) + \frac{2a}{PT^3} = -\frac{V}{PT} - \frac{a}{PT^3}$，两者相等。从 $\left(\frac{\partial V}{\partial P}\right)_T = -\frac{V}{P} - \frac{a}{PT^2}$ 积分得 $VP = -\frac{aP}{T^2} + f(T)$，即 $V = -\frac{a}{T^2} + \frac{f(T)}{P}$，代入 $\left(\frac{\partial V}{\partial T}\right)_P$ 得 $\frac{f'(T)}{P} = \frac{f(T)}{PT}$，故 $f(T) = RT$，物态方程为 $V + \frac{a}{T^2} = \frac{RT}{P}$，即 $P\left(V + \frac{a}{T^2}\right) = RT$。

### 第15题

#### 题目

（2008B计算2，18分）对于封闭的 $P,V$ 系统：(1) 写出 $U$、$H$、$F$、$G$ 的全微分关系；(2) 导出麦氏关系；(3) 证明 $U = \int\left\{C_V dT + \left[T\left(\frac{\partial P}{\partial T}\right)_V - P\right]dV\right\} + U_0$。

#### 答案与解析

**正确答案：(1) $dU = TdS - PdV$，$dH = TdS + VdP$，$dF = -SdT - PdV$，$dG = -SdT + VdP$；(2) 四个麦克斯韦关系；(3) 由 $dU = C_V dT + \left[T\left(\frac{\partial P}{\partial T}\right)_V - P\right]dV$ 积分即得。**

(1)(2) 与2008A卷计算第2题相同：四个热力学函数全微分分别为 $dU = TdS - PdV$、$dH = TdS + VdP$、$dF = -SdT - PdV$、$dG = -SdT + VdP$，交叉求导得四个麦克斯韦关系 $\left(\frac{\partial T}{\partial V}\right)_S = -\left(\frac{\partial P}{\partial S}\right)_V$、$\left(\frac{\partial T}{\partial P}\right)_S = \left(\frac{\partial V}{\partial S}\right)_P$、$\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial P}{\partial T}\right)_V$、$\left(\frac{\partial S}{\partial P}\right)_T = -\left(\frac{\partial V}{\partial T}\right)_P$。(3) 以 $(T,V)$ 为变量，$dU = \left(\frac{\partial U}{\partial T}\right)_V dT + \left(\frac{\partial U}{\partial V}\right)_T dV = C_V dT + \left[T\left(\frac{\partial S}{\partial V}\right)_T - P\right]dV$，其中用了 $dU = TdS - PdV$；由麦氏关系 $\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial P}{\partial T}\right)_V$，得 $dU = C_V dT + \left[T\left(\frac{\partial P}{\partial T}\right)_V - P\right]dV$，积分即得 $U = \int\left\{C_V dT + \left[T\left(\frac{\partial P}{\partial T}\right)_V - P\right]dV\right\} + U_0$。

### 第16题

#### 题目

（2008B计算3，15分）用正则分布计算体积为 $V$，温度为 $T$ 的 $N$ 个刚性双原子理想气体分子的内能、自由能、熵、焓、物态方程。

#### 答案与解析

**正确答案：设 $T \gg \theta_r$（转动特征温度），记热波长 $\lambda = h/\sqrt{2\pi mkT}$；内能 $U = \dfrac{5}{2}NkT$；自由能 $F = -NkT\left[\ln\dfrac{VT}{N\lambda^3\theta_r} + 1\right]$；熵 $S = Nk\left[\ln\dfrac{VT}{N\lambda^3\theta_r} + \dfrac{7}{2}\right]$；焓 $H = \dfrac{7}{2}NkT$；物态方程 $PV = NkT$。**

刚性双原子分子能量为平动加转动（振动冻结），单分子配分函数 $Z_1 = Z_t Z_r = \frac{V}{\lambda^3}\cdot\frac{T}{\theta_r}$，其中转动配分函数高温近似 $Z_r = \sum_J(2J+1)e^{-\beta\theta_r J(J+1)} \approx T/\theta_r$。系统配分函数 $Z = Z_1^N/N!$。内能 $U = -\partial\ln Z/\partial\beta = \frac{3}{2}NkT + NkT = \frac{5}{2}NkT$（平动 $\frac{3}{2}$ 加转动 $1$）。自由能 $F = -kT\ln Z = -NkT\left[\ln\frac{VT}{N\lambda^3\theta_r} + 1\right]$。熵 $S = (U - F)/T = Nk\left[\ln\frac{VT}{N\lambda^3\theta_r} + \frac{7}{2}\right]$。压强 $P = -\left(\frac{\partial F}{\partial V}\right)_{T,N} = NkT/V$，即物态方程 $PV = NkT$。焓 $H = U + PV = \frac{7}{2}NkT$。

### 第17题

#### 题目

（2008B计算4，17分）一个一维线性谐振子，能谱为 $\varepsilon_n = \left(n + \frac{1}{2}\right)\frac{h}{2\pi}\omega$，$n = 0,1,2,\cdots$（原卷印为 $n = 1,2,\cdots$，应为笔误）。试求：(1) 谐振子处于基态、第一激发态的几率，以及处于第一激发态与基态的几率之比；(2) 若温度足够低，可认为谐振子仅占据基态和第一激发态，试计算其平均能量。

#### 答案与解析

**正确答案：记 $\hbar = h/2\pi$；(1) 基态几率 $P_0 = 1 - e^{-\beta\hbar\omega}$，第一激发态几率 $P_1 = e^{-\beta\hbar\omega}(1 - e^{-\beta\hbar\omega})$，比值 $P_1/P_0 = e^{-\beta\hbar\omega}$；(2) 两能级近似下平均能量 $\bar{\varepsilon} = \dfrac{\hbar\omega}{2} + \dfrac{\hbar\omega}{e^{\beta\hbar\omega} + 1}$。**

(1) 配分函数 $Z_1 = \sum_{n=0}^{\infty}e^{-\beta\hbar\omega(n+1/2)} = \frac{e^{-\beta\hbar\omega/2}}{1 - e^{-\beta\hbar\omega}}$。基态（$n = 0$）几率 $P_0 = e^{-\beta\hbar\omega/2}/Z_1 = 1 - e^{-\beta\hbar\omega}$，第一激发态（$n = 1$）几率 $P_1 = e^{-3\beta\hbar\omega/2}/Z_1 = e^{-\beta\hbar\omega}(1 - e^{-\beta\hbar\omega})$，比值 $P_1/P_0 = e^{-\beta\hbar\omega}$。(2) 低温下只保留 $n = 0,1$ 两能级，$\bar{\varepsilon} = \frac{\varepsilon_0 e^{-\beta\varepsilon_0} + \varepsilon_1 e^{-\beta\varepsilon_1}}{e^{-\beta\varepsilon_0} + e^{-\beta\varepsilon_1}} = \frac{\hbar\omega}{2} + \frac{\hbar\omega\,e^{-\beta\hbar\omega}}{1 + e^{-\beta\hbar\omega}} = \frac{\hbar\omega}{2} + \frac{\hbar\omega}{e^{\beta\hbar\omega} + 1}$，$T \to 0$ 时趋于零点能 $\hbar\omega/2$。

### 第18题

#### 题目

（2008B计算5，12分；与2009B卷计算第3题原题相同，两卷合并收录）总角动量为1的 $N$ 个磁性原子，在外磁场 $B$ 下，原子磁矩 $\mu$ 可以有三个不同的取向，平行，垂直，反平行于外磁场，假设磁矩之间的相互作用可以忽略。试求温度为 $T$ 时：(1) 晶格的磁化强度、内能、熵、$C_V$；(2) 原子磁矩处于平行于外磁场状态的几率。

#### 答案与解析

**正确答案：单原子配分函数 $Z_1 = 1 + 2\cosh(\beta\mu B)$；(1) 磁化强度 $M = \dfrac{2N\mu\sinh(\beta\mu B)}{1 + 2\cosh(\beta\mu B)}$，内能 $U = -MB$，熵 $S = Nk\ln Z_1 + U/T$，$C_V = 2Nk\dfrac{(\beta\mu B)^2[\cosh(\beta\mu B) + 2]}{[1 + 2\cosh(\beta\mu B)]^2}$；(2) 平行态几率 $P = \dfrac{e^{\beta\mu B}}{1 + 2\cosh(\beta\mu B)}$。**

三取向能量为 $-\mu B$（平行）、$0$（垂直）、$+\mu B$（反平行），单原子配分函数 $Z_1 = e^{\beta\mu B} + 1 + e^{-\beta\mu B} = 1 + 2\cosh(\beta\mu B)$，系统 $Z = Z_1^N$。(1) 磁化强度（总磁矩）$M = N\mu\frac{e^{\beta\mu B} - e^{-\beta\mu B}}{Z_1} = \frac{2N\mu\sinh(\beta\mu B)}{1 + 2\cosh(\beta\mu B)}$；内能 $U = N\frac{-\mu B e^{\beta\mu B} + \mu B e^{-\beta\mu B}}{Z_1} = -MB$；自由能 $F = -NkT\ln Z_1$，熵 $S = (U - F)/T = Nk\ln Z_1 + U/T$；$C_V = (\partial U/\partial T)_{B} = 2Nk\frac{(\beta\mu B)^2[\cosh(\beta\mu B) + 2]}{[1 + 2\cosh(\beta\mu B)]^2}$。(2) 平行态（能量 $-\mu B$）几率 $P = e^{\beta\mu B}/Z_1 = \frac{e^{\beta\mu B}}{1 + 2\cosh(\beta\mu B)}$，低温趋于1、高温趋于 $1/3$。

## 题组三：2009年6月B卷（共8题；原计算第3题与2008B卷计算第5题相同，已合并收录于第18题）

### 第19题

#### 题目

（2009B简答1，9分）试计算理想气体的体胀系数 $\alpha$、压强系数 $\beta$ 和等温压缩系数 $\kappa_T$。

#### 答案与解析

**正确答案：理想气体体胀系数 $\alpha = 1/T$，压强系数 $\beta = 1/T$，等温压缩系数 $\kappa_T = 1/p$。**

由定义 $\alpha = \frac{1}{V}\left(\frac{\partial V}{\partial T}\right)_P$，$\beta = \frac{1}{P}\left(\frac{\partial P}{\partial T}\right)_V$，$\kappa_T = -\frac{1}{V}\left(\frac{\partial V}{\partial P}\right)_T$。理想气体 $PV = nRT$：$\left(\frac{\partial V}{\partial T}\right)_P = nR/P = V/T$，故 $\alpha = 1/T$；$\left(\frac{\partial P}{\partial T}\right)_V = nR/V = P/T$，故 $\beta = 1/T$；$\left(\frac{\partial V}{\partial P}\right)_T = -nRT/P^2 = -V/P$，故 $\kappa_T = 1/P$。三者满足关系 $\alpha = \kappa_T \beta P$。

### 第20题

#### 题目

（2009B简答2，6分）何为能量均分定理？试根据能量均分定理推求：(1) 单原子分子理想气体的内能 $U$；(2) 定压热容量与定容热容量之比 $C_P/C_V$。

#### 答案与解析

**正确答案：能量均分定理指经典平衡系统能量中每独立平方项平均值为 $kT/2$；(1) 单原子理想气体内能 $U = 3NkT/2$；(2) $C_P/C_V = 5/3$。**

能量均分定理：处在温度 $T$ 平衡态的经典系统，粒子能量表达式中每一个独立平方项的平均值等于 $kT/2$。(1) 单原子分子能量只有三个动能平方项 $\frac{p_x^2 + p_y^2 + p_z^2}{2m}$，每分子平均能量 $3kT/2$，$N$ 个分子总内能 $U = \frac{3}{2}NkT$（$n$ 摩尔即 $U = \frac{3}{2}nRT$）。(2) 定容热容 $C_V = (\partial U/\partial T)_V = \frac{3}{2}Nk$，定压热容 $C_P = C_V + Nk = \frac{5}{2}Nk$（迈耶公式），故比值 $C_P/C_V = 5/3$。

### 第21题

#### 题目

（2009B简答3，6分）简述吉布斯定律的内容和意义。

#### 答案与解析

**正确答案：吉布斯定律指吉布斯相律 $f = K - \varphi + 2$，给出多元复相系平衡时独立强度量的数目；意义在于判定相平衡的自由度，指导相图分析与实验设计。**

吉布斯定律（吉布斯相律）的内容是：$f = K - \varphi + 2$，其中 $f$ 为自由度（可独立改变的强度量数目），$K$ 为独立组元数，$\varphi$ 为共存相数，$2$ 代表温度和压强。其意义在于：第一，给出任意多元复相系平衡共存时独立变量的数目，如单元系最多三相共存（三相点 $f = 0$）、二元系最多四相共存；第二，为相图（如 $T$-$x$ 图、$p$-$T$ 图）的绘制和实验条件选择提供理论依据，是冶金、化工、材料相平衡分析的基础。

### 第22题

#### 题目

（2009B简答4，9分）写出微正则分布、正则分布、巨正则分布，简述他们之间的关系。

#### 答案与解析

**正确答案：微正则分布 $\rho_s = 1/\Omega$（孤立系），正则分布 $\rho_s = e^{-\beta E_s}/Z$（$T,V,N$ 一定），巨正则分布 $\rho_{N,s} = e^{-(\alpha N + \beta E_{N,s})}/\Xi$（$T,V,\mu$ 一定）；三者在热力学极限下等价。**

微正则分布描述孤立系（$E,V,N$ 一定）：$\rho_s = 1/\Omega$（$E < E_s < E + \delta$），即等概率原理。正则分布描述与大热源接触的系统（$T,V,N$ 一定）：$\rho_s = \frac{1}{Z}e^{-\beta E_s}$，$Z = \sum_s e^{-\beta E_s}$，$\beta = 1/kT$。巨正则分布描述与大热源和大粒子源接触的系统（$T,V,\mu$ 一定）：$\rho_{N,s} = \frac{1}{\Xi}e^{-(\alpha N + \beta E_{N,s})}$，$\Xi = \sum_N\sum_s e^{-(\alpha N + \beta E_{N,s})}$，$\alpha = -\mu/kT$。三者的关系：正则系综是微正则系综中取出一个子系统的推广，巨正则系综是正则系综粒子数可变的推广；三种系综通过配分函数分别联系热力学函数 $S$、$F$、$J$，在热力学极限下给出的宏观量相同（系综等价）。

### 第23题

#### 题目

（2009B计算1，15分）(1) 试根据热力学基本方程推导麦氏关系表达式；(2) 证明 $\left(\frac{\partial U}{\partial V}\right)_T = T\left(\frac{\partial P}{\partial T}\right)_V - P$。

#### 答案与解析

**正确答案：(1) 由 $dU$、$dH$、$dF$、$dG$ 交叉求导得四个麦克斯韦关系；(2) 由 $dU = TdS - PdV$ 及 $\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial P}{\partial T}\right)_V$ 即得能态方程。**

(1) 热力学基本方程 $dU = TdS - PdV$，结合 $H = U + PV$、$F = U - TS$、$G = U - TS + PV$ 得 $dH = TdS + VdP$、$dF = -SdT - PdV$、$dG = -SdT + VdP$。由二阶混合偏导数与求导次序无关，依次得到 $\left(\frac{\partial T}{\partial V}\right)_S = -\left(\frac{\partial P}{\partial S}\right)_V$、$\left(\frac{\partial T}{\partial P}\right)_S = \left(\frac{\partial V}{\partial S}\right)_P$、$\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial P}{\partial T}\right)_V$、$\left(\frac{\partial S}{\partial P}\right)_T = -\left(\frac{\partial V}{\partial T}\right)_P$，即四个麦氏关系。(2) 由 $dU = TdS - PdV$，$\left(\frac{\partial U}{\partial V}\right)_T = T\left(\frac{\partial S}{\partial V}\right)_T - P$，把麦氏关系 $\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial P}{\partial T}\right)_V$ 代入即得 $\left(\frac{\partial U}{\partial V}\right)_T = T\left(\frac{\partial P}{\partial T}\right)_V - P$，这就是能态方程。

### 第24题

#### 题目

（2009B计算2，12分）试从粒子观点出发，根据玻色分布推导平衡辐射的Planck公式。

#### 答案与解析

**正确答案：光子视为 $\mu = 0$ 的玻色子，平衡辐射能量密度 $u(\omega,T) = \dfrac{\hbar\omega^3}{\pi^2 c^3\left(e^{\beta\hbar\omega} - 1\right)}$，即Planck公式。**

从粒子观点看，平衡辐射是光子气体。光子自旋为1、有两种偏振，能量动量关系 $\varepsilon = \hbar\omega = cp$，光子数不守恒故化学势 $\mu = 0$（$\alpha = 0$）。频率 $\omega \sim \omega + d\omega$ 的光子量子态数（两偏振）为 $D(\omega)d\omega = \frac{V\omega^2}{\pi^2 c^3}d\omega$。按玻色分布，平均光子数 $\bar{n} = 1/(e^{\beta\hbar\omega} - 1)$，辐射能量 $U = \int_0^{\infty}\frac{\hbar\omega\,D(\omega)}{e^{\beta\hbar\omega} - 1}d\omega$，单位体积能量密度 $u(\omega,T) = \frac{\hbar\omega^3}{\pi^2 c^3\left(e^{\hbar\omega/kT} - 1\right)}$，这就是Planck公式；对频率积分得斯特藩—玻尔兹曼定律 $u = aT^4$。

### 第25题

#### 题目

（2009B计算4，15分）1mol理想气体与温度为 $T$ 的热源接触，经历了体积 $V_1$ 到 $2V_1$ 的可逆等温膨胀过程，问：(1) 气体的熵变是多少？(2) 气体与热源的总熵变是多少？(3) 如果同样的膨胀为自由膨胀，上述结果如何？

#### 答案与解析

**正确答案：(1) 气体熵变 $R\ln 2$；(2) 总熵变为零；(3) 自由膨胀时气体熵变仍为 $R\ln 2$，总熵变为 $R\ln 2$。**

(1) 可逆等温过程 $dS = đQ_{\rm rev}/T = PdV/T = R\,dV/V$（1mol），积分得 $\Delta S_{\rm gas} = R\ln(2V_1/V_1) = R\ln 2$。(2) 可逆过程热源放热 $Q = RT\ln 2$，热源熵变 $\Delta S_{\rm res} = -Q/T = -R\ln 2$，总熵变 $\Delta S_{\rm tot} = R\ln 2 - R\ln 2 = 0$，符合可逆过程总熵不变的结论。(3) 若为自由膨胀（绝热、$W = 0$），末态与可逆等温膨胀末态相同（$T$ 不变、$V_1 \to 2V_1$），熵是态函数，故气体熵变仍为 $R\ln 2$；但热源无热量交换、熵变为零，总熵变为 $R\ln 2 > 0$，体现自由膨胀的不可逆性。

### 第26题

#### 题目

（2009B计算5，12分）试由巨正则分布求单原子分子理想气体的物态方程、内能和熵。

#### 答案与解析

**正确答案：巨配分函数 $\Xi = \exp\left(e^{-\alpha}V/\lambda^3\right)$；物态方程 $PV = NkT$；内能 $U = 3NkT/2$；熵 $S = Nk\ln\dfrac{Ve^{5/2}}{N\lambda^3}$。**

单原子分子 $\varepsilon = p^2/2m$，满足经典极限条件。巨配分函数 $\Xi = \sum_{N=0}^{\infty}e^{-\alpha N}Z_N = \sum_N\frac{1}{N!}\left(\frac{e^{-\alpha}V}{\lambda^3}\right)^N = \exp\left(\frac{e^{-\alpha}V}{\lambda^3}\right)$，$\lambda = h/\sqrt{2\pi mkT}$。巨热力势 $J = -kT\ln\Xi = -\frac{e^{-\alpha}VkT}{\lambda^3}$，压强 $P = -\left(\frac{\partial J}{\partial V}\right)_{T,\mu} = \frac{e^{-\alpha}kT}{\lambda^3}$，平均粒子数 $\bar{N} = -\left(\frac{\partial J}{\partial\mu}\right)_{T,V} = \frac{e^{-\alpha}V}{\lambda^3}$，两式消去 $e^{-\alpha}$ 得物态方程 $PV = \bar{N}kT$。内能 $U = -\partial\ln\Xi/\partial\beta + \mu\bar{N} = \frac{3}{2}\bar{N}kT$。熵 $S = (U - J - \mu\bar{N})/T = \bar{N}k\ln\frac{Ve^{5/2}}{\bar{N}\lambda^3}$，与正则系综结果一致。

## 题组四：2014年A卷（共11题）

### 第27题

#### 题目

（2014A简答1，6分）简述热力学三大定律的基本内容与对应的数学表述。

#### 答案与解析

**正确答案：第一定律是能量守恒，$dU = đQ + đW$；第二定律是过程方向性，$dS \ge đQ/T$；第三定律是绝对零度性质，$\lim_{T\to 0}(\Delta S)_T = 0$。**

热力学第一定律：自然界一切物质都具有能量，能量有各种不同形式，能量从一种形式转化为另一种形式、从一个物体传递给另一个物体时，总量不变；数学表述为 $dU = đQ + đW$（$đW$ 为外界对系统做的功；若 $đW = -PdV$ 则 $dU = đQ - PdV$）。热力学第二定律：一切与热现象有关的实际过程都有自发进行的方向，是不可逆的（克劳修斯表述和开尔文表述）；数学表述为克劳修斯不等式 $dS \ge đQ/T$，孤立系 $\Delta S \ge 0$。热力学第三定律（能斯特热定理）：凝聚系等温过程的熵变随绝对温度趋于零，$\lim_{T\to 0}(\Delta S)_T = 0$，推论是绝对零度不能达到原理。

### 第28题

#### 题目

（2014A简答2，8分）(1) 简述单元系的复平衡条件；(2) 若存在相变，如何判断其属于哪一种相变？(3) 二元系统最多能呈现几相？

#### 答案与解析

**正确答案：(1) 单元系复相平衡条件是各相 $T$、$p$、$\mu$ 分别相等；(2) 按相变点化学势偏导数的连续级数判断属几级相变；(3) 二元系统最多呈现四相。**

(1) 单元系只有一个组元，复相平衡条件为：热平衡 $T^\alpha = T^\beta = \cdots$，力学平衡 $p^\alpha = p^\beta = \cdots$，相变平衡 $\mu^\alpha = \mu^\beta = \cdots$，即各相的温度、压强、化学势分别相等。(2) 若存在相变，按艾伦菲斯特分类判断级数：相变点化学势连续、一阶偏导数（熵、体积）突变的是第一级相变，有潜热和体积突变；化学势及一阶偏导数连续、二阶偏导数突变的是第二级相变，无潜热体积突变但热容等突变；二级以上统称连续相变。(3) 由吉布斯相律 $f = K - \varphi + 2 \ge 0$，二元系（$K = 2$）最多呈现 $\varphi = 4$ 相。

### 第29题

#### 题目

（2014A简答3，8分）近独粒子系统的玻尔兹曼、玻色、以及费米分布的表达形式是什么？简述三种分布的关系？

#### 答案与解析

**正确答案：玻尔兹曼分布 $a_l = \omega_l e^{-\alpha - \beta\varepsilon_l}$，玻色分布 $a_l = \omega_l/(e^{\alpha + \beta\varepsilon_l} - 1)$，费米分布 $a_l = \omega_l/(e^{\alpha + \beta\varepsilon_l} + 1)$；经典极限下玻色、费米分布都趋于玻尔兹曼分布。**

三种分布的表达式为：玻尔兹曼分布 $a_l = \omega_l e^{-\alpha - \beta\varepsilon_l}$，玻色分布 $a_l = \frac{\omega_l}{e^{\alpha + \beta\varepsilon_l} - 1}$，费米分布 $a_l = \frac{\omega_l}{e^{\alpha + \beta\varepsilon_l} + 1}$，其中 $\beta = 1/kT$、$\alpha = -\mu/kT$。三者的关系：玻尔兹曼分布适用于定域粒子系统或满足经典极限条件的系统；玻色分布和费米分布分别适用于全同玻色子、费米子系统，差别来自单量子态占据数是否受限（玻色不限、费米至多一个）；在经典极限条件 $e^\alpha \gg 1$ 下分母中的 $\pm 1$ 可忽略，玻色分布、费米分布都过渡到玻尔兹曼分布。

### 第30题

#### 题目

（2014A简答4，4分）什么是特性函数？选取哪两组对应的独立变量时，内能和自由能可以作为特性函数？

#### 答案与解析

**正确答案：特性函数是适当选择独立变量后可通过求偏导数得到全部热力学函数的那个函数；内能以 $(S,V)$ 为独立变量、自由能以 $(T,V)$ 为独立变量时是特性函数。**

特性函数是指：如果适当选择独立变量（自然变量），只要知道一个热力学函数，就可以通过求偏导数求得系统的全部热力学函数，这个函数称为特性函数。内能 $U$ 以熵和体积 $(S,V)$ 为独立变量时是特性函数，由 $dU = TdS - PdV$ 可得 $T = (\partial U/\partial S)_V$、$P = -(\partial U/\partial V)_S$；自由能 $F$ 以温度和体积 $(T,V)$ 为独立变量时是特性函数，由 $dF = -SdT - PdV$ 可得 $S = -(\partial F/\partial T)_V$、$P = -(\partial F/\partial V)_T$。

### 第31题

#### 题目

（2014A简答5，4分）什么是量子统计关联？玻色子和费米子系统等效的相互作用分别有什么特点？

#### 答案与解析

**正确答案：量子统计关联是全同性原理导致的粒子间表观关联；玻色子系统等效相互作用是吸引性的（聚束），费米子系统等效相互作用是排斥性的（反聚束）。**

量子统计关联是指：全同粒子系统的波函数必须满足对称化要求，这种全同性原理使粒子之间出现一种纯粹量子力学起源的关联，好像存在相互作用一样，故称量子统计关联。玻色子系统等效的相互作用是吸引性的：玻色子倾向于聚集到同一量子态（聚束效应），极端情形就是玻色—爱因斯坦凝聚。费米子系统等效的相互作用是排斥性的：泡利原理禁止两费米子占据同一量子态，好像存在排斥（交换孔、反聚束效应），即使无真实相互作用也产生简并压。

### 第32题

#### 题目

（2014A简答6）什么是玻色—爱因斯坦凝聚？该凝聚有什么特点？

#### 答案与解析

**正确答案：$T < T_c$ 时宏观数量级粒子占据 $\varepsilon = 0$ 最低能级的现象称为玻色—爱因斯坦凝聚；特点是化学势为零，凝聚体对内能、压强、熵无贡献，微观状态完全确定。**

理想玻色气体降温到临界温度 $T_c$ 以下时，化学势趋于零，宏观数量级的粒子凝聚到能量 $\varepsilon = 0$ 的最低单粒子态，这一现象称为玻色—爱因斯坦凝聚。该凝聚的特点是：凝聚发生在动量空间而非坐标空间；凝聚体中粒子都处在同一量子态，微观状态完全确定，对系统的内能、压强、熵都没有贡献（$T = 0$ 时三者均为零）；系统的内能、压强、熵全部来自激发态粒子；降温过程中伴随比热、压强的反常行为，是一种纯粹量子统计效应导致的相变。

### 第33题

#### 题目

（2014A计算1，15分）已知：由 $N$ 个非相对论的、无相互作用的、质量为 $m$ 的电子组成电子气体，(1) 沿长度为 $L$ 的线段上运动；(2) 在一个二维平面 $s$ 上运动；(3) 在一个三维体积 $V$ 中运动。求：(1) 分别计算量子态密度 $D(\varepsilon)$；(2) $T \to 0$ 时各自的费米能量 $\varepsilon_F$。

#### 答案与解析

**正确答案：计自旋简并 $g = 2$；一维 $D(\varepsilon) = \dfrac{L}{h}\sqrt{\dfrac{2m}{\varepsilon}}$，$\varepsilon_F = \dfrac{N^2h^2}{8mL^2}$；二维 $D(\varepsilon) = \dfrac{4\pi sm}{h^2}$，$\varepsilon_F = \dfrac{Nh^2}{4\pi sm}$；三维 $D(\varepsilon) = \dfrac{4\pi V}{h^3}(2m)^{3/2}\varepsilon^{1/2}$，$\varepsilon_F = \left(\dfrac{3Nh^3}{8\pi V}\right)^{2/3}\dfrac{1}{2m}$。**

电子自旋 $1/2$，简并度 $g = 2$。(1) 一维：量子态数 $2L\,dp/h$，$p = \sqrt{2m\varepsilon}$，$dp = \sqrt{m/2\varepsilon}\,d\varepsilon$，故 $D(\varepsilon) = \frac{L}{h}\sqrt{\frac{2m}{\varepsilon}}$。(2) 二维：量子态数 $2s\,d^2p/h^2$，$d^2p = 2\pi p\,dp = 2\pi m\,d\varepsilon$，故 $D(\varepsilon) = \frac{4\pi sm}{h^2}$（常量）。(3) 三维：量子态数 $2V\,d^3p/h^3$，$d^3p = 4\pi p^2dp$，换元得 $D(\varepsilon) = \frac{4\pi V}{h^3}(2m)^{3/2}\varepsilon^{1/2}$。$T \to 0$ 时 $N = \int_0^{\varepsilon_F}D(\varepsilon)d\varepsilon$，分别解得：一维 $\varepsilon_F = \frac{N^2h^2}{8mL^2}$，二维 $\varepsilon_F = \frac{Nh^2}{4\pi sm}$，三维 $\varepsilon_F = \left(\frac{3Nh^3}{8\pi V}\right)^{2/3}\frac{1}{2m}$。

### 第34题

#### 题目

（2014A计算2）试用麦克斯韦关系，导出方程 $TdS = C_V dT + T\left(\frac{\partial P}{\partial T}\right)_V dV$，假定 $C_V$ 可视为常量，由此导出理想气体的绝热过程方程 $TV^{\gamma-1} = C$（常量）。

#### 答案与解析

**正确答案：由 $dS = \dfrac{C_V}{T}dT + \left(\frac{\partial P}{\partial T}\right)_V dV$ 两边乘 $T$ 即得；绝热 $dS = 0$、理想气体 $\left(\frac{\partial p}{\partial T}\right)_V = nR/V$ 积分得 $TV^{\gamma-1} = C$。**

以 $(T,V)$ 为变量，$dS = \left(\frac{\partial S}{\partial T}\right)_V dT + \left(\frac{\partial S}{\partial V}\right)_T dV = \frac{C_V}{T}dT + \left(\frac{\partial P}{\partial T}\right)_V dV$，其中用了 $C_V = T(\partial S/\partial T)_V$ 和麦克斯韦关系 $(\partial S/\partial V)_T = (\partial P/\partial T)_V$，两边乘 $T$ 即得 $TdS = C_V dT + T\left(\frac{\partial P}{\partial T}\right)_V dV$。绝热可逆过程 $dS = 0$，故 $C_V dT + T\left(\frac{\partial P}{\partial T}\right)_V dV = 0$；理想气体 $\left(\frac{\partial P}{\partial T}\right)_V = nR/V$，得 $C_V\frac{dT}{T} + nR\frac{dV}{V} = 0$，$C_V$ 为常量时积分得 $C_V\ln T + nR\ln V = \text{常量}$，即 $TV^{nR/C_V} = C$，而 $nR/C_V = (C_P - C_V)/C_V = \gamma - 1$，故 $TV^{\gamma-1} = C$。

### 第35题

#### 题目

（2014A计算3，12分）若一温度为 $T_1$ 的高温热源向另一温度为 $T_2$ 的低温物体传送热量 $Q$，用熵增加原理证明，这一过程即热传导为不可逆过程。

#### 答案与解析

**正确答案：总熵变 $\Delta S = Q/T_2 - Q/T_1 > 0$，孤立系熵增加，故热传导是不可逆过程。**

把高温热源、低温物体合在一起看作孤立系统。高温热源放出热量 $Q$，熵变 $\Delta S_1 = -Q/T_1$；低温物体吸收热量 $Q$，熵变 $\Delta S_2 = +Q/T_2$。总熵变 $\Delta S = \Delta S_1 + \Delta S_2 = Q/T_2 - Q/T_1 = Q(T_1 - T_2)/(T_1T_2)$。由于 $T_1 > T_2$、$Q > 0$，故 $\Delta S > 0$，孤立系的总熵增加。根据熵增加原理，孤立系中熵增加的过程是不可逆过程，因此热传导是不可逆过程；只有温差无穷小（$T_1 \to T_2$）的极限情形才趋于可逆。

### 第36题

#### 题目

（2014A计算4）固体由 $N$ 个无相互作用、自旋为1、磁矩为 $\mu$ 的粒子构成，处在外场 $B$ 中，在温度为 $T$ 时：(1) 计算配分函数（3分）；(2) 计算粒子平均能量（3分）；(3) 计算系统的熵并说明在恒温下磁化，然后绝热去磁，会经过制冷效应（6分）；(4) 系统最大的熵、最小的熵分别是多少，对应什么状态？

#### 答案与解析

**正确答案：(1) $Z = [1 + 2\cosh(\beta\mu B)]^N$；(2) 平均能量 $\bar{\varepsilon} = -\dfrac{2\mu B\sinh(\beta\mu B)}{1 + 2\cosh(\beta\mu B)}$；(3) $S = Nk\left[\ln(1 + 2\cosh x) - \dfrac{2x\sinh x}{1 + 2\cosh x}\right]$（$x = \mu B/kT$），绝热去磁 $S$ 不变、$B$ 减小则 $T$ 下降；(4) 最大熵 $Nk\ln 3$（高温或零场完全无序态），最小熵 $0$（绝对零度全平行基态）。**

自旋为1的粒子磁矩三取向能量为 $-\mu B$、$0$、$+\mu B$。(1) 单粒子配分函数 $Z_1 = e^{\beta\mu B} + 1 + e^{-\beta\mu B} = 1 + 2\cosh(\beta\mu B)$，系统 $Z = Z_1^N$。(2) 粒子平均能量 $\bar{\varepsilon} = -\partial\ln Z_1/\partial\beta = \frac{-\mu B e^{\beta\mu B} + \mu B e^{-\beta\mu B}}{Z_1} = -\frac{2\mu B\sinh(\beta\mu B)}{1 + 2\cosh(\beta\mu B)}$。(3) 系统熵 $S = Nk[\ln Z_1 - \beta\partial\ln Z_1/\partial\beta] = Nk\left[\ln(1 + 2\cosh x) - \frac{2x\sinh x}{1 + 2\cosh x}\right]$，$x = \mu B/kT$，熵只是 $x$ 的函数。恒温下磁化（$B$ 增大）使 $x$ 增大、熵减少（向外放热）；然后绝热去磁，熵不变即 $x$ 不变，$B$ 减小则 $T$ 按比例下降，达到制冷效应。(4) $x \to 0$（$T \to \infty$ 或 $B \to 0$）时 $S \to Nk\ln 3$ 为最大熵，对应三取向等概率的完全无序态；$x \to \infty$（$T \to 0$）时 $S \to 0$ 为最小熵，对应磁矩全部平行外场的基态。

### 第37题

#### 题目

（2014A计算5，12分）被吸附在液体表面（面积 $s$）的分子形成一种二维气体。不考虑分子间的相互作用：(1) 由正则系综求物态方程；(2) 证明正则系综的涨落：$\overline{E^2} - \bar{E}^2 = kT^2\frac{\partial\bar{E}}{\partial T} = kT^2C_V$（3分）；(3) 计算气体的能量涨落（3分）。

#### 答案与解析

**正确答案：(1) 二维气体物态方程 $\phi s = NkT$（$\phi$ 为表面压）；(2) 由 $Z = \sum_s e^{-\beta E_s}$ 求导，$\overline{E^2} - \bar{E}^2 = \partial^2\ln Z/\partial\beta^2 = -\partial\bar{E}/\partial\beta = kT^2\partial\bar{E}/\partial T = kT^2C_V$；(3) 能量涨落 $\overline{(\Delta E)^2} = N(kT)^2$。**

(1) 二维分子能量 $\varepsilon = (p_x^2 + p_y^2)/2m$，单分子配分函数 $Z_1 = \frac{1}{h^2}\int e^{-\beta\varepsilon}d^2q\,d^2p = \frac{s}{\lambda^2}$（$\lambda = h/\sqrt{2\pi mkT}$），系统 $Z = Z_1^N/N!$。自由能 $F = -NkT[\ln(s/N\lambda^2) + 1]$，表面压 $\phi = -\left(\frac{\partial F}{\partial s}\right)_{T,N} = NkT/s$，即物态方程 $\phi s = NkT$。(2) $\bar{E} = -\partial\ln Z/\partial\beta$，$\overline{E^2} = \frac{1}{Z}\partial^2Z/\partial\beta^2$，相减得 $\overline{E^2} - \bar{E}^2 = \partial^2\ln Z/\partial\beta^2 = -\partial\bar{E}/\partial\beta = kT^2(\partial\bar{E}/\partial T) = kT^2C_V$。(3) 二维气体 $\bar{E} = NkT$（两个平方项），$C = Nk$，故能量涨落 $\overline{(\Delta E)^2} = kT^2\cdot Nk = N(kT)^2$，相对涨落 $1/\sqrt{N}$。

## 题组五：无名套卷一（共10题）

### 第38题

#### 题目

（无名套卷一简答1，8分）什么是一级相变？什么是二级相变？各有什么特点？请分别举出一个例子。

#### 答案与解析

**正确答案：一级相变是化学势连续、一阶偏导数突变的相变，有潜热和体积突变，如水的汽化；二级相变是化学势及一阶偏导数连续、二阶偏导数突变的相变，无潜热体积突变但热容等突变，如零磁场超导转变。**

一级相变：在相变点两相化学势相等且连续，但熵和体积（化学势一阶偏导数）发生突变；特点是有相变潜热 $L = T\Delta S$ 和体积突变 $\Delta V$，相平衡曲线满足克拉伯龙方程，例子如水的汽化、冰的熔化。二级相变：在相变点化学势及一阶偏导数都连续，只有二阶偏导数突变；特点是无潜热和体积突变，但定压热容、体胀系数、等温压缩系数发生突变，突变量满足艾伦菲斯特方程，例子如零磁场下超导体的正常态—超导态转变、液氦的 $\lambda$ 相变。

### 第39题

#### 题目

（无名套卷一简答2，8分）写出近独立子系统的 Boltzmann（玻耳兹曼）、Bose（玻色）以及 Fermi（费米）分布的表达式，并简述它们之间的关系。

#### 答案与解析

**正确答案：玻尔兹曼分布 $a_l = \omega_l e^{-\alpha - \beta\varepsilon_l}$，玻色分布 $a_l = \omega_l/(e^{\alpha + \beta\varepsilon_l} - 1)$，费米分布 $a_l = \omega_l/(e^{\alpha + \beta\varepsilon_l} + 1)$；经典极限下后两者都趋于前者。**

三种分布的表达式为：Boltzmann分布 $a_l = \omega_l e^{-\alpha - \beta\varepsilon_l}$，Bose分布 $a_l = \frac{\omega_l}{e^{\alpha + \beta\varepsilon_l} - 1}$，Fermi分布 $a_l = \frac{\omega_l}{e^{\alpha + \beta\varepsilon_l} + 1}$。它们之间的关系：玻尔兹曼分布适用于定域粒子或经典极限情形；玻色分布适用于单态占据数不限的全同玻色子，费米分布适用于单态至多一个粒子的全同费米子；在经典极限条件 $e^\alpha \gg 1$（$a_l \ll \omega_l$）下，量子分布分母中的 $\pm 1$ 可忽略，玻色分布、费米分布都过渡到玻尔兹曼分布，且 $W_{BE} = W_{FD} = W_{MB}/N!$。

### 第40题

#### 题目

（无名套卷一简答3，6分）你知道的哪些过程可以用来降温？列举出两种降温的热力学过程。

#### 答案与解析

**正确答案：可用来降温的热力学过程有气体绝热膨胀、节流过程（焦耳—汤姆逊效应）、绝热去磁等；例如绝热膨胀降温和节流致冷。**

可以用来降温的热力学过程包括：第一，气体绝热膨胀（准静态绝热膨胀对外做功，内能减少、温度下降）；第二，节流过程（焦耳—汤姆逊效应，气体经多孔塞从高压到低压的绝热节流，在反转温度以下温度下降，是气体液化的基础）；第三，顺磁质的绝热去磁过程（先等温磁化放热，再绝热去磁，温度按比例下降，可获得极低温）。其中节流致冷和绝热去磁是实验室获得低温的主要方法。

### 第41题

#### 题目

（无名套卷一简答4，6分）简述能量均分定理，已知粒子遵从能量均分定理，其能量表达式为 $\varepsilon = \frac{1}{2m}(p_x^2 + p_y^2 + p_z^2) + ax^2 + bx + cy^2 + dy$，求粒子的平均能量。

#### 答案与解析

**正确答案：能量均分定理指经典平衡系统能量中每独立平方项平均值为 $kT/2$；该粒子平均能量 $\bar{\varepsilon} = \dfrac{5}{2}kT - \dfrac{b^2}{4a} - \dfrac{d^2}{4c}$（要求 $a > 0$、$c > 0$）。**

能量均分定理：处在温度 $T$ 平衡态的经典系统，粒子能量中每一个独立平方项的平均值等于 $kT/2$。本题动能 $\frac{p_x^2 + p_y^2 + p_z^2}{2m}$ 是三个独立平方项，贡献 $3kT/2$；$ax^2 + bx = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a}$，平方项贡献 $kT/2$、常数贡献 $-b^2/4a$；$cy^2 + dy = c\left(y + \frac{d}{2c}\right)^2 - \frac{d^2}{4c}$，平方项贡献 $kT/2$、常数贡献 $-d^2/4c$。相加得 $\bar{\varepsilon} = \frac{3kT}{2} + \frac{kT}{2} + \frac{kT}{2} - \frac{b^2}{4a} - \frac{d^2}{4c} = \frac{5}{2}kT - \frac{b^2}{4a} - \frac{d^2}{4c}$，要求 $a > 0$、$c > 0$ 以保证配分函数收敛。

### 第42题

#### 题目

（无名套卷一简答5，8分）什么是吉布斯相律？一个二元系统，假设每一个相都有两个组元，该系统最多有几个相？

#### 答案与解析

**正确答案：吉布斯相律 $f = K - \varphi + 2$ 给出复相平衡的自由度；二元系统最多有四个相。**

吉布斯相律 $f = K - \varphi + 2$：$f$ 为自由度（可独立改变的强度量数目），$K$ 为独立组元数，$\varphi$ 为共存相数，$2$ 代表温度和压强。对于二元系统 $K = 2$，由 $f \ge 0$ 得 $\varphi \le K + 2 = 4$，故每一个相都有两个组元的二元系统最多可以有四个相共存（如二元系的四相点），此时自由度为零、温度压强及各相成分完全确定。

### 第43题

#### 题目

（无名套卷一计算1，15分）(1) 对于封闭系统，证明气体的自由膨胀过程中温度随着压强的变化率为 $\left(\frac{\partial T}{\partial p}\right)_S = \frac{VT\alpha}{C_p}$；(2) 对于开放系统，证明 $\left(\frac{\partial\mu}{\partial p}\right)_{T,n} = \left(\frac{\partial V}{\partial n}\right)_{T,p}$。

#### 答案与解析

**正确答案：(1) 由循环关系及麦克斯韦关系，$\left(\frac{\partial T}{\partial p}\right)_S = -\dfrac{(\partial S/\partial p)_T}{(\partial S/\partial T)_p} = \dfrac{VT\alpha}{C_p}$；(2) 由开系吉布斯函数 $dG = -SdT + Vdp + \mu dn$ 交叉求导即得。**

(1) 由循环关系 $\left(\frac{\partial T}{\partial p}\right)_S = -\frac{(\partial S/\partial p)_T}{(\partial S/\partial T)_p}$。分子由麦克斯韦关系 $(\partial S/\partial p)_T = -(\partial V/\partial T)_p = -V\alpha$，分母 $(\partial S/\partial T)_p = C_p/T$，代入得 $\left(\frac{\partial T}{\partial p}\right)_S = -\frac{-V\alpha}{C_p/T} = \frac{VT\alpha}{C_p}$。(2) 开系吉布斯函数全微分 $dG = -SdT + Vdp + \mu dn$，读出 $(\partial G/\partial p)_{T,n} = V$、$(\partial G/\partial n)_{T,p} = \mu$，由 $\frac{\partial^2G}{\partial n\partial p} = \frac{\partial^2G}{\partial p\partial n}$ 即得 $\left(\frac{\partial\mu}{\partial p}\right)_{T,n} = \left(\frac{\partial V}{\partial n}\right)_{T,p}$。

### 第44题

#### 题目

（无名套卷一计算2，10分）已知1mol某物质的定压膨胀系数和等温压缩系数分别为 $\alpha = \frac{R}{pV}$，$\kappa_T = \frac{V + ap}{pV}$，求该物质的物态方程。

#### 答案与解析

**正确答案：物态方程为 $pV = RT - \dfrac{a}{2}p^2 + C$（$C$ 为积分常数，常取为零）。**

由定义 $\left(\frac{\partial V}{\partial T}\right)_p = V\alpha = \frac{R}{p}$，$\left(\frac{\partial V}{\partial p}\right)_T = -V\kappa_T = -\frac{V + ap}{p} = -\frac{V}{p} - a$。检验恰当性：$\frac{\partial}{\partial p}\left(\frac{R}{p}\right) = -\frac{R}{p^2}$，$\frac{\partial}{\partial T}\left(-\frac{V}{p} - a\right) = -\frac{1}{p}\cdot\frac{R}{p} = -\frac{R}{p^2}$，两者相等。写出 $dV = \frac{R}{p}dT - \left(\frac{V}{p} + a\right)dp$，两边乘 $p$ 得 $pdV + Vdp = RdT - ap\,dp$，即 $d(pV) = RdT - ap\,dp$，积分得 $pV = RT - \frac{a}{2}p^2 + C$。$a \to 0$、$C \to 0$ 时回到理想气体物态方程。

### 第45题

#### 题目

（无名套卷一计算3，12分）定域系统含有 $N$ 个近独立粒子，每个粒子仅有两个非简并能级 $\varepsilon_1$ 和 $\varepsilon_2$，求温度为 $T$ 的热平衡状态下系统内能、定容热容 $C_V$。

#### 答案与解析

**正确答案：记能级差 $\delta = \varepsilon_2 - \varepsilon_1 > 0$；内能 $U = N\varepsilon_1 + \dfrac{N\delta}{e^{\beta\delta} + 1}$；定容热容 $C_V = Nk\dfrac{(\beta\delta)^2 e^{\beta\delta}}{(e^{\beta\delta} + 1)^2}$。**

单粒子配分函数 $Z_1 = e^{-\beta\varepsilon_1} + e^{-\beta\varepsilon_2}$，系统 $Z = Z_1^N$。内能 $U = -N\frac{\partial\ln Z_1}{\partial\beta} = N\frac{\varepsilon_1 e^{-\beta\varepsilon_1} + \varepsilon_2 e^{-\beta\varepsilon_2}}{e^{-\beta\varepsilon_1} + e^{-\beta\varepsilon_2}} = N\varepsilon_1 + \frac{N\delta}{e^{\beta\delta} + 1}$，其中 $\delta = \varepsilon_2 - \varepsilon_1$。定容热容 $C_V = \left(\frac{\partial U}{\partial T}\right)_V = N\delta\cdot\frac{e^{\beta\delta}}{(e^{\beta\delta} + 1)^2}\cdot\frac{\beta\delta}{T} = Nk\frac{(\beta\delta)^2 e^{\beta\delta}}{(e^{\beta\delta} + 1)^2}$，这就是肖特基热容，高低温下都趋于零、在 $T \sim \delta/k$ 处有峰值。

### 第46题

#### 题目

（无名套卷一计算4，12分）$N$ 个自由电子在体积 $V$ 内，试求在极端相对论条件下：(1) 导出三维自由电子在 $\varepsilon$ 到 $\varepsilon + d\varepsilon$ 能量范围内的量子数；(2) 计算该自由电子系统 $0K$ 时的费米能量、内能和简并压。

#### 答案与解析

**正确答案：极端相对论 $\varepsilon = cp$，计自旋 $g = 2$；(1) $\varepsilon \sim \varepsilon + d\varepsilon$ 内量子态数 $\dfrac{8\pi V}{h^3c^3}\varepsilon^2 d\varepsilon$；(2) $0K$ 时费米能 $\varepsilon_F = \left(\dfrac{3Nh^3c^3}{8\pi V}\right)^{1/3}$，内能 $U_0 = \dfrac{3}{4}N\varepsilon_F$，简并压 $p_0 = \dfrac{U_0}{3V} = \dfrac{N\varepsilon_F}{4V}$。**

(1) 量子态数 $2V\,d^3p/h^3$（自旋简并 $g = 2$），动量球壳 $4\pi p^2dp$。极端相对论 $\varepsilon = cp$，$p = \varepsilon/c$，$dp = d\varepsilon/c$，代入得 $\varepsilon \sim \varepsilon + d\varepsilon$ 内量子态数 $\frac{8\pi V}{h^3}\cdot\frac{\varepsilon^2}{c^3}d\varepsilon$。(2) $0K$ 时 $N = \frac{8\pi V}{h^3c^3}\int_0^{\varepsilon_F}\varepsilon^2d\varepsilon = \frac{8\pi V}{3h^3c^3}\varepsilon_F^3$，解得 $\varepsilon_F = \left(\frac{3Nh^3c^3}{8\pi V}\right)^{1/3}$。内能 $U_0 = \frac{8\pi V}{h^3c^3}\int_0^{\varepsilon_F}\varepsilon^3d\varepsilon = \frac{2\pi V}{h^3c^3}\varepsilon_F^4 = \frac{3}{4}N\varepsilon_F$。简并压 $p_0 = -\left(\frac{\partial U_0}{\partial V}\right)_N = \frac{U_0}{3V} = \frac{N\varepsilon_F}{4V}$（极端相对论 $pV = U/3$）。

### 第47题

#### 题目

（无名套卷一计算5，15分）$N$ 个单原子分子理想气体气柱处于重力场中，高度是 $H$，利用正则系综方法计算此气柱的配分函数和熵。

#### 答案与解析

**正确答案：设气柱底面积为 $A$（原卷未给），记 $y = mgH/kT$、$\lambda = h/\sqrt{2\pi mkT}$；配分函数 $Z = \dfrac{1}{N!}\left[\dfrac{A(kT/mg)(1 - e^{-y})}{\lambda^3}\right]^N$；熵 $S = Nk\left\{\ln\dfrac{A(kT/mg)(1 - e^{-y})}{N\lambda^3} + \dfrac{7}{2} - \dfrac{y}{e^{y} - 1}\right\}$。**

单分子能量 $\varepsilon = p^2/2m + mgz$，单分子配分函数 $Z_1 = \frac{1}{h^3}\int e^{-\beta\varepsilon}d^3p\,d^3q = \frac{A}{\lambda^3}\int_0^H e^{-\beta mgz}dz = \frac{A(kT/mg)(1 - e^{-y})}{\lambda^3}$，系统配分函数 $Z = Z_1^N/N!$。自由能 $F = -kT\ln Z$，内能 $U = -\partial\ln Z/\partial\beta = \frac{5}{2}NkT - \frac{NmgH}{e^{y} - 1}$，熵 $S = (U - F)/T$ 整理得 $S = Nk\left\{\ln\frac{A(kT/mg)(1 - e^{-y})}{N\lambda^3} + \frac{7}{2} - \frac{y}{e^{y} - 1}\right\}$。$H \to \infty$ 时 $S \to Nk\left[\ln\frac{AkT}{N\lambda^3mg} + \frac{7}{2}\right]$。

## 题组六：无名套卷二（共10题）

### 第48题

#### 题目

（无名套卷二简答1，6分）请设计两个热力学过程分别满足下面条件：(1) 热力学过程前后系统和外界的总熵变为零；(2) 热力学过程前后系统和外界的总熵大于零。

#### 答案与解析

**正确答案：(1) 任意可逆过程，如理想气体可逆等温膨胀；(2) 任意不可逆过程，如绝热自由膨胀。**

(1) 总熵变为零的过程是可逆过程。例如：理想气体与温度为 $T$ 的热源接触的可逆等温膨胀，气体熵增 $nR\ln(V_2/V_1)$、热源熵减 $-nR\ln(V_2/V_1)$，系统和外界总熵变为零；可逆卡诺循环、体系内部的无摩擦准静态绝热过程也满足。(2) 总熵变大于零的过程是不可逆过程。例如：理想气体的绝热自由膨胀，气体熵增 $nR\ln(V_2/V_1)$、外界熵变零，总熵变大于零；有限温差下的热传导、有摩擦的生热过程总熵变也大于零。

### 第49题

#### 题目

（无名套卷二简答2，8分）相变如何分类？各有什么特点？请分别举出两种不同类型相变的例子。

#### 答案与解析

**正确答案：按艾伦菲斯特分类分为一级相变、二级相变（二级以上统称连续相变）；一级相变有潜热和体积突变，如水气相变；二级相变无潜热体积突变但热容等突变，如超导转变。**

相变按艾伦菲斯特分类：相变点化学势连续、一阶偏导数突变的是第一级相变，特点是有相变潜热和体积突变，例子如水的汽化、冰的熔化；化学势及一阶偏导数连续、二阶偏导数突变的是第二级相变，特点是无潜热和体积突变，但定压热容、体胀系数、等温压缩系数突变，例子如零磁场下超导转变、液氦 $\lambda$ 相变；二级及以上的相变统称为连续相变。

### 第50题

#### 题目

（无名套卷二简答3，6分）什么是吉布斯相律？一个三元系统，假设每一个相都有三个组元，该系统最多有几个相？

#### 答案与解析

**正确答案：吉布斯相律 $f = K - \varphi + 2$ 给出复相平衡的自由度；三元系统最多有五个相。**

吉布斯相律 $f = K - \varphi + 2$：$f$ 为自由度，$K$ 为独立组元数，$\varphi$ 为共存相数，$2$ 代表温度和压强。对于三元系统 $K = 3$，由 $f \ge 0$ 得 $\varphi \le K + 2 = 5$，故每一个相都有三个组元的三元系统最多可以有五个相共存，此时自由度为零。

### 第51题

#### 题目

（无名套卷二简答4，8分）写出近独立子系统的 Boltzmann（玻耳兹曼）分布，Bose（玻色）分布以及 Fermi（费米）分布的表达式，并简述它们之间的关系。

#### 答案与解析

**正确答案：玻尔兹曼分布 $a_l = \omega_l e^{-\alpha - \beta\varepsilon_l}$，玻色分布 $a_l = \omega_l/(e^{\alpha + \beta\varepsilon_l} - 1)$，费米分布 $a_l = \omega_l/(e^{\alpha + \beta\varepsilon_l} + 1)$；经典极限下后两者都趋于前者。**

三种分布的表达式为：Boltzmann分布 $a_l = \omega_l e^{-\alpha - \beta\varepsilon_l}$，Bose分布 $a_l = \frac{\omega_l}{e^{\alpha + \beta\varepsilon_l} - 1}$，Fermi分布 $a_l = \frac{\omega_l}{e^{\alpha + \beta\varepsilon_l} + 1}$。它们之间的关系：玻尔兹曼分布适用于定域粒子或经典极限情形；玻色分布适用于单态占据数不限的全同玻色子，费米分布适用于单态至多一个粒子的全同费米子；在经典极限条件 $e^\alpha \gg 1$ 下，玻色分布、费米分布都过渡到玻尔兹曼分布。

### 第52题

#### 题目

（无名套卷二简答5，8分）什么是系综？写出几种系综的分布以及它们之间的关系。

#### 答案与解析

**正确答案：系综是大量结构相同、宏观条件相同的独立系统集合；微正则分布 $\rho_s = 1/\Omega$，正则分布 $\rho_s = e^{-\beta E_s}/Z$，巨正则分布 $\rho_{N,s} = e^{-(\alpha N + \beta E_{N,s})}/\Xi$；三者在热力学极限下等价。**

系综（统计系综）是为计算宏观量而引入的大量假想系统的集合，每个系统与所研究系统结构完全相同、处于相同的宏观条件。三种常用系综的分布为：微正则系综（孤立系）$\rho_s = 1/\Omega$，正则系综（$T,V,N$ 一定）$\rho_s = \frac{1}{Z}e^{-\beta E_s}$，巨正则系综（$T,V,\mu$ 一定）$\rho_{N,s} = \frac{1}{\Xi}e^{-(\alpha N + \beta E_{N,s})}$。它们之间的关系：正则系综可看作微正则系综的子系统，巨正则系综是正则系综粒子数可变的推广；三者通过配分函数分别联系 $S$、$F$、$J$，在热力学极限下给出的宏观热力学量相同。

### 第53题

#### 题目

（无名套卷二计算1，10分）已知7mol某物质的定压膨胀系数和定容压力系数分别为 $\alpha = \frac{R}{pV}$、$\beta = \frac{R}{p(V + a)}$，其中 $R$ 和 $a$ 为常数，求该物质的物态方程。

#### 答案与解析

**正确答案：物态方程为 $p(V + a) = RT + C$（$C$ 为积分常数，常取为零，即 $p(V + a) = RT$；$R$ 为该7mol系统的气体常量）。**

由 $\beta = \frac{1}{p}\left(\frac{\partial p}{\partial T}\right)_V = \frac{R}{p(V + a)}$ 得 $\left(\frac{\partial p}{\partial T}\right)_V = \frac{R}{V + a}$，积分得 $p = \frac{RT}{V + a} + g(V)$。由 $\alpha$ 得 $\left(\frac{\partial V}{\partial T}\right)_p = V\alpha = \frac{R}{p}$；对 $p(V + a) = RT + g(V)(V + a)$ 隐函数求导并对比得 $g(V) = C/(V + a)$，故 $p = \frac{RT + C}{V + a}$，即 $p(V + a) = RT + C$。取积分常数 $C = 0$ 得 $p(V + a) = RT$，$a \to 0$ 时回到理想气体物态方程；$R$ 是该7mol系统的总气体常量。

### 第54题

#### 题目

（无名套卷二计算2，12分）证明正则系综的能量涨落：$\overline{(E - \bar{E})^2} = kT^2\frac{\partial\bar{E}}{\partial T} = kT^2C_V$。

#### 答案与解析

**正确答案：由配分函数 $Z = \sum_s e^{-\beta E_s}$ 求导，$\overline{E^2} - \bar{E}^2 = \dfrac{\partial^2\ln Z}{\partial\beta^2} = -\dfrac{\partial\bar{E}}{\partial\beta} = kT^2\dfrac{\partial\bar{E}}{\partial T} = kT^2C_V$。**

正则配分函数 $Z = \sum_s e^{-\beta E_s}$。平均能量 $\bar{E} = \frac{1}{Z}\sum_s E_s e^{-\beta E_s} = -\frac{\partial\ln Z}{\partial\beta}$。能量平方平均 $\overline{E^2} = \frac{1}{Z}\sum_s E_s^2 e^{-\beta E_s} = \frac{1}{Z}\frac{\partial^2Z}{\partial\beta^2}$。相减得 $\overline{E^2} - \bar{E}^2 = \frac{1}{Z}\frac{\partial^2Z}{\partial\beta^2} - \left(\frac{1}{Z}\frac{\partial Z}{\partial\beta}\right)^2 = \frac{\partial^2\ln Z}{\partial\beta^2} = -\frac{\partial\bar{E}}{\partial\beta}$。由 $\beta = 1/kT$，$-\frac{\partial}{\partial\beta} = kT^2\frac{\partial}{\partial T}$，故 $\overline{(E - \bar{E})^2} = kT^2\frac{\partial\bar{E}}{\partial T} = kT^2C_V$，即正则系综的能量涨落由热容决定，相对涨落 $\sim 1/\sqrt{N}$。

### 第55题

#### 题目

（无名套卷二计算3，12分）(1) 写出开系的吉布斯函数的全微分表达式，并写出相应的 Maxwell（麦克斯韦）关系表达式；(2) 证明：$\mu = \left(\frac{\partial U}{\partial n}\right)_{T,p} + p\left(\frac{\partial\mu}{\partial p}\right)_{T,n} + T\left(\frac{\partial\mu}{\partial T}\right)_{p,n}$（原卷印错多处，据本课程第三章PPT同类例题还原补正）。

#### 答案与解析

**正确答案：(1) 开系吉布斯函数全微分 $dG = -SdT + Vdp + \mu dn$；麦克斯韦关系 $\left(\frac{\partial S}{\partial p}\right)_{T,n} = -\left(\frac{\partial V}{\partial T}\right)_{p,n}$、$\left(\frac{\partial S}{\partial n}\right)_{T,p} = -\left(\frac{\partial\mu}{\partial T}\right)_{p,n}$、$\left(\frac{\partial V}{\partial n}\right)_{T,p} = \left(\frac{\partial\mu}{\partial p}\right)_{T,n}$；(2) 由 $G = n\mu(T,p)$ 及 $U = G - T\left(\frac{\partial G}{\partial T}\right)_{p,n} - p\left(\frac{\partial G}{\partial p}\right)_{T,n}$，除以 $n$ 即得。**

开系内能 $dU = TdS - PdV + \mu dn$，吉布斯函数 $G = U - TS + PV$，求微分得 $dG = dU - TdS - SdT + PdV + VdP = -SdT + Vdp + \mu dn$，这就是开系吉布斯函数的全微分表达式。读出 $(\partial G/\partial T)_{p,n} = -S$、$(\partial G/\partial p)_{T,n} = V$、$(\partial G/\partial n)_{T,p} = \mu$，由二阶混合偏导数与求导次序无关得三个麦克斯韦关系：$\frac{\partial^2G}{\partial p\partial T} = \frac{\partial^2G}{\partial T\partial p}$ 给出 $\left(\frac{\partial S}{\partial p}\right)_{T,n} = -\left(\frac{\partial V}{\partial T}\right)_{p,n}$，$\frac{\partial^2G}{\partial n\partial T} = \frac{\partial^2G}{\partial T\partial n}$ 给出 $\left(\frac{\partial S}{\partial n}\right)_{T,p} = -\left(\frac{\partial\mu}{\partial T}\right)_{p,n}$，$\frac{\partial^2G}{\partial n\partial p} = \frac{\partial^2G}{\partial p\partial n}$ 给出 $\left(\frac{\partial V}{\partial n}\right)_{T,p} = \left(\frac{\partial\mu}{\partial p}\right)_{T,n}$。(2) 吉布斯函数是 $n$ 的一次齐函数，$G(T,p,n) = n\mu(T,p)$。$U = G + TS - pV = G - T\left(\frac{\partial G}{\partial T}\right)_{p,n} - p\left(\frac{\partial G}{\partial p}\right)_{T,n}$，其中 $\left(\frac{\partial G}{\partial T}\right)_{p,n} = n\left(\frac{\partial\mu}{\partial T}\right)_p$、$\left(\frac{\partial G}{\partial p}\right)_{T,n} = n\left(\frac{\partial\mu}{\partial p}\right)_T$，故 $U = n\mu - nT\left(\frac{\partial\mu}{\partial T}\right)_p - np\left(\frac{\partial\mu}{\partial p}\right)_T$。$U$ 是一次齐函数，$\left(\frac{\partial U}{\partial n}\right)_{T,p} = U/n$，两边除以 $n$ 移项即得 $\mu = \left(\frac{\partial U}{\partial n}\right)_{T,p} + p\left(\frac{\partial\mu}{\partial p}\right)_{T,n} + T\left(\frac{\partial\mu}{\partial T}\right)_{p,n}$，证毕。

### 第56题

#### 题目

（无名套卷二计算4，15分）假设自由电子在二维平面上运动，面密度为 $n$，试求 $0K$ 时二维电子气体的费米能量、内能和简并压。

#### 答案与解析

**正确答案：费米能量 $\varepsilon_F = \dfrac{nh^2}{4\pi m}$；内能 $U_0 = \dfrac{1}{2}N\varepsilon_F$（$N = nA$ 为总电子数，$A$ 为面积）；简并压 $p_0 = \dfrac{n\varepsilon_F}{2} = \dfrac{n^2h^2}{8\pi m}$。**

二维自由电子计自旋简并 $g = 2$，$\varepsilon \sim \varepsilon + d\varepsilon$ 内量子态数为 $\frac{4\pi Am}{h^2}d\varepsilon$，态密度为常量。$0K$ 时 $N = \frac{4\pi Am}{h^2}\varepsilon_F$，面密度 $n = N/A$，解得费米能量 $\varepsilon_F = \frac{nh^2}{4\pi m}$。内能 $U_0 = \frac{4\pi Am}{h^2}\int_0^{\varepsilon_F}\varepsilon\,d\varepsilon = \frac{2\pi Am}{h^2}\varepsilon_F^2 = \frac{1}{2}N\varepsilon_F$。二维简并压 $p_0 = -\left(\frac{\partial U_0}{\partial A}\right)_N$，$U_0 = \frac{N^2h^2}{8\pi mA}$，故 $p_0 = \frac{N^2h^2}{8\pi mA^2} = \frac{n\varepsilon_F}{2} = \frac{n^2h^2}{8\pi m}$。

### 第57题

#### 题目

（无名套卷二计算5，15分）$N$ 个质量为 $m$ 的单原子理想气体气柱处于重力场，用 Boltzmann（玻尔兹曼）统计方法计算此气体气柱的内能、定容热容和熵。

#### 答案与解析

**正确答案：设气柱底面积为 $A$、高度为 $H$（原卷未给，按标准气柱模型），记 $y = mgH/kT$、$\lambda = h/\sqrt{2\pi mkT}$；内能 $U = \dfrac{5}{2}NkT - \dfrac{NmgH}{e^{y} - 1}$；定容热容 $C_V = Nk\left[\dfrac{5}{2} - \dfrac{y^2 e^{y}}{(e^{y} - 1)^2}\right]$；熵 $S = Nk\left\{\ln\dfrac{A(kT/mg)(1 - e^{-y})}{N\lambda^3} + \dfrac{7}{2} - \dfrac{y}{e^{y} - 1}\right\}$。**

单分子能量 $\varepsilon = p^2/2m + mgz$，按玻尔兹曼统计单分子配分函数 $Z_1 = \frac{A}{\lambda^3}\cdot\frac{kT}{mg}(1 - e^{-\beta mgH})$，系统 $Z = Z_1^N/N!$。内能 $U = -\partial\ln Z/\partial\beta = \frac{5}{2}NkT - \frac{NmgH}{e^{mgH/kT} - 1}$。定容热容 $C_V = (\partial U/\partial T)_{A,H} = Nk\left[\frac{5}{2} - \frac{y^2 e^{y}}{(e^{y} - 1)^2}\right]$，高气柱趋于 $\frac{5}{2}Nk$、矮气柱趋于 $\frac{3}{2}Nk$。熵 $S = (U + kT\ln Z)/T = Nk\left\{\ln\frac{A(kT/mg)(1 - e^{-y})}{N\lambda^3} + \frac{7}{2} - \frac{y}{e^{y} - 1}\right\}$。

## 题组七：热力学与统计物理B卷2015年1月12日（共10题）

### 第58题

#### 题目

（2015B简述1，8分）写出多元系的复相平衡条件，什么是一级相变？什么是二级相变？

#### 答案与解析

**正确答案：多元系复相平衡条件是各相 $T$、$p$ 及各组元 $\mu_i$ 分别相等；一级相变是化学势连续、一阶偏导数突变的相变，二级相变是化学势及一阶偏导数连续、二阶偏导数突变的相变。**

多元系的复相平衡条件为：热平衡 $T^\alpha = T^\beta = \cdots$（各相温度相等），力学平衡 $p^\alpha = p^\beta = \cdots$（各相压强相等），相变平衡 $\mu_i^\alpha = \mu_i^\beta = \cdots$（$i = 1,\cdots,K$，每组元在各相中的化学势相等）。一级相变：在相变点两相化学势连续，但熵和体积（一阶偏导数）突变，有相变潜热和体积突变。二级相变：在相变点化学势及一阶偏导数都连续，只有二阶偏导数突变，无潜热和体积突变，但热容、体胀系数、压缩系数突变。

### 第59题

#### 题目

（2015B简述2，8分）简述热力学四个定律的基本内容及其物理意义。

#### 答案与解析

**正确答案：第零定律定义温度（热平衡的传递性），第一定律是能量守恒，第二定律是过程方向性，第三定律是绝对零度性质。**

热力学第零定律：如果两个物体分别与第三个物体达到热平衡，则它们彼此也处于热平衡；物理意义是温度的定义基础，互为热平衡的物体具有相同的温度。第一定律：能量守恒，$dU = đQ + đW$，物理意义是第一类永动机不可能制成。第二定律：与热现象有关的实际过程有自发方向、不可逆（克劳修斯表述和开尔文表述），$dS \ge đQ/T$，物理意义是第二类永动机不可能制成，引入了熵和绝对温度。第三定律：$\lim_{T\to 0}(\Delta S)_T = 0$，物理意义是绝对零度不能达到，低温热容趋于零。

### 第60题

#### 题目

（2015B简述3，8分）请写出能量均分定理的基本内容，并利用能量均分定理计算单原子分子理想气体的内能与热容量（不考虑原子内电子运动）。

#### 答案与解析

**正确答案：能量均分定理指经典平衡系统能量中每独立平方项平均值为 $kT/2$；单原子理想气体内能 $U = 3NkT/2$，定容热容 $C_V = 3Nk/2$。**

能量均分定理的基本内容：处在温度 $T$ 平衡态的经典系统，粒子能量表达式中每一个独立平方项的平均值等于 $kT/2$。单原子分子能量只有三个动能项 $\frac{p_x^2 + p_y^2 + p_z^2}{2m}$（不考虑原子内电子运动），每分子平均能量 $3kT/2$，$N$ 个分子总内能 $U = \frac{3}{2}NkT$。定容热容量 $C_V = \left(\frac{\partial U}{\partial T}\right)_V = \frac{3}{2}Nk$（$n$ 摩尔即 $\frac{3}{2}nR$），与实验符合；原子内电子因激发能远大于 $kT$ 而冻结在基态，对热容无贡献。

### 第61题

#### 题目

（2015B简述4，8分）简要说明在趋近于绝对零度的条件下，$Fermi$ 系统和 $Bose$ 系统的粒子数分布，能量，动量，熵各有什么特点？

#### 答案与解析

**正确答案：$T \to 0$ 时，Fermi系统粒子填满费米球，有零点内能、费米动量分布、熵为零；Bose系统粒子全部凝聚到零能级，能量、动量、熵均为零。**

Fermi系统：粒子数分布从低能级起逐个填满到费米能 $\varepsilon_F$，占据数在费米面处从1突变为0；能量特点是有巨大的零点内能 $U_0 = \frac{3}{5}N\varepsilon_F$；动量特点是粒子填满 $0 \sim p_F$ 的费米球；熵为零（基态唯一）。Bose系统：粒子数分布是全部粒子凝聚到 $\varepsilon = 0$ 的最低能级；能量为零；动量为零（都处在零动量态）；熵为零。两者熵都趋于零（满足第三定律），区别在于费米系统有零点能和费米面而玻色系统完全凝聚。

### 第62题

#### 题目

（2015B简述5，8分）什么是系综？请写出微正则、正则、巨正则系综的基本定义和分布。

#### 答案与解析

**正确答案：系综是大量结构相同、宏观条件相同的独立系统集合；微正则系综是孤立系集合，$\rho_s = 1/\Omega$；正则系综是 $T,V,N$ 一定的系统集合，$\rho_s = e^{-\beta E_s}/Z$；巨正则系综是 $T,V,\mu$ 一定的系统集合，$\rho_{N,s} = e^{-(\alpha N + \beta E_{N,s})}/\Xi$。**

系综是为计算宏观量而引入的大量假想系统的集合，每个系统与所研究系统结构完全相同、处于相同的宏观条件。微正则系综：孤立系（$E,V,N$ 一定）的集合，基本假设是等概率原理，分布为 $\rho_s = 1/\Omega$。正则系综：与大热源接触、温度体积粒子数一定（$T,V,N$ 一定）的系统集合，分布为 $\rho_s = \frac{1}{Z}e^{-\beta E_s}$。巨正则系综：与大热源和大粒子源接触（$T,V,\mu$ 一定）的系统集合，分布为 $\rho_{N,s} = \frac{1}{\Xi}e^{-(\alpha N + \beta E_{N,s})}$。三者分别通过 $\Omega$、$Z$、$\Xi$ 联系热力学函数 $S$、$F$、$J$。

### 第63题

#### 题目

（2015B计算1，10分）选取 $(T,V)$ 为状态参量，利用麦克斯韦关系：(1) 试导出能态方程 $\left(\frac{\partial U}{\partial V}\right)_T = T\left(\frac{\partial p}{\partial T}\right)_V - p$；(2) 若已知系统的定容热容量 $C_V = \alpha VT^3$ 和压强 $p = \beta T^4$，其中 $\alpha,\beta$ 为常数，试求该系统的内能和吉布斯函数。

#### 答案与解析

**正确答案：(1) 由 $dU = TdS - PdV$ 及 $\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial p}{\partial T}\right)_V$ 即得；(2) 内能 $U = \left(\dfrac{\alpha}{4} + 3\beta\right)VT^4$（取 $U_0 = 0$），吉布斯函数 $G = -\dfrac{\alpha}{12}VT^4$（取积分常数为零）。**

(1) 由 $dU = TdS - PdV$，$\left(\frac{\partial U}{\partial V}\right)_T = T\left(\frac{\partial S}{\partial V}\right)_T - P$，把麦克斯韦关系 $\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial P}{\partial T}\right)_V$ 代入即得能态方程 $\left(\frac{\partial U}{\partial V}\right)_T = T\left(\frac{\partial P}{\partial T}\right)_V - P$。(2) 由能态方程 $\left(\frac{\partial U}{\partial V}\right)_T = T\cdot 4\beta T^3 - \beta T^4 = 3\beta T^4$，又 $\left(\frac{\partial U}{\partial T}\right)_V = C_V = \alpha VT^3$，积分得 $U = \frac{\alpha}{4}VT^4 + 3\beta VT^4 + U_0$。熵 $dS = \frac{C_V}{T}dT + \left(\frac{\partial p}{\partial T}\right)_V dV = \alpha VT^2dT + 4\beta T^3dV$，积分得 $S = \left(\frac{\alpha}{3} + 4\beta\right)VT^3$（取 $S_0 = 0$）。自由能 $F = U - TS = -\left(\frac{\alpha}{12} + \beta\right)VT^4$，吉布斯函数 $G = F + pV = -\frac{\alpha}{12}VT^4$。注：严格说该组 $C_V$、$p$ 须满足相容条件 $\alpha = 12\beta$，题目未作此限定，此处是按常规直接积分的形式解。

### 第64题

#### 题目

（2015B计算2，10分）$N$ 个近独粒子组成的温度为 $T$ 的热力学系统，服从玻尔兹曼统计，每个粒子可以占据三个非简并能级 $-\varepsilon,0,\varepsilon$ 中的任意一个，试求：(1) $T = 0K$ 时系统的熵；(2) 系统的最大熵；(3) 系统的配分函数；(4) 系统的平均能量；(5) 如果 $C(T)$ 是系统的热容，求 $\int_0^{\infty}\frac{C(T)}{T}dT = ?$。

#### 答案与解析

**正确答案：(1) $S(0) = 0$；(2) $S_{\max} = Nk\ln 3$；(3) $Z = [1 + 2\cosh(\beta\varepsilon)]^N$；(4) $\bar{U} = -\dfrac{2N\varepsilon\sinh(\beta\varepsilon)}{1 + 2\cosh(\beta\varepsilon)}$；(5) 积分等于 $Nk\ln 3$。**

单粒子配分函数 $Z_1 = e^{\beta\varepsilon} + 1 + e^{-\beta\varepsilon} = 1 + 2\cosh(\beta\varepsilon)$，系统配分函数 $Z = Z_1^N$。(1) $T = 0$ 时粒子全部处在最低能级 $-\varepsilon$，微观态唯一，$S(0) = 0$。(2) $T \to \infty$ 时三能级等概率占据，微观状态数 $3^N$，最大熵 $S_{\max} = Nk\ln 3$。(4) 平均能量 $\bar{U} = -N\frac{\partial\ln Z_1}{\partial\beta} = N\frac{-\varepsilon e^{\beta\varepsilon} + \varepsilon e^{-\beta\varepsilon}}{Z_1} = -\frac{2N\varepsilon\sinh(\beta\varepsilon)}{1 + 2\cosh(\beta\varepsilon)}$。(5) $\int_0^{\infty}\frac{C(T)}{T}dT = \int_0^{\infty}dS = S(\infty) - S(0) = Nk\ln 3 - 0 = Nk\ln 3$。

### 第65题

#### 题目

（2015B计算3，10分）已知 $(T,p)$ 为自由变量的系统，其等温压缩系数为 $\kappa_T$，体胀系数 $\alpha$：(1) 写出求该体系物态方程的公式；(2) 若 $\alpha = \frac{1}{T}$，$\kappa_T = \frac{1}{p}$，求出物态方程的具体表达式。

#### 答案与解析

**正确答案：(1) 物态方程公式 $dV = V\alpha\,dT - V\kappa_T\,dp$，即 $V = V_0\exp\left(\int\alpha\,dT - \int\kappa_T\,dp\right)$；(2) $pV = CT$（$C$ 为常量，1mol时 $C = R$）。**

(1) 由定义 $\alpha = \frac{1}{V}\left(\frac{\partial V}{\partial T}\right)_p$，$\kappa_T = -\frac{1}{V}\left(\frac{\partial V}{\partial p}\right)_T$，得 $\left(\frac{\partial V}{\partial T}\right)_p = V\alpha$，$\left(\frac{\partial V}{\partial p}\right)_T = -V\kappa_T$，故求物态方程的公式为 $dV = V\alpha\,dT - V\kappa_T\,dp$，即 $\frac{dV}{V} = \alpha\,dT - \kappa_T\,dp$，积分得 $V = V_0\exp\left(\int\alpha\,dT - \int\kappa_T\,dp\right)$。(2) $\alpha = 1/T$、$\kappa_T = 1/p$ 时，$\frac{dV}{V} = \frac{dT}{T} - \frac{dp}{p} = d\ln T - d\ln p$，积分得 $\ln V = \ln T - \ln p + C_0$，即 $\frac{pV}{T} = C$，物态方程为 $pV = CT$（理想气体形式）。

### 第66题

#### 题目

（2015B计算4，15分）在极端相对论的条件下，$N$ 个粒子自由电子气体在三维体积 $V$ 内运动，其能量和动量满足关系 $\varepsilon = cp$：(1) 求在单位体积内，$\varepsilon$ 到 $\varepsilon + d\varepsilon$ 能量范围内的量子态数；(2) 求温度在 $0K$ 时，此三维电子气体的费米能，内能，简并压。

#### 答案与解析

**正确答案：计自旋 $g = 2$；(1) 单位体积内 $\varepsilon \sim \varepsilon + d\varepsilon$ 的量子态数 $\dfrac{8\pi}{h^3c^3}\varepsilon^2 d\varepsilon$；(2) $0K$ 时费米能 $\varepsilon_F = \left(\dfrac{3Nh^3c^3}{8\pi V}\right)^{1/3}$，内能 $U_0 = \dfrac{3}{4}N\varepsilon_F$，简并压 $p_0 = \dfrac{N\varepsilon_F}{4V}$。**

(1) 单位体积、动量球壳的量子态数（含自旋 $g = 2$）为 $\frac{8\pi p^2dp}{h^3}$。$\varepsilon = cp$，$p = \varepsilon/c$，$dp = d\varepsilon/c$，代入得单位体积内 $\varepsilon \sim \varepsilon + d\varepsilon$ 的量子态数 $\frac{8\pi}{h^3c^3}\varepsilon^2d\varepsilon$。(2) $0K$ 时 $N = \frac{8\pi V}{h^3c^3}\int_0^{\varepsilon_F}\varepsilon^2d\varepsilon = \frac{8\pi V}{3h^3c^3}\varepsilon_F^3$，解得费米能 $\varepsilon_F = \left(\frac{3Nh^3c^3}{8\pi V}\right)^{1/3}$。内能 $U_0 = \frac{8\pi V}{h^3c^3}\int_0^{\varepsilon_F}\varepsilon^3d\varepsilon = \frac{3}{4}N\varepsilon_F$。简并压 $p_0 = -\left(\frac{\partial U_0}{\partial V}\right)_N = \frac{U_0}{3V} = \frac{N\varepsilon_F}{4V}$。

### 第67题

#### 题目

（2015B计算5，15分）温度为 $T$ 的 $N$ 粒子单原子理想气体，经历了体积从 $V_A$ 到 $V_B$ 的绝热自由膨胀的不可逆过程：(1) 利用热力学基本方程，计算系统变化前后熵的增量；(2) 计算体系的正则配分函数 $Z$；(3) 利用正则系综原理计算体系体积变化前后的熵以及熵的增量。

#### 答案与解析

**正确答案：(1) 熵增量 $\Delta S = Nk\ln(V_B/V_A)$；(2) 正则配分函数 $Z = \dfrac{1}{N!}\left(\dfrac{V}{\lambda^3}\right)^N$；(3) $S(V) = Nk\ln\dfrac{V}{N\lambda^3} + \dfrac{5}{2}Nk$，熵增量 $\Delta S = Nk\ln(V_B/V_A)$，与(1)一致。**

(1) 绝热自由膨胀 $Q = 0$、$W = 0$，故 $\Delta U = 0$，理想气体温度不变。由热力学基本方程 $dS = (dU + PdV)/T$，等温 $dU = 0$，$dS = PdV/T = Nk\,dV/V$，积分得熵增量 $\Delta S = Nk\ln(V_B/V_A)$。(2) 单粒子配分函数 $Z_1 = V/\lambda^3$（$\lambda = h/\sqrt{2\pi mkT}$），$N$ 全同粒子 $Z = Z_1^N/N! = \frac{1}{N!}\left(\frac{V}{\lambda^3}\right)^N$。(3) 自由能 $F = -kT\ln Z$，熵 $S = (U - F)/T = Nk\ln\frac{V}{N\lambda^3} + \frac{5}{2}Nk$，故 $S_A = Nk\ln\frac{V_A}{N\lambda^3} + \frac{5}{2}Nk$、$S_B = Nk\ln\frac{V_B}{N\lambda^3} + \frac{5}{2}Nk$，熵增量 $\Delta S = S_B - S_A = Nk\ln(V_B/V_A)$，与热力学方法结果一致，体现了系综理论与热力学的等价。
