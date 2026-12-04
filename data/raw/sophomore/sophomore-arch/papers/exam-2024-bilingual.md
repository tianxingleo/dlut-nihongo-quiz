# exam-2024-bilingual

> 来源：`exam_2024_真题（双语）/双语24.pdf`（共4页，13题；原卷封面标注共10页，实有A-1、A-2、A-7、A-8页，中间缺页，只收录可见题目）

## 题组一：单项选择题

### 第1题

#### 题目

Which I/O technique's speed is the fastest?（）

A. DMA
B. Interrupt
C. Programmed
D. SSD

#### 答案与解析

**正确答案：A DMA**

直接存储器存取方式在主存与外设之间建立直接通路，成组传送数据且不经过处理器，速度最快。中断方式每次仍需处理器介入，程序查询方式更要不断轮询，两者都慢于直接存储器存取。固态硬盘是一种存储设备，不是输入输出控制技术，不能参与速度比较。故选A。

### 第2题

#### 题目

Which is the core component of Von Neumann architecture?（）

A. Memory
B. Input
C. Output
D. ALU

#### 答案与解析

**正确答案：A Memory**

现代冯·诺依曼计算机以存储器为核心，输入设备的数据先送入存储器，运算器从存储器取数，运算结果也先送回存储器再输出。输入输出设备只是信息的进出通道，算术逻辑单元只负责运算，都不是体系的核心。故选A。

### 第3题

#### 题目

Which of the following is not the functionality of OS in memory management?（）

A. Memory preemptive
B. Memory protection
C. Memory mapping
D. Memory expansion

#### 答案与解析

**正确答案：A Memory preemptive**

操作系统在存储管理方面提供内存保护、地址映射和内存扩充等功能：保护防止进程越界访问，映射实现逻辑地址到物理地址的转换，扩充利用虚拟存储技术扩大可用空间。“内存抢占”不是标准的存储管理功能，抢占式调度属于进程管理范畴。故选A。

### 第4题

#### 题目

Which of the following is unsigned?

A. 0 == 0U
B. -1 > -2
C. 2147483647 > (int)2147483648U
D. (signed)-1 > -2

#### 答案与解析

**正确答案：A 0 == 0U**

按寻常算术转换规则，有符号数与无符号数混合运算时，有符号数先转换为无符号数再比较。A项把0转换为无符号数后与0U比较，属于无符号比较。B项两边都是有符号数，直接按有符号比较。C项中无符号常量先被强制转换为有符号整数，比较按有符号进行。D项两边经转换后都是有符号数。只有A项真正按无符号语义求值。故选A。

### 第5题

#### 题目

Which of the following is correct about I/O conflict techniques?

A. Chain query mode is sensitive to faulty and no priority.
B. Counter query mode is sensitive to faulty and increases device addresses.
C. Independent query has massive control buses.
D. None above.

#### 答案与解析

**正确答案：C Independent query has massive control buses.**

链式查询确实对故障敏感，但它有固定的优先级顺序，离仲裁器越近优先级越高，因此A项后半错误。计数器查询的优先级可以通过初值灵活调整，且它不需要增加设备地址线，B项错误。独立请求方式为每个设备配备独立的请求线和确认线，控制线数量随设备数线性增长，C项正确。既然C项成立，D项不成立。故选C。

### 第6题

#### 题目

Which does not belong to the main memory?（）

A. ROM
B. DRAM
C. Flash
D. SRAM

#### 答案与解析

**正确答案：C Flash**

只读存储器存放系统固件，动态随机存储器构成主存的主体，静态随机存储器用作高速缓存，三者都属于主存储器地址空间。闪存属于辅助存储器，用于固态硬盘和优盘等外部存储，不属于主存。故选C。

### 第7题

#### 题目

Which of the following is not the component of the system bus?

A. Address Bus
B. Data Bus
C. Signal Bus
D. Control Bus

#### 答案与解析

**正确答案：C Signal Bus**

系统总线由地址总线、数据总线和控制总线三部分组成，分别负责传送地址、数据和控制信号。“信号总线”不是标准名称，控制信号的传送由控制总线承担。故选C。

