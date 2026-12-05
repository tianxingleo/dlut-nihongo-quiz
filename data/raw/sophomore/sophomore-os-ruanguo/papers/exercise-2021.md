# exercise-2021

> 来源：本地 `exercise_2021/` 下 8 个小练习幻灯片（课堂照片 18 张经核对为同一内容，不重复收录，共 136 题）

## 题组一：第1、2章小练习

### 第1题

#### 题目

Multiprogramming systems:

A. Are easier to develop than single programming systems
B. Execute each job faster
C. Execute more jobs in the same time period
D. Are used only one large mainframe computers.

#### 答案与解析

**正确答案：C Execute more jobs in the same time period**

多道程序的优点是单位时间完成更多作业，提高吞吐量；单个作业并不更快，开发也不更容易。

### 第2题

#### 题目

Which is the first program run on a computer when the computer boots up?

A. System software
B. Operating system
C. System operations
D. None

#### 答案与解析

**正确答案：B Operating system**

计算机开机后首先运行的程序是操作系统，它由引导程序装入并接管系统。

### 第3题

#### 题目

Which is built directly on the hardware?

A. Computer Environment
B. Application Software
C. Operating System
D. Database System

#### 答案与解析

**正确答案：C Operating System**

操作系统直接构建在硬件之上，其他软件都运行在操作系统提供的基础之上。

### 第4题

#### 题目

Which of the following Operating System does not implement multitasking truly?

A. Windows 98
B. Windows NT
C. Windows XP
D. MS DOS

#### 答案与解析

**正确答案：D MS DOS**

MS-DOS 是单任务操作系统，不能真正实现多任务，其余三项都支持多任务。

### 第5题

#### 题目

Which runs on computer hardware and serve as platform for other software to run on?

A. Operating System
B. Application Software
C. System Software
D. All

#### 答案与解析

**正确答案：A Operating System**

直接运行在硬件上并为其他软件提供平台的是操作系统，应用软件运行在它之上。

### 第6题

#### 题目

Which is the layer of a computer system between the hardware and the user program

A. Operating environment
B. Operating system
C. System environment
D. None

#### 答案与解析

**正确答案：B Operating system**

位于硬件与用户程序之间的层次是操作系统，它屏蔽硬件细节并提供服务。

### 第7题

#### 题目

The primary purpose of an operating system is:

A. To make the most efficient use of the computer hardware
B. To allow people to use the computer
C. To keep systems programmers employed
D. To make computers easier to use

#### 答案与解析

**正确答案：A To make the most efficient use of the computer hardware**

操作系统的主要目标是最高效地利用计算机硬件，方便使用是次要目标，让程序员有工作可做纯属干扰项。

### 第8题

#### 题目

When a computer is first turned on or restarted, a special type of absolute loader called ____ is executed

A. Compile and Go loader
B. Boot loader
C. Bootstrap loader
D. Relating loader

#### 答案与解析

**正确答案：C Bootstrap loader**

开机或重启时执行的是引导装入程序，负责把操作系统内核装入内存。

### 第9题

#### 题目

The operating system manages

A. Memory
B. Processes
C. Disks and I/O devices
D. All of the above

#### 答案与解析

**正确答案：D All of the above**

内存、进程、磁盘与输入输出设备都由操作系统统一管理。

### 第10题

#### 题目

What is the function of an operating system?

A. Manages computer's resources very efficiently
B. Takes care of scheduling jobs for execution
C. Manages the flow of data and instructions
D. All of the above

#### 答案与解析

**正确答案：D All of the above**

高效管理资源、调度作业执行、管理数据与指令流动都是操作系统的职能。

### 第11题

#### 题目

Which is not the function of the Operating System?

A. Memory management
B. Disk management
C. Application management
D. Virus Protection

#### 答案与解析

**正确答案：D Virus Protection**

病毒防护由专门的安全软件承担，不是操作系统本身的功能，其余三项都是。

### 第12题

#### 题目

What is an ISR in Operating Systems?

A. Information Service Request
B. Interrupt Service Request
C. Interrupt Service Routine
D. Information Service Routine

#### 答案与解析

**正确答案：C Interrupt Service Routine**

ISR 是中断服务程序的缩写，即 Interrupt Service Routine。

### 第13题

#### 题目

How does the software trigger an interrupt ?

A. Sending signals to CPU through bus
B. Executing a special operation called system call
C. Executing a special program called system program
D. Executing a special program called interrupt trigger program

#### 答案与解析

**正确答案：B Executing a special operation called system call**

软件通过执行系统调用主动触发中断；经总线发信号是硬件中断的方式。

### 第14题

#### 题目

An interrupt vector

A. is an address that is indexed to an interrupt handler
B. is a unique device number that is indexed by an address
C. is a unique identity given to an interrupt
D. none of the mentioned

#### 答案与解析

**正确答案：A is an address that is indexed to an interrupt handler**

中断向量是按中断号索引的地址表，每一项存放对应中断处理程序的入口地址。

### 第15题

#### 题目

The one program running at all times on the computers is the ___.

#### 答案与解析

**正确答案：kernel（内核）**

内核是计算机上始终运行的那个程序，其他程序都要依靠它分配资源和提供服务。

### 第16题

#### 题目

The startup process of Linux system is ___.

#### 答案与解析

**正确答案：init**

传统 Linux 系统启动后的首个用户态进程是 init 进程，后续进程都由它派生。

### 第17题

#### 题目

The machnism of copying information into faster storage system is called ___.

#### 答案与解析

**正确答案：caching（缓存）**

把信息复制到更高速的存储层次以加快后续访问，这种机制就称为缓存。

### 第18题

#### 题目

___ allows only one program to be present in memory at a time.

#### 答案与解析

**正确答案：uniprogramming（单道程序）**

单道程序一次只容纳一个程序驻留内存执行，内存中不存在第二个可运行程序。

### 第19题

#### 题目

