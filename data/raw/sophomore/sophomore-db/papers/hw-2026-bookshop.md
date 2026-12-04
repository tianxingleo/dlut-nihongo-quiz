# hw-2026-bookshop

> 来源：`2026上机/BookShop_SQL答案学生讲解版(1).md`（共 20 题）

## 题组一：在线书店数据库上机题

**文章：**
在线书店数据库 BookShop 共 10 张表：publisher(publisher_id, publisher_name, city, establish_year) 出版社；author(author_id, author_name, gender, nationality, birth_year) 作者；category(category_id, category_name, parent_id) 分类，parent_id 自参照，顶级分类 parent_id 为 NULL；book(book_id, title, publisher_id, publish_year, price, stock, pages) 图书；book_author(book_id, author_id, author_order) 图书作者多对多；book_category(book_id, category_id) 图书分类多对多；customer(customer_id, customer_name, gender, city, register_date, vip_level) 客户；orders(order_id, customer_id, order_date, total_amount, status) 订单，status 取值待付款、已付款、已发货、已完成、已取消；order_item(order_id, book_id, quantity, unit_price) 订单明细；review(review_id, customer_id, book_id, rating, review_date, content) 评价，rating 取值 1 至 5。

---

### 第1题

#### 题目

查询每家出版社的经营概况，包括出版社名称、所在城市、出版图书数量、图书平均定价（保留2位小数）和库存总量。包含没有出版任何图书的出版社，按出版社名称升序排列。

#### 答案与解析

**正确答案：SELECT p.publisher_name, p.city, COUNT(b.book_id) AS book_cnt, COALESCE(ROUND(AVG(b.price), 2), 0) AS avg_price, COALESCE(SUM(b.stock), 0) AS total_stock FROM publisher p LEFT JOIN book b ON p.publisher_id = b.publisher_id GROUP BY p.publisher_id, p.publisher_name, p.city ORDER BY p.publisher_name**

必须从出版社表出发并使用左连接，否则没有图书的出版社会被漏掉。统计图书数量要用 `COUNT(b.book_id)` 而不是 `COUNT(*)`，否则无书出版社也会被计为 1。平均价格和库存总量在无匹配时为 NULL，用 `COALESCE` 转成 0，平均价用 `ROUND` 保留两位小数。

### 第2题

#### 题目

找出从未出现在任何订单明细中的图书，输出图书编号、书名和库存量。

#### 答案与解析

**正确答案：SELECT b.book_id, b.title, b.stock FROM book b WHERE NOT EXISTS (SELECT 1 FROM order_item oi WHERE oi.book_id = b.book_id)**

这是典型的反查询，用相关子查询 `NOT EXISTS` 检查订单明细中是否存在相同图书编号。不可以用内连接查订单明细，那样只能查到被购买过的图书。库存大于 0 不代表被购买过，不能用库存判断。`NOT IN` 遇到 NULL 时容易产生意外结果，`NOT EXISTS` 更稳妥。

### 第3题

#### 题目

查询所有分类及其父分类名称。输出分类编号、分类名称、父分类名称（顶级分类的父分类显示为 '--'）。按父分类编号、分类编号排序。

#### 答案与解析

**正确答案：SELECT c1.category_id, c1.category_name, COALESCE(c2.category_name, '--') AS parent_name FROM category c1 LEFT JOIN category c2 ON c1.parent_id = c2.category_id ORDER BY c1.parent_id, c1.category_id**

分类表需要自连接，把同一张表起两个别名，当前分类 c1 的 parent_id 等于父分类 c2 的 category_id。顶级分类 parent_id 为 NULL，必须用左连接保留，再用 `COALESCE` 把空父分类名显示为 '--'。注意不要把 c1 和 c2 的字段写反。

### 第4题

#### 题目

查询每位作者的图书总销量（只统计"已完成"的订单）。输出作者姓名、国籍、图书总销量（SUM of quantity）、参与销售的图书种类数。只输出总销量 ≥ 3 的作者，按总销量降序。

#### 答案与解析

**正确答案：SELECT a.author_name, a.nationality, SUM(oi.quantity) AS total_sold, COUNT(DISTINCT b.book_id) AS book_variety FROM author a JOIN book_author ba ON a.author_id = ba.author_id JOIN book b ON ba.book_id = b.book_id JOIN order_item oi ON b.book_id = oi.book_id JOIN orders o ON oi.order_id = o.order_id WHERE o.status = '已完成' GROUP BY a.author_id, a.author_name, a.nationality HAVING SUM(oi.quantity) >= 3 ORDER BY total_sold DESC**

