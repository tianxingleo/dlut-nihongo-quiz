# exercises-ppt

> 来源：`复习资料全/真题和例题/热统习题.pdf`（共63页，63题；各章PPT例题与作业题截图；卷面无答案）

## 题组一：第一章PPT例题（共8题）

### 第1题

#### 题目

（第一章PPT例题1）计算范德瓦尔斯气体的体胀系数和等温压缩系数：$\left(p + \frac{a}{V_m^2}\right)(V_m - b) = RT$。

#### 答案与解析

**正确答案：记 $D = p - \dfrac{a}{V_m^2} + \dfrac{2ab}{V_m^3}$；体胀系数 $\alpha = \dfrac{R}{V_m D}$，等温压缩系数 $\kappa_T = \dfrac{V_m - b}{V_m D}$。**

记 $F = \left(p + \frac{a}{V_m^2}\right)(V_m - b) - RT = 0$。$\frac{\partial F}{\partial T} = -R$，$\frac{\partial F}{\partial V_m} = -\frac{2a}{V_m^3}(V_m - b) + \left(p + \frac{a}{V_m^2}\right) = p - \frac{a}{V_m^2} + \frac{2ab}{V_m^3} \equiv D$，$\frac{\partial F}{\partial p} = V_m - b$。由隐函数求导，$\left(\frac{\partial V_m}{\partial T}\right)_p = -\frac{\partial F/\partial T}{\partial F/\partial V_m} = \frac{R}{D}$，故 $\alpha = \frac{1}{V_m}\left(\frac{\partial V_m}{\partial T}\right)_p = \frac{R}{V_m D}$；$\left(\frac{\partial V_m}{\partial p}\right)_T = -\frac{\partial F/\partial p}{\partial F/\partial V_m} = -\frac{V_m - b}{D}$，故 $\kappa_T = -\frac{1}{V_m}\left(\frac{\partial V_m}{\partial p}\right)_T = \frac{V_m - b}{V_m D}$。$a,b \to 0$ 时 $D \to p$，回到理想气体 $\alpha = 1/T$、$\kappa_T = 1/p$。

### 第2题

#### 题目

（第一章PPT例题2）计算系统的状态方程，体胀系数和压强系数如下：$\alpha = \frac{R}{pV}$，$\beta = \frac{R}{p(V + ap)}$，等温压缩系数 $\kappa_T = \frac{\alpha}{\beta p} = \frac{V + ap}{pV}$。

#### 答案与解析

**正确答案：物态方程 $pV = RT - \dfrac{a}{2}p^2 + C$（$C$ 为积分常数，常取为零）。**

由定义 $\left(\frac{\partial V}{\partial T}\right)_p = V\alpha = \frac{R}{p}$，$\left(\frac{\partial V}{\partial p}\right)_T = -V\kappa_T = -\frac{V + ap}{p}$。检验恰当性：$\frac{\partial}{\partial p}\left(\frac{R}{p}\right) = -\frac{R}{p^2}$，$\frac{\partial}{\partial T}\left(-\frac{V + ap}{p}\right) = -\frac{1}{p}\left(\frac{\partial V}{\partial T}\right)_p = -\frac{R}{p^2}$，两者相等。写出 $dV = \frac{R}{p}dT - \frac{V + ap}{p}dp$，两边乘 $p$ 得 $pdV + Vdp = RdT - ap\,dp$，即 $d(pV) = RdT - ap\,dp$，积分得 $pV = RT - \frac{a}{2}p^2 + C$。$a \to 0$、$C \to 0$ 时回到理想气体。

### 第3题

#### 题目

（第一章PPT例题3）给定体胀系数和等温压缩系数，计算系统的状态方程：$\alpha = \frac{2bT}{V}$，$\kappa_T = \frac{a}{V}$。

#### 答案与解析

**正确答案：物态方程 $V + ap - bT^2 = C$（$C$ 为积分常数）。**

由定义 $\left(\frac{\partial V}{\partial T}\right)_p = V\alpha = 2bT$，$\left(\frac{\partial V}{\partial p}\right)_T = -V\kappa_T = -a$。检验恰当性：$\frac{\partial}{\partial p}(2bT) = 0 = \frac{\partial}{\partial T}(-a)$。写出 $dV = 2bT\,dT - a\,dp$，积分得 $V = bT^2 - ap + C$，即 $V + ap - bT^2 = C$。

### 第4题

#### 题目

（第一章PPT例题4，习题1.2）推导系统的状态方程，其中体积膨胀系数和等温压缩系数分别为 $\alpha = \frac{1}{T}$，$\kappa_T = \frac{1}{p}$。

#### 答案与解析

**正确答案：物态方程 $pV = C$（$C$ 为常量；1mol理想气体 $C = R$）。**

$dV = V\alpha\,dT - V\kappa_T\,dp = V\left(\frac{dT}{T} - \frac{dp}{p}\right)$，即 $\frac{dV}{V} = d\ln T - d\ln p$，积分得 $\ln V = \ln T - \ln p + C_0$，故 $\frac{pV}{T} = C$，物态方程为 $pV = CT$ 的形式（吸收 $T$ 即 $pV = C$ 中的 $C$ 含 $T$？注意：这里 $\alpha = 1/T$、$\kappa_T = 1/p$ 恰是理想气体的系数，积分得 $pV/T = \text{常量}$，即 $pV = CT$；1mol理想气体 $C = R$）。更直接地，$\ln V = \int(\alpha\,dT - \kappa_T\,dp) = \ln T - \ln p + C_0$，得 $pV/T = e^{C_0}$ 为常量。

### 第5题

#### 题目

（第一章PPT例题5）绝热过程方程：①推导以 $p,V$ 为状态参量的过程；②推导以 $p,T$ 为状态参量的过程；③推导以 $T,V$ 为状态参量的过程（理想气体）。

#### 答案与解析

**正确答案：理想气体准静态绝热过程方程为 $pV^\gamma = C$、$p^{1-\gamma}T^\gamma = C$、$TV^{\gamma-1} = C$。**

绝热可逆过程 $dS = 0$。由 $TdS = C_VdT + T\left(\frac{\partial p}{\partial T}\right)_VdV = 0$，理想气体 $\left(\frac{\partial p}{\partial T}\right)_V = nR/V$，得 $C_V\frac{dT}{T} + nR\frac{dV}{V} = 0$，积分得 $TV^{nR/C_V} = C$，而 $nR/C_V = \gamma - 1$，故 $TV^{\gamma-1} = C$（③）。结合 $pV = nRT$ 消去 $T$ 得 $pV^\gamma = C$（①），消去 $V$ 得 $p^{1-\gamma}T^\gamma = C$（②）。

### 第6题

#### 题目

（第一章PPT例题6）例：(1) 理想气体，经过准静态等温过程，体积由 $V_A$ 变成 $V_B$，求过程前后气体的熵变；(2) 如果选择 $V$、$p$ 为自由变量，如何计算熵？

#### 答案与解析

**正确答案：(1) 熵变 $\Delta S = Nk\ln(V_B/V_A)$；(2) $dS = \dfrac{C_V}{T}dT + \left(\frac{\partial p}{\partial T}\right)_V dV$，或以 $(T,p)$ 为变量 $dS = \dfrac{C_p}{T}dT - \left(\frac{\partial V}{\partial T}\right)_p dp$。**

(1) 准静态等温过程 $dS = đQ_{\rm rev}/T = pdV/T = Nk\,dV/V$，积分得 $\Delta S = Nk\ln(V_B/V_A)$（$N$ 为总粒子数；$n$ 摩尔即 $nR\ln(V_B/V_A)$）。(2) 以 $V$、$p$（实为 $T$、$V$ 或 $T$、$p$）为自由变量时，由热力学基本方程得 $dS = \frac{C_V}{T}dT + \left(\frac{\partial p}{\partial T}\right)_V dV$；若选 $(T,p)$ 为变量，则 $dS = \frac{C_p}{T}dT - \left(\frac{\partial V}{\partial T}\right)_p dp$（用了麦氏关系 $(\partial S/\partial p)_T = -(\partial V/\partial T)_p$）。对理想气体 $(\partial p/\partial T)_V = Nk/V$，$dS = C_VdT/T + Nk\,dV/V$。

### 第7题

#### 题目

（第一章PPT例二）将质量相同而温度分别为 $T_1$ 和 $T_2$ 的两杯水在等压下绝热地混合，求熵变。

#### 答案与解析

**正确答案：设每杯水热容为 $C_p$，熵变 $\Delta S = C_p\ln\dfrac{(T_1 + T_2)^2}{4T_1T_2} > 0$。**

等压绝热混合，末温为平均值 $T_f = (T_1 + T_2)/2$。每杯水等压变温的熵变为 $\int C_pdT/T$，两杯共 $\Delta S = C_p\ln(T_f/T_1) + C_p\ln(T_f/T_2) = C_p\ln\frac{(T_1+T_2)^2}{4T_1T_2}$。由算术—几何平均不等式 $(T_1+T_2)^2 \ge 4T_1T_2$，故 $\Delta S \ge 0$，等号仅 $T_1 = T_2$ 时成立，体现绝热混合的不可逆性。

### 第8题

#### 题目

（第一章PPT例三）(1) 理想气体初态温度为 $T$，体积为 $V_A$，经绝热自由膨胀过程体积膨胀为 $V_B$，求气体的熵变；(2) 如果是非自由膨胀的绝热过程？

#### 答案与解析

**正确答案：(1) 熵变 $\Delta S = Nk\ln(V_B/V_A)$；(2) 可逆绝热（非自由膨胀）过程熵变为零。**

(1) 绝热自由膨胀 $Q = 0$、$W = 0$，$\Delta U = 0$，理想气体温度不变。用可逆等温连接相同初末态，$\Delta S = Nk\ln(V_B/V_A) > 0$。(2) 非自由膨胀的绝热过程若为准静态可逆绝热过程，则 $đQ_{\rm rev} = 0$，熵变 $\Delta S = \int đQ_{\rm rev}/T = 0$，即可逆绝热过程是等熵过程；只有自由膨胀这类不可逆绝热过程才有熵增加。

## 题组二：第一章作业题（共9题）

### 第9题

#### 题目

（第一章作业题1-1，原1.1题）试求理想气体的体胀系数 $\alpha$，压强系数 $\beta$ 和等温压缩系数 $\kappa_T$。

#### 答案与解析

**正确答案：理想气体 $\alpha = 1/T$，$\beta = 1/T$，$\kappa_T = 1/p$。**

由定义 $\alpha = \frac{1}{V}\left(\frac{\partial V}{\partial T}\right)_p$，$\beta = \frac{1}{p}\left(\frac{\partial p}{\partial T}\right)_V$，$\kappa_T = -\frac{1}{V}\left(\frac{\partial V}{\partial p}\right)_T$。理想气体 $pV = nRT$：$\left(\frac{\partial V}{\partial T}\right)_p = nR/p = V/T$，故 $\alpha = 1/T$；$\left(\frac{\partial p}{\partial T}\right)_V = nR/V = p/T$，故 $\beta = 1/T$；$\left(\frac{\partial V}{\partial p}\right)_T = -nRT/p^2 = -V/p$，故 $\kappa_T = 1/p$。

### 第10题

