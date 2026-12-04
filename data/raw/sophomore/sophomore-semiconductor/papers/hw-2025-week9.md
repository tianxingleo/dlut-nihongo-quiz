# hw-2025-week9

> 来源：`作业第九周-答案.docx`（第九周作业，载流子统计、杂质电离与费米能级，共13题）

## 题组一：锗的有效状态密度与本征载流子浓度

### 第1题

#### 题目

室温下，锗的 $N_c=1.05\times 10^{19}\mathrm{cm}^{-3}$，$N_v=3.9\times 10^{18}\mathrm{cm}^{-3}$。已知300K时 $E_g=0.67\mathrm{eV}$，77K时 $E_g=0.76\mathrm{eV}$。计算77K时的 $N_c$ 和 $N_v$。

#### 答案与解析

**正确答案：$N_c(77\mathrm{K})=1.37\times 10^{18}\mathrm{cm}^{-3}$，$N_v(77\mathrm{K})=5.07\times 10^{17}\mathrm{cm}^{-3}$。**

有效状态密度 $N_c(T)=AT^{3/2}$。由 $N_c(300)=A\cdot 300^{3/2}=1.05\times 10^{19}$ 得 $A=1.05\times 10^{19}/300^{3/2}$，代入 $T=77\mathrm{K}$：$N_c(77)=1.05\times 10^{19}\times(77/300)^{3/2}$。$(77/300)^{3/2}\approx 0.130$，故 $N_c(77)\approx 1.37\times 10^{18}\mathrm{cm}^{-3}$。同理 $N_v(T)=BT^{3/2}$，$N_v(77)=3.9\times 10^{18}\times(77/300)^{3/2}\approx 5.07\times 10^{17}\mathrm{cm}^{-3}$。

### 第2题

#### 题目

室温下，锗的 $N_c=1.05\times 10^{19}\mathrm{cm}^{-3}$，$N_v=3.9\times 10^{18}\mathrm{cm}^{-3}$。已知300K时 $E_g=0.67\mathrm{eV}$，77K时 $E_g=0.76\mathrm{eV}$。求300K和77K时锗的本征载流子浓度。

#### 答案与解析

**正确答案：$n_i(300\mathrm{K})\approx 1.5\times 10^{13}\mathrm{cm}^{-3}$，$n_i(77\mathrm{K})\approx 1.12\times 10^{-7}\mathrm{cm}^{-3}$。**

由 $n_i^2(T)=N_c(T)N_v(T)\exp[-E_g(T)/k_0T]$。300K时：$k_0T=0.0259\mathrm{eV}$，指数 $-0.67/0.0259\approx -25.9$，$N_cN_v=4.095\times 10^{37}$，得 $n_i^2\approx 2.27\times 10^{26}$，$n_i\approx 1.5\times 10^{13}\mathrm{cm}^{-3}$。77K时：$N_c=1.37\times 10^{18}$，$N_v=5.07\times 10^{17}$，$k_0T=0.00664\mathrm{eV}$，指数 $-0.76/0.00664\approx -114.5$，得 $n_i\approx 1.12\times 10^{-7}\mathrm{cm}^{-3}$，本征激发完全可以忽略。

### 第3题

#### 题目

室温下，锗的 $N_c=1.05\times 10^{19}\mathrm{cm}^{-3}$，$N_v=3.9\times 10^{18}\mathrm{cm}^{-3}$。已知300K时 $E_g=0.67\mathrm{eV}$，77K时 $E_g=0.76\mathrm{eV}$。77K时，锗的电子浓度为 $10^{17}\mathrm{cm}^{-3}$，假定受主浓度为0，$E_c-E_d=0.01\mathrm{eV}$，求锗中施主浓度 $N_d$ 为多少？

#### 答案与解析

**正确答案：$N_d\approx 1.66\times 10^{17}\mathrm{cm}^{-3}$。**

77K下本征激发可忽略（$n_i\sim 10^{-7}\mathrm{cm}^{-3}$），电中性条件为 $n=N_d-n_d$，即 $n=N_d/[2\exp((E_F-E_d)/k_0T)+1]$。先由 $n=N_c\exp[-(E_c-E_F)/k_0T]$ 求费米能级：$E_c-E_F=-k_0T\ln(n/N_c)=-0.00664\times\ln(10^{17}/1.37\times 10^{18})\approx 0.0173\mathrm{eV}$。再由 $E_d-E_F=(E_c-E_F)-(E_c-E_d)=0.0173-0.01=0.0073\mathrm{eV}$，得 $E_F-E_d=-0.0073\mathrm{eV}$，分母 $2\exp(-0.0073/0.00664)+1\approx 1.66$。故 $N_d=1.66\,n\approx 1.66\times 10^{17}\mathrm{cm}^{-3}$，施主电离约60%。

