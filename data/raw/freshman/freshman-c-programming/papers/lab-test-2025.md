# lab-test-2025

> 来源：`程序设计基础（C语言）25软国最新/程序设计基础上机测试2025真题（宋斌洋老师）.pdf`（共3页，3题；2025年12月10日上机测试A卷，原卷无答案；卷内两张运行截图均已转写为文字示例，不单独存图）

## 题组一：程序设计题

### 第1题

#### 题目

（原卷题目1）编写函数，统计一个字符my_Char在字符串my_String中出现了多少次。（假设字符串足够长，提示词不一定按照截图去写，功能完成即可。）

[原卷附图：题目1运行示例截图，已转写为下方示例]

输入示例：

```
Hello World!
l
```

输出示例：

```
The char:l occured 3 time(s) in string:Hello World!
```

注：输出示例中的 `occured` 为原截图拼写，原样转写；截图中的输入提示词不必照抄。

#### 答案与解析

**正确答案：遍历字符串逐字符计数，示例中字符l出现3次，参考实现见解析。**

原卷无答案，本题为独立求解（已编译验证）。关键步骤：用指针遍历字符串，遇到串尾 `'\0'` 停止，相等则计数加一。参考实现如下：

```c
#include <stdio.h>
int countChar(char* my_String, char my_Char)
{
    int count = 0;
    while (*my_String != '\0')
    {
        if (*my_String == my_Char)
            count++;
        my_String++;
    }
    return count;
}
int main()
{
    char s[200], ch;
    gets(s);  /* 假设字符串足够长，与原卷一致 */
    scanf("%c", &ch);
    printf("The char:%c occured %d time(s) in string:%s\n", ch, countChar(s, ch), s);
    return 0;
}
```

验证：输入 `Hello World!` 与 `l`，输出 `The char:l occured 3 time(s) in string:Hello World!`，与原卷截图一致；另测字符 `o` 出现 2 次、字符 `x` 出现 0 次，均正确。说明：`gets` 在新标准中已被移除，此处为与原卷截图的用法保持一致，实际编程可用 `fgets` 替代。

### 第2题

#### 题目

（原卷题目2）假设int arr[6] = { 22,5,12,38,20,18 };分别用函数实现：①冒泡排序；②选择排序；③插入排序，从小到大重新排列后输出。至少一种算法使用指针接收数组和数组长度，且通过指针遍历/交换元素。（至少一种算法禁止直接使用数组下标arr[i]，需用*(ptr+i)操作。验证可在main函数里分别调用三种方法函数，然后输出3次来验证。请用注释写明函数分别用的哪种排序。）

#### 答案与解析

**正确答案：示例数组排序结果为5 12 18 20 22 38，三种排序参考实现见解析。**

原卷无答案，本题为独立求解（已编译验证）。关键步骤：三种排序各写一个函数，其中冒泡排序用指针 `ptr` 接收数组并全程使用 `*(ptr+i)` 访问与交换，满足“至少一种算法使用指针”的要求；`main` 函数中用三份相同初值的数组分别调用验证。参考实现如下：

```c
#include <stdio.h>
/* 冒泡排序：指针接收数组，用*(ptr+i)遍历/交换 */
void bubbleSort(int* ptr, int n)
{
    int i, j, tmp;
    for (i = 0; i < n - 1; i++)
        for (j = 0; j < n - 1 - i; j++)
            if (*(ptr + j) > *(ptr + j + 1))
            {
                tmp = *(ptr + j);
                *(ptr + j) = *(ptr + j + 1);
                *(ptr + j + 1) = tmp;
            }
}
/* 选择排序 */
void selectionSort(int arr[], int n)
{
    int i, j, minIdx, tmp;
    for (i = 0; i < n - 1; i++)
    {
        minIdx = i;
        for (j = i + 1; j < n; j++)
            if (arr[j] < arr[minIdx])
                minIdx = j;
        if (minIdx != i)
        {
            tmp = arr[i];
            arr[i] = arr[minIdx];
            arr[minIdx] = tmp;
        }
    }
}
/* 插入排序 */
void insertionSort(int arr[], int n)
{
    int i, j, key;
    for (i = 1; i < n; i++)
    {
        key = arr[i];
        j = i - 1;
        while (j >= 0 && arr[j] > key)
        {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}
void printArr(int arr[], int n)
{
    int i;
    for (i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\n");
}
int main()
{
    int a1[6] = {22, 5, 12, 38, 20, 18};
    int a2[6] = {22, 5, 12, 38, 20, 18};
    int a3[6] = {22, 5, 12, 38, 20, 18};
    bubbleSort(a1, 6);
    printArr(a1, 6);
    selectionSort(a2, 6);
    printArr(a2, 6);
    insertionSort(a3, 6);
    printArr(a3, 6);
    return 0;
}
```

