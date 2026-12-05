# exam

> 来源：`exam/`照片1.png、2.JPG、3.JPG、4.JPG、5.JPG（共5页，收录18题；原卷一第1-4、6-10题对应以下第1-9题，原卷一第5题因右上角失焦、选项无法辨认而未收录，原卷一第4题D选项标签在照片中缺失、按顺序补为D，原卷一第6题题干中部模糊、据首尾与选项还原为笛卡尔积与自然连接的属性个数问题；原卷二第1-6题对应以下第10-15题，其中第3题尾部被裁、按与第2题平行的句式补全为用EXISTS改写，原卷二第7-9题对应以下第16-18题，其中第8题输出列按照片可见的商品名与订单号收录、第9题输出列尾部被裁、按题意补全为地区和经销商数量，原卷二第10题尾部被裁、输出列未知而未收录；原卷三设计题2小题因左侧卷页遮挡、参与约束等关键信息缺失而未收录；原卷四分析题3小题因函数依赖集右端被裁、可能不完整而未收录；卷面无答案，各题均为独立求解）

## 题组一：单项选择题

### 第1题

#### 题目

（原卷一、第1题）下列聚集函数中可以不忽略空值的是（ ）。

A. COUNT
B. MAX
C. SUM
D. AVG

#### 答案与解析

**正确答案：A COUNT**

MAX、SUM、AVG在计算时都会忽略空值；COUNT(*)统计所有行，不忽略空值（COUNT指定列时才忽略空值），因此只有COUNT可以不忽略空值。

### 第2题

#### 题目

（原卷一、第2题）SQL语句中，ROLLBACK语句的作用是（ ）。

A. 提交事务
B. 结束程序
C. 存储数据
D. 回滚到事务的初始状态

#### 答案与解析

**正确答案：D 回滚到事务的初始状态**

ROLLBACK用于撤销当前事务中已经执行的操作，使数据库回到事务开始之前的状态；提交事务是COMMIT的功能，结束程序与存储数据都不是ROLLBACK的作用。

### 第3题

#### 题目

（原卷一、第3题）下列对于视图更新的说法正确的是（ ）。

A. 通过一个表建立的视图不一定可以更新
B. 创建视图的语句中包含group by语句的视图是允许更新的
C. 对视图的更新操作会导致对应基本表中的数据更新
D. 通过两个表建立的视图是允许更新的

#### 答案与解析

**正确答案：A 通过一个表建立的视图不一定可以更新**

即使只基于一个表，若视图定义中含有DISTINCT、聚集函数、GROUP BY等，视图仍然不可更新，因此A正确。B错误，含GROUP BY的视图不允许更新。C说法过于绝对，只有满足可更新条件的视图更新才会传播到基本表。D错误，基于两个表的连接视图一般不允许更新。

### 第4题

#### 题目

（原卷一、第4题）SQL语言中，可以用于定义属性上约束条件的是（ ）。

A. NOT NULL
B. HAVING
C. SELECT
D. WHERE

#### 答案与解析

**正确答案：A NOT NULL**

NOT NULL用于在定义表结构时约束属性不允许取空值；HAVING用于分组后的过滤，SELECT和WHERE用于查询语句，都不能定义属性上的约束条件。

### 第5题

#### 题目

（原卷一、第6题）设关系R和S的属性个数分别为3和5，那么R和S的笛卡尔积和自然连接结果的属性个数最大为（ ）。

A. 15
B. 8
C. 2
D. max(3, 5)

#### 答案与解析

**正确答案：B 8**

R与S的笛卡尔积的属性个数为两关系属性个数之和，即3加5等于8；自然连接会合并公共属性，其属性个数不会超过笛卡尔积，因此两者结果中最大的属性个数为8。15是把属性个数误作元组个数相乘得到的干扰项。

### 第6题

#### 题目

（原卷一、第7题）实体联系模型中的约束不包括（ ）。

A. 映射基数约束
B. 主码约束
C. 外码约束
D. 参与约束

#### 答案与解析

