# exam-recall-collection

> 来源：`复习资料全/真题和例题/以上试题合集（无10）.pdf`（共17页；其中2020年A卷照片6页、2014A卷回忆1页、2008A/B卷、2009B卷、2014A卷、无名套卷一/二、2015B卷各页均与已收录试卷题目相同，未重复收录；本文件收录其中三套不重复的回忆卷，28题；卷面无答案）

## 题组一：回忆套卷A（共9题；原计算第5题回忆者表示记不清，未收录）

### 第1题

#### 题目

（回忆套卷A简答1）热力学四大定律及数学表示。

#### 答案与解析

**正确答案：第零定律 $T_A = T_B = T_C$（热平衡传递性）；第一定律 $dU = đQ + đW$；第二定律 $dS \ge đQ/T$；第三定律 $\lim_{T\to 0}(\Delta S)_T = 0$。**

热力学第零定律：分别与第三个物体达到热平衡的两个物体彼此也处于热平衡，定义了温度。第一定律：能量守恒，$dU = đQ + đW$。第二定律：宏观过程有方向性，数学表述为克劳修斯不等式 $dS \ge đQ/T$（孤立系 $\Delta S \ge 0$）。第三定律：$\lim_{T\to 0}(\Delta S)_T = 0$，绝对零度不可达到。

### 第2题

#### 题目

（回忆套卷A简答2）水的三相点条件；共存的是哪三相？有何特点？

#### 答案与解析

**正确答案：水的三相点 $T = 273.16\,{\rm K}$（$0.01^\circ{\rm C}$）、$p = 611\,{\rm Pa}$；固、液、气三相共存；自由度为零，温压完全确定。**

水的三相点是固、液、气三相平衡共存的状态，条件为温度 $T = 273.16\,{\rm K}$（$0.01^\circ{\rm C}$）、压强 $p = 611\,{\rm Pa}$。特点：三相的温度、压强、化学势分别相等；由相律 $f = 1 - 3 + 2 = 0$，自由度为零，温度和压强完全确定，常作为热力学温标的固定点。

### 第3题

#### 题目

（回忆套卷A简答3）什么是系综？统计物理的基本假设？

#### 答案与解析

**正确答案：系综是大量结构相同、宏观条件相同的独立系统集合；基本假设是等概率原理。**

统计系综是为计算宏观量而引入的大量假想系统的集合，每个系统与所研究系统结构完全相同、处于相同的宏观条件。平衡态统计物理的基本假设是等概率原理：处于平衡态的孤立系统，各个可能的微观状态出现的概率相等，$\rho_s = 1/\Omega$。

### 第4题

#### 题目

（回忆套卷A简答4）能量均分定理？$\varepsilon = \frac{1}{2m}(p_x^2 + p_y^2 + p_z^2) + a(x^2 + y^2 + z^2) + bx$ 的平均能量。

#### 答案与解析

**正确答案：均分定理指经典平衡系统每独立平方项平均值为 $kT/2$；该粒子平均能量 $\bar{\varepsilon} = 3kT - \dfrac{b^2}{4a}$（$a > 0$）。**

动能三项贡献 $3kT/2$；$a(x^2+y^2+z^2) = ax^2 + ay^2 + az^2$ 是三个平方项，贡献 $3kT/2$；$bx$ 配方：$ax^2 + bx = a(x + b/2a)^2 - b^2/4a$，常数贡献 $-b^2/4a$（平方项已计入 $3kT/2$ 中）。相加得 $\bar{\varepsilon} = 3kT - \frac{b^2}{4a}$。

### 第5题

#### 题目

（回忆套卷A简答5）玻耳兹曼、玻色统计、费米统计求最概然分布及微观状态数。

#### 答案与解析

**正确答案：玻尔兹曼分布 $a_l = \omega_le^{-\alpha - \beta\varepsilon_l}$、$W_{MB} = \frac{N!}{\prod a_l!}\prod\omega_l^{a_l}$；玻色分布 $a_l = \omega_l/(e^{\alpha + \beta\varepsilon_l} - 1)$、$W_{BE} = \prod\frac{(\omega_l + a_l - 1)!}{a_l!(\omega_l - 1)!}$；费米分布 $a_l = \omega_l/(e^{\alpha + \beta\varepsilon_l} + 1)$、$W_{FD} = \prod\frac{\omega_l!}{a_l!(\omega_l - a_l)!}$。**

