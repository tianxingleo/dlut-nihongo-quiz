# review-doc

> 来源：`复习题/J2EE复习题.doc`（共选择题三组、填空题两组、判断题一组）

## 题组一：选择题（一）

### 第1题

#### 题目

在JSP中，要定义一个方法，需要用到以下哪个元素？

A. <%= %>
B. <% %>
C. <%! %>
D. <%@ %>

#### 答案与解析

**正确答案：C <%! %>**

定义方法必须使用声明元素。选项A的表达式元素只能书写单个表达式；选项B的脚本段只能写程序代码块并定义局部变量；选项D是指令元素，用于设置页面属性或引入标签库。

### 第2题

#### 题目

JSP页面经过编译之后，将创建一个什么？

A. applet
B. servlet
C. application
D. exe文件

#### 答案与解析

**正确答案：B servlet**

JSP页面在运行时会被容器翻译并编译成一个Servlet类，再由容器加载执行。选项A的小程序运行在客户端浏览器，与JSP编译产物无关；选项C和选项D都不是JSP的编译产物。

### 第3题

#### 题目

当JSP页面执行自定义标签，遇到结束标签时将调用哪个方法执行处理？

A. doStartTag()
B. doEndTag()
C. doInitBody()
D. doAfterBody()

#### 答案与解析

**正确答案：B doEndTag()**

标签生命周期中遇到开始标签调用开始方法，遇到结束标签调用结束方法。选项A对应开始标签；选项C和选项D是迭代标签处理标签体的方法。

### 第4题

#### 题目

在J2EE中，test.jsp文件中有如下一行代码：

```jsp
<jsp:useBean id="user" scope="_____" type="com.UserBean"/>
```

要使user对象一直存在于对话中，直至其终止或被删除为止，下划线中应填入什么？

A. page
B. request
C. session
D. application

#### 答案与解析

**正确答案：C session**

会话作用域的对象在整个对话期间一直存在，直到对话终止或被删除。选项A的页面作用域只在当前页面有效；选项B的请求作用域只在一次请求内有效；选项D的应用作用域在整个应用中共享，范围过大。

### 第5题

#### 题目

在J2EE中，以下不是JSP隐式对象的是？

A. pageContext
B. context
C. application
D. out

#### 答案与解析

**正确答案：B context**

JSP的9个隐式对象中没有名为context的对象。选项A、选项C、选项D都是合法的隐式对象。

### 第6题

#### 题目

Servlet中，HttpServletResponse的哪个方法用来把一个Http请求重定向到另外的URL？

A. sendURL()
B. redirectURL()
C. sendRedirect()
D. redirectResponse()

#### 答案与解析

**正确答案：C sendRedirect()**

响应对象的重定向方法是sendRedirect，调用后浏览器会重新请求目标地址。选项A、选项B、选项D都不是该接口定义的方法。

### 第7题

#### 题目

在JSP中，page指令的哪个属性用来引入需要的包或类？

A. extends
B. import
C. language
D. contentType

#### 答案与解析

**正确答案：B import**

页面指令的引入属性用于导入包或类。选项A用于指定继承的父类；选项C用于指定脚本语言；选项D用于指定响应内容类型与字符集。

### 第8题

#### 题目

在Servlet过滤器的生命周期方法中，每当传递请求或响应时，容器会调用哪个方法？

A. init
B. service
C. doFilter
D. destroy

#### 答案与解析

**正确答案：C doFilter**

过滤器的核心方法是doFilter，每次请求或响应经过过滤器时容器都会调用它。选项A是初始化方法，只调用一次；选项B是Servlet的服务方法；选项D是销毁方法，只调用一次。

### 第9题

#### 题目

在JSP中，只有一行代码：<%='A'+'B'%>，运行将输出什么？

A. A+B
B. AB
C. 131
D. 错误信息，因为表达式是错误的

#### 答案与解析

**正确答案：C 131**

单引号括起的是字符常量，两个字符做加法时按各自的十进制编码值相加，即65加66等于131。选项A和选项B是把字符常量误当成字符串；选项D错误，该表达式合法。

### 第10题

#### 题目

给定一个Servlet的代码片段如下：

```java
public void doGet(HttpServletRequest request, HttpServletResponse response)
    throws ServletException, IOException {
    ______
    out.println("hi kitty!");
    out.close();
}
```

运行此Servlet时输出hi kitty!，则应在下划线处填充如下代码。

A. PrintWriter out = response.getWriter();
B. PrintWriter out = request.getWriter();
C. OutputStream out = response.getOutputStream();
D. OutputStream out = request.getWriter();

#### 答案与解析

**正确答案：A PrintWriter out = response.getWriter();**

该方法是处理获取请求的方法，要向客户端输出文本应从响应对象获得字符输出流。选项B和选项D错误，请求对象没有获取输出流的方法，也没有该方法名；选项C获得的是字节流，与变量类型不匹配。当表单提交方式为获取时执行本方法，为传送时执行对应方法，前者不如后者安全且传输量小，但请求速度快。

### 第11题

#### 题目

给定如下JSP代码，假定在浏览器中输入地址可以调用这个JSP，那么这个JSP的输出是什么？

