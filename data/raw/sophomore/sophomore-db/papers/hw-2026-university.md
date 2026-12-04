# hw-2026-university

> 来源：`2026上机/数据库课程在线测试题目整理.md`（共 13 题）

## 题组一：大学数据库上机题

**文章：**
大学数据库 UNIVERSITY 共 11 张表：classroom(building, room_number, capacity) 教室；department(dept_name, building, budget) 系；course(course_id, title, dept_name, credits) 课程；instructor(id, name, dept_name, salary) 教师；section(course_id, sec_id, semester, year, building, room_number, time_slot_id) 开课段；teaches(id, course_id, sec_id, semester, year) 授课；student(id, name, dept_name, tot_cred) 学生；takes(id, course_id, sec_id, semester, year, grade) 选课，grade 为成绩等级如 A、A-、B+、F 或空；advisor(s_id, i_id) 导师；time_slot(time_slot_id, day, start_hr, start_min, end_hr, end_min) 时间段；prereq(course_id, prereq_id) 先修课。

---

### 第1题

#### 题目

原编号 SQL-1.1。Find the students who have registered some course at least 2 times. For each student as such, following information should be listed: Name of the student; Title of the course; Count of registered record of the student for the course.

#### 答案与解析

**正确答案：SELECT s.name, c.title, COUNT(*) AS reg_cnt FROM takes t JOIN student s ON s.id = t.id JOIN course c ON c.course_id = t.course_id GROUP BY t.id, t.course_id, s.name, c.title HAVING COUNT(*) >= 2**

按学生编号和课程编号分组，对选课记录计数，大于等于 2 次的保留。同一门课选过多次会在选课表中留下多条记录。连接学生表取姓名，连接课程表取课程标题。

### 第2题

#### 题目

原编号 SQL-1.2。Find the students who have never registered any course. For each student as such, following information should be listed: ID of the student; Name of the student.

#### 答案与解析

**正确答案：SELECT s.id, s.name FROM student s WHERE NOT EXISTS (SELECT 1 FROM takes t WHERE t.id = s.id)**

典型的反查询，用相关子查询检查选课表中是否存在该学生的记录。不可以用内连接，那样只能查到选过课的学生。

### 第3题

#### 题目

原编号 SQL-1.3。Find the sections which have register records having unknown grade information. For each section as such, following information should be listed: Title of the course corresponding to the section; Id of the section; Year of the section; Semester of the section.

#### 答案与解析

**正确答案：SELECT DISTINCT c.title, t.sec_id, t.year, t.semester FROM takes t JOIN course c ON c.course_id = t.course_id WHERE t.grade IS NULL**

成绩为空表示成绩未知，直接筛选选课表中成绩为 NULL 的记录。连接课程表获取课程标题，用 `DISTINCT` 去重，避免同一开课段有多条未知成绩记录时重复出现。

### 第4题

#### 题目

原编号 SQL-1.4。Find the students who enroll to the department having 4 instructors at least. PROVIDE TWO METHODS for the query. For each student as such, following information should be listed: Id of the student; Name of the student; Name of the department the student enrolled to.

#### 答案与解析

**正确答案：SELECT s.id, s.name, s.dept_name FROM student s WHERE s.dept_name IN (SELECT i.dept_name FROM instructor i GROUP BY i.dept_name HAVING COUNT(*) >= 4)**

方法一用 `IN` 加分组筛选：子查询按系分组统计教师数，保留大于等于 4 人的系，主查询取这些系的学生。方法二用 `EXISTS` 相关子查询改写：`SELECT s.id, s.name, s.dept_name FROM student s WHERE EXISTS (SELECT 1 FROM instructor i WHERE i.dept_name = s.dept_name GROUP BY i.dept_name HAVING COUNT(*) >= 4)`，两种写法语义相同。

### 第5题

#### 题目

原编号 SQL-1.5。Find the department which hired instructors whose name contain '世'. For each department as such, following information should be listed: Name of the department; Building of the department; Instructor count of the department.

#### 答案与解析

**正确答案：SELECT d.dept_name, d.building, (SELECT COUNT(*) FROM instructor i2 WHERE i2.dept_name = d.dept_name) AS instructor_cnt FROM department d WHERE EXISTS (SELECT 1 FROM instructor i WHERE i.dept_name = d.dept_name AND i.name LIKE '%世%')**