The dual-mode of OS to protect itself and other system components are user mode and ___ mode.

#### 答案与解析

**正确答案：kernel（内核态）**

保护操作系统自身的双模式是用户态和内核态，特权指令只能在内核态执行。

### 第20题

#### 题目

19. A program in execution is called a ___.

#### 答案与解析

**正确答案：process（进程）**

处于执行中的程序称为进程，它拥有独立的地址空间和执行状态。

### 第21题

#### 题目

Please answer the layer between user interfaces and operating systems. [原卷附图：用户接口与操作系统服务之间的层次结构图]
![原卷附图](./banks/sophomore/img/sophomore-os-ruanguo/exercise-2021-01.webp)

#### 答案与解析

**正确答案：system calls（系统调用）**

用户接口与操作系统服务之间的层次是系统调用，用户程序经它请求内核服务。

### 第22题

#### 题目

Three most common APIs are ___ , ___ , and ___ .

#### 答案与解析

**正确答案：Win32 API、POSIX API 和 Java API**

最常用的三套应用程序接口是微软的 Win32 接口、可移植操作系统接口和 Java 接口。

### 第23题

#### 题目

Which one of the following error will be handle by the operating system?

A. power failure
B. lack of paper in printer
C. connection failure in the network
D. all of the mentioned

#### 答案与解析

**正确答案：D all of the mentioned**

电源故障、打印机缺纸、网络连接失败都属于操作系统需要处理的异常情况。

### 第24题

#### 题目

In system call parameter passing, the parameters can be passed through

A. registers
B. block address in registers
C. stack
D. all of the above

#### 答案与解析

**正确答案：D all of the above**

系统调用参数可以通过寄存器、寄存器中的块地址、压栈三种方式传递，三种都对。

## 题组二：第3章小练习

### 第25题

#### 题目

To access the services of operating system, the interface is provided by the ___________

A. System calls
B. API
C. Library
D. Assembly instructions

#### 答案与解析

**正确答案：A System calls**

访问操作系统服务的直接接口是系统调用，应用程序接口和库最终也要经它进入内核。

### 第26题

#### 题目

Which one of the following is not true?

A. kernel is the program that constitutes the central core of the operating system
B. kernel is the first part of operating system to load into memory during booting
C. kernel is made of various modules which can not be loaded in running operating system
D. kernel remains in the memory during the entire computer session

#### 答案与解析

**正确答案：C kernel is made of various modules which can not be loaded in running operating system**

内核模块可以在系统运行时动态加载，选项 C 的说法错误；其余三项都是内核的正确描述。

### 第27题

#### 题目

What is the main function of the command interpreter?

A. to get and execute the next user-specified command
B. to provide the interface between the API and application program
C. to handle the files in operating system
D. none of the mentioned

#### 答案与解析

**正确答案：A to get and execute the next user-specified command**

命令解释器的主要功能是读取并执行用户给出的下一条命令。

### 第28题

#### 题目

The OS X has ____________

A. monolithic kernel
B. hybrid kernel
C. microkernel
D. monolithic kernel with modules

#### 答案与解析

**正确答案：B hybrid kernel**

苹果操作系统的内核兼具宏内核与微内核特点，属于混合内核。

### 第29题

#### 题目

The systems which allow only one process execution at a time, are called __________

A. uniprogramming systems
B. uniprocessing systems
C. unitasking systems
D. none of the mentioned

#### 答案与解析

**正确答案：A uniprogramming systems**

一次只执行一个进程的系统是单道程序系统；单处理器指只有一个处理器，是不同概念。

### 第30题

#### 题目

In operating system, each process has its own __________

A. address space and global variables
B. open files
C. pending alarms, signals and signal handlers
D. all of the mentioned

#### 答案与解析

**正确答案：D all of the mentioned**

每个进程都拥有独立的地址空间、打开文件表以及待处理信号等状态，三项都对。

### 第31题

#### 题目

What is the ready state of a process?

A. when process is scheduled to run after some execution
B. when process is unable to run until some task has been completed
C. when process is using the CPU
D. none of the mentioned

#### 答案与解析

**正确答案：A when process is scheduled to run after some execution**

就绪态指进程已具备运行条件、等待被调度执行；等任务完成的是等待态，占用处理器的是运行态。

### 第32题

#### 题目

What is interprocess communication?

A. communication within the process
B. communication between two process
C. communication between two threads of same process
D. none of the mentioned

#### 答案与解析

**正确答案：B communication between two process**

进程间通信指两个进程之间的信息交换，进程内部的通信不属于该范畴。

### 第33题

#### 题目

9. A process stack does not contain __________

A. Function parameters
B. Local variables
C. Return addresses
D. PID of child process

#### 答案与解析

**正确答案：D PID of child process**

进程栈保存函数参数、局部变量和返回地址，子进程标识属于进程控制块的信息。

### 第34题

#### 题目

Which system call returns the process identifier of a terminated child?

A. wait
B. exit
C. fork
D. get

#### 答案与解析

**正确答案：A wait**

等待原语回收已终止的子进程，并返回该子进程的标识。

### 第35题

#### 题目

11. A Process Control Block(PCB) does not contain which of the following?

A. Code
B. Stack
C. Bootstrap program
D. Data

#### 答案与解析

**正确答案：C Bootstrap program**

引导程序是开机加载用的独立程序，不属于任何进程的控制块内容。

### 第36题

#### 题目

The state of a process is defined by __________

A. the final activity of the process
B. the activity just executed by the process
C. the activity to next be executed by the process
D. the current activity of the process

#### 答案与解析

**正确答案：D the current activity of the process**

进程状态由进程当前正在进行的活动决定，而不是过去或将来的活动。

### 第37题

#### 题目

Which of the following is not the state of a process?

A. New
B. Old
C. Waiting
D. Running

#### 答案与解析

**正确答案：B Old**

不存在名为旧的进程状态，其余三项都是标准状态。