```jsp
<%@ page contentType="text/html; charset=GBK" %>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<html>
<body>
<% int counter = 10; %>
<c:if test="${counter%2==1}">
  <c:set var="isOdd" value="true"></c:set>
</c:if>
<c:choose>
  <c:when test="${isOdd==true}">it's an odd </c:when>
  <c:otherwise>it's an even </c:otherwise>
</c:choose>
</body>
</html>
```

A. 一个HTML页面，页面上显示it's an odd
B. 一个HTML页面，页面上显示it's an even
C. 一个空白的HTML页面
D. 错误信息

#### 答案与解析

**正确答案：B 一个HTML页面，页面上显示it's an even**

脚本段中定义的计数器是局部变量，表达式语言无法访问到它，条件判断不成立，奇偶标志未被设置，所以分支判断走否则分支，页面显示偶数文本。选项A是计数器为奇数时才会显示的内容；选项C和选项D不符合程序执行结果。

### 第12题

#### 题目

给定java程序User.java，代码定义了登录名与密码属性及存取方法。给定user.jsp代码片段如下：

```jsp
____________
loginName: <jsp:getProperty name="user" property="loginName"/>
password: <jsp:getProperty name="user" property="password"/>
```

在浏览器上输入地址并回车，要使浏览器上显示loginName: sa password: sa，在user.jsp中的下划线处应填入以下哪段代码？

A. 使用页面作用域创建Bean，并用两个赋值动作分别指定登录名与密码的值为星号
B. 使用应用作用域创建Bean，并用两个赋值动作分别指定登录名与密码的值为星号
C. 使用应用作用域创建Bean，并用一个赋值动作用星号匹配全部属性
D. 使用页面作用域创建Bean，并用一个赋值动作用星号匹配全部属性

#### 答案与解析

**正确答案：D 使用页面作用域创建Bean，并用一个赋值动作用星号匹配全部属性**

要把请求参数自动赋给同名属性，应使用属性星号匹配的赋值动作，而不是把星号写成属性值，所以选项A和选项B错误。本页内使用的Bean使用页面作用域即可，选项C的作用域范围过大，只有选项D的作用域与赋值方式都正确。

### 第13题

#### 题目

某JSP程序中声明使用javaBean的语句如下（多选）：

```jsp
<jsp:useBean id="user" class="mypackage.User" scope="pge"/>
```

要取出该javaBean的loginName属性值，以下语句正确的是？

A. <jsp:getProperty name="user" property="loginName"/>
B. <jsp:getProperty id="user" property="loginName"/>
C. <%=user.getLoginName()%>
D. <%=user.getProperty("loginName")%>

#### 答案与解析

**正确答案：BC**

取值动作与直接调用存取方法的表达式都可以取出属性值，所以选项B和选项C正确。选项A的属性界定符混用了引号形式；选项D调用的方法在Bean中并不存在。

### 第14题

#### 题目

J2EE中，以下关于HttpServlet的说法错误的是？

A. HttpServlet是一个抽象类
B. HttpServlet类扩展了GenericServlet类
C. HttpServlet类的子类必须至少重写service方法
D. HttpServlet位于javax.servlet.http包中

#### 答案与解析

**正确答案：C HttpServlet类的子类必须至少重写service方法**

超文本Servlet是抽象类，扩展了通用Servlet类，位于超文本子包中，所以选项A、选项B、选项D都正确。子类通常重写处理获取或传送请求的方法，并不要求必须重写服务方法，所以选项C错误。

### 第15题

#### 题目

给定一个JSP程序源代码，如下：

```jsp
<jsp:include page="two.jsp" flush="true">
<jsp:param name="location" value="beijing"/>
</jsp:include>
```

在two.jsp中使用哪段代码片段可以输出参数location的值？

A. <jsp:getParam name="location">
B. <jsp:getParameter name="location">
C. <%=request.getAttribute("location")%>
D. <%=request.getParameter("location")%>

#### 答案与解析

**正确答案：D <%=request.getParameter("location")%>**

参数动作设置的是请求参数，在被包含页面中要用读取请求参数的方法获取。选项A和选项B都不是合法的JSP动作；选项C读取的是请求属性，不是请求参数。

### 第16题

#### 题目

J2EE中，JSP表达式语言${(10*10) ne 100}的值是？

A. 0
B. True
C. False
D. 1

#### 答案与解析

**正确答案：C False**

表达式先计算乘法得到100，再判断100不等于100是否成立，判断结果为假。选项B与结论相反；选项A和选项D把逻辑判断结果误写成了数字。

### 第17题

#### 题目

在J2EE中，test.jsp文件如下：

```jsp
<html>
<%{%>
<jsp:useBean id="buffer" scope="page" type="java.lang.StringBuffer"/>
<% buffer.append("ABC");%>
<%}%> buffer is <%=buffer%>
</html>
```

运行时，将发生什么？

A. 转译期错误
B. 运行期错误
C. 运行后，浏览器上显示：buffer is null
D. 运行后，浏览器上显示：buffer is ABC

#### 答案与解析

**正确答案：A 转译期错误**

使用Bean动作只声明了类型而没有指定类，容器无法实例化该对象，在页面转译阶段就会报错。选项B错误，错误发生在转译期而非运行期；选项C和选项D都以程序能正常运行为前提，不成立。