### 第8题

#### 题目

Which instruction does not have an operand?

A. Mov
B. Call
C. Add
D. Ret

#### 答案与解析

**正确答案：D Ret**

数据传送指令需要源和目的操作数，加法指令需要两个源操作数，过程调用指令需要目标地址作为操作数。过程返回指令只需从堆栈弹出断点，无须任何显式操作数。故选D。

### 第9题

#### 题目

In a 5-level pipeline architecture with a 32-bit fixed-length instruction system, when the address of the executing instruction is 0x9000, what is the address of the instruction being fetched?（）

A. 0x9004
B. 0x9008
C. 0x9002
D. 0x9001

#### 答案与解析

**正确答案：B 0x9008**

五级流水线依次为取指、译码、执行、访存、写回，执行段是第3段，取指段是第1段，正在取指的指令比正在执行的指令超前两条。32位定长指令每条占4字节，两条共8字节，因此取指地址为 $0\mathrm{x}9000+8=0\mathrm{x}9008$。A项只超前一条，C、D两项不符合4字节对齐。故选B。

### 第10题

#### 题目

Which description of IEEE 754 is not true?（）

A. There are three categories of floating points.
B. For normalized values, exp ≠ 000…0 and exp ≠ 111…1.
C. The Exponent value can be used for ensuring seamless distribution of data.
D. For denormalized values, we have exp = 000…0, frac = 000…0.

#### 答案与解析

**正确答案：D For denormalized values, we have exp = 000…0, frac = 000…0.**

非规格化数的阶码域全为0，但尾数域不全为0，它表示接近0的微小数值；当尾数域也全为0时表示的是正负零，而不是非规格化数，因此D项错误。A项正确，浮点数分为规格化数、非规格化数和特殊值三类。B项正确，规格化数的阶码域既不能全0也不能全1。C项正确，指数编码使浮点数在各个数量级上分布均匀。故选D。

## 题组二：简答与计算题

### 第11题

#### 题目

（10分）Which I/O technique can be regarded as a collaboration of both software and hardware? Please describe its detailed process.

#### 答案与解析

**正确答案：中断驱动输入输出方式；硬件负责请求检测与断点保护，软件负责数据传送与设备管理**

可视为软硬件协作的是中断驱动输入输出方式。硬件部分负责：外设接口在数据就绪时向处理器发出中断请求，处理器在当前指令结束后响应，中断隐指令自动保护断点、关中断并转向中断服务程序。软件部分负责：中断服务程序保存现场，执行数据传送，处理设备状态，恢复现场后开中断返回。这种分工让处理器无须轮询等待，只在数据就绪时介入，比程序查询高效，又比纯硬件的直接存储器存取灵活，是典型的软硬件协同设计。

### 第12题

#### 题目

（5分）Discuss the advantages of the operating system.

#### 答案与解析

**正确答案：操作系统统一管理资源、屏蔽硬件差异、提高资源利用率并方便用户使用**

操作系统的主要优点有四点。第一，统一管理处理器、存储器和输入输出设备，按策略分配资源并回收，避免冲突与浪费。第二，向用户和应用程序提供统一的系统调用接口，屏蔽底层硬件差异，使程序可移植。第三，通过多道程序和虚拟存储等技术提高资源利用率与系统吞吐量。第四，提供文件管理、设备管理和友好的交互界面，大幅降低使用计算机的难度。

### 第13题

#### 题目

（5分）Would you believe 99% cache hits is twice as good as 97%? Explain the reason.

#### 答案与解析

**正确答案：不止两倍好；缺失率从3%降到1%，平均访存时间改善远超两倍**

99%命中率比97%好得多，远不止两倍。原因要从缺失率看：97%命中对应3%缺失，99%命中对应1%缺失，缺失次数降为原来的三分之一。由于一次缺失要访问主存，代价是命中的几十倍，平均访存时间主要由缺失部分决定。缺失率降为三分之一后，平均访存时间的下降幅度远大于命中率数字上2个百分点的差距，因此不能只看命中率的比值，而要看缺失率的相对变化。