### 第38题

#### 题目

The entry of all the PCBs of the current processes is in __________

A. Process Register
B. Program Counter
C. Process Table
D. Process Unit

#### 答案与解析

**正确答案：C Process Table**

当前所有进程的控制块统一登记在进程表中。

### 第39题

#### 题目

What is the degree of multiprogramming?

A. the number of processes executed per unit time
B. the number of processes in the waiting queue
C. the number of processes in the I/O queue
D. the number of processes in memory

#### 答案与解析

**正确答案：D the number of processes in memory**

多道程序度指同时驻留在内存中的进程数量。

### 第40题

#### 题目

What will happen when a process terminates?

A. It is removed from all queues
B. It is removed from all, but the job queue
C. Its process control block is de-allocated
D. Its process control block is never de-allocated

#### 答案与解析

**正确答案：A It is removed from all queues**

进程终止后首先从所有调度队列中移除，控制块要等父进程回收后才释放。

### 第41题

#### 题目

The primary distinction between the short term scheduler and the long term scheduler is __________

A. The length of their queues
B. The type of processes they schedule
C. The frequency of their execution
D. None of the mentioned

#### 答案与解析

**正确答案：C The frequency of their execution**

短程调度与长程调度的主要区别是执行频率：前者每几十毫秒执行一次，后者间隔很长。

### 第42题

#### 题目

Suppose that a process is in "Blocked" state waiting for some I/O service. When the service is completed, it goes to the __________

A. Running state
B. Ready state
C. Suspended state
D. Terminated state

#### 答案与解析

**正确答案：B Ready state**

输入输出完成后进程从阻塞态回到就绪态，等待再次被调度，而不是直接运行。

### 第43题

#### 题目

19. A parent process calling _____ system call will be suspended until children processes terminate.

A. wait
B. fork
C. exit
D. exec

#### 答案与解析

**正确答案：A wait**

父进程调用等待原语后阻塞，直到子进程结束才被唤醒。

### 第44题

#### 题目

The child process completes execution, but the parent keeps executing, then the child process is known as __________

A. Orphan
B. Zombie
C. Body
D. Dead

#### 答案与解析

**正确答案：B Zombie**

子进程结束而父进程尚未回收时，子进程处于僵尸状态；孤儿进程指父进程先终止的情况。

### 第45题

#### 题目

What is Inter process communication?

A. allows processes to communicate and synchronize their actions when using the same address space
B. allows processes to communicate and synchronize their actions without using the same address space
C. allows the processes to only synchronize their actions without communication
D. none of the mentioned

#### 答案与解析

**正确答案：B allows processes to communicate and synchronize their actions without using the same address space**

进程间通信让不共享地址空间的进程也能交换信息并同步动作，这正是它的价值所在。

### 第46题

#### 题目

Message passing system allows processes to __________

A. communicate with one another without resorting to shared data
B. communicate with one another by resorting to shared data
C. share data
D. name the recipient or sender of the message

#### 答案与解析

**正确答案：A communicate with one another without resorting to shared data**

消息传递让进程无需共享数据即可通信，区别于共享内存方式。

### 第47题

#### 题目

The link between two processes P and Q to send and receive messages is called __________

A. communication link
B. message-passing link
C. synchronization link
D. all of the mentioned

#### 答案与解析

**正确答案：A communication link**

两个进程之间收发消息的通道称为通信链路。

### 第48题

#### 题目

The Zero Capacity queue __________

A. is referred to as a message system with buffering
B. is referred to as a message system with no buffering
C. is referred to as a link
D. none of the mentioned

#### 答案与解析

**正确答案：B is referred to as a message system with no buffering**

零容量队列不提供任何缓冲，发送方必须与接收方直接会合。

## 题组三：第4章小练习

### 第49题

#### 题目

Which one of the following is not shared by threads?

A. program counter
B. stack
C. both (a) and (b)
D. none of the mentioned

#### 答案与解析

**正确答案：C both (a) and (b)**

程序计数器和栈都是每个线程私有的，不在线程之间共享，两项都不共享。

### 第50题

#### 题目

2. A process can be:

A. single threaded
B. multithreaded
C. both (a) and (b)
D. none of the mentioned

#### 答案与解析

**正确答案：C both (a) and (b)**

进程既可以只含一个线程，也可以包含多个线程，两种形态都存在。

### 第51题

#### 题目

If one thread opens a file with read privileges then:

A. other threads in the another process can also read from that file
B. other threads in the same process can also read from that file
C. any other thread can not read from that file
D. all of the mentioned

#### 答案与解析

**正确答案：B other threads in the same process can also read from that file**

同一进程的线程共享打开文件表，一个线程打开的文件同进程其他线程也能读写；其他进程的线程不受影响。

### 第52题

#### 题目

The time required to create a new thread in an existing process is:

A. greater than the time required to create a new process
B. less than the time required to create a new process
C. equal to the time required to create a new process
D. none of the mentioned

#### 答案与解析

**正确答案：B less than the time required to create a new process**

创建线程无需复制地址空间和资源，开销远小于创建进程。

### 第53题

#### 题目

Which one of the following is not a valid state of a thread?

A. running
B. parsing
C. ready
D. blocked

#### 答案与解析

**正确答案：B parsing**

运行、就绪、阻塞都是合法的线程状态，解析不是线程状态。

### 第54题

#### 题目

Termination of the process terminates:

A. first thread of the process
B. first two threads of the process
C. all threads within the process
D. no thread within the process

#### 答案与解析

**正确答案：C all threads within the process**

进程终止时其地址空间被回收，其中所有线程随之终止。

### 第55题

#### 题目

Thread synchronization is required because:

A. all threads of a process share the same address space
B. all threads of a process share the same global variables
C. all threads of a process can share the same files
D. all of the mentioned

#### 答案与解析

**正确答案：D all of the mentioned**