主查询筛选出聘有名字含世字的教师的系，教师总数用标量子查询统计该系全部教师。这里的教师数指全系人数，不是名字含世字的人数，所以标量子查询中不加姓名条件。

### 第6题

#### 题目

原编号 SQL-2.1。Find the courses which have no 'F' grade record ever. Note: the courses which have never be registered should be included. For each course as such, following information should be listed: Course_id the course; Title of the course; Count of section corresponding to the course.

#### 答案与解析

**正确答案：SELECT c.course_id, c.title, (SELECT COUNT(*) FROM section s WHERE s.course_id = c.course_id) AS sec_cnt FROM course c WHERE NOT EXISTS (SELECT 1 FROM takes t WHERE t.course_id = c.course_id AND t.grade LIKE 'F%')**

用 `NOT EXISTS` 检查该课程下是否存在不及格记录，从未被选过的课程自然满足条件，必须保留。开课段数量用标量子查询单独统计，避免与选课表连接后行数膨胀导致计数错误。不及格用 `grade LIKE 'F%'` 判断，空成绩不算不及格。

### 第7题

#### 题目

原编号 SQL-2.2。Get the grade distribution of all the sections. Note: there's some grade like 'A-'. For each section grade distribution as such, following information should be listed: Course_id of the section; Year of the section; Semester of the section; ID number of the section; Count of grade A records; Count of grade B records; Count of grade C records; Count of grade D records; Count of grade F records; Count of records without grade information.

#### 答案与解析

**正确答案：SELECT s.course_id, s.year, s.semester, s.sec_id, SUM(CASE WHEN t.grade LIKE 'A%' THEN 1 ELSE 0 END) AS cnt_a, SUM(CASE WHEN t.grade LIKE 'B%' THEN 1 ELSE 0 END) AS cnt_b, SUM(CASE WHEN t.grade LIKE 'C%' THEN 1 ELSE 0 END) AS cnt_c, SUM(CASE WHEN t.grade LIKE 'D%' THEN 1 ELSE 0 END) AS cnt_d, SUM(CASE WHEN t.grade LIKE 'F%' THEN 1 ELSE 0 END) AS cnt_f, SUM(CASE WHEN t.grade IS NULL THEN 1 ELSE 0 END) AS cnt_null FROM section s LEFT JOIN takes t ON t.course_id = s.course_id AND t.sec_id = s.sec_id AND t.semester = s.semester AND t.year = s.year GROUP BY s.course_id, s.year, s.semester, s.sec_id**

从开课段表出发左连接选课表，保证所有开课段都出现，包括无人选的段。成绩有加减号后缀，用 `LIKE 'A%'` 这样的前缀匹配归类。用条件聚合把各等级分别计数，空成绩单独计一列。连接条件必须包含开课段的全部四个主键列。

### 第8题

#### 题目

原编号 SQL-2.3。Get the total credit hours in a week for every course which has corresponding sections in every semester. For each course as such, following information should be listed: ID of the course; Year of the course's sections; Semester of the course's sections; Count of the course's sections in the corresponding year and semester; Total Credit hours in a week. Note: 1 credit hour = 50 minutes.

#### 答案与解析

**正确答案：WITH all_sem_cnt AS (SELECT COUNT(DISTINCT semester) AS cnt FROM section), full_courses AS (SELECT course_id FROM section GROUP BY course_id HAVING COUNT(DISTINCT semester) = (SELECT cnt FROM all_sem_cnt)) SELECT s.course_id, s.year, s.semester, COUNT(*) AS sec_cnt, SUM((SELECT SUM((ts.end_hr * 60 + ts.end_min) - (ts.start_hr * 60 + ts.start_min)) FROM time_slot ts WHERE ts.time_slot_id = s.time_slot_id)) / 50.0 AS total_credit_hours FROM section s WHERE s.course_id IN (SELECT course_id FROM full_courses) GROUP BY s.course_id, s.year, s.semester**

先用分组计数找出在每个学期都有开课段的课程，即该课程的不同学期数等于全库不同学期总数。再按课程加年份加学期分组计数。每周学时通过时间段表计算：同一时间段编号下所有行的结束减开始累加得到每周分钟数，除以 50 换算成学时。这里的每个学期指数据库中实际出现的全部学期值。

### 第9题

#### 题目

原编号 SQL-2.4。Find the pairs of student and instructor which the student registered the section that taught by the instructor and the student's advisor is the instructor. For each pair as such, following information should be listed: Name of the student; Name of the Instructor.