#### 题目

（第一章作业题1-2，原1.2题）试证明任何一种具有两个独立参量 $T,p$ 的物质，其物态方程可由实验测得的体胀系数 $\alpha$ 及等温压缩系数 $\kappa_T$，根据下述积分求得：$\ln V = \int(\alpha\,dT - \kappa_T\,dp)$。如果 $\alpha = \frac{1}{T}$，$\kappa_T = \frac{1}{p}$，试求物态方程。

#### 答案与解析

**正确答案：$dV = V\alpha\,dT - V\kappa_T\,dp$ 即得积分式；$\alpha = 1/T$、$\kappa_T = 1/p$ 时物态方程 $pV/T = \text{常量}$（1mol理想气体即 $pV = RT$）。**

由定义 $\left(\frac{\partial V}{\partial T}\right)_p = V\alpha$，$\left(\frac{\partial V}{\partial p}\right)_T = -V\kappa_T$，故 $dV = V\alpha\,dT - V\kappa_T\,dp$，即 $\frac{dV}{V} = \alpha\,dT - \kappa_T\,dp$，积分得 $\ln V = \int(\alpha\,dT - \kappa_T\,dp)$。当 $\alpha = 1/T$、$\kappa_T = 1/p$ 时，$\ln V = \ln T - \ln p + C_0$，即 $pV/T = \text{常量}$。

### 第11题

#### 题目

（第一章作业题1-9，原1.8题）满足 $pV^n = C$（常量）的过程称为多方过程，其中常数 $n$ 称为多方指数。试证明：理想气体在多方过程中的热容 $C_n$ 为 $C_n = \frac{n-\gamma}{n-1}C_V$。

#### 答案与解析

**正确答案：由 $đQ = C_VdT + pdV = C_ndT$ 及多方关系 $(n-1)dV/V = -dT/T$，得 $C_n = C_V + \dfrac{n_{\rm mol}R}{1-n} = \dfrac{n-\gamma}{n-1}C_V$。**

多方过程中 $đQ = C_VdT + pdV = C_ndT$，故 $(C_n - C_V)dT = pdV$。$pV^n = C$ 取对数微分得 $dp/p + n\,dV/V = 0$；理想气体 $dp/p + dV/V = dT/T$，两式相减得 $(n-1)dV/V = -dT/T$，即 $pdV = pV\frac{dT}{(1-n)T} = \frac{n_{\rm mol}R}{1-n}dT$。于是 $C_n = C_V + \frac{n_{\rm mol}R}{1-n} = C_V + \frac{C_p - C_V}{1-n} = \frac{C_p - nC_V}{1-n} = \frac{nC_V - C_p}{n-1} = \frac{n-\gamma}{n-1}C_V$，其中 $\gamma = C_p/C_V$。$n = 0$ 得等压 $C_p$，$n = 1$ 得等温无穷大，$n = \gamma$ 得绝热零，$n \to \infty$ 得等容 $C_V$。

### 第12题

#### 题目

（第一章作业题1-10，原1.9题）试证明，理想气体在某一过程中的热容 $C_n$ 如果是常量，该过程一定是多方过程，多方指数 $n = \frac{C_n - C_p}{C_n - C_V}$。假设气体的定压热容和定容热容是常量。

#### 答案与解析

**正确答案：由 $(C_n - C_V)dT = pdV$ 及理想气体关系得 $\frac{dp}{p} + n\frac{dV}{V} = 0$，积分得 $pV^n = C$，$n = \dfrac{C_n - C_p}{C_n - C_V}$。**

热容为常量 $C_n$ 的过程中 $đQ = C_ndT = C_VdT + pdV$，故 $(C_n - C_V)dT = pdV$。理想气体 $pV = n_{\rm mol}RT$，$pdV + Vdp = n_{\rm mol}RdT = (C_p - C_V)dT$，代入得 $(C_n - C_V)dT = (C_p - C_V)dT - Vdp$，即 $Vdp + (C_n - C_p)dT = 0$，亦即 $\frac{dp}{p} + \frac{C_n - C_p}{C_n - C_V}\frac{dV}{V} = 0$（用了 $pdV = (C_n-C_V)dT$）。记 $n = \frac{C_n - C_p}{C_n - C_V}$，积分得 $\ln p + n\ln V = \text{常量}$，即 $pV^n = C$，该过程一定是多方过程。

### 第13题

#### 题目

（第一章作业题1-13，原1.12题）假设理想气体的 $C_p$ 和 $C_V$ 之比 $\gamma$ 是温度的函数。试求在准静态绝热过程中 $T$ 和 $V$ 的关系。该关系式中要用到一个函数 $F(T)$，其表达式为 $\ln F(T) = \int\frac{dT}{(\gamma-1)T}$。

#### 答案与解析

**正确答案：准静态绝热过程 $T,V$ 关系为 $V\cdot F(T) = C$（常量），$\ln F(T) = \int\dfrac{dT}{(\gamma-1)T}$。**

绝热可逆 $dS = 0$。由 $TdS = C_VdT + T\left(\frac{\partial p}{\partial T}\right)_VdV = 0$，理想气体 $\left(\frac{\partial p}{\partial T}\right)_V = nR/V$，得 $C_V\frac{dT}{T} + nR\frac{dV}{V} = 0$。$C_V = nR/(\gamma - 1)$，故 $\frac{dT}{(\gamma-1)T} + \frac{dV}{V} = 0$，积分得 $\ln V + \int\frac{dT}{(\gamma-1)T} = \text{常量}$，即 $V\cdot F(T) = C$，其中 $\ln F(T) = \int\frac{dT}{(\gamma-1)T}$。$\gamma$ 为常量时 $F(T) = T^{1/(\gamma-1)}$，回到 $TV^{\gamma-1} = C$。

### 第14题

#### 题目

（第一章作业题1-14，原1.13题）利用上题的结果证明，当 $\gamma$ 是温度的函数时，理想气体卡诺循环的效率仍为 $\eta = 1 - \frac{T_2}{T_1}$。

#### 答案与解析

**正确答案：可逆循环 $\oint đQ_{\rm rev}/T = 0$，绝热段无热量交换，等温段 $Q_1/T_1 = Q_2/T_2$，故 $\eta = 1 - T_2/T_1$，与 $\gamma(T)$ 无关。**

卡诺循环由两个等温过程和两个绝热过程组成。绝热段 $đQ = 0$；高温等温段吸热 $Q_1$（温度 $T_1$），低温等温段放热 $Q_2$（温度 $T_2$）。可逆循环 $\oint\frac{đQ_{\rm rev}}{T} = 0$，即 $\frac{Q_1}{T_1} - \frac{Q_2}{T_2} = 0$，故 $Q_2/Q_1 = T_2/T_1$，效率 $\eta = 1 - Q_2/Q_1 = 1 - T_2/T_1$。上题的 $V\cdot F(T) = C$ 保证绝热线仍连接确定的两对等温线，结论与 $\gamma$ 是否为温度函数无关。

### 第15题

#### 题目

（第一章作业题1-24，原1.21题）物体的初温 $T_1$ 高于热源的温度 $T_2$。有一热机在此物体与热源之间工作，直到将物体的温度降低到 $T_2$ 为止。若热机从物体吸取的热量为 $Q$，试根据熵增加原理证明，此热机所能输出的最大功为 $W_{\max} = Q - T_2(S_1 - S_2)$，其中 $S_1 - S_2$ 是物体的熵减少量。

#### 答案与解析

**正确答案：孤立系总熵变 $\Delta S = (S_2 - S_1) + (Q - W)/T_2 \ge 0$，得 $W \le Q - T_2(S_1 - S_2)$，可逆时取等。**

把物体、热源、热机合看作孤立系统。热机循环工作自身熵变零。物体熵变 $S_2 - S_1 = -(S_1 - S_2)$。热机吸热 $Q$、做功 $W$，向热源放热 $Q - W$，热源熵变 $(Q - W)/T_2$。总熵变 $\Delta S = (S_2 - S_1) + \frac{Q - W}{T_2} \ge 0$，即 $W \le Q - T_2(S_1 - S_2)$，最大功 $W_{\max} = Q - T_2(S_1 - S_2)$ 在可逆时取得。

### 第16题

#### 题目

（第一章作业题，原1.22题；原截图编号被裁掉，按顺序判定）有两个状态相同的物体，热容为常量，初始温度同为 $T_i$。今令一制冷机在这两个物体间工作，使其中一个物体的温度降低到 $T_2$ 为止。假设物体维持在定压下，并且不发生相变。试根据熵增加原理证明，此过程所需的最小功为 $W_{\min} = C_p\left(\frac{T_i^2}{T_2} + T_2 - 2T_i\right)$。

#### 答案与解析

**正确答案：两物体总熵变 $C_p\ln(T_2T_f/T_i^2) \ge 0$ 得另一物体末温 $T_f \ge T_i^2/T_2$，外界做功 $W = C_p(T_f + T_2 - 2T_i) \ge C_p\left(\frac{T_i^2}{T_2} + T_2 - 2T_i\right)$，可逆时取等。**

设被冷却物体 $T_i \to T_2$，另一物体 $T_i \to T_f$。两物体（定压、热容 $C_p$）总熵变 $\Delta S = C_p\ln(T_2/T_i) + C_p\ln(T_f/T_i) = C_p\ln(T_2T_f/T_i^2) \ge 0$（孤立系熵增加），故 $T_f \ge T_i^2/T_2$。能量守恒，外界对制冷机做功 $W = \Delta U_1 + \Delta U_2 = C_p(T_2 - T_i) + C_p(T_f - T_i) = C_p(T_f + T_2 - 2T_i) \ge C_p\left(\frac{T_i^2}{T_2} + T_2 - 2T_i\right)$，最小功 $W_{\min} = C_p\left(\frac{T_i^2}{T_2} + T_2 - 2T_i\right)$ 在可逆（总熵变零）时取得。

### 第17题

#### 题目

（第一章作业题1-26，原1.23题）简单系统有两个独立参量。如果以 $T,S$ 为独立参量，可用纵坐标表示温度 $T$，横坐标表示熵 $S$，构成 $T$-$S$ 图。图中的一点与系统的一个平衡态相对应，一条曲线与一个可逆过程相对应。试在图中画出可逆卡诺循环过程的曲线，并利用 $T$-$S$ 图求可逆卡诺循环的效率。[原卷附图：$T$-$S$ 坐标系]

#### 答案与解析

**正确答案：可逆卡诺循环在 $T$-$S$ 图上是矩形（两条等温线加两条绝热线）；由矩形面积 $Q_1 = T_1\Delta S$、$Q_2 = T_2\Delta S$ 得效率 $\eta = 1 - T_2/T_1$。**

在 $T$-$S$ 图上：可逆等温过程是水平线（$T$ 不变），可逆绝热过程是垂直线（$S$ 不变）。可逆卡诺循环由高温等温膨胀（$T_1$ 水平线，$S_A \to S_B$）、绝热膨胀（垂直线 $S_B$ 下降到 $T_2$）、低温等温压缩（$T_2$ 水平线返回）、绝热压缩（垂直线回到起点）组成，构成矩形 $ABCD$。$T$-$S$ 图上曲线下面积表示热量：吸热 $Q_1 = T_1(S_B - S_A) = T_1\Delta S$（上边长乘高），放热 $Q_2 = T_2\Delta S$，净功（矩形面积）$W = (T_1 - T_2)\Delta S$，效率 $\eta = W/Q_1 = 1 - T_2/T_1$。

