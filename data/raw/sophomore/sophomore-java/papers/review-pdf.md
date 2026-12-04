# review-pdf

> 来源：`复习题/J2EE复习题.pdf`（共填空、单选、多选、编程与两套选择题）

## 题组一：填空题

### 第1题

#### 题目

MVC模式中，M代表______，V代表______，C代表______。

#### 答案与解析

**正确答案：M代表模型，V代表视图，C代表控制器。**

模型负责业务逻辑与数据，视图负责页面展现，控制器负责接收请求并调度模型与视图，三者分离是该模式的核心。

### 第2题

#### 题目

Struts2框架主要有两个核心配置文件：struts.properties和______。

#### 答案与解析

**正确答案：struts.xml**

两个核心配置文件分别是属性配置文件与动作映射配置文件，后者负责定义动作、结果与拦截器等映射关系。

### 第3题

#### 题目

Struts2的框架校验包含字段校验和______。

#### 答案与解析

**正确答案：非字段校验**

框架校验分为针对单个字段的字段校验与针对多个字段或整体逻辑的非字段校验两类。

## 题组二：单项选择题

### 第4题

#### 题目

J2EE中，哪一类的哪个方法用于创建对话？

A. HttpServletRequest、getSession
B. HttpServletResponse、newSession
C. HttpSession、newInstance
D. HttpSession、getSession

#### 答案与解析

**正确答案：D HttpSession、getSession**

创建或获取对话通过请求对象的获取会话方法完成，会话对象本身也提供该语义的方法。选项A的方法名书写不完整；选项B和选项C的方法在对应类中不存在。

### 第5题

#### 题目

下列哪个不是HTML的常用标记？

A. <html>
B. <head>
C. <body>
D. <Book>

#### 答案与解析

**正确答案：D <Book>**

文档、头部、体部都是超文本的基本标记。图书标记并不是标准标记。

### 第6题

#### 题目

在Servlet里，能正确获取session的语句是？

A. HttpSession session = request.getSession();
B. HttpSession session = request.getHttpSession();
C. HttpSession session = response.getSession();
D. HttpSession session = response.getHttpSession();

#### 答案与解析

**正确答案：A HttpSession session = request.getSession();**

获取会话只能通过请求对象的获取会话方法。选项B和选项D的方法名不存在；选项C错误，响应对象没有获取会话的方法。

### 第7题

#### 题目

下列哪项实现单击超级链接时弹出确认对话框，询问用户是否真的删除？

A. <a href="book.jsp?bid=1" onClick="return confirm('你真的要删除吗?');">删除</a>
B. <a href="book.jsp?bid=1" onClick="alert('你真的要删除吗?');">删除</a>
C. <a href="book.jsp?bid=1" onClick="return alert('你真的要删除吗?');">删除</a>
D. <a href="book.jsp?bid=1" onChange="confirm('你真的要删除吗?');">删除</a>

#### 答案与解析

**正确答案：A <a href="book.jsp?bid=1" onClick="return confirm('你真的要删除吗?');">删除</a>**

确认对话框由确认函数弹出，且必须把返回值返回给点击事件以决定是否继续跳转。选项B用的是警告框且无返回值；选项C返回的是警告框的返回值；选项D的事件不适用于链接点击。

### 第8题

#### 题目

不属于Action接口中定义的字符串常量的是？

A. INPUT
B. FAILURE
C. SUCCESS
D. ERROR

#### 答案与解析

**正确答案：B FAILURE**

动作接口中定义了输入、成功、错误等结果字符串常量，没有定义失败常量。选项A、选项C、选项D都是该接口中的常量。

### 第9题

#### 题目

J2EE中，JSP表达式语言${user.loginName}的执行效果等同于哪项？

A. <%=user.getLoginName()%>
B. <%=user.getLoginName();%>
C. <%=user.loginName%>
D. <%=user.loginName;%>

#### 答案与解析

**正确答案：A <%=user.getLoginName()%>**

点操作符访问属性等同于调用取值方法并输出。选项B的表达式中不应加分号；选项C和选项D直接访问属性的写法不正确。

### 第10题

#### 题目

在J2EE中，下列哪条语句可以获取页面请求中的一个文本框的输入内容（文本框的名字为title）？

A. response.getParameter("title");
B. request.getAttribute("title");
C. request.getParameter("title");
D. request.getParameters("title");

#### 答案与解析

**正确答案：C request.getParameter("title");**

读取请求参数要用请求对象的取参方法。选项A错误，响应对象没有取参方法；选项B读取的是请求属性；选项D的方法名在接口中不存在。

### 第11题

#### 题目

给定JSP程序源码如下，该JSP运行后输出的结果是什么？

```jsp
<html>
<%int count=1;%>Count:<%=++count%>
</html>
```

A. Count:1
B. Count:2
C. 1:2
D. Count:

#### 答案与解析

**正确答案：B Count:2**

前加先自增再取值输出，计数器从1变为2并输出2。选项A是后加的结果；选项C和选项D不符合程序执行结果。

### 第12题

#### 题目

在JavaScript中window对象的哪个方法用于关闭当前窗口？

A. open()
B. confirm()
C. alert()
D. close()

#### 答案与解析

**正确答案：D close()**

关闭窗口使用关闭方法。选项A用于打开新窗口；选项B弹出确认框；选项C弹出警告框。

### 第13题

#### 题目

Tomcat服务器的默认端口为？

A. 8888
B. 8001
C. 8080
D. 80

#### 答案与解析

**正确答案：C 8080**

服务器默认监听8080端口。选项A和选项B是常见的改用端口；选项D是超文本协议的默认端口。

### 第14题

#### 题目

资源文件的后缀名为？

A. doc
B. txt
C. property
D. properties

#### 答案与解析