**正确答案：C 外码约束**

实体联系模型中的约束包括映射基数约束、参与约束和码约束；外码约束是关系模型中的参照完整性约束，不属于实体联系模型的约束。

### 第7题

#### 题目

（原卷一、第8题）下列关于属性的原子性说法正确的是（ ）。

A. 在关系模型中属性必须是原子的
B. 如果所有的属性是原子的，则对应的关系模式满足3NF
C. 在实体联系模型中属性必须是原子的
D. 包含（省、市、县、街道、号码）的地址属性是原子的

#### 答案与解析

**正确答案：A 在关系模型中属性必须是原子的**

关系模型要求每个属性都是原子的，这正是第一范式的要求，因此A正确。B错误，属性原子只能保证满足第一范式，不能保证满足第三范式。C错误，实体联系模型允许复合属性和多值属性。D错误，包含省、市、县、街道、号码的地址是典型的复合属性，不是原子的。

### 第8题

#### 题目

（原卷一、第9题）从student表中删除一条数据（100，'张三'），正确的SQL语句是（ ）。

A. UPDATE student set（'张三'，100）
B. DELETE FROM student where stu_name='张三'
C. DROP student where stu_no=100
D. DELETE FROM student where stu_no=100

#### 答案与解析

**正确答案：D DELETE FROM student where stu_no=100**

删除行应当使用DELETE语句并按主码精确定位，因此D正确。A的UPDATE语法错误，且更新不是删除。B按姓名删除，若有同名记录会误删多行，不精确。C的DROP用于删除整表，不能带WHERE条件。

### 第9题

#### 题目

（原卷一、第10题）对于下图的ER模型中，菱形对象sec_course，说法正确的是（ ）。[原卷附图：1.png中的ER图]图中左侧为实体集course（属性course_id、title、credits），右侧为实体集section（属性sec_id、semester、year），中间菱形sec_course连接两者。
![原卷附图](./banks/sophomore/img/sophomore-db-ruanguo/exam-01.webp)

A. sec_course代表一个弱实体集
B. sec_course代表一个联系实例
C. sec_course代表一个联系集合
D. 以上说法都不对

#### 答案与解析

**正确答案：C sec_course代表一个联系集合**

ER图中菱形表示联系集合，因此C正确。A错误，弱实体集用双线矩形表示，而sec_course是菱形。B错误，菱形表示的是联系的集合，而不是单个联系实例。

## 题组二：SQL查询

**文章：**
以下各题共用产品订单数据库模式，书写查询时使用原有属性名。Goods(g_ID, name, category, listPrice)：产品基本信息，g_ID为产品编号，name为产品名称，category为产品类别，listPrice为产品标示价格，即原价。Order(o_ID, year, month, day, type, c_ID, status)：订单信息，o_ID为订单编号，year、month、day为订单生成的年、月、日，type为订单类型，取值为'online'或'offline'，c_ID为顾客编号，status为订单处理状态，取值为'unpaid'、'paid'、'sent'、'finished'；一个订单可以包含多种商品，一种商品也可以出现在多个订单中。OrDetail(o_ID, o_DetailNum, g_ID, unitPrice, quantity)：订单细节信息，o_ID为订单编号，o_DetailNum为细节项目序号，g_ID为产品编号，unitPrice为成交时的单价，quantity为产品数量；每个订单至少有一个细节项目；同一产品可能出现在同一订单的多个细节项目中。Customer(c_ID, d_id, name, address, creditLimit)：顾客信息，c_ID为顾客编号，d_id为直接经销商编号，即介绍该顾客的经销商，name为顾客名称，address为顾客地址，即收货地址，creditLimit为信用额度，单个订单不能超过该价格限额。DRM(d_ID, d_name, m_id, area)：经销商信息，d_ID为经销商编号，d_name为经销商姓名，m_id为上级经销商编号，area为负责地区，包括开发区、沙河口区、西岗区、中山区。

### 第10题

#### 题目

