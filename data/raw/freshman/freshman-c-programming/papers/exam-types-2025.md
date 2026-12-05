# exam-types-2025

> 来源：`c语言考试题型及例题讲解2025(1).doc`（考试题型说明与例题讲解，共收录8题；原卷知识点梳理部分为考点罗列、无题目，未收录）

## 题组一：阅读代码题

### 第1题

#### 题目

（原卷阅读代码题例题；该题型共5题25分，要求写出程序输出结果，原卷仅给出本道例题）写出下列程序的输出结果。

```c
void fun(int a[], int n, int* pMax, int* pMin)
{
    pMax = pMin = a;
    for (int i = 1; i < n; i++)
    {
        if (a[i] > *pMax)
            pMax = &a[i];
        if (a[i] < *pMin)
            pMin = &a[i];
    }
    printf("min = %d ,max = :%d\n", *pMax, *pMin);
    int* p = pMax; pMax = pMin; pMin = p;
    printf("min = %d ,max = :%d\n", *pMax, *pMin);
}
void main()
{
    int a[] = {1, 2, 3, 0, 5, 8};
    int min = -1, max = -1;
    int* p1 = &min, *p2 = &max;
    fun(a, 6, p1, p2);
    printf("min = %d ,max = :%d\n", min, max);
}
```

#### 答案与解析

**正确答案：依次输出 min = 8 ,max = :0、min = 0 ,max = :8、min = -1 ,max = :-1**

原卷无答案，本题为独立求解，关键步骤如下（已编译验证）。

第一，`fun` 函数开头执行 `pMax = pMin = a`，把两个指针形参都重定向到数组 `a` 的首地址，之后循环让 `pMax` 指向最大元素（值为 8）、`pMin` 指向最小元素（值为 0）。注意 `fun` 只改变了指针形参自身的指向，从未通过指针向 `main` 中 `min`、`max` 变量写回。

第二，`fun` 内第一次打印时实参顺序是 `*pMax, *pMin`，即标签 `min` 后面输出的是最大值 8，标签 `max` 后面输出的是最小值 0，得第一行 `min = 8 ,max = :0`。

第三，`fun` 交换 `pMax`、`pMin` 两个局部指针后再打印，得第二行 `min = 0 ,max = :8`。

第四，回到 `main` 函数，`min`、`max` 仍为初值 -1，得第三行 `min = -1 ,max = :-1`。

完整输出为：

```
min = 8 ,max = :0
min = 0 ,max = :8
min = -1 ,max = :-1
```

## 题组二：程序填空题

### 第2题

#### 题目

（原卷程序填空题第1题）求数组中最大元素的值和下标，根据程序功能补充代码。

```c
#include <stdio.h>
①  // 函数声明
int main()
{
    int grade[10] = {90, 89, 56, 78, 76, 87, 65, 67, 92, 88};  // 数组初始化
    int index;   // 最大元素下标
    ②          // 函数调用
    printf("max = %d\n", grade[index]);
    return 0;
}
int max_grade(int a[], int size)
{
    int max = a[0], index = 0, i;
    for (i = 1; i < size; i++)
    {
        if (a[i] > max)
        {
            ③
            ④
        }
    }
    ⑤  // 函数返回
}
```

#### 答案与解析

**正确答案：① int max_grade(int a[], int size);；② index = max_grade(grade, 10);；③ max = a[i];；④ index = i;；⑤ return index;**

卷面答案转写并核对。① 处为函数声明，对应下方定义的 `max_grade`，卷面原答案未写行末分号，此处补上。② 处调用函数求下标并赋值给 `index`，数组长度为 10。③④ 处在发现更大元素时同步更新最大值与下标。⑤ 处返回下标。程序运行后 `index` 为 8，输出 `max = 92`。

### 第3题

#### 题目

（原卷程序填空题第2题）下面程序的功能是：将无符号八进制数字字符串转换为十进制数，例如，输入的字符串是556，则输出的十进制整数为366。

```c
#include <stdio.h>
int main()
{
    char* p, s[6];
    int n;
    p = s;
    ①;
    n = *p - ②;
    while (③)
    {
        n = ④
    }
    printf("%d\n", n);
    return 0;
}
```

#### 答案与解析

**正确答案：① gets(p)；② '0'；③ *(++p) != '\0'；④ n * 8 + *p - '0';**