在约束 $\sum a_l = N$、$\sum a_l\varepsilon_l = E$ 下分别对三类微观状态数求极大（拉氏乘子法），即得三种最概然分布。玻尔兹曼系统粒子可分辨，$W_{MB} = \frac{N!}{\prod_l a_l!}\prod_l\omega_l^{a_l}$；玻色子单态占据不限，$W_{BE} = \prod_l\frac{(\omega_l + a_l - 1)!}{a_l!(\omega_l - 1)!}$；费米子单态至多一个，$W_{FD} = \prod_l\frac{\omega_l!}{a_l!(\omega_l - a_l)!}$。经典极限下后两者都趋于玻尔兹曼分布。

### 第6题

#### 题目

（回忆套卷A计算1；回忆字迹潦草，第(1)问据上下文还原为由 $dH$ 导出的麦氏关系）(1) 证明麦克斯韦关系 $\left(\frac{\partial T}{\partial p}\right)_S = \left(\frac{\partial V}{\partial S}\right)_p$；(2) 证明 $\left(\frac{\partial U}{\partial V}\right)_T = T\left(\frac{\partial p}{\partial T}\right)_V - p$。

#### 答案与解析

**正确答案：(1) 由 $dH = TdS + Vdp$ 交叉求导即得；(2) 由 $dU = TdS - pdV$ 及 $\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial p}{\partial T}\right)_V$ 即得。**

(1) $dH = TdS + Vdp$，$\left(\frac{\partial H}{\partial S}\right)_p = T$，$\left(\frac{\partial H}{\partial p}\right)_S = V$，$\frac{\partial^2H}{\partial p\partial S} = \frac{\partial^2H}{\partial S\partial p}$ 即得 $\left(\frac{\partial T}{\partial p}\right)_S = \left(\frac{\partial V}{\partial S}\right)_p$。(2) $\left(\frac{\partial U}{\partial V}\right)_T = T\left(\frac{\partial S}{\partial V}\right)_T - p = T\left(\frac{\partial p}{\partial T}\right)_V - p$，即能态方程。

### 第7题

#### 题目

（回忆套卷A计算2；回忆字迹潦草，据可辨认关键词还原）绝热条件下一定量气体自由膨胀，体积由 $V_1$ 变到 $V_2$（压强由 $P_1$ 变为 $P_2$），求系统内能、熵变及末平衡态的温度和压强（按理想气体求解）。

#### 答案与解析

**正确答案：内能不变 $\Delta U = 0$，末温 $T_2 = T_1$，末压 $p_2 = p_1V_1/V_2$，熵变 $\Delta S = Nk\ln(V_2/V_1)$。**

绝热自由膨胀 $Q = 0$、$W = 0$，故 $\Delta U = 0$；理想气体内能只与温度有关，末平衡态温度 $T_2 = T_1$。由物态方程 $p_2V_2 = p_1V_1$，末压强 $p_2 = p_1V_1/V_2$。熵是态函数，用可逆等温连接，$\Delta S = Nk\ln(V_2/V_1) > 0$。

### 第8题

#### 题目

（回忆套卷A计算3）极端相对论二维自由粒子，$\varepsilon = cp$：(1) 单位面积内 $\varepsilon$ 到 $\varepsilon + d\varepsilon$ 能量范围内的量子数；(2) 求费米能级、内能、简并压。

#### 答案与解析

**正确答案：计自旋 $g = 2$；(1) 单位面积量子态数 $\dfrac{4\pi}{h^2c^2}\varepsilon\,d\varepsilon$；(2) $0K$ 时 $\varepsilon_F = hc\sqrt{\dfrac{n}{2\pi}}$（$n = N/A$ 为面密度），$U_0 = \dfrac{2}{3}N\varepsilon_F$，简并压 $p_0 = \dfrac{N\varepsilon_F}{3A}$。**