（原卷二、第1题）查询所有最低级别的经销商即没有下级经销商。在查询结果应列出：经销商姓名和负责地区。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT d_name, area
FROM DRM
WHERE d_ID NOT IN (SELECT m_id FROM DRM WHERE m_id IS NOT NULL);
```

m_id是上级经销商编号，若某经销商的编号从未在m_id列中出现，说明没有任何经销商以其为上级，即没有下级经销商，也就是最低级别。用NOT IN配合子查询找出这类经销商，并投影姓名与负责地区；子查询中排除空值，以免NOT IN因空值比较而失效。

### 第11题

#### 题目

（原卷二、第2题）请使用"IN/NOT IN"来构造查询语句。查询2020年销售的产品。对于每一类产品，应列出：产品编号和产品名称。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT g_ID, name
FROM Goods
WHERE g_ID IN (SELECT D.g_ID
               FROM OrDetail D JOIN [Order] O ON D.o_ID = O.o_ID
               WHERE O.year = 2020);
```

产品是否在2020年销售过，要看它是否出现在2020年订单的订单细节中，因此子查询先把OrDetail与Order连接并限定年份为2020，取出产品编号集合，外层用IN选出Goods中编号落入该集合的产品，并列出编号与名称。Order是保留字，在SQL Server中写作[Order]。

### 第12题

#### 题目

（原卷二、第3题）对于问题2，请使用"EXISTS/NOT EXISTS"来构造查询语句。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT g_ID, name
FROM Goods G
WHERE EXISTS (SELECT *
              FROM OrDetail D JOIN [Order] O ON D.o_ID = O.o_ID
              WHERE O.year = 2020 AND D.g_ID = G.g_ID);
```

本题把第11题的IN改写为EXISTS：对外层每一件产品，用相关子查询检查是否存在一条2020年订单的细节记录与之关联，存在即保留。相关条件是子查询的产品编号等于外层产品的编号，其余连接与年份限定与IN写法一致。

### 第13题

#### 题目

（原卷二、第4题）请使用JOIN ON和标量子查询构造查询语句。查询所有2020年12月总金额大于200元的订单。对于每一个订单列出：订单的客户姓名，订单中产品种类的数量，订单的总金额。例如，如果一个订单有两个产品，这两个产品会体现在订单细节项目中，那么订单的总金额应该是这两个详细项目的总和。注意：同样的产品有可能在一个订单的几个订单详细项目中。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT C.name AS 客户姓名,
       (SELECT COUNT(DISTINCT D.g_ID)
        FROM OrDetail D
        WHERE D.o_ID = O.o_ID) AS 产品种类数,
       (SELECT SUM(D.quantity * D.unitPrice)
        FROM OrDetail D
        WHERE D.o_ID = O.o_ID) AS 总金额
FROM [Order] O JOIN Customer C ON O.c_ID = C.c_ID
WHERE O.year = 2020 AND O.month = 12
  AND (SELECT SUM(D.quantity * D.unitPrice)
       FROM OrDetail D
       WHERE D.o_ID = O.o_ID) > 200;
```

客户姓名通过Order与Customer的JOIN ON得到。三个标量子查询各完成一项任务：用COUNT(DISTINCT g_ID)统计产品种类数，去重是为了处理同一产品出现在多个细节项目的情况；用SUM(数量乘以成交单价)求订单总金额；WHERE中用同样的总金额子查询实现大于200元的过滤，同时限定年份为2020且月份为12。

### 第14题

#### 题目

（原卷二、第5题）请使用"NOT EXISTS...EXCEPT..."构造查询语句。查询买了店内所有商品的客户。对于每个客户，应列出：客户的姓名，客户的地址。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
SELECT C.name, C.address
FROM Customer C
WHERE NOT EXISTS ((SELECT G.g_ID FROM Goods G)
                  EXCEPT
                  (SELECT D.g_ID
                   FROM [Order] O JOIN OrDetail D ON O.o_ID = D.o_ID
                   WHERE O.c_ID = C.c_ID));
