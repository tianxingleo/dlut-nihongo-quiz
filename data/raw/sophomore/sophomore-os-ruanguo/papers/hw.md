# hw

> 来源：本地 `hw/` 下 19 张作业截图与 `OS作业.pptx`（题目与答案配对收录，共 16 题）

## 题组一：第三章作业

### 第1题

#### 题目

3.1 Using the program shown in Figure 3.30, explain what the output will be at LINE A.

int value = 5;

int main()
{
pid_t pid;
pid = fork();
if (pid == 0) {
value += 15;
return 0;
}
else if (pid > 0) {
wait(NULL);
printf("PARENT: value = %d",value);
return 0;
}
}

#### 答案与解析

**正确答案：LINE A 输出 PARENT: value = 5**

创建进程复制出独立地址空间，子进程把自己的全局变量加 15 后结束，不影响父进程中的值；父进程等待子进程结束后再打印，得到的仍是初值 5。

### 第2题

#### 题目

3.2 Including the initial parent process, how many processes are created by the program shown in Figure 3.31?

int main()
{
fork();
fork();
fork();
return 0;
}

#### 答案与解析

**正确答案：包括初始父进程在内共创建 8 个进程**

每次调用创建进程都使进程数翻倍：第一次后 2 个，第二次后 4 个，第三次后 8 个，即 $2^3=8$。

### 第3题

#### 题目

3.5 When a process creates a new process using the fork() operation, which of the following states is shared between the parent process and the child process?

A. Stack
B. Heap
C. Shared memory segments

#### 答案与解析

**正确答案：C Shared memory segments**

只有共享内存段在父子进程之间共享；子进程复制父进程的栈、堆和数据段，复制不等于共享，各自修改互不影响。

### 第4题

#### 题目

3.6 With respect to the RPC mechanism, consider the "exactly once" semantic. Does the algorithm for implementing this semantic execute correctly even if the ACK message back to the client is lost due to a network problem? Describe the sequence of messages and discuss whether "exactly once" is still preserved.

#### 答案与解析

**正确答案：即使确认消息丢失，“恰好一次”语义仍然成立，服务器用时间戳识别重复请求而不重复执行**

“恰好一次”语义用确认机制加时间戳实现：客户端发送带时间戳的远程调用并启动超时计时，收到确认或超时；超时后重发带更新时间戳的调用。确认丢失有两种可能：服务器未收到原调用，则重发让调用最终被执行；服务器已执行但确认丢失，则服务器收到重复调用后用时间戳识别出重复，不再执行第二次，同时补发确认。因此无论哪种情况，远程过程都只执行一次。

### 第5题

#### 题目

3.14 Using the program in Figure 3.34, identify the values of pid at lines A, B, C, and D. (Assume that the actual pids of the parent and child are 2600 and 2603, respectively.)

int main()
{
pid_t pid, pid1;
pid = fork();
if (pid < 0) {
fprintf(stderr, "Fork Failed");
return 1;
}
else if (pid == 0) {
pid1 = getpid();
printf("child: pid = %d",pid);
printf("child: pid1 = %d",pid1);
}
else {
pid1 = getpid();
printf("parent: pid = %d",pid);
printf("parent: pid1 = %d",pid1);
wait(NULL);
}
return 0;
}

#### 答案与解析

**正确答案：A 处为 0，B 处为 2603，C 处为 2603，D 处为 2600**

创建进程在子进程中返回 0，在父进程中返回子进程标识 2603，故 A 为 0、C 为 2603；获取自身标识在子进程得到 2603、在父进程得到 2600，故 B 为 2603、D 为 2600。

## 题组二：第四章作业

### 第6题

#### 题目

4.8 Which of the following components of program state are shared across threads in a multithreaded process?（多选）

A. Register values
B. Heap memory
C. Global variables
D. Stack memory

#### 答案与解析

**正确答案：BC Heap memory、Global variables**

堆内存和全局变量在多线程进程中共享；每个线程都有自己独立的栈和寄存器值。

### 第7题

#### 题目

4.15 Consider the following code segment:

pid_t pid;
pid = fork();
if (pid == 0) {
fork();
thread_create( . . .);
}
fork();

a. How many unique processes are created? b. How many unique threads are created?

#### 答案与解析

**正确答案：（1）共创建 6 个进程；（2）共创建 8 个线程**

创建进程只复制调用线程，被复制进程中的其他线程不会出现在子进程中。按代码执行：初始进程经三次创建进程共产生 P1 至 P6 共 6 个进程；其中 P2 和 P3 各再创建一个线程，这两个进程各有 2 个线程，其余 4 个进程各 1 个线程，合计 8 个线程。

### 第8题

#### 题目