## 题组二：硅中费米能级随掺杂浓度的变化

### 第4题

#### 题目

施主杂质浓度分别为 $2\times 10^{16}\mathrm{cm}^{-3}$、$2\times 10^{18}\mathrm{cm}^{-3}$、$2\times 10^{19}\mathrm{cm}^{-3}$ 的硅，假定杂质全部电离且满足非简并条件。计算在室温下这三种杂质浓度下的费米能级（施主能级在导带底下面0.05eV处）。

#### 答案与解析

**正确答案：$E_c-E_F$ 分别约为 $0.188\mathrm{eV}$、$0.068\mathrm{eV}$、$0.009\mathrm{eV}$。**

假设非简并且全部电离，$n_0=N_d$，由 $E_c-E_F=-k_0T\ln(n_0/N_c)$（取 $k_0T=0.0259\mathrm{eV}$，$N_c=2.8\times 10^{19}\mathrm{cm}^{-3}$）计算。$N_d=2\times 10^{16}$ 时：$E_c-E_F=-0.0259\ln(2\times 10^{16}/2.8\times 10^{19})=-0.0259\ln(7.14\times 10^{-4})\approx 0.188\mathrm{eV}$。$N_d=2\times 10^{18}$ 时：$E_c-E_F=-0.0259\ln(0.0714)\approx 0.068\mathrm{eV}$。$N_d=2\times 10^{19}$ 时：$E_c-E_F=-0.0259\ln(0.714)\approx 0.009\mathrm{eV}$。掺杂越重，费米能级离导带底越近。

### 第5题

#### 题目

施主杂质浓度分别为 $2\times 10^{16}\mathrm{cm}^{-3}$、$2\times 10^{18}\mathrm{cm}^{-3}$、$2\times 10^{19}\mathrm{cm}^{-3}$ 的硅，用计算得到的费米能级核对非简并、全部电离的假设是否成立（施主能级在导带底下面0.05eV处）。

#### 答案与解析

**正确答案：$2\times 10^{16}$ 时假设成立；$2\times 10^{18}$ 时全部电离不成立，重算得 $n_0=1.25\times 10^{18}\mathrm{cm}^{-3}$、$E_c-E_F=0.080\mathrm{eV}$；$2\times 10^{19}$ 时进入简并，需用费米积分求解。**

用施主能级电子占据率 $f(D)=1/[1+(1/g_d)e^{(E_d-E_F)/k_0T}]$（$g_d=2$）核对。浓度 $2\times 10^{16}$ 时：$E_d-E_F=0.138\mathrm{eV}$，$f(D)=1/(1+e^{5.34}/2)\approx 0.0095<10\%$，即 $n_d/N_d<10\%$，全部电离成立；且 $E_c-E_F=0.188>2k_0T$，非简并成立。浓度 $2\times 10^{18}$ 时：$E_d-E_F=0.018\mathrm{eV}$，$f(D)\approx 0.499$，近一半施主未电离，假设不成立；改用 $n=N_dN_c/[2n\,e^{(E_c-E_d)/k_0T}+N_c]$ 解一元二次方程得 $n_0\approx 1.25\times 10^{18}\mathrm{cm}^{-3}$，$E_c-E_F\approx 0.080\mathrm{eV}$。浓度 $2\times 10^{19}$ 时施主浓度接近 $N_c$，为简并半导体，求 $E_F$ 需用费米分布积分，不再直接求值。

## 题组三：施主电离率与温度的关系

### 第6题

#### 题目

锗中施主杂质电离能为0.02eV，施主杂质浓度为 $10^{14}\mathrm{cm}^{-3}$，$N_c(T)=1.04\times 10^{19}(T/300)^{1.5}\mathrm{cm}^{-3}$。计算施主杂质电离99%时的温度（列出方程并用图解法求解）。

#### 答案与解析

**正确答案：约60.1K。方程为 $N_d\alpha=N_c(T)e^{-\Delta E/k_0T}(1-\alpha)/2\alpha$，$\alpha=0.99$ 时图解得 $T\approx 60.08\mathrm{K}$。**

设电离率 $\alpha=1-f_d$，由 $\alpha=[(1/g_d)e^{(E_d-E_F)/k_0T}]/[1+(1/g_d)e^{(E_d-E_F)/k_0T}]$（$g_d=2$）整理得 $e^{-(E_d-E_F)/k_0T}=(1-\alpha)/2\alpha$。结合 $n_0=N_d\alpha=N_c e^{-(E_c-E_F)/k_0T}$ 与 $E_c-E_d=\Delta E=0.02\mathrm{eV}$，消去 $E_F$ 得关于温度的方程 $N_d\alpha=N_c(T)e^{-\Delta E/k_0T}(1-\alpha)/2\alpha$。代入 $N_d=10^{14}$、$\alpha=0.99$，用图解法求两边相等，得 $T\approx 60.08\mathrm{K}$。