(1) 二维动量环 $2\pi p\,dp$，计自旋 $g = 2$，单位面积量子态数 $\frac{4\pi p\,dp}{h^2}$。$\varepsilon = cp$，$p\,dp = \varepsilon\,d\varepsilon/c^2$，故单位面积内 $\varepsilon \sim \varepsilon + d\varepsilon$ 量子态数 $\frac{4\pi}{h^2c^2}\varepsilon\,d\varepsilon$。(2) $0K$ 时 $N = \frac{4\pi A}{h^2c^2}\int_0^{\varepsilon_F}\varepsilon\,d\varepsilon = \frac{2\pi A}{h^2c^2}\varepsilon_F^2$，面密度 $n = N/A$，得 $\varepsilon_F = hc\sqrt{n/2\pi}$。内能 $U_0 = \frac{4\pi A}{h^2c^2}\int_0^{\varepsilon_F}\varepsilon^2d\varepsilon = \frac{2}{3}N\varepsilon_F$。二维简并压 $p_0 = -\left(\frac{\partial U_0}{\partial A}\right)_N = \frac{U_0}{2A} = \frac{N\varepsilon_F}{3A}$。

### 第9题

#### 题目

（回忆套卷A计算4）基态 $\varepsilon_1$，第一激发态 $\varepsilon_2$，能级简并度分别为 $g_1 = 1$、$g_2 = 3$（$\varepsilon_2 > \varepsilon_1$）。求：(1) 内能、熵；(2) 第一激发态的几率。

#### 答案与解析

**正确答案：$Z_1 = e^{-\beta\varepsilon_1} + 3e^{-\beta\varepsilon_2}$；(1) 内能 $U = N\dfrac{\varepsilon_1e^{-\beta\varepsilon_1} + 3\varepsilon_2e^{-\beta\varepsilon_2}}{Z_1}$，熵 $S = Nk(\ln Z_1 + \beta\bar{\varepsilon})$（$\bar{\varepsilon} = U/N$）；(2) 第一激发态几率 $P_2 = 3e^{-\beta\varepsilon_2}/Z_1$。**

单粒子配分函数 $Z_1 = g_1e^{-\beta\varepsilon_1} + g_2e^{-\beta\varepsilon_2} = e^{-\beta\varepsilon_1} + 3e^{-\beta\varepsilon_2}$。(1) 内能 $U = -N\partial\ln Z_1/\partial\beta = N\frac{\varepsilon_1e^{-\beta\varepsilon_1} + 3\varepsilon_2e^{-\beta\varepsilon_2}}{Z_1}$，熵 $S = Nk[\ln Z_1 - \beta\partial\ln Z_1/\partial\beta] = Nk(\ln Z_1 + \beta\bar{\varepsilon})$。(2) 第一激发态占据几率 $P_2 = g_2e^{-\beta\varepsilon_2}/Z_1 = 3e^{-\beta\varepsilon_2}/Z_1$，低温趋于0、高温趋于 $3/4$。

## 题组二：2016年B卷回忆版（共9题；简答第4题及计算第1问第(2)小问字迹无法辨认，未收录）

### 第10题

#### 题目

（2016B简答1）什么是近独立粒子？常见的三种粒子即是什么？有什么特点和关系？

#### 答案与解析

**正确答案：近独立粒子指相互作用可忽略的粒子；常见三种是费米子、玻色子、定域（玻耳兹曼）粒子；费米子遵从泡利原理、玻色子单态占据不限，经典极限下都遵从玻耳兹曼分布。**

近独立粒子指粒子间相互作用很弱、平均相互作用能远小于单粒子平均能量、可忽略相互作用的粒子。常见的三种粒子是：费米子（自旋半整数，遵从泡利不相容原理，单量子态至多一个粒子），玻色子（自旋整数，不受泡利原理约束，可大量占据同一量子态），定域粒子（可分辨的近独立粒子，遵从玻耳兹曼分布）。特点：费米系统有简并压、零点能，玻色系统可发生玻色—爱因斯坦凝聚。关系：在经典极限条件 $e^\alpha \gg 1$ 下，费米分布、玻色分布都趋于玻耳兹曼分布。