**正确答案：D properties**

国际化资源文件与属性配置文件使用复数后缀。选项A是文档后缀；选项B是文本后缀；选项C是单数形式，不正确。

### 第15题

#### 题目

下列哪一个类是让一个Action类能够更快开始工作的基类？

A. ActionContext
B. ActionSupport
C. Validate
D. Action

#### 答案与解析

**正确答案：B ActionSupport**

动作支持类实现了常用接口，继承它能更快开始工作。选项A是动作上下文工具类；选项C是校验相关类；选项D是接口本身。

### 第16题

#### 题目

重定向可以使用哪个方法？

A. response.sendRedirect("login.jsp");
B. request.sendRedirect("login.jsp");
C. <jsp:forward page="login.jsp"/>
D. <forward page="login.jsp"/>

#### 答案与解析

**正确答案：A response.sendRedirect("login.jsp");**

重定向是响应对象带目标地址的方法。选项B错误，请求对象没有该方法；选项C是转发动作，不是重定向；选项D不是合法写法。

### 第17题

#### 题目

在JSP页面中可以通过Struts2提供的哪个标签来输出国际化信息？

A. <s:text>
B. <s:texts>
C. <s:input>
D. <s:submit>

#### 答案与解析

**正确答案：A <s:text>**

输出国际化文本使用文本标签。选项B不是合法标签；选项C是输入标签；选项D是提交按钮标签。

### 第18题

#### 题目

在控制器类中一般需要添加相应属性的____和____。

A. setter方法 getter方法
B. is方法
C. equals方法
D. as方法

#### 答案与解析

**正确答案：A setter方法 getter方法**

控制器属性需要存取方法以便框架封装请求参数与读取数据。选项B、选项C、选项D都不是属性存取方法。

### 第19题

#### 题目

创建JSP应用程序时，配置文件web.xml应该在程序下的哪个目录中？

A. admin
B. servlet
C. WEB-INF
D. WebRoot

#### 答案与解析

**正确答案：C WEB-INF**

部署描述符必须放在安全目录下。选项A和选项B不是规范目录；选项D是应用根目录，不是配置文件的位置。

### 第20题

#### 题目

不属于Struts2表单标签库的是？

A. <select>
B. <s:submit>
C. <s:textfield>
D. <s:textarea>

#### 答案与解析

**正确答案：A <select>**

普通下拉列表标记是超文本原生标记，不属于框架标签库。选项B、选项C、选项D都是框架表单标签。

### 第21题

#### 题目

如果在网页上显示一幅图片，下面哪句代码是正确的？

A. <img src="logo.gif">
B. <img alt="logo.gif" lowsrc="pre_logo.gif">
C. <img href="logo.gif">
D. <img name="logo.gif">

#### 答案与解析

**正确答案：A <img src="logo.gif">**

图片标记用来源属性指定图片地址。选项B只有替代文本与低分辨率图，没有来源；选项C和选项D的属性不能指定图片来源。

### 第22题

#### 题目

设在表单中有一组复选按钮标记，四个复选框同名，取值分别为四个城市名。如果在注册页面取城市的值，最适合的方法为？

A. String city = request.getParameter("city");
B. String[] cities = request.getParameter("city");
C. String[] cities = request.getParameterValues("city");
D. String city = request.getAttribute("city");

#### 答案与解析

**正确答案：C String[] cities = request.getParameterValues("city");**

同名复选框可提交多个值，必须用取多值方法返回字符串数组。选项A一次只能取一个值；选项B的方法与返回类型不匹配；选项D读取的是属性不是参数。

### 第23题

#### 题目

在J2EE中，若web应用程序的文档根目录名为Book，类文件com.util.Test.class应该放在哪里？

A. Book/classes/com/util/Test.class
B. Book/WEB-INF/com/util/Test.class
C. Book/WEB-INF/classes/com/util/Test.class
D. Book/WEB-INF/lib/classes/com/util/Test.class

#### 答案与解析

**正确答案：C Book/WEB-INF/classes/com/util/Test.class**

编译后的类文件必须放在安全目录下的类目录中并保持包路径。选项A缺少安全目录；选项B缺少类目录；选项D把类目录误放在库目录下。

## 题组三：多项选择题

### 第24题

#### 题目

关于Struts2异常处理，说法正确的是（多选）？

A. 框架的异常处理机制，是通过在动作映射文件中配置异常映射元素完成的
B. 框架捕捉到异常后，在页面用属性标签输出
C. 全局异常映射的结果属性值通常不要使用局部结果，反之，则可以
D. 异常映射元素只能放到动作元素中

#### 答案与解析

**正确答案：ABC**

异常处理通过映射文件中的异常映射元素配置，捕捉后可在页面用属性标签输出，全局映射的结果通常不用局部结果而局部映射可以用全局结果，所以选项A、选项B、选项C正确。选项D错误，异常映射元素也可以配置为全局映射。

### 第25题

#### 题目

下面哪些对象可以在同一应用程序的不同网页间共享数据（多选）？

A. page
B. response
C. request
D. Session
E. application

#### 答案与解析

**正确答案：ACDE**

按卷面取页面、请求、会话、应用四个对象。注意页面域严格限定在当前页面内不能跨网页，请求域只能在转发包含的同一请求内跨网页，严格跨网页共享应为请求、会话、应用三个对象；响应对象只负责输出不能存取共享数据。本题答案依卷面记为四个选项。

### 第26题

#### 题目

HTML标记中form标记的method属性取值为（多选）？

A. get
B. doGet
C. post
D. doPost

#### 答案与解析

**正确答案：AC**

表单提交方式只有获取与传送两种。选项B和选项D是服务器端处理对应提交方式的方法名，不是表单属性的取值。

### 第27题

#### 题目