## 题组三：第二章PPT例题及作业题（共18题）

### 第18题

#### 题目

（第二章PPT例题例1）以 $T,V$ 为状态参量，求 $U$ 的全微分。

#### 答案与解析

**正确答案：$dU = C_VdT + \left[T\left(\frac{\partial p}{\partial T}\right)_V - p\right]dV$。**

以 $(T,V)$ 为变量，$dU = \left(\frac{\partial U}{\partial T}\right)_VdT + \left(\frac{\partial U}{\partial V}\right)_TdV = C_VdT + \left[T\left(\frac{\partial S}{\partial V}\right)_T - p\right]dV$（用了 $dU = TdS - pdV$），由麦克斯韦关系 $\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial p}{\partial T}\right)_V$，即得 $dU = C_VdT + \left[T\left(\frac{\partial p}{\partial T}\right)_V - p\right]dV$。

### 第19题

#### 题目

（第二章PPT例题二）以 $T,p$ 为自变量时焓的全微分。

#### 答案与解析

**正确答案：$dH = C_pdT + \left[V - T\left(\frac{\partial V}{\partial T}\right)_p\right]dp$。**

以 $(T,p)$ 为变量，$dH = \left(\frac{\partial H}{\partial T}\right)_pdT + \left(\frac{\partial H}{\partial p}\right)_Tdp = C_pdT + \left[T\left(\frac{\partial S}{\partial p}\right)_T + V\right]dp$（用了 $dH = TdS + Vdp$），由麦克斯韦关系 $\left(\frac{\partial S}{\partial p}\right)_T = -\left(\frac{\partial V}{\partial T}\right)_p$，即得 $dH = C_pdT + \left[V - T\left(\frac{\partial V}{\partial T}\right)_p\right]dp$。

### 第20题

#### 题目

（第二章PPT例题三）利用麦氏关系计算任意简单系统 $C_p$ 与 $C_V$ 之差。

#### 答案与解析

**正确答案：$C_p - C_V = -T\dfrac{(\partial p/\partial T)_V^2}{(\partial p/\partial V)_T} = TV\dfrac{\alpha^2}{\kappa_T}$。**

$C_p - C_V = T\left(\frac{\partial S}{\partial T}\right)_p - T\left(\frac{\partial S}{\partial T}\right)_V = T\frac{\partial(S,T)}{\partial(T,p)}\frac{\partial(T,p)}{\partial(T,V)} - \cdots$，用雅可比行列式：$C_p - C_V = T\left(\frac{\partial S}{\partial V}\right)_T\left(\frac{\partial V}{\partial T}\right)_p = T\left(\frac{\partial p}{\partial T}\right)_V\left(\frac{\partial V}{\partial T}\right)_p$（用了麦氏关系），再由循环关系 $\left(\frac{\partial p}{\partial T}\right)_V = -\left(\frac{\partial p}{\partial V}\right)_T\left(\frac{\partial V}{\partial T}\right)_p$，得 $C_p - C_V = -T\frac{(\partial p/\partial T)_V^2}{(\partial p/\partial V)_T} = TV\frac{\alpha^2}{\kappa_T}$。理想气体即得 $C_p - C_V = nR$。

### 第21题

#### 题目

（第二章PPT【例一】）求证绝热压缩系数（$\kappa_S$）与等温压缩系数（$\kappa_T$）之比等于定容热容量与定压热容量之比（$C_V/C_p$）。

#### 答案与解析

**正确答案：$\dfrac{\kappa_S}{\kappa_T} = \dfrac{C_V}{C_p}$。**

$\frac{\kappa_S}{\kappa_T} = \frac{(\partial V/\partial p)_S}{(\partial V/\partial p)_T} = \frac{\partial(V,S)}{\partial(p,S)}\frac{\partial(p,T)}{\partial(V,T)} = \frac{\partial(V,S)}{\partial(V,T)}\frac{\partial(p,T)}{\partial(p,S)} = \left(\frac{\partial S}{\partial T}\right)_V\left(\frac{\partial T}{\partial S}\right)_p = \frac{(\partial S/\partial T)_V}{(\partial S/\partial T)_p} = \frac{C_V/T}{C_p/T} = \frac{C_V}{C_p}$，其中用了雅可比行列式的乘除性质。证毕。

### 第22题

#### 题目

（第二章PPT例题）求证：$C_p - C_V = -T\dfrac{\left(\dfrac{\partial p}{\partial T}\right)_V^2}{\left(\dfrac{\partial p}{\partial V}\right)_T}$。

#### 答案与解析

**正确答案：由 $C_p - C_V = T\left(\frac{\partial p}{\partial T}\right)_V\left(\frac{\partial V}{\partial T}\right)_p$ 及循环关系即得。**

$C_p = T\left(\frac{\partial S}{\partial T}\right)_p$，$C_V = T\left(\frac{\partial S}{\partial T}\right)_V$，相减并用链式法则 $\left(\frac{\partial S}{\partial T}\right)_p = \left(\frac{\partial S}{\partial T}\right)_V + \left(\frac{\partial S}{\partial V}\right)_T\left(\frac{\partial V}{\partial T}\right)_p$，得 $C_p - C_V = T\left(\frac{\partial S}{\partial V}\right)_T\left(\frac{\partial V}{\partial T}\right)_p$。由麦氏关系 $\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial p}{\partial T}\right)_V$，故 $C_p - C_V = T\left(\frac{\partial p}{\partial T}\right)_V\left(\frac{\partial V}{\partial T}\right)_p$；再由循环关系 $\left(\frac{\partial p}{\partial T}\right)_V\left(\frac{\partial T}{\partial V}\right)_p\left(\frac{\partial V}{\partial p}\right)_T = -1$，即 $\left(\frac{\partial V}{\partial T}\right)_p = -\left(\frac{\partial p}{\partial T}\right)_V/\left(\frac{\partial p}{\partial V}\right)_T$，代入即得 $C_p - C_V = -T\frac{(\partial p/\partial T)_V^2}{(\partial p/\partial V)_T}$，证毕。

### 第23题

#### 题目

（第二章PPT【例一】）以 $T,p$ 为状态参量，求理想气体的焓、熵和吉布斯函数。

#### 答案与解析

**正确答案：焓 $H = \int C_pdT + H_0$；熵 $S = \int\dfrac{C_p}{T}dT - nR\ln p + S_0$；吉布斯函数 $G = H - TS$。**

理想气体 $V = nRT/p$，$\left(\frac{\partial V}{\partial T}\right)_p = nR/p$。由 $dH = C_pdT + \left[V - T\left(\frac{\partial V}{\partial T}\right)_p\right]dp = C_pdT$（方括号为零，焦耳定律），积分得 $H = \int C_pdT + H_0$，只与 $T$ 有关。由 $dS = \frac{C_p}{T}dT - \left(\frac{\partial V}{\partial T}\right)_p dp = \frac{C_p}{T}dT - \frac{nR}{p}dp$，积分得 $S = \int\frac{C_p}{T}dT - nR\ln p + S_0$。吉布斯函数 $G = H - TS$ 代入即得。

### 第24题

#### 题目

（第二章PPT例2）求范德瓦尔斯气体的内能和熵。

#### 答案与解析

**正确答案：1mol范氏气体内能 $U_m = \int C_{V,m}dT - \dfrac{a}{V_m} + U_{m0}$；熵 $S_m = \int\dfrac{C_{V,m}}{T}dT + R\ln(V_m - b) + S_{m0}$。**

范氏方程 $\left(p + \frac{a}{V_m^2}\right)(V_m - b) = RT$，$\left(\frac{\partial p}{\partial T}\right)_V = \frac{R}{V_m - b}$。由能态方程 $\left(\frac{\partial U_m}{\partial V_m}\right)_T = T\left(\frac{\partial p}{\partial T}\right)_V - p = \frac{RT}{V_m - b} - p = \frac{a}{V_m^2}$，积分得 $U_m = \int C_{V,m}dT - \frac{a}{V_m} + U_{m0}$。由 $dS_m = \frac{C_{V,m}}{T}dT + \left(\frac{\partial p}{\partial T}\right)_VdV_m = \frac{C_{V,m}}{T}dT + \frac{R}{V_m - b}dV_m$，积分得 $S_m = \int\frac{C_{V,m}}{T}dT + R\ln(V_m - b) + S_{m0}$。

### 第25题

#### 题目

（第二章PPT例3）简单固体的物态方程为 $v(T,p) = v(T_0,0)[1 + \alpha(T - T_0) - \kappa_Tp]$（$v$ 为比容，$\alpha,\kappa_T$ 为常量），求其内能和熵。

#### 答案与解析

**正确答案：记 $v_0 = v(T_0,0)$；$\left(\frac{\partial p}{\partial T}\right)_v = \dfrac{\alpha}{\kappa_T}$；熵 $s = \int\dfrac{c_v}{T}dT + \dfrac{\alpha}{\kappa_T}v + s_0'$；内能 $u = \int c_vdT + \left[\dfrac{\alpha T_0 - 1}{\kappa_T}\right]v + \dfrac{v^2}{2v_0\kappa_T} + u_0'$。**

由 $v = v_0[1 + \alpha(T - T_0) - \kappa_Tp]$，$\left(\frac{\partial v}{\partial T}\right)_p = v_0\alpha$，$\left(\frac{\partial v}{\partial p}\right)_T = -v_0\kappa_T$，故 $\left(\frac{\partial p}{\partial T}\right)_v = -\left(\frac{\partial v}{\partial T}\right)_p/\left(\frac{\partial v}{\partial p}\right)_T = \frac{\alpha}{\kappa_T}$（常量）。熵：$ds = \frac{c_v}{T}dT + \left(\frac{\partial p}{\partial T}\right)_vdv = \frac{c_v}{T}dT + \frac{\alpha}{\kappa_T}dv$，积分得 $s = \int\frac{c_v}{T}dT + \frac{\alpha}{\kappa_T}v + s_0'$。内能：由 $\left(\frac{\partial p}{\partial T}\right)_v = \alpha/\kappa_T$ 与 $T$ 无关，$\left(\frac{\partial c_v}{\partial v}\right)_T = T\left(\frac{\partial^2p}{\partial T^2}\right)_v = 0$，$c_v = c_v(T)$；$du = c_vdT + \left[T\frac{\alpha}{\kappa_T} - p\right]dv$，由物态方程 $p = \frac{1 + \alpha(T-T_0) - v/v_0}{\kappa_T}$，积分得 $u = \int c_vdT + \frac{\alpha T_0 - 1}{\kappa_T}v + \frac{v^2}{2v_0\kappa_T} + u_0'$。

### 第26题

#### 题目

（第二章PPT例题）例：已知 $U = U(S,V)$，求系统的其它热力学函数。

#### 答案与解析

**正确答案：$T = \left(\frac{\partial U}{\partial S}\right)_V$，$p = -\left(\frac{\partial U}{\partial V}\right)_S$；$F = U - TS$，$H = U + pV$，$G = U - TS + pV$ 及其全微分。**