### 第11题

#### 题目

（2016B简答2）什么是玻色、爱因斯坦凝聚？这种分布有何特点？

#### 答案与解析

**正确答案：$T < T_c$ 时宏观数量级粒子占据 $\varepsilon = 0$ 最低能级的现象称为玻色—爱因斯坦凝聚；特点是化学势为零，凝聚体对内能、压强、熵无贡献。**

理想玻色气体降温到临界温度 $T_c$ 以下时，宏观数量级的粒子凝聚到能量最低的单粒子态，形成玻色—爱因斯坦凝聚。特点：凝聚体的化学势为零；凝聚体处在单一量子态，对系统内能、压强、熵都没有贡献（$T = 0$ 时三者均为零）；系统的宏观性质由激发态粒子决定；是一种纯粹由量子统计效应导致的相变。

### 第12题

#### 题目

（2016B简答3）常见的系综有哪三种？它们之间有什么关系？

#### 答案与解析

**正确答案：微正则、正则、巨正则三种系综；正则可看作微正则的子系统，巨正则可看作粒子数可变的正则系综；热力学极限下三者等价。**

常见的系综有三种：微正则系综（孤立系，$E,V,N$ 一定，等概率分布），正则系综（$T,V,N$ 一定，玻尔兹曼因子分布），巨正则系综（$T,V,\mu$ 一定，巨正则分布）。它们之间的关系：正则系综可看作从微正则系综（孤立系＋大热源）中取出的子系统，巨正则系综是粒子数也可变的正则系综的推广；在热力学极限下三种系综给出的宏观热力学量相同，称为系综等价。

### 第13题

#### 题目

（2016B简答5）(1) 单元系平衡条件；(2) 相变分类和判断；(3) 用吉布斯相律问三元系最多可有几相？

#### 答案与解析

**正确答案：(1) 各相 $T$、$p$、$\mu$ 分别相等；(2) 按化学势偏导数连续级数判断属几级相变；(3) 三元系最多五相。**

(1) 单元系复相平衡条件：热平衡 $T^\alpha = T^\beta$，力学平衡 $p^\alpha = p^\beta$，相变平衡 $\mu^\alpha = \mu^\beta$。(2) 相变分类和判断：按艾伦菲斯特分类，相变点化学势连续、一阶偏导数突变的是第一级相变，化学势及一阶偏导数连续、二阶偏导数突变的是第二级相变，二级以上统称连续相变。(3) 由吉布斯相律 $f = K - \varphi + 2 \ge 0$，三元系（$K = 3$）最多可有 $\varphi = 5$ 相共存。

### 第14题

#### 题目

（2016B计算1；第(2)小问字迹无法辨认，未收录）$N$ 个磁性原子构成三能级系统（能级 $-\mu B,0,\mu B$），写出该系统的配分函数（回忆字迹潦草，据第(3)问还原）；(3) 求出系统的最大熵与最小熵。

#### 答案与解析

**正确答案：单原子配分函数 $Z_1 = 1 + 2\cosh(\beta\mu B)$，系统 $Z = Z_1^N$；最大熵 $Nk\ln3$（高温或零场完全无序态），最小熵 $0$（绝对零度全平行基态）。**

三能级 $- \mu B$、$0$、$+\mu B$，单原子配分函数 $Z_1 = e^{\beta\mu B} + 1 + e^{-\beta\mu B} = 1 + 2\cosh(\beta\mu B)$，系统 $Z = Z_1^N$。熵 $S = Nk[\ln Z_1 - \beta\partial\ln Z_1/\partial\beta]$。$T \to \infty$（或 $B \to 0$）时三取向等概率，微观态数 $3^N$，最大熵 $S_{\max} = Nk\ln3$，对应完全无序态；$T \to 0$ 时全部平行外场，微观态唯一，最小熵 $S_{\min} = 0$，对应基态。

### 第15题

#### 题目

（2016B计算2）费米系统，已知粒子质量 $m$，运动在：(1) 面积 $S$ 平面；(2) 体积 $V$ 内。求：①态密度 $D(\varepsilon)$；②费米能、内能、简并压。