某web应用的上下文路径是web2009，配置文件web.xml中有如下片段（多选）：

```xml
<servlet>
<servlet-name>process</servlet-name>
<servlet-class>slt.ProcessServlet</servlet-class>
</servlet>
<servlet-mapping>
<servlet-name>process</servlet-name>
<url-pattern>/proc</url-pattern>
</servlet-mapping>
```

以下说法正确的是？

A. 在包slt中，有一个名为ProcessServlet.class的文件
B. 该servlet的访问路径是http://机器IP:端口号/web2009/proc
C. 该servlet的访问路径是http://机器IP:端口号/web2009/ProcessServlet
D. 该servlet的访问路径是http://机器IP:端口号/web2009/process

#### 答案与解析

**正确答案：AD**

类元素声明实现类在指定包中，故选项A正确。注意按映射模式访问路径应为上下文路径加映射名，即选项B所示，选项D把服务名误当成映射名；选项C把类名误当成访问路径。本题答案依卷面记为AD。

### 第28题

#### 题目

以下选项，说法正确的是（多选）？

A. JSP文件必须在JSP服务器内运行
B. JSP文件必须生成servlet才能执行
C. JSP每次运行都要编译成servlet
D. JSP页面的访问者无需安装任何客户端，甚至不需要可以运行java的运行环境

#### 答案与解析

**正确答案：ABD**

页面必须在支持它的服务器内运行，运行时先被翻译成Servlet类再执行，访问者只需浏览器不需要运行环境，所以选项A、选项B、选项D正确。选项C错误，页面只在首次访问或修改后重新编译，不必每次运行都编译。

### 第29题

#### 题目

下列哪些属于Struts2中的视图技术（多选）？

A. Java
B. Freemarker
C. JSP
D. velocity

#### 答案与解析

**正确答案：BCD**

框架支持的视图技术包括模板引擎、页面、速度模板等。选项B、选项C、选项D都是合法视图技术；选项A是编程语言本身，不是视图技术。

### 第30题

#### 题目

下面的哪些主题设置后，与普通的HTML效果有所差异（多选）？

A. simple
B. xhtml
C. css_xhtml
D. Ajax

#### 答案与解析

**正确答案：BCD**

可扩展超文本、层叠样式表与异步主题都会附加额外标记或脚本，与普通超文本效果不同。选项A的简单主题输出的就是普通超文本效果。

## 题组四：编程与简答题

### 第31题

#### 题目

简述Form表中的提交方式，get与post之间的区别。

#### 答案与解析

**正确答案：两者在用途、参数位置、安全性、数据量、字符集、默认值六个方面不同：获取方式用于取数据且参数拼在地址中，传送方式用于发数据且参数放在请求体中。**

第一，获取方式用来从服务器上获得数据，传送方式用来向服务器传递数据。第二，获取方式把表单数据按变量等于值的形式添加到动作地址后面并用问号连接、变量之间用连接符分隔，传送方式把数据放在表单数据体中按变量与值对应的方式传递。第三，获取方式不安全，数据放在地址中会被记录到日志或直接显示在浏览器上，传送方式的操作对用户不可见。第四，获取方式传输数据量小，受地址长度限制，传送方式可传输大量数据，上传文件只能使用传送方式。第五，获取方式限制数据集的值必须为字符集子集，传送方式支持完整的国际字符集。第六，获取方式是表单的默认方法。

### 第32题

#### 题目

使用Struts2标签，编写一个简单的注册页面。页面内容包括：姓名，性别（下拉列表），年龄，邮箱，联系电话。

#### 答案与解析

**正确答案：表单以传送方式提交到注册动作，姓名、密码、年龄、电话、邮箱用文本框，性别用下拉列表，示例如下。**

```jsp
<%@ page language="java" contentType="text/html; charset=utf-8"%>
<%@ taglib prefix="s" uri="/struts-tags"%>
<html>
<head>
<title>注册信息</title>
</head>
<body>
<br>
<H1>请输入您的注册信息</H1>
<form method="POST" action="regist.action">
姓名：
<INPUT TYPE="text" NAME="regiser.name">
性别：
<select name="register.sex">
<option>男</option>
<option>女</option>
</select>
<br>
密码：
<INPUT TYPE="text" NAME="regiser.pass">
<br>
年龄：
<INPUT TYPE="text" NAME="regiser.age" value="0">
<br>
电话：
<INPUT TYPE="text" NAME="regiser.telephone">
邮箱：
<INPUT TYPE="text" NAME="regiser.mail">
<p>
<INPUT TYPE="submit" value="注册">
</form>
</body>
</html>
```

页面先声明标签库，表单用传送方式提交到注册动作：姓名、密码、年龄、电话、邮箱各用一个文本框，性别按要求用下拉列表提供男女两个选项，最后放提交按钮。文本框的名字按对象属性方式命名，以便框架把请求参数封装到注册对象中。

### 第33题

#### 题目

JSP常用的内置对象有哪些？作用分别是什么？

#### 答案与解析

**正确答案：请求、响应、会话、输出、页面、应用、异常、页面上下文、配置共9个，分别负责请求数据、响应信息、会话跟踪、输出内容、页面自身、应用共享、异常处理、环境访问、初始化信息。**

一是请求对象，客户端请求信息封装在其中，通过它了解客户需求并做出响应，是请求类的实例。二是响应对象，包含响应客户请求的有关信息，在页面中很少直接使用，是响应类的实例。三是会话对象，指客户端与服务器的一次会话，从连上应用开始到断开连接为止，是会话类的实例。四是输出对象，是输出流类的实例，是向客户端输出内容常用的对象。五是页面对象，指向当前页面本身，有点像类中的指针，是根类的实例。六是应用对象，实现了用户间数据共享，可存放全局变量，是上下文类的实例。七是异常对象，是页面运行发生例外时产生的对象。八是页面上下文对象，提供了对页面内所有对象及名字空间的访问。九是配置对象，是初始化时引擎传递信息的对象，包括初始化参数与服务器有关信息。

