# exercise

> 来源：`exercise/Exercise.doc`（共32题全部收录；DEPT表、EMP表、SALGRADE表数据在原文档中为截图，各题组公共题干中已注明，BONUS表无数据；原第29题"员工用中"一字按文意整理为"员工中工资"；卷面无答案，各题均为独立求解）

## 题组一：数据定义

**文章：**
本题组为数据定义（DDL），共用表结构如下：DEPT(DEPTNO INT, DNAME VARCHAR(14), LOC VARCHAR(13))；EMP(EMPNO INT, ENAME VARCHAR(10), JOB VARCHAR(9), MGR INT, HIREDATE DATE, SAL FLOAT, COMM FLOAT, DEPTNO INT)；BONUS(ENAME VARCHAR(10), JOB VARCHAR(9), SAL INT, COMM INT)；SALGRADE(GRADE INT, LOSAL INT, HISAL INT)。其中EMP.SAL为工资（月薪），EMP.COMM为补助。[原卷附图：Exercise.doc中的DEPT表、EMP表、SALGRADE表数据截图；BONUS表无数据]
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01a.webp)
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01b.webp)
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01c.webp)

### 第1题

#### 题目

写出上述表的建表语句。此外，在DEPT上创建名为"PK_DEPT"的主键约束，在EMP表上创建名为"PK_EMP"的主键约束以及指向表DEPT的外键约束"FK_DEPTNO"。

#### 答案与解析

**正确答案：以下建表语句。**

```sql
CREATE TABLE DEPT (
    DEPTNO INT,
    DNAME VARCHAR(14),
    LOC VARCHAR(13),
    CONSTRAINT PK_DEPT PRIMARY KEY (DEPTNO)
);

CREATE TABLE BONUS (
    ENAME VARCHAR(10),
    JOB VARCHAR(9),
    SAL INT,
    COMM INT
);

CREATE TABLE SALGRADE (
    GRADE INT,
    LOSAL INT,
    HISAL INT
);

CREATE TABLE EMP (
    EMPNO INT,
    ENAME VARCHAR(10),
    JOB VARCHAR(9),
    MGR INT,
    HIREDATE DATETIME,
    SAL FLOAT,
    COMM FLOAT,
    DEPTNO INT,
    CONSTRAINT PK_EMP PRIMARY KEY (EMPNO),
    CONSTRAINT FK_DEPTNO FOREIGN KEY (DEPTNO) REFERENCES DEPT(DEPTNO)
);
```

四个表的列定义与题面结构一致，DEPT与EMP分别用命名约束建立主键，EMP用命名外键约束参照DEPT的部门号。建表顺序必须先建DEPT再建EMP，因为外键要求被参照的表事先存在；参加工作时间列按SQL Server方言写成DATETIME。

## 题组二：数据操作

**文章：**
本题组为数据操作（DML），共用表结构与数据说明如下：DEPT(DEPTNO INT, DNAME VARCHAR(14), LOC VARCHAR(13))；EMP(EMPNO INT, ENAME VARCHAR(10), JOB VARCHAR(9), MGR INT, HIREDATE DATE, SAL FLOAT, COMM FLOAT, DEPTNO INT)；BONUS(ENAME VARCHAR(10), JOB VARCHAR(9), SAL INT, COMM INT)；SALGRADE(GRADE INT, LOSAL INT, HISAL INT)。其中EMP.SAL为工资（月薪），EMP.COMM为补助。[原卷附图：Exercise.doc中的DEPT表、EMP表、SALGRADE表数据截图；BONUS表无数据]
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01a.webp)
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01b.webp)
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01c.webp)

### 第2题

#### 题目

给出相应的INSERT语句来完成题中给出数据的插入。

#### 答案与解析

**正确答案：以下INSERT语句。**