#### 答案与解析

**正确答案：计自旋 $g = 2$；二维 $D(\varepsilon) = 4\pi Sm/h^2$，$\varepsilon_F = Nh^2/4\pi Sm$，$U_0 = N\varepsilon_F/2$，$p_0 = N\varepsilon_F/2S$；三维 $D(\varepsilon) = \frac{4\pi V}{h^3}(2m)^{3/2}\varepsilon^{1/2}$，$\varepsilon_F = \left(\frac{3Nh^3}{8\pi V}\right)^{2/3}\frac{1}{2m}$，$U_0 = 3N\varepsilon_F/5$，$p_0 = 2N\varepsilon_F/5V$。**

(1) 二维面积 $S$：$\varepsilon \sim \varepsilon + d\varepsilon$ 量子态数 $\frac{4\pi Sm}{h^2}d\varepsilon$（含自旋），态密度为常量。$0K$ 时 $N = \frac{4\pi Sm}{h^2}\varepsilon_F$，得 $\varepsilon_F = \frac{Nh^2}{4\pi Sm}$；内能 $U_0 = \frac{4\pi Sm}{h^2}\cdot\frac{\varepsilon_F^2}{2} = \frac{1}{2}N\varepsilon_F$；简并压 $p_0 = -\left(\frac{\partial U_0}{\partial S}\right)_N = \frac{N\varepsilon_F}{2S}$。(2) 三维体积 $V$：$D(\varepsilon) = \frac{4\pi V}{h^3}(2m)^{3/2}\varepsilon^{1/2}$，$\varepsilon_F = \left(\frac{3Nh^3}{8\pi V}\right)^{2/3}\frac{1}{2m}$，$U_0 = \frac{3}{5}N\varepsilon_F$，$p_0 = \frac{2U_0}{3V} = \frac{2N\varepsilon_F}{5V}$。

### 第16题

#### 题目

（2016B计算3）(1) 用正则系综导出物态方程；(2) 证明 $\overline{E^2} - \bar{E}^2 = -\frac{\partial\bar{E}}{\partial\beta}$；(3) 计算该气体的能量涨落。

#### 答案与解析

**正确答案：(1) 单原子理想气体 $pV = NkT$；(2) 由 $Z = \sum_se^{-\beta E_s}$ 求导，$\overline{E^2} - \bar{E}^2 = \frac{\partial^2\ln Z}{\partial\beta^2} = -\frac{\partial\bar{E}}{\partial\beta} = kT^2C_V$；(3) 该气体能量涨落 $\frac{3}{2}N(kT)^2$。**

(1) 单原子理想气体 $Z_1 = V/\lambda^3$，$F = -NkT[\ln(V/N\lambda^3) + 1]$，$p = -(\partial F/\partial V)_{T,N} = NkT/V$，即 $pV = NkT$。(2) $\bar{E} = -\partial\ln Z/\partial\beta$，$\overline{E^2} = \frac{1}{Z}\partial^2Z/\partial\beta^2$，相减得 $\overline{E^2} - \bar{E}^2 = \partial^2\ln Z/\partial\beta^2 = -\partial\bar{E}/\partial\beta = kT^2(\partial\bar{E}/\partial T) = kT^2C_V$。(3) 单原子理想气体 $\bar{E} = 3NkT/2$，$C_V = 3Nk/2$，能量涨落 $\overline{(\Delta E)^2} = kT^2\cdot\frac{3}{2}Nk = \frac{3}{2}N(kT)^2$。

### 第17题

#### 题目

（2016B计算4）$\alpha = \frac{nR}{pV}$（原卷如此），$\kappa_T = \frac{1}{p} + \frac{a}{V}$，求物态方程。

#### 答案与解析

**正确答案：物态方程 $pV = nRT - \dfrac{a}{2}p^2 + C$（$C$ 为积分常数，常取为零）。**