运行后三次输出均为 `5 12 18 20 22 38`，三种算法结果一致。

### 第3题

#### 题目

（原卷题目3）有4个学生，每个学生的数据包括学号、姓名、性别、4门课的成绩，从键盘输入4个学生的数据，要求输出4门课的平均成绩以及平均成绩最高的学生信息（包括学号、姓名（可假设字符串长度为20）、性别（可用字符M或者F表示）、4门课的成绩、平均分数）。同时，要求用data_in()函数输入4个学生数据；用data_aver()函数求平均分；用data_max()函数找出平均成绩最高的学生数据；学生的平均成绩数据在data_out()函数中输出。（可暂不写验证输入是否正确的程序，假设输入均合法，提示词不一定按照截图去写，功能完成即可。）

[原卷附图：题目3运行示例截图，已转写为下方示例]

输入示例（原截图中的4名学生数据）：

```
111 Jack M 77 99 66 88
222 Rose F 90 78 89 67
333 Tom M 70 90 60 80
444 Anna F 97 86 65 77
```

输出示例（原截图可见部分转写，提示词不必照抄）：

```
No.     Name    Sex     score1  score2  score3  score4  average
111     Jack    M       77.00   99.00   66.00   88.00   82.50
St_No   St_Average
111     82.500000
222     81.000000
333     75.000000
444     81.250000
```

注：截图中成绩表其余行未完整显示；按题面文字要求，程序还须输出4门课的平均成绩与平均成绩最高的学生信息。

#### 答案与解析

**正确答案：示例中四人平均分为82.50、81.00、75.00、81.25，最高为学号111，参考实现见解析。**

原卷无答案，本题为独立求解（已编译验证）。关键步骤：定义含学号、姓名、性别、4门成绩与平均分的结构体；`data_in` 读入数据，`data_aver` 同时求出每人平均分与每门课平均分，`data_max` 返回平均分最高者下标，`data_out` 输出成绩表、4门课平均分与最高分学生信息。参考实现如下（输入输出提示词可自定，下例从简）：

```c
#include <stdio.h>
#define N 4
#define COURSES 4
typedef struct
{
    int num;          /* 学号 */
    char name[20];    /* 姓名 */
    char sex;         /* 性别：M或F */
    float score[COURSES];  /* 4门课成绩 */
    float aver;       /* 平均分 */
} Student;
void data_in(Student s[], int n)
{
    int i, j;
    for (i = 0; i < n; i++)
    {
        scanf("%d%s %c", &s[i].num, s[i].name, &s[i].sex);
        for (j = 0; j < COURSES; j++)
            scanf("%f", &s[i].score[j]);
    }
}
void data_aver(Student s[], int n, float course_aver[COURSES])
{
    int i, j;
    for (j = 0; j < COURSES; j++)
        course_aver[j] = 0;
    for (i = 0; i < n; i++)
    {
        s[i].aver = 0;
        for (j = 0; j < COURSES; j++)
        {
            s[i].aver += s[i].score[j];
            course_aver[j] += s[i].score[j];
        }
        s[i].aver /= COURSES;
    }
    for (j = 0; j < COURSES; j++)
        course_aver[j] /= n;
}
int data_max(Student s[], int n)
{
    int i, maxIdx = 0;
    for (i = 1; i < n; i++)
        if (s[i].aver > s[maxIdx].aver)
            maxIdx = i;
    return maxIdx;
}
void data_out(Student s[], int n, float course_aver[COURSES], int maxIdx)
{
    int i, j;
    for (i = 0; i < n; i++)
    {
        printf("%d %s %c", s[i].num, s[i].name, s[i].sex);
        for (j = 0; j < COURSES; j++)
            printf(" %.2f", s[i].score[j]);
        printf(" aver=%.2f\n", s[i].aver);
    }
    printf("course aver:");
    for (j = 0; j < COURSES; j++)
        printf(" %.2f", course_aver[j]);
    printf("\nmax: %d %s %c aver=%.2f\n",
           s[maxIdx].num, s[maxIdx].name, s[maxIdx].sex, s[maxIdx].aver);
}
int main()
{
    Student s[N];
    float course_aver[COURSES];
    int maxIdx;
    data_in(s, N);
    data_aver(s, N, course_aver);
    maxIdx = data_max(s, N);
    data_out(s, N, course_aver, maxIdx);
    return 0;
}
```

用上方输入示例验证：四人平均分依次为 82.50、81.00、75.00、81.25，与截图一致；4门课平均分为 83.50、88.25、70.00、78.00；平均成绩最高者为学号 111（Jack，82.50）。