### 第7题

#### 题目

锗中施主杂质电离能为0.02eV，施主杂质浓度为 $10^{14}\mathrm{cm}^{-3}$，$N_c(T)=1.04\times 10^{19}(T/300)^{1.5}\mathrm{cm}^{-3}$。计算施主杂质电离90%时的温度（列出方程并用图解法求解）。

#### 答案与解析

**正确答案：约40.3K。方程为 $N_d\alpha=N_c(T)e^{-\Delta E/k_0T}(1-\alpha)/2\alpha$，$\alpha=0.90$ 时图解得 $T\approx 40.31\mathrm{K}$。**

与电离99%情形共用同一方程 $N_d\alpha=N_c(T)e^{-\Delta E/k_0T}(1-\alpha)/2\alpha$（$N_d=10^{14}\mathrm{cm}^{-3}$，$\Delta E=0.02\mathrm{eV}$），将电离率取为 $\alpha=0.90$ 后用图解法求解，得 $T\approx 40.31\mathrm{K}$。温度越低，施主能级上的电子越难跃迁到导带，电离率越低。

### 第8题

#### 题目

锗中施主杂质电离能为0.02eV，施主杂质浓度为 $10^{14}\mathrm{cm}^{-3}$，$N_c(T)=1.04\times 10^{19}(T/300)^{1.5}\mathrm{cm}^{-3}$。计算施主杂质电离50%时的温度（列出方程并用图解法求解）。

#### 答案与解析

**正确答案：约28.9K。方程为 $N_d\alpha=N_c(T)e^{-\Delta E/k_0T}(1-\alpha)/2\alpha$，$\alpha=0.50$ 时图解得 $T\approx 28.86\mathrm{K}$。**

与电离99%、90%情形共用同一方程 $N_d\alpha=N_c(T)e^{-\Delta E/k_0T}(1-\alpha)/2\alpha$（$N_d=10^{14}\mathrm{cm}^{-3}$，$\Delta E=0.02\mathrm{eV}$），将电离率取为 $\alpha=0.50$ 后用图解法求解，得 $T\approx 28.86\mathrm{K}$。电离率降到一半时温度已降至约29K，说明低温下杂质冻结效应显著。

## 题组四：受主电离与非简并的浓度范围

### 第9题

#### 题目

热平衡Si半导体，温度300K，只掺入一种受主杂质，杂质电离能为0.04eV。计算杂质电离90%时掺入杂质的浓度。

#### 答案与解析

**正确答案：$N_a\approx 6.82\times 10^{16}\mathrm{cm}^{-3}$。**

受主电离率 $f_a=1/[1+g_a e^{(E_a-E_F)/k_0T}]$，$g_a=4$。令 $f_a=0.9$，得 $4e^{(E_a-E_F)/k_0T}=1/9$，$(E_a-E_F)/k_0T=\ln(1/36)\approx -3.58$，$E_a-E_F\approx -0.0926\mathrm{eV}$。由 $E_a-E_v=0.04\mathrm{eV}$ 得 $E_F-E_v=0.04-(-0.0926)=0.1326\mathrm{eV}$。空穴浓度 $p_0=N_v e^{-(E_F-E_v)/k_0T}=1.04\times 10^{19}e^{-5.13}\approx 6.14\times 10^{16}\mathrm{cm}^{-3}$。杂质浓度 $N_a=p_0/f_a=6.14\times 10^{16}/0.9\approx 6.82\times 10^{16}\mathrm{cm}^{-3}$。

### 第10题

#### 题目

热平衡Si半导体，温度300K，只掺入一种受主杂质，杂质电离能为0.04eV。计算 $E_F-E_v=2k_0T$ 时杂质的浓度。

#### 答案与解析

**正确答案：$N_a\approx 4.96\times 10^{18}\mathrm{cm}^{-3}$。**

$E_F-E_v=2k_0T=0.0517\mathrm{eV}$ 时，空穴浓度 $p_0=N_v e^{-2}=1.04\times 10^{19}\times 0.135\approx 1.4\times 10^{18}\mathrm{cm}^{-3}$。此时 $E_a-E_F=(E_a-E_v)-(E_F-E_v)=0.04-0.0517=-0.0117\mathrm{eV}$，电离率 $f_a=1/[1+4e^{-0.453}]\approx 1/3.544\approx 0.282$。杂质浓度 $N_a=p_0/f_a=1.4\times 10^{18}/0.282\approx 4.96\times 10^{18}\mathrm{cm}^{-3}$。

### 第11题

#### 题目

热平衡Si半导体，温度300K，只掺入一种受主杂质，杂质电离能为0.04eV。根据电离90%与 $E_F-E_v=2k_0T$ 的计算结果，说明杂质浓度在什么范围时可看做全部电离、在什么范围可看做非简并半导体。