已知特性函数 $U(S,V)$，由 $dU = TdS - pdV$ 直接读出 $T = \left(\frac{\partial U}{\partial S}\right)_V$，$p = -\left(\frac{\partial U}{\partial V}\right)_S$。其它函数由定义经勒让德变换得到：自由能 $F = U - TS$，$dF = -SdT - pdV$；焓 $H = U + pV$，$dH = TdS + Vdp$；吉布斯函数 $G = U - TS + pV$，$dG = -SdT + Vdp$。全部热力学函数都由 $U(S,V)$ 及其偏导数确定。

### 第27题

#### 题目

（第二章PPT【例】）求表面系统的热力学函数。

#### 答案与解析

**正确答案：表面系统 $dF = -SdT + \sigma dA$（开系加 $\mu dn$）；$\left(\frac{\partial S}{\partial A}\right)_T = -\left(\frac{\partial\sigma}{\partial T}\right)_A$；$S = S^*(T) - A\frac{d\sigma}{dT}$，$U = F_0 + TS^* + A\left[\sigma - T\frac{d\sigma}{dT}\right]$，$C_A = C^* - AT\frac{d^2\sigma}{dT^2}$。**

表面系统面积为 $A$，表面张力为 $\sigma$，体积功换成表面功 $đW = \sigma dA$。自由能全微分 $dF = -SdT + \sigma dA$（开系再加 $\mu dn$），麦氏关系 $\left(\frac{\partial S}{\partial A}\right)_T = -\left(\frac{\partial\sigma}{\partial T}\right)_A$。设 $\sigma = \sigma(T)$，积分得 $S = S^*(T) - A\frac{d\sigma}{dT}$（$S^*$ 与面积无关部分）。$F = F_0(T) + \sigma(T)A$（由 $(\partial F/\partial A)_T = \sigma$），内能 $U = F + TS = F_0 + TS^* + A\left[\sigma - T\frac{d\sigma}{dT}\right]$，表面热容 $C_A = T\left(\frac{\partial S}{\partial T}\right)_A = C^* - AT\frac{d^2\sigma}{dT^2}$。

### 第28题

#### 题目

（第二章作业题2-2，原2.1题）已知在体积保持不变时，一气体的压强正比于其温度。试证明在温度保持不变时，该气体的熵随体积而增加。

#### 答案与解析

**正确答案：由麦氏关系 $\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial p}{\partial T}\right)_V = p/T > 0$，故等温下熵随体积增加。**

$V$ 不变时 $p \propto T$，即 $\left(\frac{\partial p}{\partial T}\right)_V = p/T > 0$。由麦克斯韦关系 $\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial p}{\partial T}\right)_V = p/T > 0$，故在温度保持不变时，该气体的熵随体积而增加，证毕。

### 第29题

#### 题目

（第二章作业题2-3，原2.2题）设一物质的物态方程具有以下形式 $p = f(V)T$，试证明其内能与体积无关。

#### 答案与解析

**正确答案：由能态方程 $\left(\frac{\partial U}{\partial V}\right)_T = T\left(\frac{\partial p}{\partial T}\right)_V - p = Tf(V) - f(V)T = 0$，故内能与体积无关。**

由能态方程 $\left(\frac{\partial U}{\partial V}\right)_T = T\left(\frac{\partial p}{\partial T}\right)_V - p$。物态方程 $p = f(V)T$，$\left(\frac{\partial p}{\partial T}\right)_V = f(V)$，代入得 $\left(\frac{\partial U}{\partial V}\right)_T = Tf(V) - f(V)T = 0$，故内能只是温度的函数，与体积无关，证毕（焦耳定律的推广）。

### 第30题

#### 题目

（第二章作业题，原2.3题；原截图未印编号，按顺序与内容判定）求证：(a) $\left(\frac{\partial S}{\partial p}\right)_H < 0$；(b) $\left(\frac{\partial S}{\partial V}\right)_U > 0$。

#### 答案与解析

**正确答案：(a) 由 $dH = TdS + Vdp = 0$ 得 $\left(\frac{\partial S}{\partial p}\right)_H = -V/T < 0$；(b) 由 $dU = TdS - pdV = 0$ 得 $\left(\frac{\partial S}{\partial V}\right)_U = p/T > 0$。**

(a) 焓 $H(S,p)$，$dH = TdS + Vdp$。$H$ 不变时 $0 = T\left(\frac{\partial S}{\partial p}\right)_H + V$，故 $\left(\frac{\partial S}{\partial p}\right)_H = -\frac{V}{T} < 0$。(b) 内能 $U(S,V)$，$dU = TdS - pdV$。$U$ 不变时 $0 = T\left(\frac{\partial S}{\partial V}\right)_U - p$，故 $\left(\frac{\partial S}{\partial V}\right)_U = \frac{p}{T} > 0$。证毕。

### 第31题

#### 题目

（第二章作业题2-5，原2.4题）已知 $\left(\frac{\partial U}{\partial V}\right)_T = 0$，求证 $\left(\frac{\partial U}{\partial p}\right)_T = 0$。

#### 答案与解析

**正确答案：由链式法则 $\left(\frac{\partial U}{\partial p}\right)_T = \left(\frac{\partial U}{\partial V}\right)_T\left(\frac{\partial V}{\partial p}\right)_T = 0$。**

把 $U$ 看作经由 $V$ 依赖于 $p$ 的复合函数（$T$ 不变），由链式法则 $\left(\frac{\partial U}{\partial p}\right)_T = \left(\frac{\partial U}{\partial V}\right)_T\left(\frac{\partial V}{\partial p}\right)_T = 0\times\left(\frac{\partial V}{\partial p}\right)_T = 0$，证毕。物理意义：内能与体积无关则内能也与压强无关（如理想气体）。

### 第32题

#### 题目

（第二章作业题，原2.5题；原截图未印编号，按顺序与内容判定）试证明一个均匀物体在准静态等压过程中熵随体积的增减取决于等压下温度随体积的增减。

#### 答案与解析

**正确答案：$\left(\frac{\partial S}{\partial V}\right)_p = \dfrac{C_p}{T}\left(\frac{\partial T}{\partial V}\right)_p$，$C_p > 0$、$T > 0$，故得证。**

等压过程中熵随体积的变化率为 $\left(\frac{\partial S}{\partial V}\right)_p = \left(\frac{\partial S}{\partial T}\right)_p\left(\frac{\partial T}{\partial V}\right)_p = \frac{C_p}{T}\left(\frac{\partial T}{\partial V}\right)_p$。因为 $C_p > 0$、$T > 0$，所以 $\left(\frac{\partial S}{\partial V}\right)_p$ 的增减取决于 $\left(\frac{\partial T}{\partial V}\right)_p$ 的增减，证毕。

### 第33题

#### 题目

（第二章作业题2-8，原2.7题）试证明在相同的压强降落下，气体在准静态绝热膨胀中的温度降落大于在节流过程中的温度降落。

#### 答案与解析

**正确答案：绝热膨胀系数 $\mu_S = \left(\frac{\partial T}{\partial p}\right)_S = \frac{TV\alpha}{C_p}$，节流系数 $\mu_{JT} = \left(\frac{\partial T}{\partial p}\right)_H = \mu_S - \frac{V}{C_p}$，故 $\mu_S > \mu_{JT}$，相同压强降落下绝热膨胀温度降落更大。**

准静态绝热膨胀的温度随压强变化率 $\mu_S = \left(\frac{\partial T}{\partial p}\right)_S = \frac{TV\alpha}{C_p}$（见合集无名套卷一计算1(1)）。节流过程焓不变，$\mu_{JT} = \left(\frac{\partial T}{\partial p}\right)_H = \frac{T(\partial V/\partial T)_p - V}{C_p} = \frac{TV\alpha - V}{C_p} = \mu_S - \frac{V}{C_p}$。由于 $V/C_p > 0$，恒有 $\mu_S > \mu_{JT}$，故在相同的压强降落下，准静态绝热膨胀的温度降落大于节流过程的温度降落，证毕。

### 第34题

#### 题目

（第二章作业题；原截图未印编号）证明 $\left(\frac{\partial C_V}{\partial V}\right)_T = T\left(\frac{\partial^2 p}{\partial T^2}\right)_V$，$\left(\frac{\partial C_p}{\partial p}\right)_T = -T\left(\frac{\partial^2 V}{\partial T^2}\right)_p$，并由此导出 $C_V = C_V^0 + T\int_{V_0}^V\left(\frac{\partial^2 p}{\partial T^2}\right)_VdV$，$C_p = C_p^0 - T\int_{p_0}^p\left(\frac{\partial^2 V}{\partial T^2}\right)_pdp$。根据以上两式证明，理想气体的定容热容和定压热容只是温度 $T$ 的函数。

#### 答案与解析

**正确答案：由 $C_V = T(\partial S/\partial T)_V$ 对 $V$ 求导并用麦氏关系得第一式，由 $C_p = T(\partial S/\partial T)_p$ 对 $p$ 求导得第二式；恒温积分即得两积分公式；理想气体二阶导数为零，故 $C_V$、$C_p$ 只是 $T$ 的函数。**

$C_V = \left(\frac{\partial U}{\partial T}\right)_V = T\left(\frac{\partial S}{\partial T}\right)_V$，对 $V$ 求偏导并交换求导次序、应用麦氏关系 $(\partial S/\partial V)_T = (\partial p/\partial T)_V$，得 $\left(\frac{\partial C_V}{\partial V}\right)_T = T\left(\frac{\partial^2 p}{\partial T^2}\right)_V$。同理 $\left(\frac{\partial C_p}{\partial p}\right)_T = -T\left(\frac{\partial^2 V}{\partial T^2}\right)_p$。恒温积分即得两式。理想气体 $pV = nRT$，$\left(\frac{\partial^2 p}{\partial T^2}\right)_V = 0$、$\left(\frac{\partial^2 V}{\partial T^2}\right)_p = 0$，故 $\left(\frac{\partial C_V}{\partial V}\right)_T = 0$、$\left(\frac{\partial C_p}{\partial p}\right)_T = 0$，理想气体的定容热容和定压热容只是温度 $T$ 的函数，证毕。

### 第35题

#### 题目

（第二章作业题2-12，原2.11题）证明理想气体的摩尔自由能可以表示为 $F_m = \int C_{V,m}dT + U_{m0} - T\int\frac{C_{V,m}}{T}dT - RT\ln V_m - TS_{m0} = -T\int\frac{dT}{T^2}\int C_{V,m}dT + U_{m0} - TS_{m0} - RT\ln V_m$。

#### 答案与解析

**正确答案：由 $F_m = U_m - TS_m$，$U_m = \int C_{V,m}dT + U_{m0}$，$S_m = \int\frac{C_{V,m}}{T}dT + R\ln V_m + S_{m0}$ 代入即得第一式；分部积分得第二式。**