沿着作者—图书—订单明细—订单的链路连接四张表，在 `WHERE` 中先过滤出已完成订单。总销量是 `SUM(oi.quantity)` 而不是计数，图书种类数必须用 `COUNT(DISTINCT b.book_id)` 去重。销量大于等于 3 是聚合后的条件，必须写在 `HAVING` 中，不能写 `WHERE`。

### 第5题

#### 题目

查询每个顶级分类（parent_id 为 NULL）下销量最高的 3 本图书。输出顶级分类名称、书名、销量总数。按分类名称、销量降序排列。

#### 答案与解析

**正确答案：WITH top_cat AS (SELECT DISTINCT b.book_id, b.title, COALESCE(c2.category_name, c1.category_name) AS top_category FROM book b JOIN book_category bc ON b.book_id = bc.book_id JOIN category c1 ON bc.category_id = c1.category_id LEFT JOIN category c2 ON c1.parent_id = c2.category_id), book_sales AS (SELECT tc.top_category, tc.title, SUM(oi.quantity) AS total_sold FROM top_cat tc JOIN order_item oi ON tc.book_id = oi.book_id JOIN orders o ON oi.order_id = o.order_id WHERE o.status <> '已取消' GROUP BY tc.top_category, tc.title), ranked AS (SELECT top_category, title, total_sold, DENSE_RANK() OVER (PARTITION BY top_category ORDER BY total_sold DESC) AS rnk FROM book_sales) SELECT top_category, title, total_sold FROM ranked WHERE rnk <= 3 ORDER BY top_category, total_sold DESC**

分三步：先用 `COALESCE` 把每本书映射到顶级分类，有父分类则取父分类名，否则取自身；再按顶级分类和书名汇总销量，只统计非取消订单；最后用 `DENSE_RANK()` 窗口函数在每个顶级分类内部分组排名，取前 3 名。窗口函数必须写 `PARTITION BY top_category`，否则会变成全局排名。一本书可能属于多个分类，映射时用 `DISTINCT` 去重。

### 第6题

#### 题目

找出定价高于其所属出版社平均定价的图书，输出书名、出版社名称、定价和该出版社的平均定价（保留2位小数）。

#### 答案与解析

**正确答案：SELECT b.title, p.publisher_name, b.price, ROUND((SELECT AVG(b2.price) FROM book b2 WHERE b2.publisher_id = b.publisher_id), 2) AS avg_price FROM book b JOIN publisher p ON b.publisher_id = p.publisher_id WHERE b.price > (SELECT AVG(b2.price) FROM book b2 WHERE b2.publisher_id = b.publisher_id)**

这是相关子查询的典型用法，每本书都要和自己所属出版社的平均定价比较。子查询条件 `b2.publisher_id = b.publisher_id` 是关键，把平均值限定在同出版社范围内，而不是全库平均。输出中的平均价用 `ROUND` 保留两位小数。

### 第7题

#### 题目

统计每个客户的订单状态分布，输出客户姓名、已完成订单数、已取消订单数、待处理订单数（状态为"待付款"或"已付款"或"已发货"）。只输出有订单的客户。

#### 答案与解析

**正确答案：SELECT c.customer_name, SUM(CASE WHEN o.status = '已完成' THEN 1 ELSE 0 END) AS completed_cnt, SUM(CASE WHEN o.status = '已取消' THEN 1 ELSE 0 END) AS cancelled_cnt, SUM(CASE WHEN o.status IN ('待付款', '已付款', '已发货') THEN 1 ELSE 0 END) AS pending_cnt FROM customer c JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.customer_id, c.customer_name**

用条件聚合实现行转列，每个客户一行，用 `CASE WHEN` 把不同状态分别计数。不能在 `WHERE` 中过滤某种状态，否则其他状态会被提前过滤掉。待处理不是一个单独状态，而是三种状态的合并，用 `IN` 判断。只输出有订单的客户，所以用内连接而不是左连接。

### 第8题

#### 题目

找出购买了刘慈欣（author_id = 9）全部图书的客户，输出客户姓名。只统计"已完成"的订单。

#### 答案与解析

**正确答案：SELECT c.customer_name FROM customer c WHERE NOT EXISTS (SELECT b.book_id FROM book_author ba JOIN book b ON ba.book_id = b.book_id WHERE ba.author_id = 9 MINUS SELECT oi.book_id FROM order_item oi JOIN orders o ON oi.order_id = o.order_id WHERE o.customer_id = c.customer_id AND o.status = '已完成')**