#### 答案与解析

**正确答案：杂质浓度小于 $6.82\times 10^{16}\mathrm{cm}^{-3}$ 时可看做全部电离；小于 $4.96\times 10^{18}\mathrm{cm}^{-3}$ 时可看做非简并半导体。**

以电离率90%为全部电离的界限，对应杂质浓度 $6.82\times 10^{16}\mathrm{cm}^{-3}$：浓度低于此值时费米能级离受主能级更远，电离率高于90%，可近似看做全部电离。以 $E_F-E_v=2k_0T$ 为非简并边界，对应杂质浓度 $4.96\times 10^{18}\mathrm{cm}^{-3}$：浓度低于此值时 $E_F-E_v>2k_0T$，玻尔兹曼近似成立，可看做非简并半导体。注意全部电离的浓度上限远低于非简并上限，高掺杂下常出现杂质部分电离但仍非简并的情形。

## 题组五：受主锗中费米能级随温度的变化

### 第12题

#### 题目

只掺有一种受主的锗半导体，受主浓度为 $N_a=10^{15}\mathrm{cm}^{-3}$。假设禁带宽度0.67eV不随温度变化，已知300K时本征载流子浓度 $n_i=2.3\times 10^{13}\mathrm{cm}^{-3}$、$k_0T=0.0259\mathrm{eV}$。按 $n_i^2(T)=AT^3\exp(-E_g/k_0T)$ 计算200K、400K和600K下的本征载流子浓度。

#### 答案与解析

**正确答案：$n_i(200\mathrm{K})\approx 1.92\times 10^{10}\mathrm{cm}^{-3}$，$n_i(400\mathrm{K})\approx 9.04\times 10^{14}\mathrm{cm}^{-3}$，$n_i(600\mathrm{K})\approx 4.24\times 10^{16}\mathrm{cm}^{-3}$。**

先由300K数据定常数 $A=n_i^2/[T^3\exp(-E_g/k_0T)]=(2.3\times 10^{13})^2/[300^3\exp(-0.67/0.0259)]\approx 3.53\times 10^{30}\mathrm{cm}^{-3}\mathrm{K}^{-3}$。代入各温度：200K时 $n_i^2=AT^3\exp(-0.67/0.0172)$，得 $n_i\approx 1.92\times 10^{10}\mathrm{cm}^{-3}$；400K时指数为 $-0.67/0.0345$，得 $n_i\approx 9.04\times 10^{14}\mathrm{cm}^{-3}$；600K时指数为 $-0.67/0.0517$，得 $n_i\approx 4.24\times 10^{16}\mathrm{cm}^{-3}$。温度升高，本征载流子浓度指数增长。

### 第13题

#### 题目

只掺有一种受主的锗半导体，受主浓度为 $N_a=10^{15}\mathrm{cm}^{-3}$。假设受主完全电离，已算得 $n_i(200\mathrm{K})\approx 1.92\times 10^{10}\mathrm{cm}^{-3}$、$n_i(400\mathrm{K})\approx 9.04\times 10^{14}\mathrm{cm}^{-3}$、$n_i(600\mathrm{K})\approx 4.24\times 10^{16}\mathrm{cm}^{-3}$。分别计算200K、400K和600K下费米能级相对于本征费米能级的位置（$n_i/N_a<10\%$ 则忽略本征激发，否则联立 $p=N_a+n$、$np=n_i^2$ 求解）。

#### 答案与解析

**正确答案：$E_i-E_F$ 在200K时约 $0.187\mathrm{eV}$，400K时约 $0.018\mathrm{eV}$，600K时约 $6.1\times 10^{-4}\mathrm{eV}$，随温度升高费米能级趋近本征费米能级。**

200K时 $n_i/N_a\approx 1.9\times 10^{-5}<10\%$，忽略本征激发，$p=N_a$，$E_i-E_F=k_0T\ln(N_a/n_i)=0.0172\times\ln(10^{15}/1.92\times 10^{10})\approx 0.187\mathrm{eV}$。400K时 $n_i/N_a\approx 0.90>10\%$，不能忽略，解 $p^2-N_ap-n_i^2=0$ 得 $p=[N_a+\sqrt{N_a^2+4n_i^2}]/2\approx 1.53\times 10^{15}\mathrm{cm}^{-3}$，$E_i-E_F=0.0345\times\ln(p/n_i)\approx 0.018\mathrm{eV}$。600K时 $n_i/N_a\approx 42>10\%$，同样解二次方程得 $p\approx 4.29\times 10^{16}\mathrm{cm}^{-3}$，$E_i-E_F=0.0517\times\ln(p/n_i)\approx 6.1\times 10^{-4}\mathrm{eV}$，半导体已接近本征，费米能级几乎回到禁带中央。