## 题组五：选择题（卷二）

### 第34题

#### 题目

在J2EE中，<%="2"+4%>将输出什么？

A. 2+4
B. 6
C. 24
D. 不会输出，因为表达式是错误的

#### 答案与解析

**正确答案：C 24**

表达式中字符串与整数做加法时按字符串拼接处理，结果为24。选项A是原样输出；选项B是数字加法的结果；选项D错误，该表达式合法。

### 第35题

#### 题目

J2EE中，JSP表达式语言的语法是什么？

A. {EL expression}
B. ${EL expression}
C. @{EL expression}
D. &{EL expression}

#### 答案与解析

**正确答案：B ${EL expression}**

表达式语言用美元符加大括号包裹表达式。选项A缺少美元符；选项C和选项D的起始符号不符合语法。

### 第36题

#### 题目

在J2EE中，下列哪条语句可以获取页面请求中的一个文本框的输入（文本框的名字为title）？

A. response.getParameter("title");
B. request.getAttribute("title");
C. request.getParameter("title");
D. request.getParameters("title");

#### 答案与解析

**正确答案：C request.getParameter("title");**

读取文本框输入即读取请求参数，用请求对象的取参方法。选项A错误，响应对象没有取参方法；选项B读取的是属性；选项D的方法名不存在。

### 第37题

#### 题目

J2EE中，HttpSession接口位于哪个包中？

A. javax.servlet
B. javax.servlet.http
C. javax.servlet.http.session
D. javax.servlet.session

#### 答案与解析

**正确答案：B javax.servlet.http**

会话接口属于超文本子包。选项A是通用包，会话接口不在其中；选项C和选项D的包名不存在。

### 第38题

#### 题目

在J2EE中，test.jsp文件中有如下一行代码：

```jsp
<jsp:useBean id="user" scope="____" type="com.UserBean"/>
```

要使user对象在用户对其发出请求时存在，下划线中应填入什么？

A. Page
B. request
C. Session
D. application

#### 答案与解析

**正确答案：B request**

请求作用域的对象在用户发出的一次请求内存在，请求结束即销毁。选项A只在当前页面有效；选项C在整个对话内有效；选项D在整个应用内有效，都不符合只在请求时存在的要求。

### 第39题

#### 题目

在J2EE的MVC设计模式体系结构中，哪个是实现控制器的首选方案？

A. JavaBean
B. Servlet
C. JSP
D. HTML
E. XML

#### 答案与解析

**正确答案：B Servlet**

控制器负责接收请求并调度，首选方案是在服务器端运行的Servlet。选项A适合做模型层；选项C适合做视图层；选项D和选项E是标记语言，不能实现控制器逻辑。

### 第40题

#### 题目

在J2EE中，若要在JSP中正确使用标签<x:getKing/>，在页面中声明的标签库指令为<%@ taglib uri="/WEB-INF/myTags.tld" prefix="____" %>，下划线处应该是什么？

A. x
B. getKing
C. myTags
D. king

#### 答案与解析

**正确答案：A x**

标签前缀必须与使用标签时的前缀一致，标签名前的前缀是x。选项B是标签名本身；选项C是描述符文件名；选项D与前缀无关。

### 第41题

#### 题目

J2EE中在JSP中要使用user包中的User类，则以下写法正确的是？

A. <jsp:useBean id="user" class="user.User" scope="page"/>
B. <jsp:useBean class="user.Use.class"/>
C. <jsp:useBean name="user" class="user.User"/>
D. <jsp:useBeam id="user" class="user" import="user.*"/>

#### 答案与解析

**正确答案：A <jsp:useBean id="user" class="user.User" scope="page"/>**

实例化动作必须用标识属性指定实例名、用类属性指定完整类名。选项B的类名多写了后缀；选项C缺少标识属性且属性名错误；选项D的动作名拼写错误。

### 第42题

#### 题目

J2EE中，HttpServletRequest类的哪个方法用于返回与当前请求关联的会话，如果没有，则返回null？

A. getSession()
B. getSession(true)
C. getSession(false)
D. getSession(null)

#### 答案与解析

**正确答案：C getSession(false)**

取会话方法传入假表示不存在时不创建而返回空。选项A与选项B在不存在时都会创建新会话；选项D的参数类型不正确。

### 第43题

#### 题目

JSP2.0中，下列代码最后输出的结果是什么？

```jsp
<c:forTokens items="A-P-T-E-C-H,;A&C&C&P" delims="-;& " var="item">
${item}
</c:forTokens>
```

A. A-P-T-E-C-H,;A&C&C&P
B. A P T E C H,A C C P
C. A P T E C H A C C P
D. ,A,P,T,E,C,H,A,C,C,P

#### 答案与解析

**正确答案：B A P T E C H,A C C P**

分隔符包括连字符、分号、连接符与空格，逗号不是分隔符。按分隔符切分后依次得到六个字母、带逗号的字母以及后四个字母，循环输出即为选项B。选项A是完全不切分的原串；选项C丢掉了逗号；选项D的切分与分隔都不正确。

### 第44题

#### 题目

在J2EE中，在web.xml中，有如下代码：

```xml
<session-config>
<session-timeout>30</session-timeout>
</session-config>
```

上述代码定义了默认的会话超时时长，时长为30什么单位？

A. 毫秒
B. 秒
C. 分钟
D. 小时

#### 答案与解析

**正确答案：C 分钟**

会话超时配置项的单位是分钟。选项A、选项B、选项D都不是该配置的单位。

### 第45题