线程共享地址空间、全局变量和打开文件，任一共享都可能引发竞争，因此需要同步。

### 第56题

#### 题目

8. A thread is also called :

A. Light Weight Process(LWP)
B. Heavy Weight Process(HWP)
C. process
D. None of these

#### 答案与解析

**正确答案：A Light Weight Process(LWP)**

线程也称为轻量级进程，因为它创建和切换的开销远小于进程。

### 第57题

#### 题目

9. A thread shares its resources(like data section, code section, open files, signals) with :

A. other process similar to the one that the thread belongs to
B. other threads that belong to similar processes
C. other threads that belong to the same process
D. All of these

#### 答案与解析

**正确答案：C other threads that belong to the same process**

线程与所属同一进程的其他线程共享数据段、代码段、打开文件和信号。

### 第58题

#### 题目

Multithreading an interactive program will increase responsiveness to the user by :

A. continuing to run even if a part of it is blocked
B. waiting for one part to finish before the other begins
C. asking the user to decide the order of multithreading
D. None of these

#### 答案与解析

**正确答案：A continuing to run even if a part of it is blocked**

多线程让交互程序的一部分阻塞时其余部分仍能运行，从而提高响应性。

### 第59题

#### 题目

Resource sharing helps :

A. share the memory and resources of the process to which the threads belong.
B. an application have several different threads of activity all within the same address space
C. reduce the address space that a process could potentially use
D. All of these

#### 答案与解析

**正确答案：D All of these**

资源共享让线程共享所属进程的内存资源，使应用在同一地址空间内拥有多条活动线程，三项都对。

### 第60题

#### 题目

The kernel is ____ of user threads.

A. a part of
B. the creator of
C. unaware of
D. aware of

#### 答案与解析

**正确答案：C unaware of**

用户级线程由线程库管理，内核感知不到它们的存在。

### 第61题

#### 题目

If the kernel is single threaded, then any user level thread performing a blocking system call will :

A. cause the entire process to run along with the other threads
B. cause the thread to block with the other threads running
C. cause the entire process to block even if the other threads are available to run
D. None of these

#### 答案与解析

**正确答案：C cause the entire process to block even if the other threads are available to run**

内核单线程时，一个用户线程阻塞在系统调用上会导致整个进程阻塞，其他线程也无法运行。

### 第62题

#### 题目

Because the kernel thread management is done by the Operating System itself :

A. kernel threads are faster to create than user threads
B. kernel threads are slower to create than user threads
C. kernel threads are easier to manage as well as create than user threads
D. None of these

#### 答案与解析

**正确答案：B kernel threads are slower to create than user threads**

内核线程的创建和管理都要陷入内核完成，开销大于完全在用户态管理的用户线程。

### 第63题

#### 题目

If a kernel thread performs a blocking system call, ________.

A. the kernel can schedule another thread in the application for execution.
B. the kernel cannot schedule another thread in the same application for execution.
C. the kernel must schedule another thread of a different application for execution.
D. the kernel must schedule another thread of the same application on a different processor.

#### 答案与解析

**正确答案：A the kernel can schedule another thread in the application for execution.**

内核线程阻塞时，内核可以调度同一应用中的另一个线程执行，这是内核线程的优点。

### 第64题

#### 题目

The model in which one user-level thread is mapped to many kernel level threads is called :

A. Many to One model
B. One to Many model
C. Many to Many model
D. One to One model

#### 答案与解析

**正确答案：B One to Many model**

一个用户级线程映射到多个内核级线程的模型称为一对多模型。

### 第65题

#### 题目

In the Many to One model, if a thread makes a blocking system call :

A. the entire process will be blocked
B. a part of the process will stay blocked, with the rest running
C. the entire process will run
D. None of these

#### 答案与解析

**正确答案：A the entire process will be blocked**

多对一模型中所有用户线程映射到同一个内核线程，一个线程阻塞会导致整个进程阻塞。

### 第66题

#### 题目

Thread cancellation is :

A. the task of destroying the thread once its work is done
B. the task of removing a thread once its work is done
C. the task of terminating a thread before it has completed
D. None of these

#### 答案与解析

**正确答案：C the task of terminating a thread before it has completed**

线程取消指在线程完成工作之前终止它，而不是正常结束后的清理。

### 第67题

#### 题目

When a web page is loading, and the user presses a button on the browser to stop loading the page :

A. the thread loading the page continues with the loading
B. the thread loading the page does not stop, but continues with another task
C. the thread loading the page is paused
D. the thread loading the page is cancelled

#### 答案与解析

**正确答案：D the thread loading the page is cancelled**

用户点击停止按钮后，负责加载页面的线程被取消，这是线程取消的典型应用。

### 第68题

#### 题目

When one thread immediately terminates the target thread, it is called :

A. Asynchronous cancellation
B. Systematic cancellation
C. Sudden Termination
D. Deferred cancellation

#### 答案与解析

**正确答案：A Asynchronous cancellation**

立即终止目标线程称为异步取消；延迟取消是目标线程在安全点自行退出。

## 题组四：第5章小练习

### 第69题

#### 题目

Consider the following set of processes, the length of the CPU burst time given in milliseconds : Process P1 Burst time 6, P2 Burst time 8, P3 Burst time 7, P4 Burst time 3. Assuming the above process being scheduled with the SJF scheduling algorithm :

A. The waiting time for process P1 is 3ms
B. The waiting time for process P1 is 0ms
C. The waiting time for process P1 is 16ms
D. The waiting time for process P1 is 9ms

#### 答案与解析

**正确答案：A The waiting time for process P1 is 3ms**

短作业优先的执行顺序为 P4、P1、P3、P2，P1 在 3 时刻开始，等待时间为 3 毫秒。

### 第70题

#### 题目

Preemptive Shortest Job First scheduling is sometimes called :

A. Fast SJF scheduling
B. EDF scheduling - Earliest Deadline First
C. HRRN scheduling - Highest Response Ratio Next
D. SRTN scheduling - Shortest Remaining Time Next