### 第18题

#### 题目

如JSP页面执行时遇到自定义标签，doStartTag()方法将被调用几次？

A. 1
B. 1或多
C. 0或1
D. 0或多

#### 答案与解析

**正确答案：A 1**

遇到开始标签时开始方法恰好被调用一次。选项B、选项C、选项D的次数都不符合标签生命周期的规定。

### 第19题

#### 题目

给定include1.jsp文件代码片段如下：

```jsp
<% pageContext.setAttribute("User","HAHA");%>
_______
```

给定include2.jsp文件代码片段如下：

```jsp
<%=pageContext.getAttribute("User")%>
```

要求运行include1.jsp时，浏览器上输出HAHA，要满足以上条件，下划线处应填入以下哪条语句？

A. <jsp:include page="include2.jsp" flush="true"/>
B. <%@ include file="include2.jsp"%>
C. <jsp:forward page="include2.jsp"/>
D. <% response.sendRedirect("include2.jsp");%>

#### 答案与解析

**正确答案：B <%@ include file="include2.jsp"%>**

页面作用域的数据只在当前页面对象内有效，动态包含与转发都会产生新的页面上下文，读不到该数据。静态包含在转译时把被包含文件内容嵌入同一页面，页面上下文相同，才能读到数据。选项A是动态包含，选项C是转发，选项D是重定向，都不能满足要求。

### 第20题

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

部署描述符中会话超时时长的单位是分钟，所以30表示30分钟。选项A、选项B、选项D都不是该配置项的单位。

### 第21题

#### 题目

在inc.jsp中包含数行代码与一张图片，现在要创建一个home.jsp，每次浏览home.jsp时都能够以最快的速度显示inc.jsp中的所有内容以及home.jsp自身要显示的内容，应该在home.jsp中使用的语句是？

A. <%@ include file="inc.jsp"%>
B. <%@ include page="inc.jsp" flush="true"%>
C. <jsp:include file="inc.jsp" flush="false">
D. <jsp:forward page="inc.jsp"/>

#### 答案与解析

**正确答案：A <%@ include file="inc.jsp"%>**

静态包含在转译时合并文件，运行时不需要额外请求，显示速度最快。选项B混用了指令与动作的属性写法；选项C的动态包含每次都要运行时处理，速度较慢；选项D是转发到目标页面，不是包含。

### 第22题

#### 题目

使用自定义标签时，要为JSP引擎提供有关自定义标签的相关信息，下列信息描述语句正确的是？

A. 用tag元素包裹name与tag-class两个子元素
B. 用taglib元素包裹name与tag-class两个子元素
C. 用tag-info元素包裹name与tagclass两个子元素
D. 用tag-desc元素包裹name与tagclass两个子元素

#### 答案与解析

**正确答案：A 用tag元素包裹name与tag-class两个子元素**

标签库描述符中描述一个标签使用tag元素，其子元素包括标签名与标签处理器类。选项B的标签库元素用于描述整个标签库，不能直接描述单个标签；选项C和选项D的元素名与子元素名都不符合规范。

### 第23题

#### 题目

要设置某个JSP页面为错误处理页面，以下page指令正确的是？

A. <%@ page errorPage="true"%>
B. <%@ page isErrorPage="true"%>
C. <%@ page extends="javax.servlet.jsp.JspErrorPage"%>
D. <%@ page info="error"%>

#### 答案与解析

**正确答案：B <%@ page isErrorPage="true"%>**

声明错误处理页面使用错误页面标识属性。选项A的属性用于指定出错时跳转的页面，不是声明本页为处理页面；选项C和选项D的属性与错误处理页面的声明无关。

### 第24题

#### 题目

JavaMail是一组用于发送和接收邮件消息的接口。发送邮件使用哪种协议，接收邮件使用哪种协议？

A. POP3 SMTP
B. POP3 TCP
C. SMTP TCP
D. SMTP POP3

#### 答案与解析

**正确答案：D SMTP POP3**

发送邮件使用简单邮件传输协议，接收邮件使用邮局协议。选项A把两者顺序颠倒；选项B和选项C把传输控制协议误当成邮件收发协议。

### 第25题

#### 题目

在Servlet里，能正确获取session的语句是？

A. HttpSession session = request.getSession(true);
B. HttpSession session = request.getHttpSession(true);
C. HttpSession session = response.getSession(true);
D. HttpSession session = response.getHttpSession(true);

#### 答案与解析

**正确答案：A HttpSession session = request.getSession(true);**

获取会话只能通过请求对象的获取会话方法。选项B和选项D的方法名在对应接口中不存在；选项C错误，响应对象没有获取会话的方法。

### 第26题

#### 题目

在JSP中，哪个动作用于将请求转发给其他JSP页面？

A. forward
B. include
C. useBean
D. setProperty

#### 答案与解析

**正确答案：A forward**

转发动作用于把当前请求转发给其他页面。选项B是包含动作；选项C用于实例化组件；选项D用于设置组件属性。

### 第27题

#### 题目

在J2EE中，在一个JSP文件中，有表达式<%=2+3 %>，它将输出什么？

A. 2+3
B. 5
C. 23
D. 不会输出，因为表达式是错误的