#### 题目

在inc.jsp中包含数行代码与一张图片，现在要创建一个home.jsp，每次浏览home.jsp时都能够以最快的速度显示inc.jsp中的所有内容以及home.jsp自身要显示的内容，应该在home.jsp中使用的语句是？

A. <%@ include file="inc.jsp" %>
B. <%@ include page="inc.jsp" flush="true"%>
C. <jsp:include file="inc.jsp" flush="false">
D. <jsp:forward page="inc.jsp"/>

#### 答案与解析

**正确答案：A <%@ include file="inc.jsp" %>**

静态包含在转译时合并内容，运行时最快。选项B混用了指令与动作的属性；选项C是较慢的动态包含；选项D是转发不是包含。

### 第46题

#### 题目

给定一个JSP程序源码如下：

```jsp
<jsp:include page="two.jsp" flush="true">
<jsp:param name="location" value="beijing"/>
</jsp:include>
```

在two.jsp中加入哪段代码片段可以输出参数location的值？

A. <jsp:getParam name="location">
B. <jsp:getParameter name="location">
C. <%=request.getAttribute("location")%>
D. <%=request.getParameter("location")%>

#### 答案与解析

**正确答案：D <%=request.getParameter("location")%>**

参数动作设置的是请求参数，被包含页用取参方法读取。选项A和选项B不是合法动作；选项C读取的是属性。

### 第47题

#### 题目

使用自定义标签时，要为JSP引擎提供有关自定义标签的相关信息，下列信息描述语句正确的是？

A. 用tag元素包裹name与tag-class两个子元素
B. 用taglib元素包裹name与tag-class两个子元素
C. 用tag-info元素包裹name与tagclass两个子元素
D. 用tag-desc元素包裹name与tagclass两个子元素

#### 答案与解析

**正确答案：A 用tag元素包裹name与tag-class两个子元素**

单个标签用标签元素描述，子元素为标签名与处理器类。选项B的标签库元素描述整个库；选项C和选项D的元素名不符合规范。

### 第48题

#### 题目

要设置某个JSP页面为错误处理页面，以下page指令正确的是？

A. <%@ page errorPage="true"%>
B. <%@ page isErrorPage="true"%>
C. <%@ page extends="javax.servlet.jsp.JspErrorPage"%>
D. <%@ page info="error"%>

#### 答案与解析

**正确答案：B <%@ page isErrorPage="true"%>**

声明本页为错误处理页用错误页标识属性。选项A用于指定出错后跳转的页面；选项C和选项D与错误处理声明无关。

### 第49题

#### 题目

JavaMail是一组用于发送和接收邮件消息的接口。发送邮件使用哪种协议，接收邮件使用哪种协议？

A. POP3 SMTP
B. POP3 TCP
C. SMTP TCP
D. SMTP POP3

#### 答案与解析

**正确答案：D SMTP POP3**

发送用简单邮件传输协议，接收用邮局协议。选项A顺序颠倒；选项B和选项C误用传输控制协议。

### 第50题

#### 题目

在JSP中，哪个动作用于将请求转发给其他JSP页面？

A. forward
B. include
C. useBean
D. setProperty

#### 答案与解析

**正确答案：A forward**

转发动作用于转发请求。选项B是包含动作；选项C用于实例化组件；选项D用于设置属性。

### 第51题

#### 题目

在J2EE中，在一个JSP文件中，有表达式<%=2+3%>，它将输出什么？

A. 2+3
B. 5
C. 23
D. 不会输出，因为表达式是错误的

#### 答案与解析

**正确答案：B 5**

两整数相加结果为5。选项A是原样输出；选项C是拼接结果；选项D错误。

### 第52题

#### 题目

在J2EE实现企业级应用开发中，哪个是描述标记库的XML文档？

A. TLD文件
B. DTD文件
C. WAR文件
D. EAR文件

#### 答案与解析

**正确答案：A TLD文件**

标签库描述符文件描述标记库。选项B是文档类型定义；选项C是应用归档包；选项D是企业归档包。

### 第53题

#### 题目

给定JSP程序源码如下，可以在下划线处插入并且能够正确输出WELCOME，JACK的语句是（多选）？

```jsp
<html>
<body>
<% String name="JACK"; %>
WELCOME，______
</body></html>
```

A. name
B. <%=name%>
C. out.println(name);
D. <% out.println(name);%>

#### 答案与解析

**正确答案：BD**

表达式元素与输出语句的脚本段都能输出变量值。选项A会被当成普通文本；选项C缺少脚本定界符不能执行。

### 第54题

#### 题目

在J2EE中，重定向到另一个页面，以下哪条语句是正确的？

A. request.sendRedirect("http://www.jb-aptech.com.cn");
B. request.sendRedirect();
C. response.sendRedirect("http://www.jb-aptech.com.cn");
D. response.sendRedirect();

#### 答案与解析

**正确答案：C response.sendRedirect("http://www.jb-aptech.com.cn");**

重定向是响应对象带目标地址的方法。选项A和选项B的调用对象错误；选项D缺少目标地址。

### 第55题

#### 题目

在JSP中，使用useBean动作可以将javaBean嵌入JSP页面，对JavaBean的访问范围不能是？

A. page
B. request
C. response
D. application

#### 答案与解析

**正确答案：C response**

合法作用域只有页面、请求、会话、应用四种，没有响应作用域。

### 第56题

#### 题目

在J2EE中，使用Servlet过滤器时，可以在web.xml文件的哪个元素中包括初始化参数元素？

A. <filter>
B. <filter-mapping>
C. <filter-name>
D. <filter-class>

#### 答案与解析

**正确答案：A <filter>**

初始化参数定义在过滤器声明元素内。选项B是映射元素；选项C和选项D是其子元素，不能包含初始化参数。