#### 答案与解析

**正确答案：SELECT DISTINCT s.name AS student_name, i.name AS instructor_name FROM takes t JOIN teaches tc ON tc.course_id = t.course_id AND tc.sec_id = t.sec_id AND tc.semester = t.semester AND tc.year = t.year JOIN student s ON s.id = t.id JOIN instructor i ON i.id = tc.id JOIN advisor a ON a.s_id = t.id AND a.i_id = tc.id**

同时满足两个条件：学生选过该教师讲授的开课段，连接条件是四个开课段主键列全部相等；该教师是该学生的导师，通过导师表连接。用 `DISTINCT` 去重，避免同一对师生因多门课重复出现。

### 第10题

#### 题目

原编号 SQL-3.2。Find the students who have passed exams of all the courses opened by the department the students are enrolled in. For each student as such, following information should be listed: name of the student; name of the department which student is enrolled in.

#### 答案与解析

**正确答案：SELECT s.name, s.dept_name FROM student s WHERE EXISTS (SELECT 1 FROM course c WHERE c.dept_name = s.dept_name) AND NOT EXISTS (SELECT 1 FROM course c WHERE c.dept_name = s.dept_name AND NOT EXISTS (SELECT 1 FROM takes t WHERE t.id = s.id AND t.course_id = c.course_id AND t.grade NOT LIKE 'F%'))**

这是关系除法，用双重 `NOT EXISTS` 表达：不存在本系的一门课，该学生没有通过记录。通过指成绩非空且不是 F 开头，空成绩不算通过。外层再要求本系至少开设一门课，避免无课的系导致空真，没有院系的学生也会被排除。

### 第11题

#### 题目

原编号 SQL-3.3。Get information of 6th to 10th students according to the sorting rule that order students by students' id ascending. For each student as such, following information should be listed: id of the student; name of the student. ATTENTION: 2 Implementation methods should be provided.

#### 答案与解析

**正确答案：SELECT id, name FROM student ORDER BY id ASC OFFSET 5 ROWS FETCH NEXT 5 ROWS ONLY**

方法一用标准分页子句：按编号升序后跳过前 5 行，取接下来的 5 行，即第 6 至第 10 名。方法二用窗口函数：`WITH ranked AS (SELECT id, name, ROW_NUMBER() OVER (ORDER BY id ASC) AS rn FROM student) SELECT id, name FROM ranked WHERE rn BETWEEN 6 AND 10`，先编号再按行号筛选，两种写法结果相同。

### 第12题

#### 题目

原编号 SQL-3.4。Find students that has failed exam records that have no corresponding pass ones. For each student as such, following information should be listed: id of the student; Name of the student; Count of courses that still have failed exam records un-overwrited.

#### 答案与解析

**正确答案：WITH failed_courses AS (SELECT DISTINCT t.id, t.course_id FROM takes t WHERE t.grade LIKE 'F%' AND NOT EXISTS (SELECT 1 FROM takes t2 WHERE t2.id = t.id AND t2.course_id = t.course_id AND t2.grade NOT LIKE 'F%')) SELECT s.id, s.name, COUNT(*) AS still_failed_cnt FROM student s JOIN failed_courses f ON f.id = s.id GROUP BY s.id, s.name**

先找出每个学生有不及格记录且没有通过记录的课程：存在 F 开头的成绩，同时不存在同学生同课程的非 F 成绩，空成绩不算通过。再按学生分组计数，得到仍未覆盖的不及格课程门数。

### 第13题

#### 题目

原编号 SQL-3.5。Find students that has taked some courses more than one time. For each student as such, following information should be listed: id of the student; Name of the student; ID of the course; The times of the student taking the course; Count of the failed exam records of the student on the course.

#### 答案与解析

**正确答案：SELECT s.id, s.name, t.course_id, COUNT(*) AS take_times, SUM(CASE WHEN t.grade LIKE 'F%' THEN 1 ELSE 0 END) AS failed_cnt FROM takes t JOIN student s ON s.id = t.id GROUP BY t.id, t.course_id, s.id, s.name HAVING COUNT(*) > 1**

按学生和课程分组，选课记录数大于 1 的即重修过。用条件聚合统计其中 F 开头的记录数作为不及格次数。空成绩既不计入通过也不计入不及格。