#### 答案与解析

**正确答案：D SRTN scheduling - Shortest Remaining Time Next**

抢占式短作业优先也称为最短剩余时间优先，其余三项是其他调度算法的名称。

### 第71题

#### 题目

An SJF algorithm is simply a priority algorithm where the priority is :

A. the predicted next CPU burst
B. the inverse of the predicted next CPU burst
C. the current CPU burst
D. anything the user wants

#### 答案与解析

**正确答案：A the predicted next CPU burst**

短作业优先相当于以预测的下次运行时间为优先级的优先级调度，运行时间越短优先级越高。

### 第72题

#### 题目

'Aging' is :

A. keeping track of cache contents
B. keeping track of what pages are currently residing in memory
C. keeping track of how many times a given page is referenced
D. increasing the priority of jobs to ensure termination in a finite time

#### 答案与解析

**正确答案：D increasing the priority of jobs to ensure termination in a finite time**

老化指随等待时间增长不断提高作业优先级，保证其在有限时间内得到服务，防止饥饿。

### 第73题

#### 题目

Which of the following statements are true ? i) Shortest remaining time first scheduling may cause starvation ii) Preemptive scheduling may cause starvation iii) Round robin is better than FCFS in terns of response time

A. i only
B. i and iii only
C. ii and iii only
D. i, ii and iii

#### 答案与解析

**正确答案：D i, ii and iii**

最短剩余时间优先和抢占调度都可能造成饥饿，轮转法在响应时间上优于先来先服务，三句都对。

### 第74题

#### 题目

Which of the following scheduling algorithms gives minimum average waiting time ?

A. FCFS
B. SJF
C. Round - robin
D. Priority

#### 答案与解析

**正确答案：B SJF**

短作业优先能给出最小的平均等待时间，这已被理论证明，其余算法都不具备该最优性。

### 第75题

#### 题目

Turnaround time is :

A. the total waiting time for a process to finish execution
B. the total time spent in the ready queue
C. the total time spent in the running queue
D. the total time from the completion till the submission of a process

#### 答案与解析

**正确答案：D the total time from the completion till the submission of a process**

周转时间指进程从提交到完成所经历的全部时间，其余选项只是其中一部分。

### 第76题

#### 题目

Which module gives control of the CPU to the process selected by the short-term scheduler?

A. dispatcher
B. interrupt
C. scheduler
D. none of the mentioned

#### 答案与解析

**正确答案：A dispatcher**

分派程序负责上下文切换并把处理器交给短程调度选中的进程。

### 第77题

#### 题目

Process are classified into different groups in

A. shortest job scheduling algorithm
B. round robin scheduling algorithm
C. priority scheduling algorithm
D. multilevel queue scheduling algorithm

#### 答案与解析

**正确答案：D multilevel queue scheduling algorithm**

多级队列调度按进程性质分成多个队列并分别调度，其余算法使用单一队列。

### 第78题

#### 题目

Convoy effect means

A. Short process behind long process
B. Long process behind short process

#### 答案与解析

**正确答案：A Short process behind long process**

护航效应指短进程排在长进程后面被迫长时间等待，先来先服务中尤为明显。

### 第79题

#### 题目

The thread scheduling competition scope includes

A. Process-contention scope of user-level threads and system-contention scope of kernel threads
B. Process-contention scope of kernel-level threads and system-contention scope of user-level threads

#### 答案与解析

**正确答案：A Process-contention scope of user-level threads and system-contention scope of kernel threads**

用户级线程在进程内竞争，内核线程在全系统范围竞争，另一选项把两者说反了。

## 题组五：第6章小练习

### 第80题

#### 题目

Concurrent access to shared data may result in ____________

A. data consistency
B. data insecurity
C. data inconsistency
D. none of the mentioned

#### 答案与解析

**正确答案：C data inconsistency**

并发访问共享数据可能破坏一致性，导致数据不一致。

### 第81题

#### 题目

2. A situation where several processes access and manipulate the same data concurrently and the outcome of the execution depends on the particular order in which access takes place is called ____________

A. data consistency
B. race condition
C. aging
D. starvation

#### 答案与解析

**正确答案：B race condition**

并发访问同一数据且结果取决于访问顺序的现象称为竞争条件。

### 第82题

#### 题目

Which of the following conditions must be satisfied to solve the critical section problem?

A. Mutual Exclusion
B. Progress
C. Bounded Waiting
D. All of the mentioned

#### 答案与解析

**正确答案：D All of the mentioned**

临界区问题的解必须同时满足互斥、前进和有限等待三个条件。

### 第83题

#### 题目

4. A minimum of _____ variable(s) is/are required to be shared between processes to solve the critical section problem.

A. one
B. two
C. three
D. four

#### 答案与解析

**正确答案：B two**

解决临界区问题至少需要两个共享变量，一个变量无法同时满足三个条件。

### 第84题

#### 题目

An un-interruptible unit is known as ____________

A. single
B. atomic
C. static
D. none of the mentioned

#### 答案与解析

**正确答案：B atomic**

不可中断的执行单位具有原子性，要么完整执行，要么完全不执行。

### 第85题

#### 题目

Semaphore is a/an _______ to solve the critical section problem.

A. hardware for a system
B. special program for a system
C. integer variable
D. none of the mentioned

#### 答案与解析

**正确答案：C integer variable**

信号量是用于解决临界区问题的整型变量，只能通过等待和信号原语访问。

### 第86题

#### 题目

What is the main disadvantage of spinlocks?

A. they are not sufficient for many process
B. they require busy waiting
C. they are unreliable sometimes
D. they are too complex for programmers

#### 答案与解析

**正确答案：B they require busy waiting**

自旋锁在等待期间持续占用处理器空转，造成忙等待，这是它的主要缺点。

### 第87题

#### 题目

If the semaphore value is negative ____________