```

这是典型的关系除法：先用EXCEPT求出店内有但该客户从未买过的商品集合，若该集合为空，说明客户买齐了所有商品。内层第二个子查询通过订单与订单细节找出该客户买过的所有产品编号，与外层客户相关；外层用NOT EXISTS要求差集为空，并列出客户姓名与地址。

### 第15题

#### 题目

（原卷二、第6题）使用"case"构造语句。更新经销商的区域信息。将"开发区"更新为"普湾新区"；将其他地区更新为"大连市区"。

#### 答案与解析

**正确答案：以下SQL语句。**

```sql
UPDATE DRM
SET area = CASE WHEN area = '开发区' THEN '普湾新区' ELSE '大连市区' END;
```

用CASE表达式按更新规则映射地区值：原值为开发区的改为普湾新区，其余所有地区一律改为大连市区，一条UPDATE语句完成全表更新。

## 题组三：关系代数查询

**文章：**
以下各题共用产品订单数据库模式，请用关系代数作答，书写查询时使用原有属性名。Goods(g_ID, name, category, listPrice)：产品基本信息，g_ID为产品编号，name为产品名称，category为产品类别，listPrice为产品标示价格，即原价。Order(o_ID, year, month, day, type, c_ID, status)：订单信息，o_ID为订单编号，year、month、day为订单生成的年、月、日，type为订单类型，取值为'online'或'offline'，c_ID为顾客编号，status为订单处理状态，取值为'unpaid'、'paid'、'sent'、'finished'；一个订单可以包含多种商品，一种商品也可以出现在多个订单中。OrDetail(o_ID, o_DetailNum, g_ID, unitPrice, quantity)：订单细节信息，o_ID为订单编号，o_DetailNum为细节项目序号，g_ID为产品编号，unitPrice为成交时的单价，quantity为产品数量；每个订单至少有一个细节项目；同一产品可能出现在同一订单的多个细节项目中。Customer(c_ID, d_id, name, address, creditLimit)：顾客信息，c_ID为顾客编号，d_id为直接经销商编号，即介绍该顾客的经销商，name为顾客名称，address为顾客地址，即收货地址，creditLimit为信用额度，单个订单不能超过该价格限额。DRM(d_ID, d_name, m_id, area)：经销商信息，d_ID为经销商编号，d_name为经销商姓名，m_id为上级经销商编号，area为负责地区，包括开发区、沙河口区、西岗区、中山区。

### 第16题

#### 题目

（原卷二、第7题）使用关系代数回答问题。查询经销商小明介绍的所有顾客的信息。查询结果应列出：顾客姓名和收货地址。

#### 答案与解析

**正确答案：$\Pi_{name, address}(\sigma_{d\_name='小明'}(DRM) \bowtie_{DRM.d\_ID=Customer.d\_id} Customer)$。**

Customer的d_id是介绍该顾客的经销商编号。先用选择运算取出姓名为小明的经销商元组，再按经销商编号等于顾客的直接经销商编号与Customer连接，得到小明介绍的所有顾客，最后投影顾客姓名与收货地址。

### 第17题

#### 题目

（原卷二、第8题）使用关系代数回答问题。查询所有按照原价卖出的商品。应列出：商品名，订单号。

#### 答案与解析

**正确答案：$\Pi_{name, o\_ID}(\sigma_{unitPrice=listPrice}(Goods \bowtie_{Goods.g\_ID=OrDetail.g\_ID} OrDetail))$。**

原价即Goods的listPrice，成交价即OrDetail的unitPrice，两者相等表示按原价卖出。先把Goods与OrDetail按产品编号连接，再选择成交单价等于标示价格的元组，最后投影商品名与订单号。

### 第18题

#### 题目

（原卷二、第9题）使用关系代数回答问题。查询每个地区的经销商数量。应列出：地区和经销商数量。

#### 答案与解析

**正确答案：${}_{area}\mathcal{G}_{count(d\_ID)}(DRM)$，输出地区与经销商数量。**

按负责地区area分组，对每组内的经销商编号计数，即得到每个地区的经销商数量，输出列为地区与对应的计数结果。