卷面答案转写并核对：① 处读入字符串，卷面答案为 `gets(p)`；② 处把首个数字字符换算为数值；③ 处指针后移并判断是否到达串尾；④ 处按八进制规则累积，即 $n = n \times 8 +$ 当前位数字。代入输入 `556` 验证：$n = ((5 \times 8 + 5) \times 8 + 6) = 366$，与题面示例一致（已编译验证核心循环逻辑）。说明：`gets` 在新标准中已被移除，卷面答案照录，实际编程可用 `fgets` 替代。

## 题组三：程序设计题

### 第4题

#### 题目

（原卷程序设计题第1题）模拟库函数的算法strcmp()，编写函数实现两个字符串的字符串比较。

```c
int strcompare(char* str1, char* str2);
```

#### 答案与解析

**正确答案：逐字符比较并返回首个不同字符之差，相等返回0，参考实现见解析。**

原卷无答案，本题为独立求解（已编译验证）。按 `strcmp` 语义实现：两串逐字符比较，遇到第一对不同字符或任一串结束时停止，返回该位置两字符（按无符号字符）之差；两串完全相同返回 0。参考实现如下：

```c
int strcompare(char* str1, char* str2)
{
    while (*str1 != '\0' && *str1 == *str2)
    {
        str1++;
        str2++;
    }
    return (unsigned char)*str1 - (unsigned char)*str2;
}
```

验证：`strcompare("abc", "abc")` 返回 0；`strcompare("abc", "abd")` 返回负数；`strcompare("abd", "abc")` 返回正数；`strcompare("abc", "ab")` 返回正数（`'c'` 与串尾 `'\0'` 之差），均符合 `strcmp` 语义。

### 第5题

#### 题目

（原卷程序设计题第2题）编程序找出1至99之间的全部同构数。同构数是这样一组数：它出现在平方数的右边。例如：5是25右边的数，25是625右边的数，5和25都是同构数。

#### 答案与解析

**正确答案：1、5、6、25、76（共5个），参考程序见解析。**

原卷无答案，本题为独立求解（已编译验证）。判定方法：一位数 $n$ 看 $n^2 \bmod 10$ 是否等于 $n$；两位数 $n$ 看 $n^2 \bmod 100$ 是否等于 $n$。参考程序如下：

```c
#include <stdio.h>
int main()
{
    int n;
    for (n = 1; n <= 99; n++)
    {
        int sq = n * n, mod = (n < 10) ? 10 : 100;
        if (sq % mod == n)
            printf("%d ", n);
    }
    printf("\n");
    return 0;
}
```

运行输出 `1 5 6 25 76`，即 $1^2=1$、$5^2=25$、$6^2=36$、$25^2=625$、$76^2=5776$ 的末尾均为自身。

### 第6题

#### 题目

（原卷程序设计题第3题）矩阵乘法C=A×B，前提条件：A的列数等于B的行数，假定为M。则：C[i,j]+=A[i][k]*B[k][j]; k=0,1…M-1。下面程序中完成矩阵C=A×B计算和输出，给出相关函数的声明和定义。

```c
#include <stdio.h>
#define N 2
#define M 3
#define K 4
void printMatrix(int a[][M]);
int main()
{
    int a[N][M] = {{1, 2, 3}, {4, 5, 6}}, b[M][K] = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};
    int c[N][K];
    /*计算矩阵乘法C=A×B */

    /*调用函数输出结果*/
    return 0;
}
```

#### 答案与解析

**正确答案：结果矩阵两行为 38 44 50 56 与 83 98 113 128，函数实现见解析。**

原卷无答案，本题为独立求解（已编译验证）。关键步骤：第一，按 $C[i,j]=\sum_{k=0}^{M-1}A[i,k]\times B[k,j]$ 编写乘法函数，累加前先把 `c[i][j]` 清零；第二，骨架中声明的 `printMatrix(int a[][M])` 列数为 $M$，不能直接打印列数为 $K$ 的结果矩阵 $C$，需另写列数为 $K$ 的打印函数。完整程序如下：

```c
#include <stdio.h>
#define N 2
#define M 3
#define K 4
void matrixMultiply(int a[N][M], int b[M][K], int c[N][K]);
void printMatrixC(int c[][K], int rows);
int main()
{
    int a[N][M] = {{1, 2, 3}, {4, 5, 6}}, b[M][K] = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};
    int c[N][K];
    matrixMultiply(a, b, c);  /* 计算矩阵乘法C=A×B */
    printMatrixC(c, N);       /* 调用函数输出结果 */
    return 0;
}
void matrixMultiply(int a[N][M], int b[M][K], int c[N][K])
{
    int i, j, k;
    for (i = 0; i < N; i++)
        for (j = 0; j < K; j++)
        {
            c[i][j] = 0;
            for (k = 0; k < M; k++)
                c[i][j] += a[i][k] * b[k][j];
        }
}
void printMatrixC(int c[][K], int rows)
{
    int i, j;
    for (i = 0; i < rows; i++)
    {
        for (j = 0; j < K; j++)
            printf("%5d", c[i][j]);
        printf("\n");
    }
}
```