4.17 The program shown in Figure 4.16 uses the Pthreads API. What would be the output from the program at LINE C and LINE P?

int value = 0;

void *runner(void *param);

int main(int argc, char *argv[])
{
pid_t pid;
pthread_t tid;
pthread_attr_t attr;
pid = fork();
if (pid == 0) {
pthread_attr_init(&attr);
pthread_create(&tid,&attr,runner,NULL);
pthread_join(tid,NULL);
printf("CHILD: value = %d",value);
}
else if (pid > 0) {
wait(NULL);
printf("PARENT: value = %d",value);
}
}

void *runner(void *param) {
value = 5;
pthread_exit(0);
}

#### 答案与解析

**正确答案：LINE C 输出 CHILD: value = 5，LINE P 输出 PARENT: value = 0**

子进程内部新建线程把共享变量改成 5，且主线程等待该线程结束后才打印，所以子进程打印 5；创建进程复制出独立地址空间，父子进程数据不共享，父进程的变量仍是初值 0。

## 题组三：第六章作业

### 第9题

#### 题目

6.3 Suppose that the following processes arrive for execution at the times indicated. Each process will run for the amount of time listed. In answering the questions, use nonpreemptive scheduling, and base all decisions on the information you have at the time the decision must be made.

| Process | Arrival Time | Burst Time |
|---|---|---|
| P1 | 0.0 | 8 |
| P2 | 0.4 | 4 |
| P3 | 1.0 | 1 |

a. What is the average turnaround time for these processes with the FCFS scheduling algorithm? b. What is the average turnaround time for these processes with the SJF scheduling algorithm? c. The SJF algorithm is supposed to improve performance, but notice that we chose to run process P1 at time 0 because we did not know that two shorter processes would arrive soon. Compute what the average turnaround time will be if the CPU is left idle for the first 1 unit and then SJF scheduling is used.

#### 答案与解析

**正确答案：先来先服务平均周转 10.53，短作业优先平均周转 9.53，空闲 1 单位后再用短作业优先平均周转 6.87**

先来先服务按 P1、P2、P3 顺序完成时刻为 8、12、13，平均周转 $((8-0)+(12-0.4)+(13-1.0))/3=10.53$。短作业优先先运行 P1（0 时刻别无选择），完成后在 P2、P3 中选 P3，完成时刻为 8、13、9，平均周转 $((8-0)+(13-0.4)+(9-1.0))/3=9.53$。处理器空闲 1 单位后三进程都已到达，按短作业优先顺序 P3、P2、P1 完成时刻为 2、6、14，平均周转 $((14-0)+(6-0.4)+(2-1.0))/3=6.87$。

### 第10题

#### 题目

6.5 Many CPU-scheduling algorithms are parameterized. These algorithms are thus really sets of algorithms. One set of algorithms may include another (for example, the FCFS algorithm is the RR algorithm with an infinite time quantum). What (if any) relation holds between the following pairs of algorithm sets? a. Priority and SJF b. Multilevel feedback queues and FCFS c. Priority and FCFS d. RR and SJF

#### 答案与解析

**正确答案：（1）短作业优先是优先级调度中“最短作业优先级最高”的特例；（2）多级反馈队列的最底层是先来先服务；（3）先来先服务是优先级调度中“存在最久者优先级最高”的特例；（4）轮转法与短作业优先之间没有包含关系**

优先级调度按优先级选取作业，短作业优先相当于优先级等于运行时间倒数的情形；多级反馈队列的最低优先级队列通常采用先来先服务；先来先服务相当于优先级等于等待时长的情形；轮转法按时间片轮转，与短作业优先没有包含关系。

### 第11题

#### 题目

6.16 Consider the following set of processes, with the length of the CPU burst given in milliseconds:

| Process | Burst Time | Priority |
|---|---|---|
| P1 | 2 | 2 |
| P2 | 1 | 1 |
| P3 | 8 | 4 |
| P4 | 4 | 2 |
| P5 | 5 | 3 |

The processes are assumed to have arrived in the order P1, P2, P3, P4, P5, all at time 0. a. Draw four Gantt charts that illustrate the execution of these processes using the following scheduling algorithms: FCFS, SJF, nonpreemptive priority (a larger priority number implies a higher priority), and RR (quantum = 2). b. What is the turnaround time of each process for each of the scheduling algorithms in part a? c. What is the waiting time of each process for each of these scheduling algorithms? d. Which of the algorithms results in the minimum average waiting time (over all processes)?

#### 答案与解析

**正确答案：四种算法的周转与等待时间见下，短作业优先的平均等待时间最小**