$\left(\frac{\partial V}{\partial T}\right)_p = V\alpha = \frac{nR}{p}$，$\left(\frac{\partial V}{\partial p}\right)_T = -V\kappa_T = -\frac{V}{p} - a$。检验：$\frac{\partial}{\partial p}\left(\frac{nR}{p}\right) = -\frac{nR}{p^2} = \frac{\partial}{\partial T}\left(-\frac{V}{p} - a\right)$，恰当。$dV = \frac{nR}{p}dT - \left(\frac{V}{p} + a\right)dp$，乘 $p$ 得 $d(pV) = nRdT - ap\,dp$，积分得 $pV = nRT - \frac{a}{2}p^2 + C$。$a \to 0$、$C \to 0$ 时回到理想气体。

### 第18题

#### 题目

（2016B计算5）(1) 写出 $H$、$F$、$G$ 定义式；(2) 由 $dU = TdS - pdV$ 导出 $dH$、$dF$、$dG$；(3) 证明 $S = \int\left[\left(\frac{C_V}{T}\right)_VdT + \left(\frac{\partial p}{\partial T}\right)_VdV\right] + S_0$。

#### 答案与解析

**正确答案：(1) $H = U + pV$，$F = U - TS$，$G = U - TS + pV$；(2) $dH = TdS + Vdp$，$dF = -SdT - pdV$，$dG = -SdT + Vdp$；(3) 由 $dS = \frac{C_V}{T}dT + \left(\frac{\partial p}{\partial T}\right)_VdV$ 积分即得。**

(1) 焓 $H = U + pV$，自由能 $F = U - TS$，吉布斯函数 $G = U - TS + pV$。(2) 求微分并代入 $dU = TdS - pdV$ 即得三式。(3) $dS = \left(\frac{\partial S}{\partial T}\right)_VdT + \left(\frac{\partial S}{\partial V}\right)_TdV = \frac{C_V}{T}dT + \left(\frac{\partial p}{\partial T}\right)_VdV$（麦氏关系），积分得 $S = \int\left[\frac{C_V}{T}dT + \left(\frac{\partial p}{\partial T}\right)_VdV\right] + S_0$。

## 题组三：17级热统A卷回忆版（共10题）

### 第19题

#### 题目

（17级A简答1）热力学第二定律内容及数学表达式。(1) 设计热力学过程使系统和外界的总熵变为零；(2) 设计热力学过程使系统和外界的总熵大于零。

#### 答案与解析

**正确答案：第二定律内容是宏观过程有方向性，数学式 $dS \ge đQ/T$；(1) 任意可逆过程总熵变为零，如可逆卡诺循环；(2) 任意不可逆过程总熵大于零，如绝热自由膨胀。**

热力学第二定律：一切与热现象有关的实际过程都有自发进行的方向（克劳修斯表述和开尔文表述），数学表达式为 $dS \ge đQ/T$。(1) 可逆过程前后系统和外界的总熵变为零，例如可逆卡诺循环、可逆等温膨胀（气体熵增与热源熵减相消）。(2) 不可逆过程前后总熵大于零，例如绝热自由膨胀（气体熵增、外界熵不变）、有限温差热传导。

### 第20题

#### 题目

（17级A简答2）(1) 单元系相律条件；(2) 如何判断相变属于哪类相变；(3) 由吉布斯相律求三元系最多有几相。

#### 答案与解析

**正确答案：(1) 各相 $T$、$p$、$\mu$ 分别相等；(2) 按化学势偏导数连续级数判断；(3) 三元系最多五相。**

(1) 单元系复相平衡条件：$T^\alpha = T^\beta$、$p^\alpha = p^\beta$、$\mu^\alpha = \mu^\beta$。(2) 按艾伦菲斯特分类判断：一阶偏导数突变是一级相变，仅二阶偏导数突变是二级相变。(3) $f = K - \varphi + 2 \ge 0$，三元系（$K = 3$）最多 $\varphi = 5$ 相。

### 第21题

#### 题目

（17级A简答3）什么是近独立粒子？写出三种近独立粒子的分布及其相互之间的关系。

#### 答案与解析

**正确答案：近独立粒子指相互作用可忽略的粒子；三种分布是玻尔兹曼分布、玻色分布、费米分布；经典极限下后两者趋于前者。**