### 第57题

#### 题目

Servlet中，使用哪个接口中定义的哪个方法来处理客户端发出的表单数据请求？

A. HttpServlet doHead
B. HttpServlet doPost
C. ServletRequest doGet
D. ServletRequest doPost

#### 答案与解析

**正确答案：B HttpServlet doPost**

表单传送提交由处理传送请求的方法处理。选项A处理头信息；选项C和选项D的接口中没有这两个方法。

### 第58题

#### 题目

给定JSP程序源码如下，该JSP运行后输出的结果是什么？

```jsp
<html>
<% int count =1;%> Count: <% ++count; %>
</html>
```

A. Count:1
B. Count:2
C. 1:2
D. Count:

#### 答案与解析

**正确答案：D Count:**

自增语句在普通脚本段中只运算不输出，页面只显示静态文本。选项A和选项B误以为脚本段会输出；选项C不符合页面内容。

### 第59题

#### 题目

给定如下Servlet代码，假定在浏览器中输入地址可以调用这个Servlet，那么这个Servlet的输出是什么？

```java
public class HelloServlet extends HttpServlet{
  public void service(HttpServletRequest req, HttpServletResponse res)
      throws ServletException, IOException{
  }
  public void doGet(HttpServletRequest req, HttpServletResponse res)
      throws ServletException, IOException {
    输出doGet问候页面的语句;
  }
  public void doPost(HttpServletRequest req, HttpServletResponse res)
      throws ServletException, IOException {
    输出doPost问候页面的语句;
  }
}
```

A. 一个HTML页面，页面上显示doGet问候语
B. 一个HTML页面，页面上显示doPost问候语
C. 一个空白的HTML页面
D. 错误信息

#### 答案与解析

**正确答案：C 一个空白的HTML页面**

服务方法被重写为空，容器调用后直接返回，不会分发到两个处理方法，所以页面空白。选项A和选项B以正常分发为前提；选项D错误，程序能正常运行。

### 第60题

#### 题目

在J2EE中，request对象的哪个方法可以获取页面请求中一个表单组件对应多个值时的用户请求数据？

A. String getParameter(String name)
B. String[] getParameter(String name)
C. String getParameterValues(String name)
D. String[] getParameterValues(String name)

#### 答案与解析

**正确答案：D String[] getParameterValues(String name)**

多值组件用取多值方法返回字符串数组。选项A只取单个值；选项B方法与返回类型不匹配；选项C返回类型错误。

### 第61题

#### 题目

哪个是发送邮件的协议？

A. SMTP
B. LAMP
C. POP3
D. HTTP

#### 答案与解析

**正确答案：A SMTP**

发送邮件使用简单邮件传输协议。选项B是应用方案合称；选项C是接收协议；选项D是超文本传输协议。

### 第62题

#### 题目

WEB应用中，常用的会话跟踪方法不包括哪项？

A. URL重写
B. Cookie
C. 隐藏表单域
D. 有状态HTTP协议

#### 答案与解析

**正确答案：D 有状态HTTP协议**

常用跟踪方法是地址重写、Cookie、隐藏表单域。协议本身无状态，所谓有状态协议不是跟踪方法。

### 第63题

#### 题目

在J2EE中，${2+ "4"}将输出什么？

A. 2+4
B. 6
C. 24
D. 不会输出，因为表达式是错误的

#### 答案与解析

**正确答案：B 6**

加法按数字运算，字符串4转为数字后2加4等于6。选项A是原样输出；选项C是拼接结果；选项D错误。

### 第64题

#### 题目

在J2EE的Model Ⅱ模式中，模型层对象被编写为什么？

A. Applet
B. JSP
C. Server
D. JavaBean

#### 答案与解析

**正确答案：D JavaBean**

模型层封装业务逻辑，编写为组件。选项A运行在客户端；选项B负责视图；选项C是服务器。

### 第65题

#### 题目

J2EE中，哪个类的哪个方法用于返回应用程序的上下文路径？

A. HttpServletRequest、getContextPath()
B. HttpServletRequest、getPathInfo()
C. ServletContext、getContextPath()
D. ServletContext、getPathInfo()

#### 答案与解析

**正确答案：A HttpServletRequest、getContextPath()**

请求对象的取上下文路径方法返回上下文路径。选项B取的是路径附加信息；选项C和选项D的组合在应用上下文接口中不存在。

### 第66题

#### 题目

在J2EE中，使用Servlet过滤器时，需要在web.xml通过哪个元素将过滤器映射到Web资源？

A. <filter>
B. <filter-mapping>
C. <servlet>
D. <servlet-mapping>

#### 答案与解析

**正确答案：B <filter-mapping>**

映射元素负责把过滤器映射到资源。选项A是声明元素；选项C和选项D属于Servlet的配置。

### 第67题

#### 题目

给定JSP程序源码如下：

```jsp
<html>
<% int count =1;%>_______
</html>
```

以下哪条语句可以在下划线处插入，并且运行后输出结果是1？

A. <%=++count %>
B. <% ++count; %>
C. <% count++; %>
D. <%=count++%>

#### 答案与解析

**正确答案：D <%=count++%>**

后加先输出当前值1再自增，满足要求。选项A前加输出2；选项B和选项C不输出内容。

### 第68题

#### 题目

在J2EE中，在web.xml中定义过滤器时可以指定初始化参数，以下定义正确的是？

A. 在过滤器声明元素中依次写过滤器名、过滤器类与初始化参数
B. 在过滤器声明元素中写拼写错误的过滤器名与参数值元素
C. 在过滤器映射元素中写初始化参数
D. 在过滤器映射元素中写过滤器类与初始化参数

#### 答案与解析

**正确答案：A 在过滤器声明元素中依次写过滤器名、过滤器类与初始化参数**