理想气体摩尔内能 $U_m = \int C_{V,m}dT + U_{m0}$，摩尔熵 $S_m = \int\frac{C_{V,m}}{T}dT + \int\left(\frac{\partial p}{\partial T}\right)_VdV_m + S_{m0} = \int\frac{C_{V,m}}{T}dT + R\ln V_m + S_{m0}$。$F_m = U_m - TS_m$ 代入即得第一式。对 $\int\frac{C_{V,m}}{T}dT$ 分部积分：$\int\frac{1}{T}\left(\int C_{V,m}dT\right)'dT = \frac{1}{T}\int C_{V,m}dT + \int\frac{dT}{T^2}\int C_{V,m}dT$，整理得 $F_m = -T\int\frac{dT}{T^2}\int C_{V,m}dT + U_{m0} - TS_{m0} - RT\ln V_m$，证毕。

## 题组四：第三章PPT例题及作业题（共9题）

### 第36题

#### 题目

（第三章PPT例题2）证明：$\mu = \left(\frac{\partial U}{\partial n}\right)_{T,p} + p\left(\frac{\partial\mu}{\partial p}\right)_{T,n} + T\left(\frac{\partial\mu}{\partial T}\right)_{p,n}$（原PPT末项印为 $\left(\frac{\partial\mu}{\partial p}\right)_{T,n}$，据推导应为 $\left(\frac{\partial\mu}{\partial T}\right)_{p,n}$，已补正）。

#### 答案与解析

**正确答案：由 $G = n\mu(T,p)$ 及 $U = G - T\left(\frac{\partial G}{\partial T}\right)_{p,n} - p\left(\frac{\partial G}{\partial p}\right)_{T,n}$，除以 $n$ 并用 $\left(\frac{\partial U}{\partial n}\right)_{T,p} = U/n$ 即得。**

吉布斯函数是 $n$ 的一次齐函数，$G(T,p,n) = n\mu(T,p)$。$U = G + TS - pV = G - T\left(\frac{\partial G}{\partial T}\right)_{p,n} - p\left(\frac{\partial G}{\partial p}\right)_{T,n}$。$\left(\frac{\partial G}{\partial T}\right)_{p,n} = n\left(\frac{\partial\mu}{\partial T}\right)_p$，$\left(\frac{\partial G}{\partial p}\right)_{T,n} = n\left(\frac{\partial\mu}{\partial p}\right)_T$（$\mu$ 是强度量），故 $U = n\mu - nT\left(\frac{\partial\mu}{\partial T}\right)_p - np\left(\frac{\partial\mu}{\partial p}\right)_T$。$U$ 是一次齐函数，$\left(\frac{\partial U}{\partial n}\right)_{T,p} = U/n$，两边除以 $n$ 得 $\frac{U}{n} = \mu - T\left(\frac{\partial\mu}{\partial T}\right)_p - p\left(\frac{\partial\mu}{\partial p}\right)_T$，移项即 $\mu = \left(\frac{\partial U}{\partial n}\right)_{T,p} + p\left(\frac{\partial\mu}{\partial p}\right)_{T,n} + T\left(\frac{\partial\mu}{\partial T}\right)_{p,n}$，证毕。

### 第37题

#### 题目

（第三章PPT例题；截图仅有证法开头，据内容判定为爱伦费斯特方程推导）证：由二级相变不存在相变潜热和体积突变，在邻近的相变点 $(T,P)$ 和 $(T+dT,P+dP)$ 两相的比熵和比体积变化相等，即 $ds^{(1)} = ds^{(2)}$ 且 $s^{(1)} = s^{(2)}$，$dv^{(1)} = dv^{(2)}$ 且 $v^{(1)} = v^{(2)}$，导出爱伦费斯特方程。

#### 答案与解析

**正确答案：由 $ds^{(1)} = ds^{(2)}$、$dv^{(1)} = dv^{(2)}$ 展开得爱伦费斯特方程 $\dfrac{dp}{dT} = \dfrac{\alpha^{(2)} - \alpha^{(1)}}{\kappa_T^{(2)} - \kappa_T^{(1)}} = \dfrac{C_p^{(2)} - C_p^{(1)}}{TV(\alpha^{(2)} - \alpha^{(1)})}$。**

二级相变点两相比熵、比体积连续，沿相平衡线 $s^{(1)} = s^{(2)}$、$v^{(1)} = v^{(2)}$ 恒成立，微分得 $ds^{(1)} = ds^{(2)}$、$dv^{(1)} = dv^{(2)}$。展开 $ds = \frac{c_p}{T}dT - v\alpha\,dp$（比热容小写表摩尔量，下同），$\left(\frac{c_p^{(1)}}{T} - \frac{c_p^{(2)}}{T}\right)dT = (v^{(1)}\alpha^{(1)} - v^{(2)}\alpha^{(2)})dp$，$v^{(1)} = v^{(2)} = v$，得 $\frac{dp}{dT} = \frac{C_p^{(2)} - C_p^{(1)}}{TV(\alpha^{(2)} - \alpha^{(1)})}$。展开 $dv = v\alpha\,dT - v\kappa_T\,dp$，$(v\alpha^{(1)} - v\alpha^{(2)})dT = (v\kappa_T^{(1)} - v\kappa_T^{(2)})dp$，得 $\frac{dp}{dT} = \frac{\alpha^{(2)} - \alpha^{(1)}}{\kappa_T^{(2)} - \kappa_T^{(1)}}$。两式即爱伦费斯特方程，证毕。

### 第38题

#### 题目

（第三章作业题3-1，原3.1题）证明下列平衡判据（假设 $S > 0$）：(a) 在 $S,V$ 不变的情形下，稳定平衡态的 $U$ 最小；(b) 在 $S,p$ 不变的情形下，稳定平衡态的 $H$ 最小；(c) 在 $H,p$ 不变的情形下，稳定平衡态的 $S$ 最大；(d) 在 $F,V$ 不变的情形下，稳定平衡态的 $T$ 最小；(e) 在 $G,p$ 不变的情形下，稳定平衡态的 $T$ 最小；(f) 在 $U,S$ 不变的情形下，稳定平衡态的 $V$ 最小；(g) 在 $F,T$ 不变的情形下，稳定平衡态的 $V$ 最小。

#### 答案与解析

**正确答案：由 $dU \le TdS - pdV$ 出发：(a) $dU \le 0$ 故 $U$ 最小；(b) $dH \le Vdp = 0$ 故 $H$ 最小；(c) $TdS \ge dH - Vdp = 0$ 故 $S$ 最大；(d) $SdT \le -pdV = 0$，$S > 0$ 故 $T$ 最小；(e) $SdT - Vdp \le 0$，$p$ 不变、$S > 0$ 故 $T$ 最小；(f) $pdV \le 0$ 故 $V$ 最小；(g) $pdV \le 0$ 故 $V$ 最小。**

热力学第二定律数学式 $dU \le TdS - pdV$。(a) $S,V$ 不变：$dU \le 0$，$U$ 最小。(b) $S,p$ 不变：$dH = dU + pdV + Vdp \le TdS + Vdp = 0$，$H$ 最小。(c) $H,p$ 不变：$dH = 0$，$TdS \ge dU + pdV = dH - Vdp = 0$，故 $dS \ge 0$，$S$ 最大。(d) $F,V$ 不变：$dF = dU - TdS - SdT = 0$，$dU = TdS + SdT$，代入得 $SdT \le -pdV = 0$，$S > 0$ 故 $dT \le 0$，$T$ 最小。(e) $G,p$ 不变：$dG = 0$，类似得 $SdT - Vdp \le 0$，$p$ 不变、$S > 0$ 故 $T$ 最小。(f) $U,S$ 不变：$0 = dU \le -pdV$，故 $dV \le 0$，$V$ 最小。(g) $F,T$ 不变：$dF = 0$，$dU = TdS$，代入得 $0 \le -pdV$，故 $V$ 最小。证毕。

### 第39题

#### 题目

（第三章作业题3-4，原3.4题）试由 $C_V > 0$ 及 $\left(\frac{\partial p}{\partial V}\right)_T < 0$ 证明 $C_p > 0$ 及 $\left(\frac{\partial p}{\partial V}\right)_S < 0$。

#### 答案与解析

**正确答案：$C_p - C_V = -T\dfrac{(\partial p/\partial T)_V^2}{(\partial p/\partial V)_T} > 0$ 故 $C_p > C_V > 0$；$\left(\frac{\partial p}{\partial V}\right)_S = \dfrac{C_p}{C_V}\left(\frac{\partial p}{\partial V}\right)_T < 0$。**

由 $C_p - C_V = -T\frac{(\partial p/\partial T)_V^2}{(\partial p/\partial V)_T}$，已知 $(\partial p/\partial V)_T < 0$，分子 $(\partial p/\partial T)_V^2 \ge 0$、$T > 0$，故 $C_p - C_V > 0$，$C_p > C_V > 0$。由 $\kappa_S/\kappa_T = C_V/C_p$ 得 $\left(\frac{\partial p}{\partial V}\right)_S = \frac{C_p}{C_V}\left(\frac{\partial p}{\partial V}\right)_T$，$C_p/C_V > 0$，$(\partial p/\partial V)_T < 0$，故 $\left(\frac{\partial p}{\partial V}\right)_S < 0$，证毕。后者说明绝热压缩压强增大，是平衡稳定性的要求。

### 第40题

#### 题目

（第三章作业题3-6，原3.6题）求证：(a) $\left(\frac{\partial\mu}{\partial T}\right)_{V,n} = -\left(\frac{\partial S}{\partial n}\right)_{T,V}$；(b) $\left(\frac{\partial\mu}{\partial p}\right)_{T,n} = \left(\frac{\partial V}{\partial n}\right)_{T,p}$。

#### 答案与解析

**正确答案：(a) 由开系自由能 $dF = -SdT - pdV + \mu dn$ 交叉求导得；(b) 由开系吉布斯函数 $dG = -SdT + Vdp + \mu dn$ 交叉求导得。**

(a) $dF = -SdT - pdV + \mu dn$，$\left(\frac{\partial F}{\partial T}\right)_{V,n} = -S$，$\left(\frac{\partial F}{\partial n}\right)_{T,V} = \mu$，$\frac{\partial^2F}{\partial n\partial T} = \frac{\partial^2F}{\partial T\partial n}$ 即得 $\left(\frac{\partial\mu}{\partial T}\right)_{V,n} = -\left(\frac{\partial S}{\partial n}\right)_{T,V}$。(b) $dG = -SdT + Vdp + \mu dn$，$\left(\frac{\partial G}{\partial p}\right)_{T,n} = V$，$\left(\frac{\partial G}{\partial n}\right)_{T,p} = \mu$，$\frac{\partial^2G}{\partial n\partial p} = \frac{\partial^2G}{\partial p\partial n}$ 即得 $\left(\frac{\partial\mu}{\partial p}\right)_{T,n} = \left(\frac{\partial V}{\partial n}\right)_{T,p}$。证毕。

### 第41题

#### 题目

（第三章作业题3-7，原3.7题）求证：$\left(\frac{\partial U}{\partial n}\right)_{T,V} - \mu = -T\left(\frac{\partial\mu}{\partial T}\right)_{V,n}$。

#### 答案与解析

**正确答案：$\left(\frac{\partial U}{\partial n}\right)_{T,V} = \mu + T\left(\frac{\partial S}{\partial n}\right)_{T,V}$，由麦氏关系 $\left(\frac{\partial S}{\partial n}\right)_{T,V} = -\left(\frac{\partial\mu}{\partial T}\right)_{V,n}$ 即得。**