近独立粒子指粒子间相互作用很弱、可忽略的粒子。三种分布：玻尔兹曼分布 $a_l = \omega_le^{-\alpha - \beta\varepsilon_l}$，玻色分布 $a_l = \omega_l/(e^{\alpha + \beta\varepsilon_l} - 1)$，费米分布 $a_l = \omega_l/(e^{\alpha + \beta\varepsilon_l} + 1)$。关系：玻色、费米分布分别适用于全同玻色子、费米子，经典极限 $e^\alpha \gg 1$ 下都过渡到玻尔兹曼分布。

### 第22题

#### 题目

（17级A简答4）玻色爱因斯坦凝聚及其特点。

#### 答案与解析

**正确答案：$T < T_c$ 时宏观数量级粒子占据 $\varepsilon = 0$ 最低能级的现象；特点是化学势为零，凝聚体对内能、压强、熵无贡献。**

理想玻色气体降温到临界温度以下时，宏观数量级的粒子凝聚到最低单粒子态，称为玻色—爱因斯坦凝聚。特点：化学势趋于零；凝聚体微观状态完全确定，对内能、压强、熵都没有贡献；是纯粹量子统计效应导致的相变。

### 第23题

#### 题目

（17级A简答5）系综的定义，简述几种系综及其之间的关系。

#### 答案与解析

**正确答案：系综是大量结构相同、宏观条件相同的独立系统集合；微正则、正则、巨正则系综在热力学极限下等价。**

系综是为计算宏观量引入的大量假想系统的集合。微正则系综（孤立系，$\rho_s = 1/\Omega$）、正则系综（$T,V,N$ 一定，$\rho_s = e^{-\beta E_s}/Z$）、巨正则系综（$T,V,\mu$ 一定，$\rho_{N,s} = e^{-(\alpha N + \beta E_{N,s})}/\Xi$）。正则可看作微正则的子系统，巨正则可看作粒子数可变的正则系综；热力学极限下三者等价。

### 第24题

#### 题目

（17级A计算1）$\alpha = \frac{nR}{pV}$，$\kappa_T = \frac{1}{p} + \frac{a}{V}$（$n,R,a$ 为常数），求其物态方程。

#### 答案与解析

**正确答案：物态方程 $pV = nRT - \dfrac{a}{2}p^2 + C$（$C$ 为积分常数，常取为零）。**

$\left(\frac{\partial V}{\partial T}\right)_p = \frac{nR}{p}$，$\left(\frac{\partial V}{\partial p}\right)_T = -\frac{V}{p} - a$，恰当性成立。$d(pV) = nRdT - ap\,dp$，积分得 $pV = nRT - \frac{a}{2}p^2 + C$。

### 第25题

#### 题目

（17级A计算2）写出焓、自由能、吉布斯函数定义式。(2) 由 $dU = TdS - pdV$ 得到 $H$、$F$、$G$ 的微分式，导出对应的麦氏关系。(3) 证明 $S = \int\left[\frac{C_V}{T}dT + \left(\frac{\partial p}{\partial T}\right)_VdV\right] + S_0$。

#### 答案与解析

**正确答案：$H = U + pV$，$F = U - TS$，$G = U - TS + pV$；$dH = TdS + Vdp$，$dF = -SdT - pdV$，$dG = -SdT + Vdp$ 及四个麦氏关系；$dS$ 积分即得。**

$H = U + pV$，$F = U - TS$，$G = U - TS + pV$。求微分并代入 $dU = TdS - pdV$ 得 $dH = TdS + Vdp$、$dF = -SdT - pdV$、$dG = -SdT + Vdp$，交叉求导得四个麦克斯韦关系。$dS = \frac{C_V}{T}dT + \left(\frac{\partial p}{\partial T}\right)_VdV$，积分即得 $S$ 的表达式。

### 第26题

#### 题目

（17级A计算3）$N$ 个无相互作用自旋为1、磁矩为 $\mu$ 的原子构成三能级系统，外磁场磁感应强度 $B$，温度为 $T$：(1) 求配分函数；(2) 熵。说明系统在恒温下磁化，然后绝热去磁，会经过制冷效应；(3) 求最大熵和最小熵，及其对应状态。