#### 答案与解析

**正确答案：B 5**

表达式元素对两个整数做加法运算，结果为5。选项A是把表达式当成了原样输出；选项C是把加法误当成字符串拼接；选项D错误，该表达式合法。

### 第28题

#### 题目

在J2EE实现企业级应用开发中，哪个是描述标记库的XML文档？

A. TLD文件
B. DTD文件
C. WAR文件
D. EAR文件

#### 答案与解析

**正确答案：A TLD文件**

标签库描述符文件是描述标记库的XML文档。选项B是文档类型定义文件；选项C是网络应用归档包；选项D是企业应用归档包。

### 第29题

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
D. <% out.println(name); %>

#### 答案与解析

**正确答案：BD**

表达式元素与输出语句的脚本段都能把变量值输出到页面，所以选项B和选项D正确。选项A直接书写变量名会被当成普通文本；选项C缺少脚本段定界符，不能作为JSP代码执行。

### 第30题

#### 题目

在J2EE中，重定向到另一个页面，以下哪条语句是正确的？

A. request.sendRedirect("http://www.jb-aptech.com.cn");
B. request.sendRedirect();
C. response.sendRedirect("http://www.jb-aptech.com.cn");
D. response.sendRedirect();

#### 答案与解析

**正确答案：C response.sendRedirect("http://www.jb-aptech.com.cn");**

重定向方法是响应对象的方法，且必须带有目标地址参数。选项A和选项B错误，请求对象没有重定向方法；选项D缺少目标地址参数。

### 第31题

#### 题目

在JSP中，使用useBean动作可以将javaBean嵌入JSP页面，对JavaBean的访问范围不能是？

A. page
B. request
C. response
D. application

#### 答案与解析

**正确答案：C response**

组件的作用域只有页面、请求、会话、应用四种，没有响应作用域。选项A、选项B、选项D都是合法的作用域。

### 第32题

#### 题目

在J2EE中，使用Servlet过滤器时，可以在web.xml文件的哪个元素中包括初始化参数元素？

A. <filter>
B. <filter-mapping>
C. <filter-name>
D. <filter-class>

#### 答案与解析

**正确答案：A <filter>**

过滤器的初始化参数定义在过滤器声明元素内部。选项B是过滤器映射元素，只负责映射关系；选项C和选项D分别是名称与类名子元素，不能包含初始化参数。

### 第33题

#### 题目

Servlet中，使用哪个接口中定义的哪个方法来处理客户端发出的表单数据请求？

A. HttpServlet doHead
B. HttpServlet doPost
C. ServletRequest doGet
D. ServletRequest doPost

#### 答案与解析

**正确答案：B HttpServlet doPost**

表单数据通常以传送方式提交，由超文本Servlet的处理传送方法处理。选项A的处理头信息方法不用于表单；选项C和选项D错误，请求接口中没有这两个处理方法。

### 第34题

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

自增语句写在普通脚本段中只执行运算而不输出，页面上只显示静态文本。选项A和选项B误以为脚本段会输出变量值；选项C不符合页面内容。

### 第35题

#### 题目

给定如下Servlet代码，假定在浏览器中输入地址可以调用这个Servlet，那么这个Servlet的输出是什么？

```java
public class HelloServlet extends HttpServlet{
  public void service(HttpServletRequest req, HttpServletResponse res)
      throws ServletException, IOException{
  }
  public void doGet(HttpServletRequest req, HttpServletResponse res)
      throws ServletException, IOException {
    res.setContentType("text/html");
    PrintWriter out = res.getWriter();
    out.println("<html>");
    out.println("<body>");
    out.println("doGet Hello World!");
    out.println("</body>");
    out.println("</html>");
    out.close();
  }
  public void doPost(HttpServletRequest req, HttpServletResponse res)
      throws ServletException, IOException {
    res.setContentType("text/html");
    PrintWriter out = res.getWriter();
    out.println("<html>");
    out.println("<body>");
    out.println("doPost Hello World!");
    out.println("</body>");
  }
}
```

A. 一个HTML页面，页面上显示doGet Hello World!
B. 一个HTML页面，页面上显示doPost Hello World!
C. 一个空白的HTML页面
D. 错误信息

#### 答案与解析

**正确答案：C 一个空白的HTML页面**

该类重写了服务方法且方法体为空，容器调用服务方法后直接返回，不会再分发到处理获取或传送请求的方法，所以页面没有任何输出。选项A和选项B以服务方法正常分发为前提；选项D错误，程序能正常运行。

### 第36题

#### 题目

在J2EE中，request对象的哪个方法可以获取页面请求中一个表单组件对应多个值时的用户请求数据？

A. String getParameter(String name)
B. String[] getParameter(String name)
C. String getParameterValuses(String name)
D. String[] getParameterValues(String name)

#### 答案与解析

**正确答案：D String[] getParameterValues(String name)**

一个组件对应多个值时要用取多值的方法，它返回字符串数组。选项A一次只能取单个值；选项B的方法名与返回类型不匹配；选项C的方法名拼写错误。

### 第37题

#### 题目

哪个是发送邮件的协议？

A. SMTP
B. LAMP
C. POP3
D. HTTP