```sql
INSERT INTO DEPT VALUES (10, 'ACCOUNTING', 'NEW YORK');
INSERT INTO DEPT VALUES (20, 'RESEARCH', 'DALLAS');
INSERT INTO DEPT VALUES (30, 'SALES', 'CHICAGO');
INSERT INTO DEPT VALUES (40, 'OPERATIONS', 'BOSTON');

INSERT INTO EMP VALUES (7369, 'SMITH', 'CLERK', 7566, '1980-12-17', 800, NULL, 20);
INSERT INTO EMP VALUES (7499, 'ALLEN', 'SALESMAN', 7698, '1981-02-20', 1600, 300, 30);
INSERT INTO EMP VALUES (7521, 'WARD', 'SALESMAN', 7698, '1981-02-22', 1250, 500, 30);
INSERT INTO EMP VALUES (7566, 'JONES', 'MANAGER', 7839, '1981-04-02', 2975, NULL, 20);
INSERT INTO EMP VALUES (7654, 'MARTIN', 'SALESMAN', 7698, '1981-09-28', 1250, 1400, 30);
INSERT INTO EMP VALUES (7698, 'BLAKE', 'MANAGER', 7839, '1981-05-01', 2850, NULL, 30);
INSERT INTO EMP VALUES (7782, 'CLARK', 'MANAGER', 7839, '1981-06-09', 2450, NULL, 10);
INSERT INTO EMP VALUES (7788, 'SCOTT', 'ANALYST', 7566, '1987-06-13', 3000, NULL, 20);
INSERT INTO EMP VALUES (7839, 'KING', 'PRESIDENT', NULL, '1981-11-17', 5000, NULL, 10);
INSERT INTO EMP VALUES (7844, 'TURNER', 'SALESMAN', 7698, '1981-09-08', 1500, 0, 30);
INSERT INTO EMP VALUES (7876, 'ADAMS', 'CLERK', 7788, '1987-06-13', 1100, NULL, 20);
INSERT INTO EMP VALUES (7900, 'JAMES', 'CLERK', 7698, '1981-12-03', 950, NULL, 30);
INSERT INTO EMP VALUES (7934, 'MILLER', 'CLERK', 7782, '1982-01-23', 1300, NULL, 10);

INSERT INTO SALGRADE VALUES (1, 700, 1200);
INSERT INTO SALGRADE VALUES (2, 1201, 1400);
INSERT INTO SALGRADE VALUES (3, 1401, 2000);
INSERT INTO SALGRADE VALUES (4, 2001, 3000);
INSERT INTO SALGRADE VALUES (5, 3001, 9999);
```

各行取值与题面给出的数据一致：DEPT表4个部门，EMP表13名员工，SALGRADE表5个工资级别，BONUS表无数据故无需插入。插入顺序先DEPT后EMP，以满足EMP外键参照DEPT的要求；没有补助的员工补助列取空值，TURNER的补助按题面数据取0。

### 第3题

#### 题目

将所有员工的工资上浮10%.然后查询员工姓名、薪水、补助。（emp.sal为工资，emp.comm为补助）

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
UPDATE EMP SET SAL = SAL * 1.1;

SELECT ENAME, SAL, COMM FROM EMP;
```

先用不带WHERE条件的UPDATE把全体员工的工资乘以1.1，实现上浮10%，再查询员工姓名、薪水与补助三列。练习环境中做完本题应当还原数据，可用除以1.1的UPDATE改回，或重跑建表与插入脚本。

## 题组三：单表查询

**文章：**
本题组为单表查询，共用表结构与数据说明如下：DEPT(DEPTNO INT, DNAME VARCHAR(14), LOC VARCHAR(13))；EMP(EMPNO INT, ENAME VARCHAR(10), JOB VARCHAR(9), MGR INT, HIREDATE DATE, SAL FLOAT, COMM FLOAT, DEPTNO INT)；BONUS(ENAME VARCHAR(10), JOB VARCHAR(9), SAL INT, COMM INT)；SALGRADE(GRADE INT, LOSAL INT, HISAL INT)。其中EMP.SAL为工资（月薪），EMP.COMM为补助。[原卷附图：Exercise.doc中的DEPT表、EMP表、SALGRADE表数据截图；BONUS表无数据]
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01a.webp)
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01b.webp)
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01c.webp)

### 第4题

#### 题目

查看EMP表中部门号为10的员工的姓名，职位，参加工作时间，工资。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, JOB, HIREDATE, SAL FROM EMP WHERE DEPTNO = 10;
```

用WHERE限定部门号等于10，投影员工姓名、职位、参加工作时间与工资四列。

### 第5题

#### 题目

查所有已有的职位，要求去除重复项。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT DISTINCT JOB FROM EMP;
```

职位列有多名员工相同，用DISTINCT去重后得到全部不重复的职位。

### 第6题

#### 题目

计算每个员工的年薪，并取列名为Salary of Year（emp.sal为员工的月薪），要求输出员工姓名，年薪。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, SAL * 12 AS 'Salary of Year' FROM EMP;
```

月薪乘以12即年薪；列别名中含有空格，需要加引号，输出员工姓名与年薪两列。