A. its magnitude is the number of processes waiting on that semaphore
B. it is invalid
C. no operation can be further performed on it until the signal operation is performed on it
D. none of the mentioned

#### 答案与解析

**正确答案：A its magnitude is the number of processes waiting on that semaphore**

信号量为负时，其绝对值等于在该信号量上等待的进程数，负值本身完全合法。

### 第88题

#### 题目

What are the two kinds of semaphores?

A. mutex & counting
B. binary & counting
C. counting & decimal
D. decimal & binary

#### 答案与解析

**正确答案：B binary & counting**

信号量的两种基本类型是二值信号量和计数信号量。

### 第89题

#### 题目

If no process is suspended, the signal operation ____________

A. puts the system into a deadlock state
B. suspends some default process execution
C. nothing happens
D. the output is unpredictable

#### 答案与解析

**正确答案：C nothing happens**

没有进程等待时执行信号操作，不会唤醒任何进程，效果相当于无操作。

## 题组六：第7章小练习

### 第90题

#### 题目

1. A system is in the safe state if ____________

A. the system can allocate resources to each process in some order and still avoid a deadlock
B. there exist a safe sequence
C. all of the mentioned
D. none of the mentioned

#### 答案与解析

**正确答案：C all of the mentioned**

安全状态既可以表述为存在分配顺序使所有进程顺利完成，也可以表述为存在安全序列，两种说法都正确，故选全部。

### 第91题

#### 题目

The circular wait condition can be prevented by ____________

A. defining a linear ordering of resource types
B. using thread
C. using pipes
D. all of the mentioned

#### 答案与解析

**正确答案：A defining a linear ordering of resource types**

给资源类型规定线性申请顺序后不可能形成环路等待，线程和管道与预防该条件无关。

### 第92题

#### 题目

Which one of the following is the deadlock avoidance algorithm?

A. banker's algorithm
B. round-robin algorithm
C. elevator algorithm
D. karn's algorithm

#### 答案与解析

**正确答案：A banker's algorithm**

银行家算法是死锁避免的代表算法，其余三项分别是调度、磁盘和网络领域的算法。

### 第93题

#### 题目

For Mutual exclusion to prevail in the system ____________

A. at least one resource must be held in a non sharable mode
B. the processor must be a uniprocessor rather than a multiprocessor
C. there must be at least one resource in a sharable mode
D. all of the mentioned

#### 答案与解析

**正确答案：A at least one resource must be held in a non sharable mode**

互斥条件要求至少有一种资源以非共享方式持有，与处理器个数无关。

### 第94题

#### 题目

Deadlock prevention is a set of methods ____________

A. to ensure that at least one of the necessary conditions cannot hold
B. to ensure that all of the necessary conditions do not hold
C. to decide if the requested resources for a process have to be given or not
D. to recover from a deadlock

#### 答案与解析

**正确答案：A to ensure that at least one of the necessary conditions cannot hold**

死锁预防只需破坏四个必要条件中的至少一个，无需全部破坏。

### 第95题

#### 题目

Given a priori information about the ________ number of resources of each type that maybe requested for each process, it is possible to construct an algorithm that ensures that the system will never enter a deadlock state.

A. minimum
B. average
C. maximum
D. approximate

#### 答案与解析

**正确答案：C maximum**

事先知道每个进程对每类资源的最大需求数，才能构造保证系统永不进入死锁的避免算法。

### 第96题

#### 题目

7. A state is safe, if ____________

A. the system does not crash due to deadlock occurrence
B. the system can allocate resources to each process in some order and still avoid a deadlock
C. the state keeps the system protected and safe
D. all of the mentioned

#### 答案与解析

**正确答案：B the system can allocate resources to each process in some order and still avoid a deadlock**

安全状态的定义是存在一种分配顺序使所有进程顺利完成并避免死锁，其余两项表述含糊。

### 第97题

#### 题目

8. A system is in a safe state only if there exists a ____________

A. safe allocation
B. safe resource
C. safe sequence
D. all of the mentioned

#### 答案与解析

**正确答案：C safe sequence**

系统处于安全状态当且仅当存在一个安全序列，安全分配和安全资源不是规范术语。

### 第98题

#### 题目

9. A system has 12 magnetic tape drives and 3 processes : P0, P1, and P2. Process P0 requires 10 tape drives, P1 requires 4 and P2 requires 9 tape drives. Maximum needs (process-wise: P0 through P2 top to bottom) 10, 4, 9. Currently allocated (process-wise) 5, 2, 2. Which of the following sequence is a safe sequence?

A. P0, P1, P2
B. P1, P2, P0
C. P2, P0, P1
D. P1, P0, P2

#### 答案与解析

**正确答案：D P1, P0, P2**

已分配 9 台，可用 3 台，尚需为 P0 取 5、P1 取 2、P2 取 7。只有 P1 可先运行，释放后可用 5 台；接着 P0 尚需 5 可运行，释放后可用 10 台；最后 P2 运行，故安全序列为 P1、P0、P2。

## 题组七：第8章小练习

### 第99题

#### 题目

What is Address Binding?

A. going to an address in memory
B. locating an address with the help of another address
C. binding two addresses together to form a new address in a different memory space
D. a mapping from one address space to another

#### 答案与解析

**正确答案：D a mapping from one address space to another**

地址绑定的本质是从一个地址空间到另一个地址空间的映射，例如逻辑地址到物理地址。

### 第100题

#### 题目

Binding of instructions and data to memory addresses can be done at ____________

A. Compile time
B. Load time
C. Execution time
D. All of the mentioned

#### 答案与解析

**正确答案：D All of the mentioned**

地址绑定可以在编译、装入和执行三个阶段中的任一阶段完成。

### 第101题

#### 题目

What is Dynamic loading?

A. loading multiple routines dynamically
B. loading a routine only when it is called
C. loading multiple routines randomly
D. none of the mentioned

#### 答案与解析