#### 答案与解析

**正确答案：A SMTP**

发送邮件使用简单邮件传输协议。选项B是网络应用方案的合称；选项C是接收邮件的协议；选项D是超文本传输协议。

### 第38题

#### 题目

WEB应用中，常用的会话跟踪方法不包括哪项？

A. URL重写
B. Cookie
C. 隐藏表单域
D. 有状态HTTP协议

#### 答案与解析

**正确答案：D 有状态HTTP协议**

常用的会话跟踪方法是地址重写、Cookie、隐藏表单域。超文本传输协议本身是无状态协议，所谓有状态协议并不是会话跟踪方法。

### 第39题

#### 题目

在J2EE中，${2 + "4"}将输出什么？

A. 2 + 4
B. 6
C. 24
D. 不会输出，因为表达式是错误的

#### 答案与解析

**正确答案：B 6**

表达式语言中加号两边会按数字运算，字符串4被转换为数字4，2加4等于6。选项A是原样输出；选项C是字符串拼接的结果；选项D错误，该表达式合法。

### 第40题

#### 题目

在J2EE的Model Ⅱ模式中，模型层对象被编写为什么？

A. Applet
B. JSP
C. Server
D. JavaBean

#### 答案与解析

**正确答案：D JavaBean**

模型层封装业务逻辑与数据，通常编写为组件。选项A运行在客户端；选项B负责视图展现；选项C是服务器，不是模型层对象。

### 第41题

#### 题目

J2EE中，JSP表达式语言${user.loginName}执行效果等同于哪项？

A. <% = user.getLoginName()%>
B. <%user.getLoginName();%>
C. <% = user.loginName%>
D. <% user.loginName;%>

#### 答案与解析

**正确答案：A <% = user.getLoginName()%>**

点操作符访问属性等同于调用对应的取值方法并输出结果。选项B缺少输出语义；选项C和选项D直接访问属性，在表达式中写法不正确。

### 第42题

#### 题目

J2EE中，哪个类的哪个方法用于返回应用程序的上下文路径？

A. HttpServletRequest、getContextPath()
B. HttpServletRequset、getPathInfo()
C. ServletContext、getContextPath()
D. ServletContext、getPathInfo()

#### 答案与解析

**正确答案：A HttpServletRequest、getContextPath()**

请求对象的取上下文路径方法返回应用的上下文路径。选项B的方法用于返回路径附加信息且类名拼写有误；选项C和选项D错误，应用上下文对象没有这两个方法组合。

### 第43题

#### 题目

在J2EE中，使用Servlet过滤器时，需要在web.xml通过哪个元素将过滤器映射到Web资源？

A. <filter>
B. <filter-mapping>
C. <servlet>
D. <servlet-mapping>

#### 答案与解析

**正确答案：B <filter-mapping>**

过滤器映射元素负责把过滤器映射到网络资源。选项A是过滤器声明元素；选项C和选项D是Servlet的声明与映射元素。

### 第44题

#### 题目

给定JSP程序源码如下：

```jsp
<html>
<% int count =1;%> _______
</html>
```

以下哪条语句可以在下划线处插入，并且运行后输出结果是1？

A. <%=++count %>
B. <% ++count; %>
C. <% count++; %>
D. <% =count++ %>

#### 答案与解析

**正确答案：D <% =count++ %>**

后加先输出变量当前值1再自增，满足输出1的要求。选项A前加会输出2；选项B和选项C写在普通脚本段中不输出任何内容。

### 第45题

#### 题目

在J2EE中，在web.xml中定义过滤器时可以指定初始化参数，以下定义正确的是？

A. 在过滤器声明元素中依次写过滤器名、过滤器类与初始化参数
B. 在过滤器声明元素中写拼写错误的过滤器名与参数值元素
C. 在过滤器映射元素中写初始化参数
D. 在过滤器映射元素中写过滤器类与初始化参数

#### 答案与解析

**正确答案：A 在过滤器声明元素中依次写过滤器名、过滤器类与初始化参数**

初始化参数必须定义在过滤器声明元素内部，且元素名拼写正确。选项B的元素名拼写错误；选项C和选项D错误，映射元素中不能定义初始化参数，更不能写过滤器类。

### 第46题

#### 题目

Servlet的生命周期由一系列事件组成，把这些事件按照先后顺序排序，以下正确的是？

A. 加载类，实例化，请求处理，初始化，销毁
B. 加载类，实例化，初始化，请求处理，销毁
C. 实例化，加载类，初始化，请求处理，销毁
D. 加载类，初始化，实例化，请求处理，销毁

#### 答案与解析

**正确答案：B 加载类，实例化，初始化，请求处理，销毁**

正确顺序是容器先加载类并实例化，再初始化，然后处理请求，最后销毁。选项A把请求处理放在初始化之前；选项C把实例化放在加载类之前；选项D把初始化放在实例化之前。

### 第47题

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

该类重写了服务方法并输出文本，不要求必须定义处理获取或传送请求的方法，所以编译能够通过，运行时浏览器会显示输出文字。选项A错误，缺少那两个方法不影响编译；选项C和选项D与程序执行结果不符。

### 第48题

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