#### 答案与解析

**正确答案：$Z = [1 + 2\cosh(\beta\mu B)]^N$；$S = Nk\left[\ln(1 + 2\cosh x) - \dfrac{2x\sinh x}{1 + 2\cosh x}\right]$（$x = \mu B/kT$）；恒温磁化熵减，绝热去磁降温；最大熵 $Nk\ln3$（完全无序），最小熵 $0$（全平行基态）。**

(1) 三能级 $-\mu B$、$0$、$+\mu B$，$Z_1 = 1 + 2\cosh(\beta\mu B)$，$Z = Z_1^N$。(2) $S = Nk[\ln Z_1 - \beta\partial\ln Z_1/\partial\beta]$，$x = \mu B/kT$ 只是 $x$ 的函数。恒温下磁化（$B$ 增大）$x$ 增大、熵减少（放热）；然后绝热去磁，熵不变即 $x$ 不变，$B$ 减小则 $T$ 按比例下降，达到制冷效应。(3) $x \to 0$ 时 $S \to Nk\ln3$ 为最大熵（完全无序态）；$x \to \infty$ 时 $S \to 0$ 为最小熵（全平行基态）。

### 第27题

#### 题目

（17级A计算4）自由电子在二维、三维中的量子态数、费米能、内能、简并压。

#### 答案与解析

**正确答案：计自旋 $g = 2$；二维 $D(\varepsilon) = 4\pi Sm/h^2$，$\varepsilon_F = Nh^2/4\pi Sm$，$U_0 = N\varepsilon_F/2$，$p_0 = N\varepsilon_F/2S$；三维 $D(\varepsilon) = \frac{4\pi V}{h^3}(2m)^{3/2}\varepsilon^{1/2}$，$\varepsilon_F = \left(\frac{3Nh^3}{8\pi V}\right)^{2/3}\frac{1}{2m}$，$U_0 = 3N\varepsilon_F/5$，$p_0 = 2N\varepsilon_F/5V$。**

二维面积 $S$：$\varepsilon \sim \varepsilon + d\varepsilon$ 量子态数 $\frac{4\pi Sm}{h^2}d\varepsilon$；$0K$ 时 $N = \frac{4\pi Sm}{h^2}\varepsilon_F$，得 $\varepsilon_F = \frac{Nh^2}{4\pi Sm}$；$U_0 = \frac{1}{2}N\varepsilon_F$；$p_0 = -\left(\frac{\partial U_0}{\partial S}\right)_N = \frac{N\varepsilon_F}{2S}$。三维体积 $V$：$D(\varepsilon) = \frac{4\pi V}{h^3}(2m)^{3/2}\varepsilon^{1/2}$，$\varepsilon_F = \left(\frac{3Nh^3}{8\pi V}\right)^{2/3}\frac{1}{2m}$，$U_0 = \frac{3}{5}N\varepsilon_F$，$p_0 = \frac{2U_0}{3V} = \frac{2N\varepsilon_F}{5V}$。

### 第28题

#### 题目

（17级A计算5；回忆字迹潦草）$N$ 个单原子理想气体：(1) 证明正则系综能量涨落公式 $\overline{E^2} - \bar{E}^2 = -\partial\bar{E}/\partial\beta = kT^2C_V$；(2) 计算该气体的能量涨落。

#### 答案与解析

**正确答案：(1) 由 $Z = \sum_se^{-\beta E_s}$ 求导得涨落公式；(2) 单原子理想气体能量涨落 $\frac{3}{2}N(kT)^2$。**

(1) $\bar{E} = -\partial\ln Z/\partial\beta$，$\overline{E^2} = \frac{1}{Z}\partial^2Z/\partial\beta^2$，相减得 $\overline{E^2} - \bar{E}^2 = \partial^2\ln Z/\partial\beta^2 = -\partial\bar{E}/\partial\beta = kT^2(\partial\bar{E}/\partial T) = kT^2C_V$。(2) 单原子理想气体 $\bar{E} = 3NkT/2$，$C_V = 3Nk/2$，能量涨落 $\overline{(\Delta E)^2} = \frac{3}{2}N(kT)^2$。