### 第7题

#### 题目

查询每个员工每个月拿到的总金额（emp.sal为工资，emp.comm为补助）。（提示：isnull（ex1,ex2）表示如果ex1为空则返回ex2）

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, SAL + ISNULL(COMM, 0) FROM EMP;
```

每月总金额等于工资加补助；补助为空的员工按题面提示用ISNULL函数把空值当作0处理，再与工资相加。

### 第8题

#### 题目

显示职位是主管（manager）的员工的姓名，工资。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, SAL FROM EMP WHERE JOB = 'MANAGER';
```

职位主管在表中存储为大写MANAGER，用等值条件过滤后列出员工姓名与工资。

### 第9题

#### 题目

显示第3个字符为大写O的所有员工的姓名及工资。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, SAL FROM EMP WHERE ENAME LIKE '__O%';
```

LIKE模式中两个下划线分别匹配姓名的前两个字符，大写O匹配第3个字符，百分号匹配剩余部分。

### 第10题

#### 题目

显示职位为销售员（SALESMAN）或主管（MANAGER）的员工的姓名，工资，职位。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, SAL, JOB FROM EMP WHERE JOB = 'SALESMAN' OR JOB = 'MANAGER';
```

两种职位满足其一即可，用OR连接两个等值条件，列出姓名、工资与职位。

### 第11题

#### 题目

显示所有没有补助的员工的姓名。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME FROM EMP WHERE COMM IS NULL OR COMM = 0;
```

没有补助包括补助为空的员工，也包括补助为0的TURNER，因此条件是补助为空或者补助等于0。空值不能用等于号比较，必须用IS NULL判断。

### 第12题

#### 题目

显示有补助的员工的姓名，工资，补助。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, SAL, COMM FROM EMP WHERE COMM IS NOT NULL AND COMM <> 0;
```

有补助要求补助列非空且不为0，两个条件用AND连接，列出姓名、工资与补助。

### 第13题

#### 题目

排序显示所有员工的姓名，工资（按工资降序方式）。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, SAL FROM EMP ORDER BY SAL DESC;
```

用ORDER BY对工资降序排列，DESC表示从高到低。

### 第14题

#### 题目

显示员工的最高工资和最低工资。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT MAX(SAL), MIN(SAL) FROM EMP;
```

用聚集函数MAX求最高工资，MIN求最低工资，两个函数都会忽略空值。

### 第15题

#### 题目

显示所有员工的平均工资和总计工资。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT AVG(SAL), SUM(SAL) FROM EMP;
```

用聚集函数AVG求平均工资，SUM求总计工资。

### 第16题

#### 题目

显示补助在员工中的发放比例、即有多少比例的员工有补助。（此题需注意两个问题：1.select语句中进行除法如何保留小数点后数据。2.count函数如何处理null型数据。）

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT (COUNT(COMM) + 0.0) / COUNT(*) FROM EMP;
```

COUNT(列名)只统计非空行，COUNT(*)统计所有行，两者相除即有补助记录的员工比例。分子加上0.0可把整数除法变为小数除法，从而保留小数点后数据。

## 题组四：聚合查询

**文章：**
本题组为聚合查询，共用表结构与数据说明如下：DEPT(DEPTNO INT, DNAME VARCHAR(14), LOC VARCHAR(13))；EMP(EMPNO INT, ENAME VARCHAR(10), JOB VARCHAR(9), MGR INT, HIREDATE DATE, SAL FLOAT, COMM FLOAT, DEPTNO INT)；BONUS(ENAME VARCHAR(10), JOB VARCHAR(9), SAL INT, COMM INT)；SALGRADE(GRADE INT, LOSAL INT, HISAL INT)。其中EMP.SAL为工资（月薪），EMP.COMM为补助。[原卷附图：Exercise.doc中的DEPT表、EMP表、SALGRADE表数据截图；BONUS表无数据]
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01a.webp)
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01b.webp)
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01c.webp)

### 第17题

#### 题目

显示每种职业的平均工资。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT JOB, AVG(SAL) FROM EMP GROUP BY JOB;
```

按职位分组，对每组求工资平均值，输出职位与对应的平均工资。

### 第18题

#### 题目

显示每个部门每种岗位的平均工资和最高工资。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT DEPTNO, JOB, AVG(SAL), MAX(SAL) FROM EMP GROUP BY DEPTNO, JOB;
```

按部门号与岗位两列组合分组，对每个部门内的每种岗位分别求平均工资与最高工资。