类元素声明实现类在slt包中，所以包内应有对应的类文件；访问路径由上下文路径加映射模式组成，即根路径加映射名。选项C和选项D把类名或服务名误当成访问路径。

### 第49题

#### 题目

在J2EE中，test.jsp文件中有如下一行代码：

```jsp
<jsp:useBean id="user" scope="__" type="com.UserBean">
```

要使user对象可以作用于整个应用程序，下划线中应填入什么？

A. page
B. request
C. session
D. application

#### 答案与解析

**正确答案：D application**

应用作用域的对象在整个应用程序中共享。选项A只在当前页面有效；选项B只在一次请求内有效；选项C只在当前对话内有效。

## 题组二：选择题（二）

### 第50题

#### 题目

在J2EE中，<%=2+4%>将输出什么？

A. 2+4
B. 6
C. 24
D. 不会输出，因为表达式是错误的

#### 答案与解析

**正确答案：B 6**

表达式元素对两个整数做加法，结果为6。选项A是原样输出；选项C是字符串拼接；选项D错误，该表达式合法。

### 第51题

#### 题目

在J2EE中，test.jsp文件中有如下一行代码：

```jsp
<jsp:useBean id="user" scope="_" type="com.UserBean"/>
```

要使user对象只能在使用test.jsp时使用，当加载页面时就会将其销毁，下划线中应填入什么？

A. page
B. request
C. session
D. application

#### 答案与解析

**正确答案：A page**

页面作用域的对象只在当前页面内有效，页面处理结束即被销毁。选项B、选项C、选项D的作用范围都超出当前页面。

### 第52题

#### 题目

要设计一个大型的基于多层体系结构的web应用系统，系统界面端基于HTML和XML，该系统要不断进行版本升级，要达成这些目标，最适合的开发模式是？

A. DAO
B. ValueObject
C. MVC
D. Proxy

#### 答案与解析

**正确答案：C MVC**

大型多层系统需要把界面、业务与控制分离以便维护升级，模型视图控制器模式最适合。选项A是数据访问对象模式，只解决数据访问问题；选项B是值对象模式，只用于数据传递；选项D是代理模式，只用于控制访问。

## 题组三：选择题（三）

### 第53题

#### 题目

下面哪一个不是JSP本身已加载的基本类？

A. java.lang.*
B. java.io.*
C. javax.servlet.*
D. javax.servlet.jsp.*

#### 答案与解析

**正确答案：B java.io.***

JSP默认导入的包包括语言包、Servlet包与页面包等，不包括输入输出包，使用时需要显式引入。选项A、选项C、选项D都是默认已加载的包。

### 第54题

#### 题目

对于预定义<%!预定义%>的说法错误的是？

A. 一次可声明多个变量和方法，只要以分号结尾就行
B. 一个声明仅在一个页面中有效
C. 声明的变量将作为局部变量
D. 在预定义中声明的变量将在JSP页面初始化时初始化

#### 答案与解析

**正确答案：C 声明的变量将作为局部变量**

声明元素中定义的变量是成员变量而不是局部变量，所以选项C错误。选项A、选项B、选项D对声明元素的描述都正确。

### 第55题

#### 题目

从员工表的姓名字段中找出名字包含玛丽的人，下面哪条查询语句正确？

A. Select * from员工 where 姓名 ='_玛丽_'
B. Select * from员工 where 姓名 ='%玛丽_'
C. Select * from员工 where 姓名 like '_玛丽%'
D. Select * from员工 where 姓名 like '%玛丽%'

#### 答案与解析

**正确答案：D Select * from员工 where 姓名 like '%玛丽%'**

模糊查找要用匹配关键字，百分号表示任意多个字符，前后各加百分号表示名字中包含目标文字。选项A和选项B用等号不能做模糊匹配；选项C的前通配符只匹配一个字符，不能保证包含目标文字。

### 第56题

#### 题目

下述选项中不属于JDBC基本功能的是？

A. 与数据库建立连接
B. 提交SQL语句
C. 处理查询结果
D. 数据库维护管理

#### 答案与解析

**正确答案：D 数据库维护管理**

数据库连接接口的基本功能是建立连接、提交语句、处理结果。数据库维护管理是数据库管理系统的职责，不属于该接口的基本功能。

### 第57题

#### 题目

在JSP中使用取值动作标记时，不会出现的属性是？

A. name
B. property
C. value
D. 以上皆不会出现

#### 答案与解析

**正确答案：C value**

取值动作的属性是组件名与属性名，没有赋值属性，赋值属性属于设值动作。选项A和选项B都是取值动作的合法属性；选项D错误。

### 第58题

#### 题目

Page指令用于定义JSP文件中的全局属性，下列关于该指令用法的描述不正确的是？

A. 页面指令作用于整个JSP页面
B. 可以在一个页面中使用多个页面指令
C. 为增强可读性，建议将页面指令放在文件开头，但不是必须的
D. 页面指令中的属性只能出现一次

#### 答案与解析

**正确答案：D 页面指令中的属性只能出现一次**

页面指令中除引入属性等可以出现多次外，其余描述都成立，所谓属性只能出现一次的说法不正确。选项A、选项B、选项C对页面指令的描述都正确。

### 第59题

#### 题目