运行输出为：

```
   38   44   50   56
   83   98  113  128
```

## 题组四：面向过程程序分析与设计

### 第7题

#### 题目

（原卷面向过程程序分析与设计第1问，5分）设计书籍管理程序，实现书籍的管理与统计。录入的书籍（Book）有5本，每本书都有书名（name）、购买价格（price）。程序可以完成书籍信息录入和书籍打分。有3个读者为录入的每本书籍打分（0-5整数），没被打分则为0分。程序还可以根据读者打分提供top3排行榜。数据类型设计包括：书籍结构体类型的声明、相关数组的定义。

#### 答案与解析

**正确答案：Book结构体含书名、价格、3个打分和平均分，定义books[5]与top3数组，见解析。**

卷面参考答案转写并核对，采分点为结构体成员以及结构体数组与top3数组：

```c
#define MAX_BOOKS 5
#define MAX_NAME_LEN 50
#define READERS 3
typedef struct {
    char name[MAX_NAME_LEN];  // 书名
    double price;             // 价格
    int scores[READERS];      // 3个读者打分
    double avg_score;         // 平均分
} Book;

Book books[MAX_BOOKS];
Book top3[3];  // 存储排序前3的书籍（或者 Book* top3[3] 存储前3书籍地址）
```

### 第8题

#### 题目

（原卷面向过程程序分析与设计第2问，5分；背景同第7题）函数设计仅需给出函数声明和注释，包括函数功能、形式参数和函数类型的描述。无需给出完整的函数定义！程序具有如下基本功能：

（1）输入所有书籍信息功能，参照如下格式输入（书名，价格，共5行）：`Three Body, 50.80`、`C Language, 28.90`、`Artificial Intelligence, 60.90`、`Data Structure, 29.00`、`Little Prince, 34.89`。

（2）查询在书籍中，某书是否存在，格式如下：输入 `C++ Language`，输出 `Not Found!`（并返回-1）；输入 `Artificial Intelligence`，返回 `2`（索引）。

（3）为某书籍输入3个读者的打分，格式如下：索引1书籍，输入 `5 5 4`。

（4）为某书籍计算读者打分的平均分并存储。

（5）根据书籍平均分排出前三书籍（假设不会出现并列的情况），存储为top3，输出top3书籍信息，参照如下格式输出结果：

```
第1名：《Three Body》50.80元，4.67分
第2名：《C Language》28.90元，4.33分
第3名：《Artificial Intelligence》60.90元，4.00分
```

#### 答案与解析

**正确答案：依次声明inputBooks、findBook、inputScore、calculateAvgScore、printTop3五个函数，见解析。**

卷面参考答案转写并核对：

```c
// 从键盘输入书籍信息，存储在数组books中，n为书籍数量，n <= MAX_BOOKS
void inputBooks(Book books[], int n);
// （或者 int inputBooks(Book books[], int n); 返回值为有效书籍输入数目）

// 在数组books中查询书名name的结构体books[i]是否存在，
// 存在返回索引i，不存在返回-1，n为书籍数组长度
int findBook(Book books[], int n, char name[]);

// 从键盘输入3个分数，存储在book的scores数组中
void inputScore(Book* book);  // 参数必须为指针类型
// （或者 int inputScore(Book* book); 成功读入3个分数返回0，否则返回-1）

// 计算book中的scores数组的平均分，存储在book的avg_score中
void calculateAvgScore(Book* book);  // 参数必须为指针类型

// 排序找出books中avg_score前三的3个书籍结构体，将前3结构体赋值存储
// 到top3数组并输出top3数组书籍信息。n为书籍数组长度。
void printTop3(Book books[], int n, Book top3[]);
// （或 void printTop3(Book books[], int n, Book* top3[]); 取决于数据类型设计）
```

核对说明：原卷末尾附了一段参考主函数，但其中存在与上述声明不一致之处（如 `findBook` 调用缺少数组长度参数、`book[idx]` 与数组名 `books` 不一致），属原卷笔误，此处从略，不影响本问函数声明的转写。