先来先服务顺序为 P1、P2、P3、P4、P5，等待时间依次为 0、2、3、11、15，周转时间依次为 2、3、11、15、20，平均等待 6.2。短作业优先顺序为 P2、P1、P4、P5、P3，等待时间依次为 P1 取 1、P2 取 0、P3 取 12、P4 取 3、P5 取 7，周转时间依次为 3、1、20、7、12，平均等待 4.6。非抢占优先级按优先级数值从大到小顺序为 P3、P5、P1、P4、P2，等待时间依次为 P1 取 13、P2 取 19、P3 取 0、P4 取 15、P5 取 8，周转时间依次为 15、20、8、19、13，平均等待 11。时间片为 2 的轮转法执行顺序为 P1、P2、P3、P4、P5、P3、P4、P5、P3、P5、P3，等待时间依次为 P1 取 0、P2 取 2、P3 取 12、P4 取 10、P5 取 14，周转时间依次为 2、3、20、14、19，平均等待 7.6。比较四个平均等待时间，短作业优先最小。

### 第12题

#### 题目

6.17 The following processes are being scheduled using a preemptive, round-robin scheduling algorithm. Each process is assigned a numerical priority, with a higher number indicating a higher relative priority. In addition to the processes listed below, the system also has an idle task (which consumes no CPU resources and is identified as Pidle). This task has priority 0 and is scheduled whenever the system has no other available processes to run. The length of a time quantum is 10 units. If a process is preempted by a higher-priority process, the preempted process is placed at the end of the queue.

| Thread | Priority | Burst | Arrival |
|---|---|---|---|
| P1 | 40 | 20 | 0 |
| P2 | 30 | 25 | 25 |
| P3 | 30 | 25 | 30 |
| P4 | 35 | 15 | 60 |
| P5 | 5 | 10 | 100 |
| P6 | 10 | 10 | 105 |

a. Show the scheduling order of the processes using a Gantt chart. b. What is the turnaround time for each process? c. What is the waiting time for each process? d. What is the CPU utilization rate?

#### 答案与解析

**正确答案：甘特图为 P1(0–20)、空闲(20–25)、P2(25–50)、P3(50–60)、P4(60–75)、P3(75–90)、空闲(90–100)、P5(100–105)、P6(105–115)、P5(115–120)；周转时间 P1 取 20、P2 取 25、P3 取 60、P4 取 15、P5 取 20、P6 取 10；等待时间 P1 取 0、P2 取 0、P3 取 35、P4 取 0、P5 取 10、P6 取 0；处理器利用率为 87.5%**

P1 优先级最高先运行 0–20；20–25 无进程到达，运行空闲任务；P2 到达后运行 25–50（相同优先级按先来先服务，P3 等待）；P3 运行 50–60 后被到达的 P4（优先级 35）抢占，P4 运行 60–75；P3 恢复运行 75–90；90–100 空闲；P5 运行 100–105 后被 P6（优先级 10）抢占，P6 运行 105–115；P5 恢复运行 115–120。等待时间等于周转时间减运行时间。120 个时间单位内空闲 15 个单位，利用率为 $(120-15)/120=87.5\\%$。

## 题组四：第七章作业

### 第13题

#### 题目

7.3 Consider the following snapshot of a system:

| Process | Allocation A | Allocation B | Allocation C | Allocation D | Max A | Max B | Max C | Max D |
|---|---|---|---|---|---|---|---|---|
| P0 | 0 | 0 | 1 | 2 | 0 | 0 | 1 | 2 |
| P1 | 1 | 0 | 0 | 0 | 1 | 7 | 5 | 0 |
| P2 | 1 | 3 | 5 | 4 | 2 | 3 | 5 | 6 |
| P3 | 0 | 6 | 3 | 2 | 0 | 6 | 5 | 2 |
| P4 | 0 | 0 | 1 | 4 | 0 | 6 | 5 | 6 |

Available: A=1, B=5, C=2, D=0.

Answer the following questions using the banker's algorithm: a. What is the content of the matrix Need? b. Is the system in a safe state? c. If a request from process P1 arrives for (0,4,2,0), can the request be granted immediately?

#### 答案与解析

**正确答案：（1）尚需矩阵为 P0(0,0,0,0)、P1(0,7,5,0)、P2(1,0,0,2)、P3(0,0,2,0)、P4(0,6,4,2)；（2）系统安全，安全序列如 P0 → P2 → P1 → P3 → P4；（3）请求可以批准**

（1）尚需等于最大需求减已分配，逐行相减得到上述矩阵。

（2）可用量为 (1,5,2,0)。先运行 P0（尚需为零），释放后可用量变为 (1,5,3,2)；再运行 P2（尚需 (1,0,0,2)），可用量变为 (2,8,8,6)；依次运行 P1、P3、P4 均可满足，故系统处于安全状态。