在JSP中调用JavaBean时不会用到的标记是？

A. <javabean>
B. <jsp:useBean>
C. <jsp:setProperty>
D. <jsp:getProperty>

#### 答案与解析

**正确答案：A <javabean>**

调用组件使用实例化、设值、取值三个标准动作。选项B、选项C、选项D都是标准动作；选项A并不是合法标记。

### 第60题

#### 题目

关于JavaBean正确的说法是？

A. Java文件与Bean所定义的类名可以不同，但一定要注意区分字母的大小写
B. 在JSP文件中引用Bean，其实就是用实例化语句
C. 被引用的Bean文件的文件名后缀为.java
D. Bean文件放在任何目录下都可以被引用

#### 答案与解析

**正确答案：A Java文件与Bean所定义的类名可以不同，但一定要注意区分字母的大小写**

文件名与类名的大小写必须严格区分。选项B以偏概全，引用Bean还需要设值取值配合；选项C错误，被引用的一般是编译后的类文件；选项D错误，类文件必须放在类路径下才能被引用。

### 第61题

#### 题目

Servlet程序的入口点是？

A. init()
B. main()
C. service()
D. doGet()

#### 答案与解析

**正确答案：A init()**

容器创建实例后首先自动调用初始化方法作为程序入口。选项B是普通应用程序的入口；选项C和选项D在初始化之后才会被调用。

### 第62题

#### 题目

不能在不同用户之间共享数据的方法是？

A. 通过cookie
B. 利用文件系统
C. 利用数据库
D. 通过ServletContext对象

#### 答案与解析

**正确答案：A 通过cookie**

Cookie保存在单个客户端，只能在该用户的请求间传递，不能在不同用户之间共享。选项B、选项C、选项D都是服务器端共享数据的途径。

## 题组四：填空题（一）

### 第63题

#### 题目

在J2EE的不同容器中，属于客户端容器的有Applet容器及______。

#### 答案与解析

**正确答案：Application Client容器**

客户端容器运行在客户机器上，包括小程序容器与应用客户端容器两类，分别运行小程序与应用客户端程序。

### 第64题

#### 题目

Servlet组件在服务器端运行，能够动态生成______。

#### 答案与解析

**正确答案：WEB页面**

Servlet组件运行在服务器端，根据请求动态生成网页内容并返回给客户端。

### 第65题

#### 题目

Servlet容器在创建Servlet实例后，最先要自动调用的方法是______，以实现初始化，如果不成功，则直接卸载该实例。

#### 答案与解析

**正确答案：init()方法**

容器创建实例后最先调用初始化方法完成初始化工作，初始化失败则直接卸载该实例，不再进入服务阶段。

### 第66题

#### 题目

通过运行SQL语句，返回查询结果的JDBC接口类是______。

#### 答案与解析

**正确答案：ResultSet接口**

执行查询语句后返回的结果集合由结果集合接口表示，程序通过它逐行读取查询结果。

### 第67题

#### 题目

EJB有三个不同的类型：会话EJB，实体EJB及______。

#### 答案与解析

**正确答案：消息驱动EJB**

企业Bean的三种类型是会话Bean、实体Bean与消息驱动Bean，分别用于会话业务、持久实体与异步消息处理。

### 第68题

#### 题目

数据源的配置方式一种是配置公共数据源，另一种是在服务器上配置______。

#### 答案与解析

**正确答案：私有数据源**

数据源可以配置为全部应用共享的公共数据源，也可以在服务器上配置为特定应用使用的私有数据源。

### 第69题

#### 题目

开放数据库互连总体结构中包括的组件是应用程序、驱动程序管理器、驱动程序与______。

#### 答案与解析

**正确答案：数据库**

开放数据库互连总体结构包括应用程序、驱动程序管理器、驱动程序、数据库四个部分，应用通过管理器与驱动访问数据库。

### 第70题

#### 题目

在有状态会话组件实例提供的方法中，用来结束EJB的生命周期的方法是______。

#### 答案与解析

**正确答案：ejbRemove()**

有状态会话组件用移除方法结束企业Bean的生命周期，容器调用它完成清理并回收实例。

### 第71题

#### 题目

MVC设计模式的核心组成有模型、视图与______。

#### 答案与解析

**正确答案：控制**

模型视图控制器模式由模型、视图、控制器三部分组成，控制器负责接收请求并调度模型与视图。

### 第72题

#### 题目

J2EE容器包括的服务端容器有Web容器与______。

#### 答案与解析

**正确答案：EJB容器**

服务端容器包括运行页面组件的网络容器与运行业务组件的企业Bean容器两类。

### 第73题

#### 题目

Servlet的生命周期中，按先后顺序的各阶段是加载、初始化、响应请求与______。

#### 答案与解析

**正确答案：销毁**

生命周期依次经历加载类、初始化、响应请求，最后由容器调用销毁方法结束实例。

### 第74题

#### 题目

动态包含用包含动作实现，它总是会检查所含文件中的变化，适合用于包含______，并且可以带参数。

#### 答案与解析

**正确答案：动态页面**

动态包含在运行时处理，每次都会检查被包含文件的变化，适合包含动态页面，并且可以用参数动作传递参数。

### 第75题

#### 题目