### 第19题

#### 题目

显示平均工资低于2500的部门号，平均工资及最高工资。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT DEPTNO, AVG(SAL), MAX(SAL)
FROM EMP
GROUP BY DEPTNO
HAVING AVG(SAL) < 2500;
```

先按部门分组并计算平均工资与最高工资，再用HAVING保留平均工资低于2500的组，低于是严格小于。验算题面数据：10号部门平均约2916.67，20号部门平均不足2200，30号部门平均约1566.67，40号部门没有员工，因此符合条件的是20号与30号部门。

### 第20题

#### 题目

上一条语句以平均工资升序排序。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT DEPTNO, AVG(SAL), MAX(SAL)
FROM EMP
GROUP BY DEPTNO
HAVING AVG(SAL) < 2500
ORDER BY AVG(SAL) ASC;
```

在上一题的基础上增加ORDER BY，对平均工资升序排列，ASC表示从低到高，分组过滤条件保持不变。

## 题组五：多表查询

**文章：**
本题组为多表查询，共用表结构与数据说明如下：DEPT(DEPTNO INT, DNAME VARCHAR(14), LOC VARCHAR(13))；EMP(EMPNO INT, ENAME VARCHAR(10), JOB VARCHAR(9), MGR INT, HIREDATE DATE, SAL FLOAT, COMM FLOAT, DEPTNO INT)；BONUS(ENAME VARCHAR(10), JOB VARCHAR(9), SAL INT, COMM INT)；SALGRADE(GRADE INT, LOSAL INT, HISAL INT)。其中EMP.SAL为工资（月薪），EMP.COMM为补助。[原卷附图：Exercise.doc中的DEPT表、EMP表、SALGRADE表数据截图；BONUS表无数据]
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01a.webp)
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01b.webp)
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01c.webp)

### 第21题

#### 题目

显示工资高于2500或岗位为MANAGER的所有员工的姓名，工资，职位，和部门号。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, SAL, JOB, DEPTNO
FROM EMP
WHERE SAL > 2500 OR JOB = 'MANAGER';
```

工资高于2500与岗位为MANAGER满足其一即可，两个条件用OR连接，列出姓名、工资、职位与部门号。

### 第22题

#### 题目

排序显示所有员工的姓名，部门号，工资（以部门号升序，工资降序，雇用日期升序显示）。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, DEPTNO, SAL
FROM EMP
ORDER BY DEPTNO ASC, SAL DESC, HIREDATE ASC;
```

ORDER BY按题面依次写出三个排序键：部门号升序，部门相同时工资降序，前两者都相同时雇用日期升序。

### 第23题

#### 题目

采用自然连接原理显示部门名以及相应的员工姓名。（Sql server不支持NATURAL JOIN语法。）

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT DEPT.DNAME, EMP.ENAME
FROM EMP JOIN DEPT ON EMP.DEPTNO = DEPT.DEPTNO;
```

SQL Server不支持NATURAL JOIN，改用等值连接实现自然连接语义：两表按公共列部门号相等连接，只投影部门名与员工姓名，公共列不重复出现。

### 第24题

#### 题目

查询SCOTT的上级领导的姓名。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT B.ENAME
FROM EMP A JOIN EMP B ON A.MGR = B.EMPNO
WHERE A.ENAME = 'SCOTT';
```

员工表的MGR列存放上级领导的员工号，把EMP表自连接一次：A代表SCOTT本人，B代表其上级，连接条件是A的上级号等于B的员工号。SCOTT的上级号为7566，对应JONES。

### 第25题

#### 题目

显示部门的部门名称，员工名即使部门没有员工也显示部门名称。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT DEPT.DNAME, EMP.ENAME
FROM DEPT LEFT OUTER JOIN EMP ON DEPT.DEPTNO = EMP.DEPTNO;
```

要求没有员工的部门也要出现，因此以DEPT为左表做左外连接，没有员工的40号部门也会显示部门名，其员工名为空值。

## 题组六：子查询

**文章：**
本题组为子查询，共用表结构与数据说明如下：DEPT(DEPTNO INT, DNAME VARCHAR(14), LOC VARCHAR(13))；EMP(EMPNO INT, ENAME VARCHAR(10), JOB VARCHAR(9), MGR INT, HIREDATE DATE, SAL FLOAT, COMM FLOAT, DEPTNO INT)；BONUS(ENAME VARCHAR(10), JOB VARCHAR(9), SAL INT, COMM INT)；SALGRADE(GRADE INT, LOSAL INT, HISAL INT)。其中EMP.SAL为工资（月薪），EMP.COMM为补助。[原卷附图：Exercise.doc中的DEPT表、EMP表、SALGRADE表数据截图；BONUS表无数据]
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01a.webp)
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01b.webp)
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01c.webp)

### 第26题

#### 题目

显示所有员工的名称、工资以及工资级别。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT EMP.ENAME, EMP.SAL, SALGRADE.GRADE
FROM EMP JOIN SALGRADE ON EMP.SAL BETWEEN SALGRADE.LOSAL AND SALGRADE.HISAL;
```