（3）请求 (0,4,2,0) 既不超过 P1 的尚需，也不超过当前可用量，先假装分配，可用量变为 (1,1,0,0)。此时按 P0、P2、P3、P1、P4 的顺序仍能找到安全序列，系统保持安全，因此该请求可以批准。

### 第14题

#### 题目

7.23 Consider the following snapshot of a system:

| Process | Allocation A | Allocation B | Allocation C | Allocation D | Max A | Max B | Max C | Max D |
|---|---|---|---|---|---|---|---|---|
| P0 | 2 | 0 | 0 | 1 | 4 | 2 | 1 | 2 |
| P1 | 3 | 1 | 2 | 1 | 5 | 2 | 5 | 2 |
| P2 | 2 | 1 | 0 | 3 | 2 | 3 | 1 | 6 |
| P3 | 1 | 3 | 1 | 2 | 1 | 4 | 2 | 4 |
| P4 | 1 | 4 | 3 | 2 | 3 | 6 | 6 | 5 |

Available: A=3, B=3, C=2, D=1.

Answer the following questions using the banker's algorithm: a. Illustrate that the system is in a safe state by demonstrating an order in which the processes may complete. b. If a request from process P1 arrives for (1, 1, 0, 0), can the request be granted immediately? c. If a request from process P4 arrives for (0, 0, 2, 0), can the request be granted immediately?

#### 答案与解析

**正确答案：（1）系统安全，安全序列如 P0 → P3 → P1 → P2 → P4；（2）P1 的请求可以批准；（3）P4 的请求不能批准**

（1）尚需矩阵为 P0(2,2,1,1)、P1(2,1,3,1)、P2(0,2,1,3)、P3(0,1,1,2)、P4(2,2,3,3)，可用量为 (3,3,2,1)。按 P0、P3、P1、P2、P4 的顺序，每个进程的尚需都能被当前可用量满足，故系统处于安全状态。

（2）P1 请求 (1,1,0,0) 既不超过其尚需，也不超过可用量，假装分配后可用量变为 (2,2,2,1)，此时仍存在安全序列（如 P0、P3、P1、P2、P4），故可以批准。

（3）P4 请求 (0,0,2,0) 虽然不超过其尚需和可用量，但假装分配后可用量变为 (3,3,0,1)，所有进程的尚需都无法满足，找不到安全序列，故不能批准。

## 题组五：第八章作业

### 第15题

#### 题目

8.28 Consider the following segment table:

| Segment | Base | Length |
|---|---|---|
| 0 | 219 | 600 |
| 1 | 2300 | 14 |
| 2 | 90 | 100 |
| 3 | 1327 | 580 |
| 4 | 1952 | 96 |

What are the physical addresses for the following logical addresses? a. 0,430 b. 1,10 c. 2,500 d. 3,400 e. 4,112

#### 答案与解析

**正确答案：0,430 对应物理地址 649；1,10 对应 2310；2,500 越界陷入；3,400 对应 1727；4,112 越界陷入**

段内偏移小于段长时物理地址等于段基址加偏移，否则越界陷入。430 小于 600，得 $219+430=649$；10 小于 14，得 $2300+10=2310$；500 大于 100，越界；400 小于 580，得 $1327+400=1727$；112 大于 96，越界。

## 题组六：第九章作业

### 第16题

#### 题目

9.8 Consider the following page reference string: 1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 7, 6, 3, 2, 1, 2, 3, 6. How many page faults would occur for the following replacement algorithms, assuming one, two, three, four, five, six, and seven frames? Remember that all frames are initially empty, so your first unique pages will cost one fault each. LRU replacement, FIFO replacement, Optimal replacement.

#### 答案与解析

**正确答案：各页框数下的缺页次数为：1 框时三者均为 20；2 框时最近最少使用 18、先进先出 18、最佳置换 15；3 框时 15、16、11；4 框时 10、14、8；5 框时 8、10、7；6 框时 7、10、7；7 框时三者均为 7**

| 页框数 | 最近最少使用 | 先进先出 | 最佳置换 |
|---|---|---|---|
| 1 | 20 | 20 | 20 |
| 2 | 18 | 18 | 15 |
| 3 | 15 | 16 | 11 |
| 4 | 10 | 14 | 8 |
| 5 | 8 | 10 | 7 |
| 6 | 7 | 10 | 7 |
| 7 | 7 | 7 | 7 |

逐个模拟引用串即可得到上表。页框为 1 时每次引用都缺页，均为 20 次；页框足够容纳全部 7 个不同页面时只需 7 次缺页；中间框数下最佳置换最少，先进先出在 3 框和 4 框时多于最近最少使用。