组件是JavaEE应用的基本单元。JavaEE提供的组件主要包括三类：客户端组件、______组件和______组件。

#### 答案与解析

**正确答案：Web组件和EJB组件**

JavaEE组件按运行容器分为客户端组件、网络组件、企业Bean组件三类，分别运行在客户端容器、网络容器、企业Bean容器中。

## 题组五：填空题（二）

### 第76题

#### 题目

Tomcat服务器的默认端口是______。怎样修改Tomcat的端口？

#### 答案与解析

**正确答案：8080，在conf目录的server.xml文件中修改连接器端口。**

Tomcat默认端口是8080。修改方法是在Tomcat下打开conf文件夹找到server.xml文件，用记事本打开，在连接器端口配置中把8080更改即可。

### 第77题

#### 题目

异常的处理，可在该方法的代码段中包含3类代码：______、______和finally代码块。

#### 答案与解析

**正确答案：try、catch**

异常处理的三类代码块是尝试块、捕获块与最终块，尝试块放可能抛异常的代码，捕获块处理异常，最终块放一定执行的清理代码。

### 第78题

#### 题目

JSP主要内置对象有：application、exception、pageContext、request、session、response、out、config与______。

#### 答案与解析

**正确答案：page**

9个内置对象是应用、异常、页面上下文、请求、会话、响应、输出、配置与页面对象，最后一个是代表当前页面本身的页面对象。

### 第79题

#### 题目

理论上，GET是______，POST是______。

#### 答案与解析

**正确答案：GET用于获取服务器信息并将其作为响应返回给客户端，POST用于客户端把数据传送到服务器。**

获取方法用于从服务器获取信息并作为响应返回，传送方法用于把客户端数据传送到服务器。两者在参数位置、数据量与安全性方面都有区别。

### 第80题

#### 题目

application对象是______，而session对象则是每个客户专用的。

#### 答案与解析

**正确答案：代表应用程序上下文，允许同一应用程序中的任何Web组件共享信息**

应用对象代表应用程序上下文，它允许页面与包括在同一应用程序中的任何组件共享信息，而会话对象则是每个客户专用的。

### 第81题

#### 题目

JDBC的主要任务是：与数据库建立连接、______、______。

#### 答案与解析

**正确答案：发送SQL语句、处理结果**

数据库连接接口的主要任务有三项：与数据库建立连接、发送结构化查询语句、处理返回结果。

### 第82题

#### 题目

一个Bean由三部分组成：实现可序列化接口、提供无参数的构造方法与______。

#### 答案与解析

**正确答案：提供取值与设值方法访问它的属性**

组件的三个要求是实现序列化接口、提供无参构造方法、提供存取方法访问属性，存取方法命名必须符合规范以便容器识别。

### 第83题

#### 题目

Java Servlet的主要特点是：方便、节省投资。运行Servlet需要在______注册。

#### 答案与解析

**正确答案：web.xml**

Servlet的主要特点是方便与节省投资，运行前需要在部署描述符中注册声明与映射关系，容器据此加载与分发请求。

### 第84题

#### 题目

Servlet的生命周期分三个时期：装载Servlet、创建一个Servlet实例与______。

#### 答案与解析

**正确答案：销毁**

生命周期的三个时期是装载类、创建实例、销毁，初始化与请求处理发生在创建实例之后、销毁之前。

### 第85题

#### 题目

JSP开发网站的两种模式分为jsp+javabean和______。

#### 答案与解析

**正确答案：jsp+javabean+servlet**

第一种模式由页面与组件直接配合，适合小型应用；第二种模式加入Servlet做控制器，实现模型视图分离，适合大型应用。

## 题组六：判断题

### 第86题

#### 题目

J2EE开发环境与J2ME开发环境有相同的条件，就是都需要JDK作为支持。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

两个开发环境都需要开发工具包作为编译与运行支持。该说法正确。

### 第87题

#### 题目

Java源代码，必须经过编译才能生成CLASS字节码，所以，java语言是一种编译型的语言。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

源代码必须经过编译生成字节码文件，符合编译型语言的特征。该说法正确。

### 第88题

#### 题目

在J2EE的应用系统中，常采用Tomcat作为WEB服务器。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

Tomcat是常用的免费服务器软件，常用于运行网络应用。该说法正确。

### 第89题

#### 题目

JDBC是微软倡导的、当前被业界广泛接受的、用于数据库访问的应用程序编程接口。

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

数据库连接接口是太阳微系统公司提出的规范，不是微软倡导的。该说法错误。

### 第90题

#### 题目

服务器启动后就产生了这个application对象，当客户在所访问的网站的各个页面之间浏览时，这个application对象都是同一个，直到服务器关闭。

A. 正确
B. 错误

#### 答案与解析

**正确答案：A 正确**

应用对象在服务器启动时产生，在整个应用范围内唯一，关闭服务器才释放。该说法正确。

### 第91题

#### 题目

J2EE容器包括的服务器端容器有Web容器，EJB容器，Application Client容器。

A. 正确
B. 错误

#### 答案与解析

**正确答案：B 错误**

应用客户端容器属于客户端容器，不是服务器端容器，服务器端容器只有网络容器与企业Bean容器。该说法错误。