**正确答案：B loading a routine only when it is called**

动态装入指只有当子程序被调用时才把它装入内存，可以节省内存空间。

### 第102题

#### 题目

If a higher priority process arrives and wants service, the memory manager can swap out the lower priority process to execute the higher priority process. When the higher priority process finishes, the lower priority process is swapped back in and continues execution. This variant of swapping is sometimes called?

A. priority swapping
B. pull out, push in
C. roll out, roll in
D. none of the mentioned

#### 答案与解析

**正确答案：C roll out, roll in**

为高优先级进程让路而换出低优先级进程、事后再换回的交换变体称为滚出滚入。

### 第103题

#### 题目

The address generated by the CPU is referred to as ____________

A. Physical address
B. Logical address
C. Neither physical nor logical
D. None of the mentioned

#### 答案与解析

**正确答案：B Logical address**

处理器生成的地址是逻辑地址，需经内存管理单元转换为物理地址才能访存。

### 第104题

#### 题目

The base register is also known as the ____________

A. basic register
B. regular register
C. relocation register
D. delocation register

#### 答案与解析

**正确答案：C relocation register**

基址寄存器也称为重定位寄存器，用于存放进程在内存中的起始地址。

### 第105题

#### 题目

Swapping requires a _________

A. motherboard
B. keyboard
C. monitor
D. backing store

#### 答案与解析

**正确答案：D backing store**

交换技术需要后备存储保存换出内存的进程映像。

### 第106题

#### 题目

The ________ consists of all processes whose memory images are in the backing store or in memory and are ready to run.

A. wait queue
B. ready queue
C. cpu
D. secondary storage

#### 答案与解析

**正确答案：B ready queue**

就绪队列包含映像在后备存储或内存中、随时可以运行的全部进程。

### 第107题

#### 题目

CPU fetches the instruction from memory according to the value of ____________

A. program counter
B. status register
C. instruction register
D. program status word

#### 答案与解析

**正确答案：A program counter**

处理器按程序计数器的值取下一条指令。

### 第108题

#### 题目

Memory management technique in which system stores and retrieves data from secondary storage for use in main memory is called?

A. fragmentation
B. paging
C. mapping
D. none of the mentioned

#### 答案与解析

**正确答案：B paging**

系统在二级存储与主存之间按页存取数据的内存管理技术就是分页。

### 第109题

#### 题目

The address of a page table in memory is pointed by ____________

A. stack pointer
B. page table base register
C. page register
D. program counter

#### 答案与解析

**正确答案：B page table base register**

页表基址寄存器指向内存中页表的起始地址。

### 第110题

#### 题目

Operating System maintains the page table for ____________

A. each process
B. each thread
C. each instruction
D. each address

#### 答案与解析

**正确答案：A each process**

页表按进程维护，每个进程有自己独立的页表，线程共享所属进程的页表。

### 第111题

#### 题目

What is the operating system?

A. in the low memory
B. in the high memory
C. either low or high memory (depending on the location of interrupt vector)
D. none of the mentioned

#### 答案与解析

**正确答案：C either low or high memory (depending on the location of interrupt vector)**

操作系统可位于低端或高端内存，具体取决于中断向量的位置安排。

### 第112题

#### 题目

If a page number is not found in the TLB, then it is known as a ____________

A. TLB miss
B. Buffer miss
C. TLB hit
D. All of the mentioned

#### 答案与解析

**正确答案：A TLB miss**

页号在快表中找不到称为快表缺失，找到才称为命中。

### 第113题

#### 题目

Memory protection in a paged environment is accomplished by ____________

A. protection algorithm with each page
B. restricted access rights to users
C. restriction on page visibility
D. protection bit with each page

#### 答案与解析

**正确答案：D protection bit with each page**

分页环境下的内存保护靠每个页表项中的保护位实现，用于控制读写执行权限。

### 第114题

#### 题目

Each entry in a segment table has a ____________

A. segment base
B. segment peak
C. segment value
D. none of the mentioned

#### 答案与解析

**正确答案：A segment base**

段表每个表项包含段基址（与段长一起用于地址转换和越界检查）。

## 题组八：第9章小练习

### 第115题

#### 题目

_____ is the concept in which a process is copied into main memory from the secondary memory according to the requirement.

A. Paging
B. Demand paging
C. Segmentation
D. Swapping

#### 答案与解析

**正确答案：B Demand paging**

按需把进程页面从二级存储复制到主存的概念是请求调页；交换是整进程换入换出。

### 第116题

#### 题目

The pager concerns with the:

A. individual page of a process
B. entire process
C. entire thread
D. first page of a process

#### 答案与解析

**正确答案：A individual page of a process**

调页程序只关心进程的单个页面，而交换程序面向整个进程。

### 第117题

#### 题目

Swap space exists in:

A. primary memory
B. secondary memory
C. CPU
D. none of the mentioned

#### 答案与解析

**正确答案：B secondary memory**

交换空间位于磁盘等二级存储上，用于暂存换出的页面和进程。

### 第118题

#### 题目

When a program tries to access a page that is mapped in address space but not loaded in physical memory, then?

A. segmentation fault occurs
B. fatal error occurs
C. page fault occurs
D. no error occurs

#### 答案与解析

**正确答案：C page fault occurs**

页面已映射但尚未装入物理内存时访问会触发缺页中断，由系统负责调页。

### 第119题

#### 题目

Effective access time is directly proportional to:

A. page-fault rate
B. hit ratio
C. memory access time
D. none of the mentioned

#### 答案与解析

**正确答案：A page-fault rate**

缺页率越高，昂贵的缺页处理占比越大，有效访问时间随缺页率成正比增长。

### 第120题

#### 题目

In FIFO page replacement algorithm, when a page must be replaced:

A. oldest page is chosen
B. newest page is chosen
C. random page is chosen
D. none of the mentioned

#### 答案与解析

**正确答案：A oldest page is chosen**