这是关系除法思想：用集合差判断客户已购买集合是否包含目标作者的全部图书。内层第一个查询找出作者的全部图书，第二个查询找出当前客户已完成订单中买过的图书，用 `MINUS` 做差集，差集为空说明买齐了。外层用 `NOT EXISTS` 判断差集是否为空。注意方言差异：Oracle 用 `MINUS`，其他数据库常用 `EXCEPT` 或改写为双重 `NOT EXISTS`。

### 第9题

#### 题目

找出客户评价了某本书但从未实际购买过该书的记录（只看"已完成"订单），输出客户姓名、书名和评分。

#### 答案与解析

**正确答案：WITH purchased AS (SELECT DISTINCT o.customer_id, oi.book_id FROM orders o JOIN order_item oi ON o.order_id = oi.order_id WHERE o.status = '已完成') SELECT c.customer_name, b.title, r.rating FROM review r JOIN customer c ON r.customer_id = c.customer_id JOIN book b ON r.book_id = b.book_id LEFT JOIN purchased p ON r.customer_id = p.customer_id AND r.book_id = p.book_id WHERE p.book_id IS NULL**

先用公共表表达式提取所有已完成订单中的客户与图书组合并去重，再以评价表为主表，左连接这个已购买集合。连接条件必须同时匹配客户编号和图书编号，因为要判断的是是否买过这本书。右表关键字段为 NULL 说明该评价没有对应的已完成购买记录。只看已完成订单，其他状态不算实际购买。

### 第10题

#### 题目

查询每本图书在其所属各分类中的价格排名。输出书名、分类名称、定价和在该分类中的价格排名（降序）。只输出排名前 3 的记录。

#### 答案与解析

**正确答案：WITH book_cat_rank AS (SELECT b.title, c.category_name, b.price, RANK() OVER (PARTITION BY c.category_id ORDER BY b.price DESC) AS price_rank FROM book b JOIN book_category bc ON b.book_id = bc.book_id JOIN category c ON bc.category_id = c.category_id) SELECT title, category_name, price, price_rank FROM book_cat_rank WHERE price_rank <= 3 ORDER BY category_name, price_rank**

图书通过多对多关联表连接到分类，一本书可能在多个分类中各有一个排名。用窗口函数 `RANK()` 按分类分组，按价格降序排名，再筛选排名小于等于 3 的记录。标准答案使用 `RANK`，遇到并列会跳号；如果要求连续排名则用 `DENSE_RANK`。不能用全局排序代替窗口排名。

### 第11题

#### 题目

查询每位作者收到的评价情况，输出作者姓名、评价总数、平均评分（保留2位小数）、好评率（rating ≥ 4 的评价占比，保留2位小数百分比形式）。只输出评价总数 ≥ 3 的作者。

#### 答案与解析