初始化参数必须写在声明元素内且拼写正确。选项B拼写错误；选项C和选项D把参数误放入映射元素。

### 第69题

#### 题目

在J2EE中对于以下的include指令和include动作，描述正确的是（多选）？

A. include指令和include动作的功能和作用是一模一样的
B. 含有include指令的JSP页面编译成Servlet时，Servlet内嵌被包含的文件内容
C. 含有include动作的JSP页面编译成Servlet时，Servlet使用页面上下文的包含语句引用被包含文件
D. 通常情况下，使用include动作包含JSP页面比使用include指令包含JSP页面执行速度要快

#### 答案与解析

**正确答案：BC**

静态包含在编译时把文件内容嵌入，动态包含在运行时通过页面上下文的包含语句引用文件，所以选项B和选项C正确。选项A错误，两者功能作用不同；选项D错误，动态包含比静态包含慢。

### 第70题

#### 题目

在J2EE中，给定某Servlet的代码如下，编译运行该文件，以下陈述正确的是？

```java
public class Servlet1 extends HttpServlet{
  public void init() throws ServletException{
  }
  public void service(HttpServletRequest request, HttpServletResponse response)
      throws ServletException, IOException{
    PrintWriter out = response.getWriter();
    out.println("hello!");
  }
}
```

A. 编译该文件时会提示缺少处理获取或传送请求的方法，编译不能成功通过
B. 编译后，把类文件放在正确位置，运行该Servlet，在浏览器中会看到输出文字hello!
C. 编译后，把类文件放在正确位置，运行该Servlet，在浏览器中看不到任何输出文字
D. 编译后，把类文件放在正确位置，运行该Servlet，在浏览器中会看到运行期错误信息

#### 答案与解析

**正确答案：B 编译后，把类文件放在正确位置，运行该Servlet，在浏览器中会看到输出文字hello!**

类重写了服务方法并输出文本，不要求必须定义两个处理方法，编译通过且浏览器显示输出。选项A错误；选项C和选项D与执行结果不符。

### 第71题

#### 题目

某web应用的上下文路径是root，配置文件web.xml中有如下片段（多选）：

```xml
<servlet>
<servlet-name>process</servlet-name>
<servlet-class>slt.ProcessServlet</servlet-class>
</servlet>
<servlet-mapping>
<servlet-name>process</servlet-name>
<url-pattern>/proc</url-pattern>
</servlet-mapping>
```

以下说法正确的是？

A. 在包slt中，有一个名为ProcessServlet.class的文件
B. 该servlet的访问路径是http://机器IP:端口号/root/proc
C. 该servlet的访问路径是http://机器IP:端口号/root/ProcessServlet
D. 该servlet的访问路径是http://机器IP:端口号/root/ProcessServlet

#### 答案与解析

**正确答案：AB**

实现类在指定包中，故选项A正确；访问路径为上下文路径加映射名，故选项B正确。选项C和选项D把类名误当成访问路径。

## 题组六：综合选择题（卷三）

### 第72题

#### 题目

JDBC是Java规定的一套数据库操作的接口，它们不考虑不同数据库的哪方面差异，因此从程序员的角度来看，访问任何数据库都是一样的？

A. 存储
B. 调用
C. 读取
D. 格式

#### 答案与解析

**正确答案：B 调用**

接口屏蔽了不同数据库调用方式的差异，提供统一访问。选项A、选项C、选项D都不是该接口抽象掉的差异层面。

### 第73题

#### 题目

HTML是浏览器与客户端与其他技术之间的媒介语言。客户端和服务器之间的大部分工作都是通过HTML哪项完成的？它通常包含一个或多个HTML组件。

A. 表单
B. 表格
C. 标签
D. 超链接

#### 答案与解析

**正确答案：A 表单**

表单承载交互组件并提交数据，是完成大部分工作的载体。选项B用于展示表格数据；选项C过于宽泛；选项D只负责跳转。

### 第74题

#### 题目

Web程序运行时，一个客户的请求动作可能会跟他之前的请求有联系，也就是说Web程序需要维持一定的状态。Web容器通过会话机制将一个客户的一系列请求联系起来。Web容器通过三种途径实现会话：分别是哪三项（多选）？

A. Cookie机制
B. URL重写
C. SESSION机制
D. 隐藏表单输入

#### 答案与解析

**正确答案：ABD**

会话跟踪的三种途径是Cookie机制、地址重写、隐藏表单。选项C的会话机制正是要实现的目标本身，不是实现途径。

### 第75题

#### 题目

超文本Servlet提供下列核心特征：哪个对象用于捕获通过页面提交的请求信息？哪个对象用于在服务器中处理用户会话信息？哪个对象用于处理响应信息（多选）？

A. HTTPREQUEST
B. HTTPCONFIG
C. HTTPSESSION
D. HTTPRESPONSE

#### 答案与解析

**正确答案：ACD**

请求对象捕获提交的请求信息，会话对象处理用户会话信息，响应对象处理回送客户机的响应信息。选项B的配置对象负责初始化配置，不属于这三项特征。

### 第76题

#### 题目

Servlet容器只创建一个Servlet实例，每一个对哪三个方法的调用都是从线程池中获取自己的线程（多选）？

A. service()
B. doPost()
C. doGet()
D. Send()

#### 答案与解析

**正确答案：ABC**

容器为服务方法与两个请求处理方法的每次调用分配线程，各自线程内的局部变量互不共享。选项D不是Servlet中的请求处理方法。

### 第77题

#### 题目

哪项是HTTP客户和HTTP服务器之间传送的小块信息？通过它可以将状态添加到无状态的HTTP协议中，从而让服务器唯一识别每个客户并维护特定的信息。