$U = F + TS$，对 $n$ 求偏导（$T,V$ 不变）：$\left(\frac{\partial U}{\partial n}\right)_{T,V} = \left(\frac{\partial F}{\partial n}\right)_{T,V} + T\left(\frac{\partial S}{\partial n}\right)_{T,V} = \mu + T\left(\frac{\partial S}{\partial n}\right)_{T,V}$。由开系自由能的麦克斯韦关系 $\left(\frac{\partial S}{\partial n}\right)_{T,V} = -\left(\frac{\partial\mu}{\partial T}\right)_{V,n}$，代入得 $\left(\frac{\partial U}{\partial n}\right)_{T,V} - \mu = -T\left(\frac{\partial\mu}{\partial T}\right)_{V,n}$，证毕。

### 第42题

#### 题目

（第三章作业题3-13，原3.13题）试证明，相变潜热随温度的变化率为 $\frac{dL}{dT} = C_p^\beta - C_p^\alpha + \frac{L}{T} - \left[\left(\frac{\partial V_m^\beta}{\partial T}\right)_p - \left(\frac{\partial V_m^\alpha}{\partial T}\right)_p\right]\frac{L}{V_m^\beta - V_m^\alpha}$。如果 $\beta$ 相是气相，$\alpha$ 相是凝聚相，试证明上式可简化为 $\frac{dL}{dT} = C_p^\beta - C_p^\alpha$。

#### 答案与解析

**正确答案：由 $L = T(S_m^\beta - S_m^\alpha)$ 求导并用克拉伯龙方程消去 $dp/dT$ 即得第一式；$\beta$ 为气相、$\alpha$ 为凝聚相时后两项相消，得 $\frac{dL}{dT} = C_p^\beta - C_p^\alpha$。**

摩尔潜热 $L = T(S_m^\beta - S_m^\alpha)$。$\frac{dL}{dT} = (S_m^\beta - S_m^\alpha) + T\frac{d}{dT}(S_m^\beta - S_m^\alpha) = \frac{L}{T} + T\left[\frac{C_p^\beta - C_p^\alpha}{T} - \left(\left(\frac{\partial V_m^\beta}{\partial T}\right)_p - \left(\frac{\partial V_m^\alpha}{\partial T}\right)_p\right)\frac{dp}{dT}\right]$（沿相平衡线求导，$dS_m = \frac{C_p}{T}dT - (\partial V_m/\partial T)_pdp$），由克拉伯龙方程 $\frac{dp}{dT} = \frac{L}{T(V_m^\beta - V_m^\alpha)}$ 代入即得第一式。若 $\beta$ 相是气相、$\alpha$ 相是凝聚相，$V_m^\beta \gg V_m^\alpha$，$\left(\frac{\partial V_m^\beta}{\partial T}\right)_p = V_m^\beta/T$（理想气体），$\left(\frac{\partial V_m^\alpha}{\partial T}\right)_p \approx 0$，方括号项 $\approx \frac{V_m^\beta}{T}\cdot\frac{L}{V_m^\beta} = \frac{L}{T}$，与 $+L/T$ 相消，得 $\frac{dL}{dT} = C_p^\beta - C_p^\alpha$，证毕。

### 第43题

#### 题目

（第三章作业题3-18，原3.18题）证明在曲面分界面的情形下，相变潜热为 $L = T(S_m^\beta - S_m^\alpha) = H_m^\beta - H_m^\alpha$。

#### 答案与解析

**正确答案：曲面分界面下相平衡条件仍是两相化学势相等，$L = T\Delta S_m$；由 $\mu_m$ 相等得 $H_m - TS_m$ 相等，故 $L = \Delta H_m$。**

即使分界面弯曲，相平衡时两相化学势仍相等 $\mu_m^\alpha = \mu_m^\beta$（否则物质转移），只是平衡压强差满足拉普拉斯公式。1mol物质从 $\alpha$ 相变到 $\beta$ 相吸收的潜热 $L = T(S_m^\beta - S_m^\alpha)$（可逆等温相变 $đQ_{\rm rev} = TdS$）。由 $\mu_m = H_m - TS_m$，$\mu_m^\alpha = \mu_m^\beta$ 得 $H_m^\beta - H_m^\alpha = T(S_m^\beta - S_m^\alpha) = L$，即 $L = T(S_m^\beta - S_m^\alpha) = H_m^\beta - H_m^\alpha$，证毕。

### 第44题

#### 题目

（第三章作业题3-19，原3.19题）证明爱伦费斯特公式：$\frac{dp}{dT} = \frac{\alpha^{(2)} - \alpha^{(1)}}{\kappa_T^{(2)} - \kappa_T^{(1)}}$，$\frac{dp}{dT} = \frac{C_p^{(2)} - C_p^{(1)}}{TV(\alpha^{(2)} - \alpha^{(1)})}$。

#### 答案与解析

**正确答案：由 $ds^{(1)} = ds^{(2)}$、$dv^{(1)} = dv^{(2)}$（二级相变 $s,v$ 连续）分别展开即得两式。**

二级相变点两相比熵、比体积连续，沿平衡线 $ds^{(1)} = ds^{(2)}$、$dv^{(1)} = dv^{(2)}$。$ds = \frac{c_p}{T}dT - v\alpha\,dp$ 代入前者：$\frac{c_p^{(1)} - c_p^{(2)}}{T}dT = v(\alpha^{(1)} - \alpha^{(2)})dp$，得 $\frac{dp}{dT} = \frac{C_p^{(2)} - C_p^{(1)}}{TV(\alpha^{(2)} - \alpha^{(1)})}$。$dv = v\alpha\,dT - v\kappa_T\,dp$ 代入后者：$v(\alpha^{(1)} - \alpha^{(2)})dT = v(\kappa_T^{(1)} - \kappa_T^{(2)})dp$，得 $\frac{dp}{dT} = \frac{\alpha^{(2)} - \alpha^{(1)}}{\kappa_T^{(2)} - \kappa_T^{(1)}}$。两式即爱伦费斯特公式，证毕。

## 题组五：第四章PPT例题及作业题（共2题）

### 第45题

#### 题目

（第四章PPT例题）实验发现，稀溶液中某溶质蒸气的分压与该溶质在溶液中的摩尔分数成正比。这结果称为亨利定律。如果在任意浓度下亨利定律均成立，溶液称为理想溶液。求理想溶液各组元的化学势。

#### 答案与解析

**正确答案：理想溶液各组元化学势 $\mu_i = g_i(T,p) + RT\ln x_i$。**

溶质蒸气分压 $p_i = k_Hx_i$（亨利定律，$k_H$ 为亨利常量，$x_i$ 为摩尔分数）。蒸气视为理想气体，$\mu_i^{\rm vap} = g_i^g(T) + RT\ln(p_i/p^\ominus) = g_i^g(T) + RT\ln(k_Hx_i/p^\ominus)$。溶液与蒸气平衡，$\mu_i^{\rm sol} = \mu_i^{\rm vap} = [g_i^g(T) + RT\ln(k_H/p^\ominus)] + RT\ln x_i \equiv g_i(T,p) + RT\ln x_i$，其中 $g_i(T,p)$ 只与温压有关（纯 $i$ 组元的化学势）。若亨利定律在任意浓度成立，溶液为理想溶液，各组元化学势都具有此形式。

### 第46题

#### 题目

（第四章作业题4-3，原4.3题）二元理想溶液具有下列形式的化学势：$\mu_1 = g_1(T,p) + RT\ln x_1$，$\mu_2 = g_2(T,p) + RT\ln x_2$，其中 $g_i(T,p)$ 为纯 $i$ 组元的化学势，$x_i$ 是溶液中 $i$ 组元的摩尔分数。当物质的量分别为 $n_1,n_2$ 的两种纯液体在等温等压下合成理想溶液时，试证明混合前后：(a) 吉布斯函数的变化为 $\Delta G = RT(n_1\ln x_1 + n_2\ln x_2)$；(b) 体积不变，即 $\Delta V = 0$；(c) 熵变 $\Delta S = -R(n_1\ln x_1 + n_2\ln x_2)$；(d) 焓变 $\Delta H = 0$，因而没有混合热；(e) 内能变化为多少？

#### 答案与解析

**正确答案：(a) $\Delta G = RT(n_1\ln x_1 + n_2\ln x_2)$；(b) $\Delta V = 0$；(c) $\Delta S = -R(n_1\ln x_1 + n_2\ln x_2)$；(d) $\Delta H = 0$；(e) $\Delta U = 0$。**

混合前 $G_{\rm 初} = n_1g_1 + n_2g_2$，混合后 $G = n_1\mu_1 + n_2\mu_2 = n_1g_1 + n_2g_2 + RT(n_1\ln x_1 + n_2\ln x_2)$，(a) $\Delta G = RT(n_1\ln x_1 + n_2\ln x_2) < 0$（自发混合）。(b) $V = (\partial G/\partial p)_{T} = n_1(\partial g_1/\partial p) + n_2(\partial g_2/\partial p)$（$x_i$ 与 $p$ 无关），故 $\Delta V = 0$。(c) $S = -(\partial G/\partial T)_p = -n_1(\partial g_1/\partial T) - n_2(\partial g_2/\partial T) - R(n_1\ln x_1 + n_2\ln x_2)$，故 $\Delta S = -R(n_1\ln x_1 + n_2\ln x_2) > 0$（混合熵）。(d) $\Delta H = \Delta G + T\Delta S = 0$，没有混合热。(e) $\Delta U = \Delta H - p\Delta V = 0$。证毕。

## 题组六：第六章作业题（共6题）

### 第47题

#### 题目

（第六章作业题6-1，原6.1题）试根据式(6.2.13)证明：在体积 $V$ 内，在 $\varepsilon$ 到 $\varepsilon + d\varepsilon$ 的能量范围内，三维自由粒子的量子态数为 $D(\varepsilon)d\varepsilon = \frac{2\pi V}{h^3}(2m)^{3/2}\varepsilon^{1/2}d\varepsilon$。

#### 答案与解析

**正确答案：由相空间量子态数 $d^3q\,d^3p/h^3$，经动量球壳 $4\pi p^2dp$ 并用 $\varepsilon = p^2/2m$ 换元即得。**

相空间体积元 $d^3q\,d^3p$ 对应的量子态数为 $d^3q\,d^3p/h^3$（式(6.2.13)，未计自旋）。对坐标积分得体积 $V$；动量空间中 $p \sim p + dp$ 的球壳体积为 $4\pi p^2dp$，故动量壳层量子态数 $\frac{4\pi Vp^2}{h^3}dp$。$\varepsilon = p^2/2m$，$p = \sqrt{2m\varepsilon}$，$dp = \sqrt{m/2\varepsilon}\,d\varepsilon$，代入得 $D(\varepsilon)d\varepsilon = \frac{4\pi V}{h^3}\cdot 2m\varepsilon\cdot\sqrt{\frac{m}{2\varepsilon}}d\varepsilon = \frac{2\pi V}{h^3}(2m)^{3/2}\varepsilon^{1/2}d\varepsilon$，证毕。计入自旋简并 $g = 2$ 则为 $\frac{4\pi V}{h^3}(2m)^{3/2}\varepsilon^{1/2}d\varepsilon$。