工资级别由工资落入SALGRADE的哪个上下限区间决定，用非等值连接BETWEEN匹配区间，列出员工名称、工资与级别。

### 第27题

#### 题目

显示ACCOUNTING部门所有员工的名称，工资。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT EMP.ENAME, EMP.SAL
FROM EMP JOIN DEPT ON EMP.DEPTNO = DEPT.DEPTNO AND DEPT.DNAME = 'ACCOUNTING';
```

员工表与部门表按部门号连接，并限定部门名为ACCOUNTING，即10号部门，列出其中员工的名称与工资。

### 第28题

#### 题目

显示职位属于10号部门所提供职位范围的员工的姓名，职位，工资，部门号。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, JOB, SAL, DEPTNO
FROM EMP
WHERE JOB IN (SELECT JOB FROM EMP WHERE DEPTNO = 10);
```

子查询先取出10号部门提供的职位集合，即MANAGER、PRESIDENT、CLERK，外层用IN选出职位落入该集合的员工。

### 第29题

#### 题目

显示在所有员工中工资高于30号部门中任一个员工工资的员工的姓名，工资和部门号。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, SAL, DEPTNO
FROM EMP
WHERE SAL > ALL (SELECT SAL FROM EMP WHERE DEPTNO = 30);
```

题面"任一个"作"任意一个"解，即工资高于30号部门每一名员工，也就是大于该部门的最高工资，用大于ALL实现。子查询取出30号部门全体员工的工资，外层保留工资大于其中每一个的员工。

## 题组七：集合查询

**文章：**
本题组为集合查询，共用表结构与数据说明如下：DEPT(DEPTNO INT, DNAME VARCHAR(14), LOC VARCHAR(13))；EMP(EMPNO INT, ENAME VARCHAR(10), JOB VARCHAR(9), MGR INT, HIREDATE DATE, SAL FLOAT, COMM FLOAT, DEPTNO INT)；BONUS(ENAME VARCHAR(10), JOB VARCHAR(9), SAL INT, COMM INT)；SALGRADE(GRADE INT, LOSAL INT, HISAL INT)。其中EMP.SAL为工资（月薪），EMP.COMM为补助。[原卷附图：Exercise.doc中的DEPT表、EMP表、SALGRADE表数据截图；BONUS表无数据]
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01a.webp)
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01b.webp)
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exercise-01c.webp)

### 第30题

#### 题目

显示工资高于2500或职位为MANAGER的员工的姓名，工资和职位（采用UNION语法实现）。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, SAL, JOB FROM EMP WHERE SAL > 2500
UNION
SELECT ENAME, SAL, JOB FROM EMP WHERE JOB = 'MANAGER';
```

或关系对应集合的并运算：两个子查询分别取出工资高于2500的员工和职位为MANAGER的员工，用UNION合并并自动去重。

### 第31题

#### 题目

显示工资高于2500且职位为MANAGER的员工的姓名，工资和职位（采用INTERSECT语法实现）。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, SAL, JOB FROM EMP WHERE SAL > 2500
INTERSECT
SELECT ENAME, SAL, JOB FROM EMP WHERE JOB = 'MANAGER';
```

且关系对应集合的交运算：用INTERSECT取两个子查询结果的公共部分，即同时满足工资高于2500与职位为MANAGER的员工。

### 第32题

#### 题目

显示工资高于2500但职位不是MANAGER的员工的姓名，工资和职位（采用EXCEPT语法实现）。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT ENAME, SAL, JOB FROM EMP WHERE SAL > 2500
EXCEPT
SELECT ENAME, SAL, JOB FROM EMP WHERE JOB = 'MANAGER';
```

差关系对应集合的差运算：用EXCEPT从工资高于2500的员工中去掉职位为MANAGER的员工，剩下满足"高于2500但不是MANAGER"的员工。