A. Session
B. Bean
C. EJB
D. Cookie

#### 答案与解析

**正确答案：D Cookie**

Cookie是客户与服务器间传送的小块信息，用于在无状态协议上维护状态。选项A是服务器端的会话对象；选项B是组件；选项C是企业Bean。

### 第78题

#### 题目

JSP规范定义了三种指令：分别是哪三项（多选）？

A. page
B. taglib
C. action
D. include

#### 答案与解析

**正确答案：ABD**

三种指令是页面指令、标签库指令、包含指令。选项C的动作属于动作元素，不是页面指令。

### 第79题

#### 题目

哪个对象允许将请求转发到其他服务器资源，它还允许有计划地把其他服务器资源生成的输出引用到Servlet内部？

A. RequestDispatcher
B. Dispatcher
C. Request
D. ServletContext

#### 答案与解析

**正确答案：A RequestDispatcher**

请求分发器用于转发请求与包含其他资源的输出。选项B不是规范中的类名；选项C是请求对象本身；选项D是应用上下文对象。

### 第80题

#### 题目

组成JSP页面的单元包括哪三项（多选），以及三种脚本：声明、程序段和表达式？

A. 注释
B. 标签
C. 动作
D. 模板文本

#### 答案与解析

**正确答案：ACD**

页面单元包括注释、动作、模板文本以及三种脚本元素。选项B的标签表述过于宽泛，不是规范的组成单元名称。

### 第81题

#### 题目

动作可能影响当前的输出流或者用来创建、使用或者改变对象。JSP规范中包含一些标准的动作类型，新的动作类型由哪个指令定义？

A. include
B. page
C. form
D. taglib

#### 答案与解析

**正确答案：D taglib**

新的动作类型通过标签库指令引入自定义标签库来定义。选项A用于静态包含；选项B用于设置页面属性；选项C不是JSP指令。

## 题组七：填空题（二）

### 第82题

#### 题目

Web组件可以是______、______或者______。

#### 答案与解析

**正确答案：Servlet、JSP页面、Web服务**

网络组件运行在网络容器中，主要形式包括处理请求的Servlet、负责展现的页面以及对外提供的网络服务，过滤器与监听器也属于网络组件。

### 第83题

#### 题目

控制共享资源的并发访问，需要用到的java关键字是______。

#### 答案与解析

**正确答案：synchronized**

同步关键字用于给共享资源的访问加锁，保证同一时刻只有一个线程执行临界区代码，从而实现线程安全。

### 第84题

#### 题目

session的标识符可能存放在______和______中。

#### 答案与解析

**正确答案：Cookie和URL**

会话标识通常保存在客户端Cookie中，当客户端禁用Cookie时改写地址，把标识追加在地址中传递。

### 第85题

#### 题目

在JSP中直接使用数据访问标签不符合______原则，SQL语句应封装在______或者______中。

#### 答案与解析

**正确答案：不符合分层设计原则，应封装在JavaBean或者Servlet中。**

页面中直接写查询语句违反模型视图分离的分层原则，数据访问逻辑应封装在组件或控制器等业务层中，页面只负责展现。

### 第86题

#### 题目

从XML文件中解析产生DOM对象，是否可能抛出解析异常？______。

#### 答案与解析

**正确答案：能**

文档解析器的解析方法声明抛出解析异常，底层解析失败时会抛出该异常的子类异常，所以从文件解析产生文档对象模型时可能抛出解析异常。

### 第87题

#### 题目

标签文件中，用______指令表示输入参数，用______指令表示输出参数。

#### 答案与解析

**正确答案：用attribute指令表示输入参数，用variable指令表示输出参数。**

标签文件的属性指令声明调用者传入的参数，变量指令声明标签向调用页面输出的变量，两者分别对应输入与输出。

### 第88题

#### 题目

在JSF语句中，绑定属性引用了组件提供者的特殊供应属性，取值属性引用了文本属性。其中特殊供应是______类的，属于______绑定；特殊供应文本是______类的，属于______绑定。

#### 答案与解析

**正确答案：特殊供应是界面组件类的，属于组件绑定；特殊供应文本是字符串类的，属于值绑定。**

绑定属性把组件实例绑定到后台Bean的属性，该属性类型为界面组件类，属于组件绑定；取值属性把组件的值绑定到后台Bean的字符串属性，属于值绑定。

### 第89题

#### 题目

在两组输入文本语句中，一组用类型指定了名称变更监听器，另一组用方法绑定指定了值变更处理方法。其中名称变更监听器是一个Java______，值变更处理方法是一个Java______。

#### 答案与解析

**正确答案：名称变更监听器是一个Java类，值变更处理方法是一个Java方法。**

类型属性指定实现监听器接口的完整类名，所以前者是一个类；方法绑定引用后台Bean中的处理方法，所以后者是一个方法。

### 第90题

#### 题目

远程客户端传递给企业Bean的参数被企业Bean修改后，客户端能得到修改后的值吗？______。

#### 答案与解析

**正确答案：不能**

远程调用的参数按值传递，经过序列化复制后传给企业Bean，服务端修改的是副本，不会影响客户端原来的对象，所以客户端得不到修改后的值。

### 第91题

#### 题目

如果会话Bean的业务方法抛出容器异常，则客户端得到的异常是______。

#### 答案与解析

**正确答案：RemoteException**

容器异常属于系统异常，容器会丢弃Bean实例并回滚事务，远程客户端收到的是容器包装后的远程异常。

### 第92题

#### 题目

对于无状态会话Bean，依次用两个名字创建两个实例引用，那么布尔表达式判断两者等同的结果是______。

#### 答案与解析

**正确答案：true**

无状态会话Bean的实例没有状态差异，容器可任意复用，两个引用指向等同的实例，所以等同判断返回真。