### 第48题

#### 题目

（第六章作业题6-2，原6.2题）试证明，对于一维自由粒子，在长度 $L$ 内，在 $\varepsilon$ 到 $\varepsilon + d\varepsilon$ 的能量范围内，量子态数为 $D(\varepsilon)d\varepsilon = \frac{2L}{h}\left(\frac{m}{2\varepsilon}\right)^{1/2}d\varepsilon$。

#### 答案与解析

**正确答案：由 $dxdp/h$ 经 $dp = \sqrt{m/2\varepsilon}\,d\varepsilon$ 换元，并计正负动量两支即得。**

一维相空间元 $dxdp$ 对应量子态数 $dxdp/h$。对坐标积分得长度 $L$；动量 $|p| \sim |p| + dp$（正负两支）对应 $2L\,dp/h$。$\varepsilon = p^2/2m$，$dp = \sqrt{m/2\varepsilon}\,d\varepsilon$，代入得 $D(\varepsilon)d\varepsilon = \frac{2L}{h}\sqrt{\frac{m}{2\varepsilon}}d\varepsilon = \frac{2L}{h}\left(\frac{m}{2\varepsilon}\right)^{1/2}d\varepsilon$，证毕。

### 第49题

#### 题目

（第六章作业题6-3，原6.3题）试证明，对于二维自由粒子，在面积 $L^2$ 内，在 $\varepsilon$ 到 $\varepsilon + d\varepsilon$ 的能量范围内，量子态数为 $D(\varepsilon)d\varepsilon = \frac{2\pi L^2}{h^2}md\varepsilon$。

#### 答案与解析

**正确答案：由 $dxdydp_xdp_y/h^2$ 经极坐标 $p\,dp\,d\varphi$ 并用 $p\,dp = m\,d\varepsilon$ 换元即得。**

二维相空间元 $dxdydp_xdp_y$ 对应量子态数 $dxdydp_xdp_y/h^2$。对坐标积分得面积 $L^2$；动量用极坐标 $dp_xdp_y = p\,dp\,d\varphi$，对 $\varphi$ 积分得 $2\pi p\,dp$。$\varepsilon = p^2/2m$，$p\,dp = m\,d\varepsilon$，代入得 $D(\varepsilon)d\varepsilon = \frac{L^2}{h^2}\cdot 2\pi m\,d\varepsilon = \frac{2\pi L^2}{h^2}md\varepsilon$，态密度为常量，证毕。计入自旋 $g = 2$ 则为 $\frac{4\pi L^2}{h^2}md\varepsilon$。

### 第50题

#### 题目

（第六章作业题6-4，原6.4题）在极端相对论情形下，粒子的能量动量关系为 $\varepsilon = cp$。试求在体积 $V$ 内，在 $\varepsilon$ 到 $\varepsilon + d\varepsilon$ 的能量范围内三维粒子的量子态数。

#### 答案与解析

**正确答案：$\varepsilon \sim \varepsilon + d\varepsilon$ 内三维粒子的量子态数为 $\dfrac{4\pi V}{h^3c^3}\varepsilon^2d\varepsilon$（未计自旋）。**

动量球壳量子态数 $\frac{4\pi Vp^2}{h^3}dp$。极端相对论 $\varepsilon = cp$，$p = \varepsilon/c$，$dp = d\varepsilon/c$，代入得 $\frac{4\pi V}{h^3}\cdot\frac{\varepsilon^2}{c^2}\cdot\frac{d\varepsilon}{c} = \frac{4\pi V}{h^3c^3}\varepsilon^2d\varepsilon$，证毕。计入自旋 $g = 2$ 则为 $\frac{8\pi V}{h^3c^3}\varepsilon^2d\varepsilon$。

### 第51题

#### 题目

（第六章作业题6-5，原6.5题）设系统含有两种粒子，其粒子数分别为 $N$ 和 $N'$。粒子间的相互作用很弱，可以看作是近独立的。假设粒子可以分辨，处在一个个体量子态的粒子数不受限制。试证明，在平衡状态下两种粒子的最概然分布分别为 $a_l = \omega_le^{-\alpha - \beta\varepsilon_l}$ 和 $a_l' = \omega_l'e^{-\alpha' - \beta\varepsilon_l'}$，其中 $\varepsilon_l$ 和 $\varepsilon_l'$ 是两种粒子的能级，$\omega_l$ 和 $\omega_l'$ 是能级的简并度。讨论：如果把一种粒子看作一个子系统，系统由两个子系统组成，以上结果表明，互为热平衡的两个子系统具有相同的 $\beta$。

#### 答案与解析

**正确答案：约束下求 $\ln\Omega_1\Omega_2$ 极大得两玻耳兹曼分布，共用 $\beta$；热平衡两子系统 $\beta$（温度）相同。**

约束 $\sum a_l = N$、$\sum a_l' = N'$、$\sum a_l\varepsilon_l + \sum a_l'\varepsilon_l' = E$ 下求 $\ln\Omega_1\Omega_2$ 极大（$\Omega_1 = \frac{N!}{\prod a_l!}\prod\omega_l^{a_l}$，$\Omega_2$ 类似），拉氏乘子法得 $\ln(a_l/\omega_l) + \alpha + \beta\varepsilon_l = 0$、$\ln(a_l'/\omega_l') + \alpha' + \beta\varepsilon_l' = 0$，即 $a_l = \omega_le^{-\alpha - \beta\varepsilon_l}$、$a_l' = \omega_l'e^{-\alpha' - \beta\varepsilon_l'}$。讨论：两种粒子各自遵从玻耳兹曼分布，$\alpha,\alpha'$ 不同但共用 $\beta$，原因是两粒子可交换能量但不相互转化；把每种粒子看作一个子系统，热平衡时两子系统温度相等，而 $\beta$ 相同，可见 $\beta$ 是与温度有关的量（$\beta = 1/kT$）。

### 第52题

#### 题目

（第六章作业题6-6，原6.6题）同上题，如果粒子是玻色子或费米子，结果如何？

#### 答案与解析

**正确答案：玻色子得玻色分布 $a_l = \omega_l/(e^{\alpha + \beta\varepsilon_l} - 1)$、$a_l' = \omega_l'/(e^{\alpha' + \beta\varepsilon_l'} - 1)$，费米子得费米分布（分母 $-1$ 换 $+1$）；两分布仍共用 $\beta$，热平衡条件不变。**

粒子不可分辨时微观状态数改为 $W_{BE} = \prod\frac{(\omega_l + a_l - 1)!}{a_l!(\omega_l - 1)!}$（玻色子）或 $W_{FD} = \prod\frac{\omega_l!}{a_l!(\omega_l - a_l)!}$（费米子）。在相同约束下求极大，玻色子得 $a_l = \frac{\omega_l}{e^{\alpha + \beta\varepsilon_l} - 1}$、$a_l' = \frac{\omega_l'}{e^{\alpha' + \beta\varepsilon_l'} - 1}$；费米子得 $a_l = \frac{\omega_l}{e^{\alpha + \beta\varepsilon_l} + 1}$、$a_l' = \frac{\omega_l'}{e^{\alpha' + \beta\varepsilon_l'} + 1}$。两种粒子的 $\alpha,\alpha'$ 仍不同（粒子数分别守恒），但仍共用同一个 $\beta$，即互为热平衡的两子系统温度相同，结论与可分辨情形一致。

## 题组七：第七章作业题（共8题）

### 第53题

#### 题目

（第七章作业题7-1，原7.1题）试根据公式 $p = -\sum_l a_l\frac{\partial\varepsilon_l}{\partial V}$ 证明，对于非相对论粒子 $\varepsilon = \frac{p^2}{2m} = \frac{1}{2m}\left(\frac{2\pi\hbar}{L}\right)^2(n_x^2 + n_y^2 + n_z^2)$（$n_x,n_y,n_z = 0,\pm1,\pm2,\cdots$），有 $p = \frac{2}{3}\frac{U}{V}$。上述结论对于玻耳兹曼分布、玻色分布和费米分布都成立。

#### 答案与解析

**正确答案：$\varepsilon_l \propto V^{-2/3}$，$\frac{\partial\varepsilon_l}{\partial V} = -\frac{2}{3}\frac{\varepsilon_l}{V}$，故 $p = \frac{2}{3}\frac{U}{V}$；推导未用分布形式，故三种分布都成立。**

周期边界下单粒子能级 $\varepsilon_l = \frac{1}{2m}\left(\frac{2\pi\hbar}{L}\right)^2(n_x^2 + n_y^2 + n_z^2) \propto L^{-2} = V^{-2/3}$，故 $\frac{\partial\varepsilon_l}{\partial V} = -\frac{2}{3}\frac{\varepsilon_l}{V}$。压强 $p = -\sum_l a_l\frac{\partial\varepsilon_l}{\partial V} = \frac{2}{3V}\sum_l a_l\varepsilon_l = \frac{2}{3}\frac{U}{V}$。推导只用了能级随体积的标度关系，未涉及 $a_l$ 的具体分布形式，故对玻耳兹曼分布、玻色分布、费米分布都成立，证毕。

### 第54题

#### 题目

（第七章作业题7-2，原7.2题）试根据公式 $p = -\sum_l a_l\frac{\partial\varepsilon_l}{\partial V}$ 证明，对于极端相对论粒子 $\varepsilon = cp = c\frac{2\pi\hbar}{L}(n_x^2 + n_y^2 + n_z^2)^{1/2}$（$n_x,n_y,n_z = 0,\pm1,\pm2,\cdots$），有 $p = \frac{1}{3}\frac{U}{V}$。上述结论对于玻耳兹曼分布、玻色分布和费米分布都成立。

#### 答案与解析

**正确答案：$\varepsilon_l \propto V^{-1/3}$，$\frac{\partial\varepsilon_l}{\partial V} = -\frac{1}{3}\frac{\varepsilon_l}{V}$，故 $p = \frac{1}{3}\frac{U}{V}$；与分布形式无关，三种分布都成立。**

极端相对论 $\varepsilon_l = c\frac{2\pi\hbar}{L}(n_x^2 + n_y^2 + n_z^2)^{1/2} \propto L^{-1} = V^{-1/3}$，故 $\frac{\partial\varepsilon_l}{\partial V} = -\frac{1}{3}\frac{\varepsilon_l}{V}$。$p = -\sum_l a_l\frac{\partial\varepsilon_l}{\partial V} = \frac{1}{3V}\sum_l a_l\varepsilon_l = \frac{1}{3}\frac{U}{V}$。同样未用分布形式，对三种分布都成立，证毕（光子气体 $pV = U/3$ 即其特例）。

### 第55题

#### 题目

（第七章作业题；原截图未印编号）已知粒子遵从经典玻耳兹曼分布，其能量表达式为 $\varepsilon = \frac{1}{2m}(p_x^2 + p_y^2 + p_z^2) + ax^2 + bx$，其中 $a,b$ 是常量，求粒子的平均能量。

#### 答案与解析

**正确答案：粒子的平均能量 $\bar{\varepsilon} = 2kT - \dfrac{b^2}{4a}$（要求 $a > 0$）。**