**正确答案：SELECT a.author_name, COUNT(*) AS review_cnt, ROUND(AVG(r.rating * 1.0), 2) AS avg_rating, ROUND(SUM(CASE WHEN r.rating >= 4 THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) AS good_rate FROM author a JOIN book_author ba ON a.author_id = ba.author_id JOIN review r ON ba.book_id = r.book_id GROUP BY a.author_id, a.author_name HAVING COUNT(*) >= 3**

连接作者、图书作者关联、评价三张表，找到每位作者图书收到的评价。平均评分乘 1.0 是为了避免整数除法。好评率是评分大于等于 4 的评价占比，用条件聚合计数后除以总数再乘 100。评价总数大于等于 3 是聚合条件，用 `HAVING` 筛选。注意一本书有多个作者时，该书评价会归到每位参与作者名下。

### 第12题

#### 题目

找出从未下过任何订单的客户，输出客户编号、姓名和注册日期。

#### 答案与解析

**正确答案：SELECT c.customer_id, c.customer_name, c.register_date FROM customer c LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE o.order_id IS NULL**

以客户表为主表左连接订单表，保证所有客户都被检查。没有订单的客户在右表的订单主键上为 NULL，用 `WHERE o.order_id IS NULL` 保留这些客户。不能用内连接，那样只能得到下过单的客户。判断依据是订单主键是否为空，本题不考虑订单状态。

### 第13题

#### 题目

统计每个图书分类的总销售额和总销量（只统计"已完成"订单），输出分类名称、总销量（SUM of quantity）、总销售额（SUM of quantity × unit_price）。按总销售额降序排列。包含没有被购买过图书的分类。

#### 答案与解析

**正确答案：SELECT c.category_name, COALESCE(SUM(CASE WHEN o.status = '已完成' THEN oi.quantity ELSE 0 END), 0) AS total_qty, COALESCE(SUM(CASE WHEN o.status = '已完成' THEN oi.quantity * oi.unit_price ELSE 0 END), 0) AS total_revenue FROM category c LEFT JOIN book_category bc ON c.category_id = bc.category_id LEFT JOIN book b ON bc.book_id = b.book_id LEFT JOIN order_item oi ON b.book_id = oi.book_id LEFT JOIN orders o ON oi.order_id = o.order_id GROUP BY c.category_id, c.category_name ORDER BY total_revenue DESC**

从分类表出发连续左连接，一路连到订单表，保留没有图书或没有销量的分类。已完成订单的过滤必须写在 `CASE WHEN` 条件聚合里，如果写到 `WHERE` 中，左连接会退化，无销量的分类会被过滤掉。销售额按明细计算数量乘以单价，无销售记录的分类用 `COALESCE` 显示为 0。

### 第14题

#### 题目

统计每位客户购买的图书中，有多少是"外地出版社"出版的（出版社所在城市 ≠ 客户所在城市），输出客户姓名、客户城市、购买外地图书的种类数。

#### 答案与解析

**正确答案：SELECT c.customer_name, c.city, COUNT(DISTINCT b.book_id) AS remote_book_cnt FROM customer c JOIN orders o ON c.customer_id = o.customer_id JOIN order_item oi ON o.order_id = oi.order_id JOIN book b ON oi.book_id = b.book_id JOIN publisher p ON b.publisher_id = p.publisher_id WHERE o.status = '已完成' AND p.city != c.city GROUP BY c.customer_id, c.customer_name, c.city**

连接客户、订单、订单明细、图书、出版社五张表，比较客户城市与出版社城市是否不同。题目要的是种类数，所以用 `COUNT(DISTINCT b.book_id)` 去重，不能用 `SUM(quantity)`。出版社城市来自出版社表，不能漏掉这张表。只统计已完成订单，未完成或取消订单不算实际购买。

### 第15题

#### 题目

查询消费总金额前 5 名的客户（只统计"已完成"订单），输出客户姓名、VIP 等级、消费总金额、订单数。相同金额并列排名。

#### 答案与解析

**正确答案：WITH customer_spending AS (SELECT c.customer_id, c.customer_name, c.vip_level, SUM(o.total_amount) AS total_spent, COUNT(*) AS order_cnt FROM customer c JOIN orders o ON c.customer_id = o.customer_id WHERE o.status = '已完成' GROUP BY c.customer_id, c.customer_name, c.vip_level), ranked AS (SELECT customer_name, vip_level, total_spent, order_cnt, DENSE_RANK() OVER (ORDER BY total_spent DESC) AS rnk FROM customer_spending) SELECT customer_name, vip_level, total_spent, order_cnt FROM ranked WHERE rnk <= 5 ORDER BY total_spent DESC**

先按客户汇总已完成订单的消费总金额和订单数，订单数是订单条数 `COUNT(*)` 而不是购买件数。再用 `DENSE_RANK()` 按消费金额降序排名，取前五个排名。题目要求相同金额并列排名，所以不能直接用 `LIMIT 5`，那样会截断并列记录。

### 第16题

#### 题目

查询每本图书的详情及其评价统计，输出书名、出版社名称、定价、评价数量、平均评分（保留2位小数，无评价显示 NULL）。所有图书都必须出现在结果中。

#### 答案与解析

**正确答案：SELECT b.title, p.publisher_name, b.price, COUNT(r.review_id) AS review_cnt, ROUND(AVG(r.rating * 1.0), 2) AS avg_rating FROM book b JOIN publisher p ON b.publisher_id = p.publisher_id LEFT JOIN review r ON b.book_id = r.book_id GROUP BY b.book_id, b.title, p.publisher_name, b.price**

图书是主表，评价信息可能不存在，所以评价表必须左连接。评价数量用 `COUNT(r.review_id)` 统计非空主键，无评价时结果为 0；如果用 `COUNT(*)`，无评价图书会被计为 1。无评价时平均评分为 NULL，符合题目要求，不要用 `COALESCE` 转成 0。

### 第17题

#### 题目

查找名字中包含"三"的所有人（包括作者和客户），统一输出姓名、身份（作者/客户）和性别。用 UNION 实现。

#### 答案与解析

**正确答案：SELECT author_name AS name, '作者' AS role, gender FROM author WHERE author_name LIKE '%三%' UNION SELECT customer_name AS name, '客户' AS role, gender FROM customer WHERE customer_name LIKE '%三%'**

把作者和客户合并成同一结果集，用 `UNION` 连接两个查询。两个查询的列数、列顺序、数据类型必须一致，用常量字段标识身份。`UNION` 会自动去重，如果需要保留重复则用 `UNION ALL`。题目明确要求用集合并操作，不应改成连接。

### 第18题

#### 题目

按月统计 2022 年的销售额趋势（只统计"已完成"订单），输出年月（格式如"2022-04"）、当月订单数、当月销售总额。按年月升序排列。

#### 答案与解析

**正确答案：SELECT TO_CHAR(o.order_date, 'YYYY-MM') AS order_month, COUNT(*) AS order_cnt, SUM(o.total_amount) AS monthly_revenue FROM orders o WHERE o.status = '已完成' AND o.order_date >= DATE '2022-01-01' AND o.order_date < DATE '2023-01-01' GROUP BY TO_CHAR(o.order_date, 'YYYY-MM') ORDER BY order_month**

用半开区间筛选完整 2022 年，比 `BETWEEN` 更稳，能避免时间字段带时分秒时漏算。用日期格式化函数把日期转换成年月格式后分组，当月订单数用 `COUNT(*)`，销售额用 `SUM(total_amount)`。注意方言差异：甲骨文和 PostgreSQL 可用 `TO_CHAR`，MySQL 常用 `DATE_FORMAT`，SQLite 常用 `strftime`。

### 第19题

#### 题目

找出定价高于所有图书平均定价且库存量 > 50 的图书，输出书名、定价、库存量。按定价降序排列。

#### 答案与解析

**正确答案：SELECT b.title, b.price, b.stock FROM book b WHERE b.price > (SELECT AVG(price) FROM book) AND b.stock > 50 ORDER BY b.price DESC**

子查询计算全体图书的平均定价，主查询筛选价格高于该平均值且库存大于 50 的图书。本题比较的是全体平均价格，不是同出版社平均价格。库存条件是严格大于 50，结果按定价降序排列。

### 第20题

#### 题目

生成出版社综合报告，每家出版社一行，包括：1. 出版社名称 2. 出版图书数量 3. 图书平均评分（基于 review 表，保留2位小数） 4. 被购买的图书总销量（只统计"已完成"订单） 5. 总销售额（只统计"已完成"订单） 6. 图书最高定价与最低定价之差。所有出版社都必须出现，缺失值用 0 填充（平均评分除外，缺失保持 NULL）。按出版图书数量降序排列。

#### 答案与解析

**正确答案：WITH review_stats AS (SELECT b.publisher_id, AVG(r.rating * 1.0) AS avg_rating FROM book b LEFT JOIN review r ON b.book_id = r.book_id GROUP BY b.publisher_id), order_stats AS (SELECT b.publisher_id, SUM(CASE WHEN o.status = '已完成' THEN oi.quantity ELSE 0 END) AS total_sold, SUM(CASE WHEN o.status = '已完成' THEN oi.quantity * oi.unit_price ELSE 0 END) AS total_revenue FROM book b LEFT JOIN order_item oi ON b.book_id = oi.book_id LEFT JOIN orders o ON oi.order_id = o.order_id GROUP BY b.publisher_id) SELECT p.publisher_name, COUNT(DISTINCT b.book_id) AS book_cnt, ROUND(rs.avg_rating, 2) AS avg_rating, COALESCE(os.total_sold, 0) AS total_sold, COALESCE(os.total_revenue, 0) AS total_revenue, COALESCE(MAX(b.price) - MIN(b.price), 0) AS price_range FROM publisher p LEFT JOIN book b ON p.publisher_id = b.publisher_id LEFT JOIN review_stats rs ON p.publisher_id = rs.publisher_id LEFT JOIN order_stats os ON p.publisher_id = os.publisher_id GROUP BY p.publisher_id, p.publisher_name, rs.avg_rating, os.total_sold, os.total_revenue ORDER BY book_cnt DESC, p.publisher_id**

综合报表题的关键是避免重复计数：先用两个公共表表达式分别按出版社汇总评价和订单，再回连出版社表。不要把图书、评价、订单明细全部直接连在一起聚合，否则评价和订单明细会互相放大。主表必须是出版社，保证所有出版社都出现。图书数量用 `COUNT(DISTINCT b.book_id)`，缺失值用 `COALESCE` 转成 0，但平均评分无数据时保持 NULL。最高最低定价之差用 `MAX(price) - MIN(price)`。