先进先出置换每次淘汰驻留时间最久的页面。

### 第121题

#### 题目

Which algorithm chooses the page that has not been used for the longest period of time whenever the page required to be replaced?

A. first in first out algorithm
B. additional reference bit algorithm
C. least recently used algorithm
D. counting based page replacement algorithm

#### 答案与解析

**正确答案：C least recently used algorithm**

每次淘汰最久未使用页面的算法就是最近最少使用算法。

### 第122题

#### 题目

8. A process is thrashing if:

A. it is spending more time paging than executing
B. it is spending less time paging than executing
C. page fault occurs
D. swapping can not take place

#### 答案与解析

**正确答案：A it is spending more time paging than executing**

颠簸指进程把更多时间花在调页上而不是执行上。

### 第123题

#### 题目

Working set model for page replacement is based on the assumption of:

A. modularity
B. locality
C. globalization
D. random access

#### 答案与解析

**正确答案：B locality**

工作集模型基于程序的局部性假设，即近期使用的页面很可能再次被使用。

### 第124题

#### 题目

Virtual memory allows ____________

A. execution of a process that may not be completely in memory
B. a program to be smaller than the physical memory
C. a program to be larger than the secondary storage
D. execution of a process without being in physical memory

#### 答案与解析

**正确答案：A execution of a process that may not be completely in memory**

虚拟内存允许进程不完全装入内存即可执行，程序大小仍受二级存储限制。

### 第125题

#### 题目

Virtual memory is normally implemented by ________

A. demand paging
B. buses
C. virtualization
D. all of the mentioned

#### 答案与解析

**正确答案：A demand paging**

虚拟内存通常用请求调页实现，总线和虚拟化都不是其实现机制。

### 第126题

#### 题目

The valid - invalid bit, in this case, when valid indicates?

A. the page is not legal
B. the page is illegal
C. the page is in memory
D. the page is not in memory

#### 答案与解析

**正确答案：C the page is in memory**

有效位为有效时表示该页已在内存中，反之表示非法或已换出。

### 第127题

#### 题目

13. A process refers to 5 pages, A, B, C, D, E in the order : A, B, C, D, A, B, E, A, B, C, D, E. If the page replacement algorithm is FIFO, the number of page transfers with an empty internal store of 3 frames is?

A. 8
B. 10
C. 9
D. 7

#### 答案与解析

**正确答案：C 9**

按先进先出模拟：装入 A、B、C 缺页 3 次，D 换出 A，A 换出 B，B 换出 C，E 换出 D，A、B 命中，C 换出 A，D 换出 B，E 命中，共缺页 9 次。

### 第128题

#### 题目

When using counters to implement LRU, we replace the page with the ____________

A. smallest time value
B. largest time value
C. greatest size
D. none of the mentioned

#### 答案与解析

**正确答案：A smallest time value**

用计数器实现最近最少使用时，每次淘汰时间戳最小即最久未用的页面。

## 题组九：第10章小练习

### 第129题

#### 题目

The heads of the magnetic disk are attached to a _____ that moves all the heads as a unit.

A. spindle
B. disk arm
C. track
D. none of the mentioned

#### 答案与解析

**正确答案：B disk arm**

磁盘磁头固定在磁盘臂上，随磁盘臂整体移动；主轴负责旋转盘片。

### 第130题

#### 题目

The set of tracks that are at one arm position make up a ___________

A. magnetic disks
B. electrical disks
C. assemblies
D. cylinders

#### 答案与解析

**正确答案：D cylinders**

同一臂位置上所有盘面的磁道合起来称为一个柱面。

### 第131题

#### 题目

The time taken to move the disk arm to the desired cylinder is called the ____________

A. positioning time
B. random access time
C. seek time
D. rotational latency

#### 答案与解析

**正确答案：C seek time**

磁盘臂移动到目标柱面的时间称为寻道时间；旋转延迟是等待扇区转到磁头下的时间。

### 第132题

#### 题目

When the head damages the magnetic surface, it is known as _________

A. disk crash
B. head crash
C. magnetic damage
D. all of the mentioned

#### 答案与解析

**正确答案：B head crash**

磁头划伤盘片磁面的事故称为磁头碰撞。

### 第133题

#### 题目

What is the host controller?

A. controller built at the end of each disk
B. controller at the computer end of the bus
C. all of the mentioned
D. none of the mentioned

#### 答案与解析

**正确答案：B controller at the computer end of the bus**

主机控制器位于总线的计算机一端，磁盘一端的控制器称为设备控制器。

### 第134题

#### 题目

The process of dividing a disk into sectors that the disk controller can read and write, before a disk can store data is known as ____________

A. partitioning
B. swap space creation
C. low-level formatting
D. none of the mentioned

#### 答案与解析

**正确答案：C low-level formatting**

磁盘存数据前划分扇区的过程是低级格式化；分区是划分卷，交换空间创建用途不同。

### 第135题

#### 题目

If a process needs I/O to or from a disk, and if the drive or controller is busy then ____________

A. the request will be placed in the queue of pending requests for that drive
B. the request will not be processed and will be ignored completely
C. the request will be not be placed
D. none of the mentioned

#### 答案与解析

**正确答案：A the request will be placed in the queue of pending requests for that drive**

驱动器或控制器忙时，输入输出请求进入该设备的等待队列排队，而不是被丢弃。

### 第136题

#### 题目

Consider a disk queue with requests for I/O to blocks on cylinders. 98 183 37 122 14 124 65 67 Considering FCFS (first cum first served) scheduling, the total number of head movements is, if the disk head is initially at 53 is?

A. 600
B. 620
C. 630
D. 640

#### 答案与解析

**正确答案：D 640**

先来先服务按请求顺序移动：53 → 98 → 183 → 37 → 122 → 14 → 124 → 65 → 67，各段移动 45、85、146、85、108、110、59、2，合计 640 个柱面。