动能三项是独立平方项，贡献 $3kT/2$。$ax^2 + bx = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a}$，配方后平方项贡献 $kT/2$，常数贡献 $-b^2/4a$。相加得 $\bar{\varepsilon} = \frac{3kT}{2} + \frac{kT}{2} - \frac{b^2}{4a} = 2kT - \frac{b^2}{4a}$。$a > 0$ 保证配分函数收敛。

### 第56题

#### 题目

（第七章作业题7-21，原7.17题）气柱的高度为 $H$，处在重力场中。试证明此气柱的内能和热容为 $U = U_0 + NkT - \frac{NmgH}{e^{mgH/kT} - 1}$，$C_V = C_V^0 + Nk - \frac{N(mgH)^2e^{mgH/kT}}{(e^{mgH/kT} - 1)^2}\frac{1}{kT^2}$。

#### 答案与解析

**正确答案：$Z_1 = \dfrac{A}{\lambda^3}\dfrac{kT}{mg}(1 - e^{-\beta mgH})$，$U = -N\partial\ln Z_1/\partial\beta = U_0 + NkT - \dfrac{NmgH}{e^{mgH/kT} - 1}$（$U_0 = 3NkT/2$），$C_V = \partial U/\partial T$ 即得。**

单分子 $\varepsilon = p^2/2m + mgz$，$Z_1 = \frac{1}{h^3}\int e^{-\beta\varepsilon}d^3pd^3q = \frac{A}{\lambda^3}\cdot\frac{kT}{mg}(1 - e^{-\beta mgH})$（$A$ 为底面积，$\lambda = h/\sqrt{2\pi mkT}$）。$\ln Z_1 = -\frac{5}{2}\ln\beta - \ln(1 - e^{-\beta mgH}) + \text{const}$（$T$ 相关部分），$U = -N\frac{\partial\ln Z_1}{\partial\beta} = \frac{5}{2}NkT - \frac{NmgH}{e^{mgH/kT} - 1} = U_0 + NkT - \frac{NmgH}{e^{mgH/kT} - 1}$，其中 $U_0 = \frac{3}{2}NkT$。$C_V = \left(\frac{\partial U}{\partial T}\right) = C_V^0 + Nk - \frac{N(mgH)^2e^{mgH/kT}}{(e^{mgH/kT} - 1)^2}\frac{1}{kT^2}$，其中 $C_V^0 = \frac{3}{2}Nk$，证毕。$H \to \infty$ 时 $U \to \frac{5}{2}NkT$、$C_V \to \frac{5}{2}Nk$。

### 第57题

#### 题目

（第七章作业题7-22，原7.18题）试求双原子分子理想气体的振动熵。

#### 答案与解析

**正确答案：振动熵 $S^V = Nk\dfrac{\theta_V/T}{e^{\theta_V/T} - 1} - Nk\ln\left(1 - e^{-\theta_V/T}\right)$，$\theta_V = \hbar\omega/k$。**

振动配分函数 $Z_1^V = e^{-\beta\hbar\omega/2}/(1 - e^{-\beta\hbar\omega})$，$S^V = Nk\left(\ln Z_1^V - \beta\frac{\partial\ln Z_1^V}{\partial\beta}\right) = Nk\left[\frac{\beta\hbar\omega}{e^{\beta\hbar\omega} - 1} - \ln(1 - e^{-\beta\hbar\omega})\right]$。引入 $\theta_V = \hbar\omega/k$ 即得上式。常温 $T \ll \theta_V$ 时 $S^V \to 0$（冻结），高温时趋于经典值。

### 第58题

#### 题目

（第七章作业题7-23，原7.19题）对于双原子分子，常温下 $kT$ 远大于转动的能级间距。试求双原子分子理想气体的转动熵。

#### 答案与解析

**正确答案：转动熵 $S^r = Nk\left[\ln\dfrac{T}{\sigma\theta_r} + 1\right]$，$\theta_r = \hbar^2/2Ik$ 为转动特征温度，$\sigma$ 为对称数（异核1，同核2）。**

常温 $kT \gg \hbar^2/2I$ 时转动配分函数可用积分近似，$Z_1^r = \frac{1}{\sigma}\frac{T}{\theta_r}$（$\sigma$ 为对称数）。$S^r = Nk\left(\ln Z_1^r - \beta\frac{\partial\ln Z_1^r}{\partial\beta}\right) = Nk\left[\ln\frac{T}{\sigma\theta_r} + 1\right]$。异核分子 $\sigma = 1$，同核分子 $\sigma = 2$。

### 第59题

#### 题目

（第七章作业题，原7.20题；原截图未印编号，按顺序与内容判定）试求爱因斯坦固体的熵。

#### 答案与解析

**正确答案：爱因斯坦固体熵 $S = 3Nk\left[\dfrac{\theta_E/T}{e^{\theta_E/T} - 1} - \ln\left(1 - e^{-\theta_E/T}\right)\right]$，$\theta_E = \hbar\omega/k$。**

爱因斯坦模型 $3N$ 个同频率振子，单振子 $Z_1 = e^{-\beta\hbar\omega/2}/(1 - e^{-\beta\hbar\omega})$。$S = 3Nk\left(\ln Z_1 - \beta\frac{\partial\ln Z_1}{\partial\beta}\right) = 3Nk\left[\frac{\beta\hbar\omega}{e^{\beta\hbar\omega} - 1} - \ln(1 - e^{-\beta\hbar\omega})\right]$，引入 $\theta_E = \hbar\omega/k$ 即得上式。高温趋于 $3Nk[\ln(T/\theta_E) + 1]$（经典），低温趋于零。

### 第60题

#### 题目

（第七章作业题7-27，原7.21题，略有改动）定域系统含有 $N$ 个近独立粒子，每个粒子有两个非简并能级 $\varepsilon_0$ 和 $\varepsilon_1$（$\varepsilon_1 > \varepsilon_0$）。求在温度为 $T$ 的热平衡状态下粒子在两能级的分布，以及系统的内能和熵。讨论在低温和高温极限下的结果。

#### 答案与解析

**正确答案：分布 $a_0 = \dfrac{N}{1 + e^{-\beta\delta}}$、$a_1 = \dfrac{N}{e^{\beta\delta} + 1}$（$\delta = \varepsilon_1 - \varepsilon_0$）；内能 $U = N\varepsilon_0 + \dfrac{N\delta}{e^{\beta\delta} + 1}$；熵 $S = Nk\ln(1 + e^{-\beta\delta}) + Nk\dfrac{\beta\delta}{e^{\beta\delta} + 1}$；低温 $S \to 0$、$U \to N\varepsilon_0$，高温 $S \to Nk\ln2$、$U \to N(\varepsilon_0 + \varepsilon_1)/2$。**

$Z_1 = e^{-\beta\varepsilon_0} + e^{-\beta\varepsilon_1}$，$a_0 = \frac{N}{Z_1}e^{-\beta\varepsilon_0} = \frac{N}{1 + e^{-\beta\delta}}$，$a_1 = \frac{N}{e^{\beta\delta} + 1}$，$\delta = \varepsilon_1 - \varepsilon_0$。内能 $U = a_0\varepsilon_0 + a_1\varepsilon_1 = N\varepsilon_0 + \frac{N\delta}{e^{\beta\delta} + 1}$。熵 $S = Nk[\ln Z_1 - \beta\partial\ln Z_1/\partial\beta] = Nk\ln(1 + e^{-\beta\delta}) + Nk\frac{\beta\delta}{e^{\beta\delta} + 1}$。低温 $T \to 0$：$a_0 \to N$、$a_1 \to 0$，$U \to N\varepsilon_0$，$S \to 0$；高温 $T \to \infty$：$a_0 = a_1 = N/2$，$U \to N(\varepsilon_0 + \varepsilon_1)/2$，$S \to Nk\ln2$。

## 题组八：第八章作业题（共3题）

### 第61题

#### 题目

（第八章作业题8-19，原8.18题）试求在极端相对论条件下自由电子气体在 $0K$ 时的费米能量、内能和简并压。

#### 答案与解析

**正确答案：计自旋 $g = 2$；费米能 $\varepsilon_F = \left(\dfrac{3Nh^3c^3}{8\pi V}\right)^{1/3}$；内能 $U_0 = \dfrac{3}{4}N\varepsilon_F$；简并压 $p_0 = \dfrac{N\varepsilon_F}{4V}$。**

极端相对论态密度（含自旋）$D(\varepsilon) = \frac{8\pi V}{h^3c^3}\varepsilon^2$。$0K$ 时 $N = \frac{8\pi V}{h^3c^3}\int_0^{\varepsilon_F}\varepsilon^2d\varepsilon = \frac{8\pi V}{3h^3c^3}\varepsilon_F^3$，解得 $\varepsilon_F = \left(\frac{3Nh^3c^3}{8\pi V}\right)^{1/3}$。内能 $U_0 = \frac{8\pi V}{h^3c^3}\int_0^{\varepsilon_F}\varepsilon^3d\varepsilon = \frac{3}{4}N\varepsilon_F$。简并压 $p_0 = -\left(\frac{\partial U_0}{\partial V}\right)_N = \frac{U_0}{3V} = \frac{N\varepsilon_F}{4V}$。

### 第62题

#### 题目

（第八章作业题8-20，原8.19题）假设自由电子在二维平面上运动，面密度为 $n$。试求 $0K$ 时二维电子气体的费米能量、内能和简并压。

#### 答案与解析

**正确答案：费米能量 $\varepsilon_F = \dfrac{nh^2}{4\pi m}$；内能 $U_0 = \dfrac{1}{2}N\varepsilon_F$（$N = nA$）；简并压 $p_0 = \dfrac{n\varepsilon_F}{2} = \dfrac{n^2h^2}{8\pi m}$。**

二维态密度（含自旋）$D(\varepsilon) = 4\pi Am/h^2$ 为常量。$0K$ 时 $N = \frac{4\pi Am}{h^2}\varepsilon_F$，面密度 $n = N/A$，得 $\varepsilon_F = \frac{nh^2}{4\pi m}$。内能 $U_0 = \frac{4\pi Am}{h^2}\cdot\frac{\varepsilon_F^2}{2} = \frac{1}{2}N\varepsilon_F$。二维简并压 $p_0 = -\left(\frac{\partial U_0}{\partial A}\right)_N = \frac{n\varepsilon_F}{2} = \frac{n^2h^2}{8\pi m}$。

### 第63题

#### 题目

（第八章作业题8-22，原8.21题）试根据热力学公式 $S = \int\frac{C_V}{T}dT$，求低温下金属中自由电子气体的熵。

#### 答案与解析

**正确答案：低温电子气熵 $S = \dfrac{\pi^2}{2}Nk\dfrac{T}{T_F}$（$T_F = \varepsilon_F/k$ 为费米温度）。**

低温下金属自由电子热容 $C_V = \frac{\pi^2}{2}Nk\frac{T}{T_F}$（与 $T$ 成正比，只有费米面附近电子被激发）。由 $S = \int_0^T\frac{C_V}{T'}dT' = \int_0^T\frac{\pi^2}{2}Nk\frac{dT'}{T_F} = \frac{\pi^2}{2}Nk\frac{T}{T_F}$。$T \to 0$ 时 $S \to 0$，满足热力学第三定律；$S$ 与 $T$ 成正比是费米液体的重要特征。