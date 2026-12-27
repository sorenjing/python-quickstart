const questions = JSON.parse(document.querySelector("#exam-data").textContent);
const banks = {
  choice: questions.filter(question => question.kind === "choice"),
  program: questions.filter(question => question.kind === "program"),
};
const courseModules = [
  {
    id: "start-here",
    title: "从这里开始：看懂代码在干什么",
    summary: "不写代码也能理解的第一课：Python 是什么、程序怎么运行、变量是什么。",
    objective: "第一次接触代码的人，能理解「程序 = 一行行指令」，并亲手看懂你的第一段 Python。",
    rules: [
      "先放下「学语法」的念头。Python 是一门和人说话方式接近的编程语言，你写一行字，电脑就照做一件事，这就是「程序」。学编程不是背规则，而是学会「把一件大事拆成电脑能懂的一步步」。",
      "一个 Python 程序，就是从上到下按顺序执行的一串指令。每一行 print(...) 都是「把括号里的内容显示到屏幕上」。先记住 print 这个词，它是你和电脑打招呼的第一句话。",
      "变量就是「给一个值起个名字、存起来，以后用名字来拿」。例如 x = 5 的意思是：把数字 5 放进一个叫 x 的盒子里。之后写 x 就等于写 5。等号 = 在这里是「把右边的值交给左边的名字」，不是数学里的「相等」。",
      "为什么要用变量？因为有些值会反复用到、或需要先存下来算。age = 18 之后，无论程序里出现多少次 age，电脑都知道它是 18；想改年龄，只改这一行就行。",
      "print 能显示的不只是文字，还能显示变量的值。print(x) 会打印盒子里装的值；print(\"x\") 带引号，会原样打印字母 x。引号包起来的是「文字本身」，不带引号的 x 是「盒子的名字」——这是初学最容易混的一点。",
      "你现在不需要立刻会写代码。这一章的每一段例子，重点都是「看懂它在干什么、结果为什么是这样」。看懂，比会写更重要，也更靠前。",
    ],
    example: {
      code: 'print("你好，Python！")\nprint("我是你的第一个程序")\n\nscore = 90\nprint("我的成绩是：", score)',
      symbols: [
        { token: "print", note: "一个固定的词，意思是「打印到屏幕上」。Python 规定好了一些这样的词，你写它，电脑就照做。" },
        { token: "( )", note: "英文圆括号，紧跟在 print 后面。它告诉 Python：括号里装的是要打印的内容。括号必须是英文的，中文括号（）电脑不认，会直接报错。" },
        { token: '"你好，Python！"', note: "引号必须是英文的；引号里面的内容随便你写，中文标点（，！）也完全没问题——因为引号里的东西是「要显示的文字」，不是代码。" },
        { token: "score = 90", note: "等号在代码里不是「相等」，而是「把右边的值交给左边的名字」。所以这一行的意思是：把 90 存进叫 score 的盒子里。赋值永远是从右往左。" },
        { token: '"我的成绩是：", score', note: "print 括号里用英文逗号隔开多个内容：前面带引号的是文字原样显示，后面不带引号的 score 是盒子名字，会显示它装的值。中间自动补一个空格。" },
      ],
      explanation: [
        "前两行 print 把引号里的文字原样显示出来，每执行一行就换一行。",
        "score = 90 造了一个叫 score 的盒子，把 90 放进去。",
        "最后一行 print 先显示文字「我的成绩是：」，再显示盒子里装的值 90。",
        "注意：带引号的是文字，score 不带引号，所以显示的是它的值 90 而不是字母 score。",
      ],
      output: "你好，Python！\n我是你的第一个程序\n我的成绩是： 90",
    },
    additionalExamples: [
      {
        title: "程序就是按顺序执行",
        code: 'print("第一步")\nprint("第二步")\nprint("第三步")',
        explanation: [
          "程序从上往下，一行接一行执行，先打印第一步，再第二步、第三步。",
          "顺序很重要：把顺序换掉，结果就会不同。",
        ],
        output: "第一步\n第二步\n第三步",
      },
      {
        title: "变量：盒子里的值可以换",
        code: 'age = 18\nprint(age)\nage = 20\nprint(age)',
        explanation: [
          "第一次 age = 18，把 18 放进盒子，print(age) 显示 18。",
          "第二次 age = 20，盒子里的值被换成了 20，再打印就变成 20。",
          "同一个名字，后来的赋值会覆盖之前的。",
        ],
        output: "18\n20",
      },
      {
        title: "带引号和不带引号的区别",
        code: 'x = 5\nprint(x)\nprint("x")',
        symbols: [
          { token: "print(x)", note: "x 外面没有引号，所以它是「盒子的名字」，电脑会去盒子里取值来打印 → 得到 5。" },
          { token: 'print("x")', note: "x 被英文引号包住了，引号里的东西一律当成「文字本身」，电脑不会去查盒子 → 原样打印字母 x。" },
          { token: "引号 = 文字开关", note: "记住这条：带引号 → 显示文字本身；不带引号 → 显示变量里装的值。整门 Python 都在反复用这个区分。" },
        ],
        explanation: [
          "print(x) 里 x 不带引号，是盒子的名字，所以打印盒子里装的值 5。",
          "print(\"x\") 里 x 被引号包住，是文字本身，所以原样打印字母 x。",
        ],
        output: "5\nx",
      },
      {
        title: "赋值永远从右往左（常考的选择题）",
        code: "a = 1\nb = 2\na = b\nprint(a, b)",
        symbols: [
          { token: "a = b", note: "别按数学习惯读成「a 等于 b」。代码里的等号是「把右边交给左边」：右边是 b，b 里装的是 2，所以是把 2 交给 a。" },
          { token: "a 变成 2，b 还是 2", note: "赋值的方向是单向的：右边把值复制一份给左边，右边自己不会变。所以 a 和 b 现在都是 2。" },
          { token: "print(a, b)", note: "两个变量用英文逗号隔开，中间自动补一个空格 → 显示「2 2」。" },
        ],
        explanation: [
          "前两行分别把 1 和 2 放进 a 和 b。",
          "a = b 是把 b 的值（2）交给 a，所以 a 变成了 2；b 自己不受影响，还是 2。",
          "这类题的关键就是一句话：赋值从等号右边流向左边，右边不会被改动。",
        ],
        output: "2 2",
      },
    ],
    topics: [],
    programNumbers: [],
  },
  {
    id: "syntax",
    title: "代码的书写规则",
    summary: "写完第一段代码后，再回来搞懂格式规则：冒号、缩进、引号和续行。",
    objective: "能照着写出格式正确的 Python 代码，并看懂最常见的格式报错；报错时回来查这一章即可。",
    rules: [
      "Python 用冒号 : 开启一个代码块。if、for、while、def、with 这些行的末尾都要写英文冒号，下一行开始缩进的内容才属于它。",
      "缩进就是行首的空格，用来表示归属关系，不是排版美化。同一块的缩进必须一致，通常用 4 个空格；缩进错了会直接报 IndentationError，或者让语句落进错误的块里。",
      "不要混用 Tab 和空格。屏幕上看着对齐，Python 却可能认为不一致；把编辑器设成「按 Tab 插入 4 个空格」最省事。",
      "一般一行写一条语句，行尾不需要分号。要把长语句拆成几行，可以在行尾加反斜杠 \\ 显式续行；如果内容本来就在 () [] {} 里面，直接换行即可，这叫隐式续行，更推荐。",
      "字符串用单引号或双引号都行，两者等价。字符串里要放引号时，外层用另一种引号，例如 \"他说：'你好'\"。三引号 ''' 或 \"\"\" 包起来的是可以跨行的字符串，它不是注释。",
      "Python 区分大小写。Name 和 name 是两个不同的名字；True、False、None 首字母必须大写，写成 true 会报 NameError。",
      "所有「代码符号」都要用英文半角：括号 ( )、引号 \" \"、逗号 ,、冒号 :、等号 =、花括号 { }，写成中文的会直接报 SyntaxError。这是初学阶段最常见的报错来源。",
      "但要分清「代码符号」和「文字内容」：引号包起来的部分是文字，里面随便你写中文标点和汉字。例如 print(\"欢迎你，{}同学！\") 里，括号和引号是英文的（代码符号），而 ，和 ！ 是中文的（文字内容），完全合法。判断方法很简单：能参与代码结构的符号必须英文，纯粹给人看的文字随便。",
      "把代码存成 hello.py，在终端执行 python hello.py 就能运行。直接输入 python 进入的是交互式环境，输入一行立刻执行一行，适合试小片段；完整程序要写成文件再运行。",
      "首次使用先装 Python：到 python.org 下载安装包，Windows 安装时务必勾选「Add Python to PATH」，否则命令行里输入 python 会提示「不是内部或外部命令」。Mac 自带的 python 版本较旧，建议同样从官网安装新版。",
      "装完要验证：打开命令行（Windows 按 Win+R 输入 cmd，Mac 打开「终端」），输入 python --version 或 python -V，能打印出版本号就说明装好了；进入 python 后出现 >>> 提示符就是交互式环境。",
      "写代码可以用 Python 自带的 IDLE（菜单里搜索即可），也可以装 PyCharm、VS Code 等编辑器。IDLE 里 File → New File 新建脚本，写完按 F5 运行；编辑器和 Python 本身是两个东西，别把「打开编辑器」当成「运行程序」。",
      "报错信息从下往上读：最后一行是错误类型和原因，上面的 File ... line N 指出出错位置。SyntaxError 是写法不合法，IndentationError 是缩进不对，NameError 是用了没定义过的名字。",
    ],
    example: {
      code: 'score = 72\nif score >= 60:\n    print("及格")\n    print("继续加油")\nprint("判定结束")',
      symbols: [
        { token: ":", note: "英文冒号，写在 if 这一行的末尾，意思是「下面这些缩进的行都归我管」。if、for、while、def 行末都要写它，漏了会报 SyntaxError。" },
        { token: "    （行首 4 个空格）", note: "缩进不是排版美化，而是「归属标记」。前面有空格的两行归 if 管，条件成立才执行；最后一行没有空格，不归 if 管，永远执行。" },
        { token: ">=", note: "英文符号，意思是「大于等于」。写成中文的 ≥ 电脑不认。" },
        { token: '"及格"', note: "引号是英文的，里面的中文随便写——引号里的东西是给人看的文字，不是代码符号。" },
      ],
      explanation: [
        "if 行末尾的冒号开启一个代码块，后面两行都缩进 4 个空格，因此都属于这个分支。",
        "最后一行没有缩进，不属于 if，无论条件是否成立都会执行。",
      ],
      output: "及格\n继续加油\n判定结束",
    },
    additionalExamples: [
      {
        title: "缩进改变语句归属",
        code: 'for i in range(3):\n    print("循环内", i)\nprint("循环外")',
        explanation: [
          "缩进的那行每轮都执行，所以打印三次。",
          "不缩进的那行在循环结束后只执行一次。",
        ],
        output: "循环内 0\n循环内 1\n循环内 2\n循环外",
      },
      {
        title: "两种续行写法",
        code: "total = 1 + 2 + \\\n    3 + 4\nwords = [\"甲\",\n         \"乙\"]\nprint(total, words)",
        explanation: [
          "第一处用行尾反斜杠把一条语句接到下一行。",
          "第二处在方括号内直接换行，不需要反斜杠。",
        ],
        output: "10 ['甲', '乙']",
      },
      {
        title: "引号与三引号字符串",
        code: "a = 'Python'\nb = \"Python\"\nc = \"他说：'你好'\"\nd = \"\"\"第一行\n第二行\"\"\"\nprint(a == b, c)\nprint(d)",
        explanation: [
          "单引号和双引号写出的字符串完全相同，所以 a == b 成立。",
          "外层用双引号，里面就能直接放单引号。",
          "三引号里的换行会保留下来，它是字符串内容，不是注释。",
        ],
        output: "True 他说：'你好'\n第一行\n第二行",
      },
      {
        title: "关键字的大小写",
        code: "print(True, False, None)",
        explanation: [
          "这三个名字首字母必须大写。",
          "写成 true、false、none 会报 NameError，因为 Python 认为那是你没定义过的名字。",
        ],
        output: "True False None",
      },
    ],
    topics: [],
    programNumbers: [],
  },
  {
    id: "basics",
    title: "基础与输入输出",
    summary: "认识 Python 程序、变量、输入和输出。",
    objective: "能读写简单脚本，获取输入并按要求输出结果。",
    intro: [
      "上一章你已经能看懂 print 和变量了。这一章要解决一个更实际的问题：让程序「先问你要什么，再算出结果」。比如做一个「年龄 +1 计算器」，你告诉它年龄，它告诉你明年几岁。",
      "这背后需要三样东西：把数据存进变量（记住），用 input() 把键盘输入读进来（接收），再用 print 把结果打出来（输出）。这就是几乎每个程序都离不开的「输入 → 处理 → 输出」三步。",
      "读完这一章，你就能写出人生第一个「有输入、有计算、有输出」的完整小程序。",
    ],
    rules: [
      ".py 是 Python 程序文件的常见后缀。程序通常从上往下执行；变量就是给一个值起名字，例如 age = 18，不需要先声明它是什么类型。",
      "先分清两个长得像的符号：一个等号 = 是「赋值」，把右边的值交给左边的名字；两个等号 == 才是「比较是否相等」。age = 18 是「把 18 放进 age」，age == 18 是「问：age 是不是等于 18」。混淆这两个是初学第一大坑。",
      "input() 读键盘输入，但读进来的一定是「文字」（字符串）。你输入 18，程序拿到的是 \"18\"，是个文字，不是数字 18，不能直接做加法。要算数，先用 int() 转成整数（有小数用 float()）。",
      "注释是给人看的说明文字，单行注释从 # 开始，电脑会忽略它。变量名（标识符）不能以数字开头，例如 2x 不合法；if、for 等关键字是 Python 保留的词，不能拿来当变量名。",
      "print() 把内容显示出来，默认在末尾补一个换行，所以连续两次 print 会显示成两行。end=\"\" 可以去掉这个换行，sep 决定多个内容之间用什么隔开，默认是空格。",
      "format() 里的 {} 是待填入内容的空位，例如 \"我叫{}\".format(name) 会把 name 的值填进 {} 里；空格和标点会原样输出。",
      "eval() 会把输入内容当作 Python 表达式来执行，有安全风险；不要用它处理不可信输入，普通数字转换优先用 int() 或 float()。",
    ],
    example: {
      code: 'name = input()\nage = int(input())\nprint("{} 明年 {} 岁".format(name, age + 1))',
      input: "小林\n18",
      symbols: [
        { token: "input()", note: "括号里什么都不写，表示「停下来等你在键盘上敲一行字」。括号必须是英文的。注意它读进来的永远是文字（字符串），不管你敲的是数字还是字母。" },
        { token: "name = input()", note: "先执行右边的 input() 拿到你敲的内容，再交给左边的 name 存起来。赋值永远从右往左读。" },
        { token: "int(input())", note: "两层括号套着：先算里面那层 input() 读进文字 \"18\"，再交给外面那层 int() 转成数字 18。不转的话，后面 age + 1 会变成把文字接起来，变成 \"181\"。" },
        { token: '"{} 明年 {} 岁"', note: "引号必须是英文的，但引号里面的中文标点、汉字随便写。{} 也必须写英文——它是「占位符号」，意思是「这里留个空，等会儿用值填进来」。" },
        { token: ".format(name, age + 1)", note: "format 意思是「按格式填进去」。括号里按顺序列出要填的值：第一个 {} 填 name，第二个 {} 填 age + 1 算出的结果。写成 .format 谁，就是把谁插进 {}。" },
      ],
      explanation: [
        "第一行 input() 读入姓名，得到字符串 \"小林\"，存进变量 name。",
        "第二行 input() 读入 \"18\"，但它是字符串；用 int() 转成整数 18 后，才能做加法。",
        "age + 1 先算出 19，format() 再把姓名和 19 填进两个占位符 {}。",
      ],
      output: "小林 明年 19 岁",
    },
    additionalExamples: [
      {
        title: "input 读进来的是文字，不是数字",
        code: 'number = input()\nprint(number + number)\nprint(int(number) + int(number))',
        input: "18",
        explanation: [
          "number 里装的是字符串 \"18\"，不是数字 18。",
          "两个字符串相加是「拼接」，所以 \"18\" + \"18\" 得到 \"1818\"，而不是 36。",
          "用 int() 转成整数后再相加，才得到 36。",
        ],
        output: "1818\n36",
      },
      {
        title: "格式化小数位",
        code: 'price = 12.5\nprint("价格：{:.2f}".format(price))',
        symbols: [
          { token: "{:.2f}", note: "拆成两半看：冒号左边是「要填谁」（留空表示按顺序填），冒号右边是「按什么格式」。.2f 的意思是「保留 2 位小数的浮点数」，写 .3f 就是 3 位。" },
          { token: "冒号 :", note: "这里冒号是「规定格式」的分隔符，它前面是变量，后面是格式要求。冒号必须是英文的。" },
        ],
        output: "价格：12.50",
      },
      {
        title: "f-string：引号前面加个 f",
        code: 'area = 3.14159\nprint("{area}")\nprint(f"{area}")\nprint(f"{area:.2f}")',
        symbols: [
          { token: 'print("{area}")', note: "引号前面没有 f，Python 就把引号里的东西全当文字，{} 也不例外 → 原样打印出 {area} 这五个字符。" },
          { token: 'f"{area}"', note: "引号前面加个 f（format 的意思），等于告诉 Python：「引号里遇到 {}，先去算一下里面装的是谁，再把结果打印出来」→ 得到 3.14159。" },
          { token: "{ }", note: "{} 是「占位符号」，表示这里要换成变量的值。你可以把它想成数学式里的 x：x 是小明，式子就变成「小明」；{} 里的 area 是 3.14159，打印出来就换成 3.14159。记住：{} 必须写英文。" },
          { token: "{area:.2f}", note: "把 {} 里的内容拆成两半：area 是「要填的变量」，冒号后面的 .2f 是「保留两位小数」。连起来读就是「area : 按 .2f 这个格式」。" },
        ],
        explanation: [
          "第一行没有 f，所以 {area} 被当成普通文字原样打印。",
          "第二行加了 f，Python 先去取 area 的值，再把结果放进去打印。",
          "第三行在 f 的基础上又加了 :.2f，规定保留两位小数。",
        ],
        output: "{area}\n3.14159\n3.14",
      },
      {
        title: "eval(input())：让输入的算式真的被算出来",
        code: "a = eval(input())\nprint(a)\nprint(a * 2)",
        input: "2*3",
        symbols: [
          { token: "input()", note: "你从键盘敲 2*3，电脑分不清这是「算式」还是「一句话」，一律当成文字存起来，得到的是 \"2*3\" 这四个字符。" },
          { token: "eval(...)", note: "eval 的作用是「把这段文字当代码算一遍」。所以 eval(\"2*3\") 会真的算出 6。注意 eval 能执行任意代码，只对信得过的输入用。" },
          { token: "eval(input())", note: "两层套着：先算里面的 input() 读进文字，再交给外面的 eval 把它当算式算出来。顺序永远是「从里往外」。" },
          { token: "a = eval(input())", note: "先执行右边的 eval(input()) 得到 6，再把 6 交给左边的 a 存起来。赋值永远从右往左。" },
        ],
        explanation: [
          "敲进 2*3，input() 拿到的其实是文字 \"2*3\"，直接打印只会显示 2*3，不会算。",
          "外面套一层 eval，Python 就把这段文字当算式算一遍，得到数字 6，存进 a。",
          "之后 a 已经是数字，可以正常做乘法，a * 2 得到 12。",
        ],
        output: "6\n12",
      },
      {
        title: "赋值与比较不是一回事",
        code: "age = 18\nprint(age == 18)\nprint(age == 20)",
        symbols: [
          { token: "=（一个等号）", note: "赋值：把右边的值交给左边的名字。age = 18 是「把 18 放进 age」。" },
          { token: "==（两个等号）", note: "比较：问「左右两边相等吗」，答案是 True 或 False。age == 18 是「age 是不是等于 18」。" },
        ],
        explanation: [
          "第一行把 18 交给名字 age，这是赋值。",
          "后面两行用 == 判断相等，结果分别是 True 和 False。",
        ],
        output: "True\nFalse",
      },
      {
        title: "控制换行与分隔符",
        code: 'print("A", end="")\nprint("B")\nprint("C", "D", sep="-")',
        explanation: [
          "end=\"\" 去掉第一次输出的换行，所以 A 和 B 连在同一行。",
          "sep=\"-\" 把多个内容之间的默认空格换成短横线。",
        ],
        output: "AB\nC-D",
      },
    ],
    topics: [
      "注释、标识符与关键字",
      "源文件与首次运行",
      "输入与打印",
      "输入、表达式求值与报错",
      "输出格式和占位符",
    ],
    programNumbers: ["474"],
  },
  {
    id: "types",
    title: "类型与表达式",
    summary: "理解常见数据类型、运算符和表达式结果。",
    objective: "能判断运算顺序与结果类型，并处理数字表示和转换。",
    intro: [
      "你已经能让程序读输入、算结果了。这一章回答一个更基础的问题：程序里的「值」有不同种类——整数、小数、文字，它们的运算规则不一样。比如 10 / 3 到底是 3 还是 3.33？2 + 3 * 4 先算哪个？",
      "这些规则就是「数据类型」和「运算符优先级」。搞懂它们，你才能预测任何一行算式的结果，而不是靠猜。",
      "先记住最实用的三件事：/ 会得到小数、// 只取整数部分、乘除先于加减。剩下的遇到再查即可。",
    ],
    rules: [
      "数字常见有三种：int 是整数（如 3、-2）；float 是带小数的数（如 3.14）；complex 是复数（如 2+3j，由实部 2 和虚部 3 组成，j 是 Python 写虚数部分的符号）。type(3) 可以查看一个值的类型。",
      "最常用的四个算术符号：/ 是普通除法（10 / 3 得到约 3.33）；// 是整除（只取商的整数部分）；% 求余（10 % 3 得到 1）；** 表示乘方（2 ** 3 得到 8）。",
      "先算括号里的内容；没有括号时，乘除通常先于加减，所以 2 + 3 * 4 等于 14，而不是 20。",
      "二进制、八进制、十六进制是同一个数的不同写法；bin(10)、oct(10)、hex(10) 分别得到这三种写法。复数的 .real 和 .imag 分别读取实部和虚部，例如 (2+3j).real 是 2.0，.imag 是 3.0。",
      "反过来把某种进制的文字转成整数，用 int(文字, 进制)，例如 int(\"1010\", 2) 得到 10，int(\"ff\", 16) 得到 255。代码里直接写 0b1010、0o17、0xff 也表示同一个数。",
      "位运算是把整数当成一排二进制位来操作：& 两位都是 1 才得 1，| 有一位是 1 就得 1，^ 两位不同得 1，~ 逐位取反（结果等于 -x-1），<< 左移相当于乘 2，>> 右移相当于整除 2。它和 and / or 不同，and / or 判断的是真假。",
      "几个常用内置函数：abs() 取绝对值，pow(a, b) 求 a 的 b 次方，divmod(a, b) 一次返回商和余数组成的元组，例如 divmod(17, 5) 得到 (3, 2)。",
      "除法前确认分母不是 0。round(x, n) 把数值四舍五入到 n 位；如果题目要求输出固定 n 位小数（例如 2.00），要用格式化，而不是只靠 round()。",
      "计算应用题时先把公式拆成小步骤。向上取整是把数值进到更大的整数（ceil(2.1) 得到 3），可从 Python 自带的 math 工具箱导入 ceil。",
    ],
    example: {
      code: "a, b = 10, 3\nprint(a / b)\nprint(a // b, a % b)\nprint(2 + 3 * 4)",
      explanation: [
        "第一行同时给 a 和 b 赋值，分别是 10 和 3。",
        "/ 得到带小数的普通除法结果；// 得到商的整数部分，% 得到余数。",
        "乘法优先于加法，所以最后一行先算 3 * 4，再加 2。",
      ],
      output: "3.3333333333333335\n3 1\n14",
    },
    additionalExamples: [
      {
        title: "整数、小数和复数分别是什么",
        code: "whole = 3  # int：整数\ndecimal = 3.14  # float：带小数的数\ncomplex_number = 2 + 3j  # complex：复数\nprint(whole, decimal, complex_number)",
        explanation: [
          "whole 保存 3，它是没有小数部分的整数（int）。",
          "decimal 保存 3.14，它是带小数的数（float）。",
          "complex_number 保存 2 + 3j，它是复数（complex）：实部是 2，虚部是 3。初学阶段先认得这种写法即可。",
        ],
        output: "3 3.14 (2+3j)",
      },
      {
        title: "复数属性与进制表示",
        code: "z = 2 + 3j\nprint(z.real, z.imag)\nprint(hex(255))",
        output: "2.0 3.0\n0xff",
      },
      {
        title: "舍入与固定小数位",
        code: 'value = round(2.0, 2)\nprint(value)\nprint(f"{value:.2f}")',
        output: "2.0\n2.00",
      },
      {
        title: "按复利公式计算利息",
        code: 'principal, years, rate = 1000, 2, 0.05\ninterest = principal * (1 + rate) ** years - principal\nprint(f"{interest:.2f}")',
        output: "102.50",
      },
      {
        title: "向上取整",
        code: "from math import ceil\nprint(ceil(2.1))",
        output: "3",
      },
      {
        title: "进制文字与整数互转",
        code: 'print(int("1010", 2), int("ff", 16), int("17", 8))\nprint(bin(10), oct(10), hex(10))',
        explanation: [
          "int(文字, 进制) 按指定进制读入文字，得到十进制整数。",
          "bin / oct / hex 反过来把整数写成三种进制的文字，前缀 0b、0o、0x 表示进制。",
        ],
        output: "10 255 15\n0b1010 0o12 0xa",
      },
      {
        title: "位运算",
        code: "a, b = 0b1100, 0b1010\nprint(a & b, a | b, a ^ b)\nprint(a << 1, a >> 2, ~a)",
        explanation: [
          "a 是 12（二进制 1100），b 是 10（二进制 1010）。",
          "& 取都为 1 的位得 1000 即 8；| 得 1110 即 14；^ 得 0110 即 6。",
          "左移 1 位相当于乘 2 得 24；右移 2 位相当于整除 4 得 3；~12 等于 -13。",
        ],
        output: "8 14 6\n24 3 -13",
      },
      {
        title: "绝对值、乘方与商余",
        code: "print(divmod(17, 5), pow(2, 5), abs(-3))",
        explanation: [
          "divmod 一次给出商 3 和余数 2，等价于 17 // 5 和 17 % 5。",
          "pow(2, 5) 与 2 ** 5 相同；abs(-3) 去掉负号。",
        ],
        output: "(3, 2) 32 3",
      },
    ],
    topics: [
      "除法、余数与优先级",
      "复数的实部、虚部",
      "基本类型与类型判断",
      "进制表示与转换",
    ],
    programNumbers: ["478", "487", "488", "489", "888", "891", "892", "895"],
  },
  {
    id: "conditions",
    title: "条件与逻辑",
    summary: "用比较表达式和分支处理不同情况。",
    objective: "能写出覆盖边界值的 if / elif / else 判断。",
    intro: [
      "程序不会永远直线走到底——它需要「看情况」做不同的事。分数及格就打印恭喜，不及格就打印加油；年龄够 18 才允许注册。这种「如果……就……」就是条件判断。",
      "这一章的核心就三个词：if（如果）、elif（否则如果）、else（否则）。加上比较（>、>=、==）和逻辑（and、or、not），你就能让程序做出决策。",
      "最容易出错的是边界：分数 60 到底算不算及格？写 0 <= score <= 100 时 100 算不算在内？这一章的示例会专门练这些边界。",
    ],
    rules: [
      "if、elif、else 是分支判断：像岔路口一样从上往下检查条件，执行第一个符合的分支。",
      "比较运算会得到 True（成立）或 False（不成立）；可以连写范围，例如 0 <= score <= 100 表示 score 在 0 到 100 之间。",
      "and 表示两个条件都成立，or 表示至少一个成立，not 表示相反。短路就是结果已经确定后不再检查后面的条件：False and ... 不必继续算右边。",
      "条件位置不一定要写比较式，任何值都能当条件。0、0.0、空字符串 \"\"、空列表 []、空字典 {}、空元组 ()、None 都算假，其余算真；注意非空字符串 \"0\" 是真，因为它有内容。",
      "== 比较两个值是否相等，is 比较是不是同一个对象。两份内容相同的列表用 == 成立、用 is 不成立。判断是否为空值要写 x is None，不要写 x == None。",
      "二分支还有一种紧凑写法：值A if 条件 else 值B，整个式子会算出一个值，可以直接赋给变量。它用 else，不是 elif；elif 只用于语句形式的多分支。",
      "范围判断要明确上下界，例如是否包含 0 或 100；必要时先拦住超出范围的输入，再处理正常情况。",
      "闰年：能被 400 整除，或能被 4 整除且不能被 100 整除；不能只判断能否被 4 整除。",
      "三角形先检查三边为正且两短边之和大于最长边，再分类；等边判断应放在等腰之前。",
      "先验证数据和输入范围，再执行依赖这些条件的公式；小数格式化应留到最终输出。",
    ],
    example: {
      code: 'score = 85\nif not 0 <= score <= 100:\n    print("无效")\nelif score >= 60:\n    print("及格")\nelse:\n    print("不及格")',
      explanation: [
        "先检查分数是否落在 0 到 100 之间；85 在范围内，因此不会输出“无效”。",
        "程序继续判断 score >= 60，条件成立后输出“及格”，后面的 else 不再执行。",
      ],
      output: "及格",
    },
    additionalExamples: [
      {
        title: "组合条件",
        code: "age = 20\nprint(age >= 18 and age < 60)",
        output: "True",
      },
      {
        title: "闰年边界",
        code: "for year in (1900, 2000, 2028):\n    leap = year % 400 == 0 or (year % 4 == 0 and year % 100 != 0)\n    print(year, leap)",
        output: "1900 False\n2000 True\n2028 True",
      },
      {
        title: "哪些值算假",
        code: 'for value in (0, "", [], {}, None, 1, "0"):\n    print(repr(value), bool(value))',
        explanation: [
          "bool() 把任意值换成 True 或 False，用来看它在条件里算真还是算假。",
          "零、空容器和 None 都算假。",
          "字符串 \"0\" 里有字符，所以算真；repr() 只是把内容原样显示出来便于区分。",
        ],
        output: "0 False\n'' False\n[] False\n{} False\nNone False\n1 True\n'0' True",
      },
      {
        title: "is 与 == 的区别",
        code: "a = [1, 2]\nb = [1, 2]\nprint(a == b, a is b)\nc = a\nprint(a is c)",
        explanation: [
          "a 和 b 内容相同但是两份独立的列表，所以 == 成立、is 不成立。",
          "c = a 让 c 指向同一份列表，因此 a is c 成立。",
        ],
        output: "True False\nTrue",
      },
      {
        title: "紧凑的二分支写法",
        code: 'score = 72\nlabel = "及格" if score >= 60 else "不及格"\nprint(label)',
        explanation: [
          "条件成立时整个式子取 if 左边的值，否则取 else 右边的值。",
          "结果可以直接赋给变量，不必写成四行的 if / else 语句。",
        ],
        output: "及格",
      },
    ],
    topics: [
      "分支和区间边界",
      "真假、比较与短路",
    ],
    programNumbers: ["501", "899", "900", "901", "902", "922"],
  },
  {
    id: "loops",
    title: "循环与遍历",
    summary: "用 for、while 和循环控制完成重复计算。",
    objective: "能控制循环次数、更新状态，并读懂嵌套循环。",
    intro: [
      "如果要打印 100 次「你好」，你会写 100 行 print 吗？当然不会——循环就是让一段代码「重复执行」的写法，一次写好，跑 100 遍。",
      "Python 有两种循环：for 适合「已经知道要重复几次」或「逐个处理一组东西」，while 适合「只要条件还成立就一直做」。",
      "这一章会反复用到三个动作：range（生成要重复的范围）、break（提前停下）、continue（跳过这一轮）。掌握它们，你就能写累加求和、判断素数、画图形这些经典题。",
    ],
    rules: [
      "for 循环可逐个处理一组值；range(start, stop) 产生从 start 开始、到 stop 前一位为止的整数，例如 range(1, 4) 是 1、2、3。只写 range(n) 时从 0 开始。",
      "range 还能接第三个参数当步长：range(1, 10, 3) 得到 1、4、7；步长为负就倒着走，range(5, 0, -1) 得到 5、4、3、2、1。stop 始终不包含在结果里。",
      "enumerate(序列) 在遍历的同时给出下标，写 for i, value in enumerate(names) 就能同时拿到位置和值，start=1 可以让编号从 1 开始。zip(甲, 乙) 把两个序列按位置配成一对，长度不同时以较短的为准。",
      "while 表示“只要条件成立就重复”。每轮要改变相关变量；否则条件一直成立，程序可能永远停不下来。",
      "break 立刻结束整个循环；continue 只跳过这一轮，接着进行下一轮。循环后的 else 只在循环没有被 break 提前结束时执行。",
      "双层循环就是循环里面再套一个循环；通常每处理一个外层值，内层都会从头运行一遍。",
      "a, b = b, a 可以一次交换两个值。random 是生成随机数的工具；seed() 固定随机序列以便重复得到同一结果，randrange() 不会取到右边界。",
      "累计和或乘积要在循环外初始化；循环范围是否包含终点，要看 range 的 stop 参数和题意。",
      "素数是大于 1 且只能被 1 和自身整除的整数。欧几里得算法用不断取余数的方法求最大公约数，每轮更新 a, b = b, a % b。",
      "取十进制数字可用 % 10 取末位、// 10 去掉末位；重复处理时要明确输出顺序。",
      "图形题先列出每行的空格数和字符数，再用循环控制对齐；衰减级数要确认小于阈值的项是否计入。",
      "蒙特卡罗估算是重复随机抽样，再用“符合条件的次数占总次数的比例”近似答案；固定随机种子便于重现同一组抽样。",
      "读到结束标记时先判断是否结束，再转换和累计数据；每轮都要更新计数或输入状态。",
    ],
    example: {
      code: "total = 0\nfor number in range(1, 4):\n    total += number\nprint(total)",
      explanation: [
        "range(1, 4) 依次产生 1、2、3，不包含结束值 4。",
        "每轮把当前 number 加到 total，三轮后 total 为 6。",
      ],
      output: "6",
    },
    additionalExamples: [
      {
        title: "跳过本轮并同时更新变量",
        code: "a, b = 1, 2\na, b = b, a\ntotal = 0\nfor number in range(1, 6):\n    if number == 3:\n        continue\n    total += number\nprint(a, b, total)",
        output: "2 1 12",
      },
      {
        title: "随机整数的边界",
        code: "import random\nrandom.seed(7)\nprint(random.randrange(1, 7))\nprint(random.randint(1, 7))",
        explanation: [
          "random.seed(7) 固定随机种子，每次运行结果都一样，方便对照。",
          "randrange(1, 7) 取 1 到 6，不含结束值 7，规则和 range 一致。",
          "randint(1, 7) 取 1 到 7，两端都包含——这是最容易记混的地方。",
        ],
        output: "3\n2",
      },
      {
        title: "素数判断与最大公约数",
        code: "n = 13\nis_prime = n > 1\nfor divisor in range(2, int(n ** 0.5) + 1):\n    if n % divisor == 0:\n        is_prime = False\n        break\n\na, b = 20, 12\nwhile b:\n    a, b = b, a % b\nprint(is_prime, a)",
        output: "True 4",
      },
      {
        title: "循环转换进制",
        code: 'n, base = 13, 2\nresult = ""\nwhile n:\n    result = str(n % base) + result\n    n //= base\nprint(result or "0")',
        output: "1101",
      },
      {
        title: "双层循环生成矩阵",
        code: 'for row in range(1, 3):\n    line = []\n    for col in range(1, 4):\n        line.append(str(row * col))\n    print(" ".join(line))',
        output: "1 2 3\n2 4 6",
      },
      {
        title: "步长、enumerate 与 zip",
        code: 'print(list(range(1, 10, 3)))\nnames = ["甲", "乙"]\nscores = [90, 82]\nfor i, name in enumerate(names, start=1):\n    print(i, name)\nfor name, score in zip(names, scores):\n    print(name, score)',
        explanation: [
          "range(1, 10, 3) 从 1 开始每次加 3，到 10 之前停下，得到 1、4、7。",
          "enumerate 配 start=1，编号从 1 而不是 0 开始。",
          "zip 把姓名和分数按位置配对，一次取出两个值。",
        ],
        output: "[1, 4, 7]\n1 甲\n2 乙\n甲 90\n乙 82",
      },
    ],
    topics: [
      "遍历、范围和计数",
      "跳过、退出和循环 else",
      "条件循环、更新与停止",
      "双层循环、行和列",
      "随机数范围与种子",
      "同时更新两个变量",
    ],
    programNumbers: ["938", "940", "911", "913", "914", "915", "916", "918", "925", "904", "905", "908", "909", "910", "927", "894"],
  },
  {
    id: "sequences",
    title: "字符串与序列",
    summary: "使用索引、切片和常见方法处理字符串与列表。",
    objective: "能访问、修改和遍历序列，并区分可变与不可变对象。",
    intro: [
      "到现在为止，你处理的都是单个的数字和文字。但真实数据往往是一串：一行文字、一列成绩、一批名字。Python 用「序列」来装这些东西，最常用的两种是字符串（一串字符）和列表（一串任意值）。",
      "这一章的核心是「怎么从一串东西里取出我想要的那个」：用下标（位置编号）取单个、用切片取一段、用各种方法去改它。",
      "记住两个起点：下标从 0 开始数，切片取「左闭右开」——这俩是初学者最容易栽跟头的地方。",
    ],
    rules: [
      "序列是按顺序排好的一串内容，例如字符串里的字符、列表里的数字。索引是位置编号，从 0 开始；切片用 start:stop 取一段，stop 位置不包含在结果里。",
      "切片还能写第三个参数当步长：text[1:5:2] 每隔一个取一个，text[::2] 从头到尾隔一个取一个。负索引从末尾数起，-1 是最后一个；text[::-1] 步长为负，得到整个倒序的副本。",
      "省略 start 表示从头开始，省略 stop 表示到末尾结束，所以 text[:3] 是前三个、text[3:] 是从第 4 个到最后。切片越界不会报错，只会取到能取的部分；单个索引越界会报 IndexError。",
      "字符串是一串文字，创建后不能直接改其中某个字符；split() 按分隔符拆开，join() 把多段文字连起来，replace() 替换文字。这些方法都返回新字符串，原字符串不变。",
      "字符串还有一批常用方法：strip() 去掉两端空白（lstrip / rstrip 只去一端），lower / upper / swapcase 换大小写，find() 查子串位置（找不到返回 -1，而 index() 找不到会报错），count() 数出现次数，startswith / endswith 判断开头结尾，zfill() 左侧补零，center / ljust / rjust 按指定宽度补齐。",
      "列表是可以修改的一串值。b = a 会让 a 和 b 指向同一份列表；b = a.copy() 会复制外层列表。浅拷贝指只复制这一层，若里面还有列表等内容，内层仍可能共用；要连内层一起独立复制，用 copy 模块的 deepcopy()。",
      "列表常用方法：append 末尾加一个，extend 把另一个序列的元素逐个加进来，insert 按位置插入，remove 按值删除第一个匹配项，pop 按下标取出并删除（不给下标就取最后一个），reverse 原地倒序，clear 清空，index 查位置，count 数出现次数。",
      "列表推导式是把循环写成一行的造表方式：[n * n for n in range(1, 6)] 得到平方表，后面还能加 if 筛选，例如 [n for n in range(10) if n % 2 == 0]。它和 for 循环等价，只是更紧凑。",
      "sorted(values) 排序后返回一份新列表；values.sort() 则直接改变原列表。二维列表就是列表里面再放列表，例如 [[1, 2], [3, 4]]。",
      "元组像列表一样按顺序放多个值，但建立后不能修改；打包是把多个值放进一个元组，解包是把元组里的值分别放进变量。只放一个元素时必须写成 (1,)，那个逗号不能省，否则 (1) 只是加了括号的整数 1。ord() 和 chr() 可互换字符与 Unicode 编号（字符在计算机里的数字编码）。",
      "insert(index, value) 在指定位置插入，append(value) 加到末尾；del 和切片可删除连续元素。",
      "列表可用 + 拼接、* 重复。给列表去重可以用 set()：它不保留重复项，配合 sorted() 可得到去重后有序的新列表。集合的完整用法（建立、四种运算、增删）见第 8 章「字典与集合」。",
      "字符串 replace() 返回新字符串；split() 拆分文本时留意前导零和分隔符。",
      "统计题先收集数据再排序。均值是总和除以数量；中位数是排序后中间的数；方差描述数据离平均值有多分散。空数据时要按题目要求处理，不能直接除以 0。",
    ],
    example: {
      code: 'word = "Python"\nvalues = [3, 1, 2]\nprint(word[0], word[1:4])\nprint(sorted(values), values)\nvalues.append(4)\nprint(values)',
      explanation: [
        "索引从 0 开始，所以 word[0] 是 P；切片 word[1:4] 取索引 1、2、3。",
        "sorted(values) 返回排序后的新列表，原来的 values 仍是 [3, 1, 2]。",
        "append(4) 会修改原列表，因此最后一次打印包含新加入的 4。",
      ],
      output: "P yth\n[1, 2, 3] [3, 1, 2]\n[3, 1, 2, 4]",
    },
    additionalExamples: [
      {
        title: "切片、字符串方法和列表拷贝",
        code: 'text = "Python"\nprint(text[1:4], text.lower())\nitems = [1, 2]\ncopy = items.copy()\nitems.append(3)\nprint(items, copy)',
        output: "yth python\n[1, 2, 3] [1, 2]",
      },
      {
        title: "元组解包与二维列表",
        code: 'name, score = ("Ada", 95)\nmatrix = [[1, 2], [3, 4]]\nprint(name, score, matrix[1][0])',
        output: "Ada 95 3",
      },
      {
        title: "列表插入、删除和去重排序",
        code: "items = [3, 1, 3, 2]\nitems.insert(1, 9)\ndel items[3]\nprint(sorted(set(items)))",
        output: "[1, 2, 3, 9]",
      },
      {
        title: "字符串替换与保留小数文本",
        code: 'text = "a.04"\nfixed = text.replace("a", "A")\nwhole, fraction = fixed.split(".")\nprint(whole, fraction)',
        output: "A 04",
      },
      {
        title: "切片步长与负索引",
        code: 'text = "Python"\nprint(text[-1], text[::-1], text[1:5:2])\nprint(text[::2])',
        explanation: [
          "-1 取最后一个字符 n。",
          "步长 -1 表示倒着走完整串，得到 nohtyP。",
          "text[1:5:2] 在索引 1 到 4 之间每隔一个取，拿到索引 1 和 3，即 yh；text[::2] 从头隔一个取，得到 Pto。",
        ],
        output: "n nohtyP yh\nPto",
      },
      {
        title: "列表的增删与倒序",
        code: "items = [3, 1, 2]\nitems.extend([4, 5])\nitems.remove(1)\nlast = items.pop()\nitems.reverse()\nprint(items, last, items.count(3), items.index(2))",
        explanation: [
          "extend 把 4、5 逐个加到末尾；remove(1) 按值删掉第一个 1。",
          "pop() 不给下标就取出并删除最后一个元素，所以 last 是 5。",
          "reverse 原地倒序；count 数出 3 出现 1 次，index 找到 2 的下标是 1。",
        ],
        output: "[4, 2, 3] 5 1 1",
      },
      {
        title: "字符串常用方法",
        code: 'text = "  Hello Python  "\nprint(text.strip(), text.strip().lower())\nprint("python".startswith("py"), "python".endswith("on"))\nprint("banana".count("a"), "banana".find("na"))\nprint("7".zfill(3), "ab".center(6, "*"))',
        explanation: [
          "strip 去掉两端空格，lower 换成小写，原字符串始终没被改动。",
          "startswith / endswith 返回真假；count 数出 a 出现 3 次，find 给出 na 首次出现的位置 2。",
          "zfill(3) 左侧补零到 3 位；center(6, \"*\") 用星号把内容居中补到宽度 6。",
        ],
        output: "Hello Python hello python\nTrue True\n3 2\n007 **ab**",
      },
      {
        title: "列表推导式",
        code: "squares = [n * n for n in range(1, 6)]\nevens = [n for n in range(10) if n % 2 == 0]\nprint(squares)\nprint(evens)",
        explanation: [
          "第一个式子对 1 到 5 每个数求平方，等价于用 for 循环 append。",
          "第二个式子加了 if 筛选，只留下偶数。",
        ],
        output: "[1, 4, 9, 16, 25]\n[0, 2, 4, 6, 8]",
      },
      {
        title: "浅拷贝与深拷贝",
        code: "import copy\ngrid = [[1, 2], [3, 4]]\nshallow = grid.copy()\ndeep = copy.deepcopy(grid)\ngrid[0][0] = 9\nprint(shallow[0][0], deep[0][0])",
        explanation: [
          "copy() 只复制外层，内层两个小列表仍与原来共用，所以改 grid 会影响 shallow。",
          "deepcopy() 连内层一起复制，因此 deep 不受影响。",
        ],
        output: "9 1",
      },
      {
        title: "单元素元组的逗号",
        code: "one = (1,)\nnot_tuple = (1)\nprint(type(one).__name__, type(not_tuple).__name__)",
        explanation: [
          "带逗号的 (1,) 才是元组。",
          "(1) 里的括号只起分组作用，结果仍是整数。",
        ],
        output: "tuple int",
      },
    ],
    topics: [
      "字符编码与循环移位",
      "字符串、索引与切片",
      "拆分、连接、替换和大小写",
      "元组与解包",
      "二维列表和数据维度",
      "同一列表、复制与排序",
      "列表的修改与遍历",
    ],
    programNumbers: ["943", "944", "945", "946", "947", "949", "955", "896", "897", "898"],
  },
  {
    id: "dictionaries",
    title: "字典与集合",
    summary: "用键值对查找统计，用集合去重和做集合运算。",
    objective: "能用字典完成计数分组，用集合去重、求交并差。",
    intro: [
      "列表靠「第几个」来定位（下标），但很多时候你更想靠「名字」来定位——比如按姓名查成绩，而不是按第 3 个人查。字典就是干这个的：像电话簿，用「名字（键）」直接找到「号码（值）」。",
      "集合是另一件工具，它只关心「有没有」不关心「有几个、排在第几」。最常用的两个用途：给一堆数据去重，以及求两批数据的交集、并集、差集。",
      "这两样长得都带花括号，最容易混的是：单独一对花括号 {} 是空字典，空集合必须写 set()。这一章把字典和集合放一起讲，正好把花括号的坑一次讲清。",
      "字典记三件套：d[键] 取值、get(键, 备用值) 安全取值、items() 遍历所有键值对。集合记三件套：set() 去重、in 判断在不在、sorted(set()) 去重再排序。",
    ],
    rules: [
      "字典像电话簿：用 key（键）查找对应的 value（值），例如 \"Amy\": 90 表示用名字 Amy 找到分数 90。",
      "get(key, default) 按键查值；如果没有这个键，就返回 default 给出的备用值，例如 scores.get(\"Amy\", 0)。",
      "items() 让程序一次拿到每一组键和值。给已存在的键再次赋值会更新旧值，而不是增加一条重复记录。",
      "计数时先取旧次数；第一次出现时从 0 开始，然后加 1。keys() 查看所有键，values() 查看所有值，items() 同时查看两者。",
      "用 in 检查字典里有没有某个键。字典写入相同键多次时只保留最后一个值。",
      "d.keys() 和 d.values() 提供字典中的键和值；list(d.keys()) 可把键变成列表，sum(d.values()) 可把数值加总。分组时可把类别作为新字典的键。",
      "字典的键必须是不可变对象，字符串、数字、元组可以当键，列表和字典不行，否则报 TypeError。值没有限制。",
      "删除与合并：pop(键) 取出并删除该键的值，键不存在时可给第二个参数当备用值；popitem() 删除最后插入的一组；update(另一个字典) 批量合并，同名的键会被覆盖；clear() 清空。setdefault(键, 备用值) 在键不存在时先写入备用值再返回它，常用来初始化计数或分组。",
      "字典按插入顺序保存内容，遍历时先插入的先出现。直接用 d[键] 取不存在的键会报 KeyError，所以查不确定的键要用 get 或先用 in 判断。",
      "多行查询题要按规定顺序读取键和值；命中后可 break，缺失键时先判断再取值。",
      "集合（set）是「只关心有没有、不关心有几个也不关心顺序」的一堆值。用 set(序列) 或直接写 {1, 2, 3} 建立；set 会自动去掉重复项，所以 set(\"23484\") 只剩 2、3、4、8 各一次。",
      "空集合只能写 set()。单独一对花括号 {} 是空字典，不是空集合——type({}) 的结果是 dict。想判断类型用 type(值).__name__。",
      "集合里的元素必须是不可变对象（字符串、数字、元组可以），列表和字典不行。{[1, 2]} 会报 TypeError；同理 {[]} 也建不出空字典。",
      "集合无序，不能按下标访问，s[0] 会报 TypeError。遍历集合时出现的顺序没有保证，不要依赖它；需要稳定顺序就套一层 sorted()。",
      "sorted(set(数据)) 是去重加排序的固定搭配：set 先把重复项去掉，sorted 再把集合变成有序列表。考试里「去重再排序」几乎都是这一句。",
      "集合支持四种运算：| 并集（两边的元素都要）、& 交集（两边都有的）、- 差集（左边有而右边没有的）、^ 对称差（只在一边出现的）。",
      "增删元素：add(值) 加一个，update(序列) 批量加，discard(值) 删除且值不存在时不报错，remove(值) 删除但值不存在会报 KeyError，clear() 清空。用 in 可以判断某个值在不在集合里，len() 数出元素个数。",
      "集合也能用推导式，例如 {n * n for n in range(1, 5)} 得到 {1, 4, 9, 16}。frozenset(序列) 建立的是不可变集合，建好后不能增删元素。",
      "集合之间还可以判断包含关系：issubset 表示「我是不是全在你里面」，issuperset 表示「你是不是全在我里面」，isdisjoint 表示「我们俩有没有交集」。",
    ],
    example: {
      code: 'counts = {}\nfor letter in "aba":\n    counts[letter] = counts.get(letter, 0) + 1\nprint(counts["a"], counts["b"])',
      explanation: [
        "循环依次读取 a、b、a；第一次遇到某个字母时，get() 用 0 作为初始计数。",
        "每次出现都把该字母的计数加 1，因此 a 出现两次、b 出现一次。",
      ],
      output: "2 1",
    },
    additionalExamples: [
      {
        title: "查值与遍历键值对",
        code: 'scores = {"Amy": 90, "Bo": 82}\nprint(scores.get("Amy", 0), len(scores))\nfor name, score in scores.items():\n    print(name, score)',
        output: "90 2\nAmy 90\nBo 82",
      },
      {
        title: "按类别统计",
        code: 'items = {"A": "red", "B": "blue", "C": "red"}\ncounts = {}\nfor category in items.values():\n    counts[category] = counts.get(category, 0) + 1\nprint(counts["red"], counts["blue"])',
        output: "2 1",
      },
      {
        title: "合并、补默认值与删除",
        code: 'scores = {"Amy": 90}\nscores.update({"Bo": 82})\nscores.setdefault("Cy", 0)\nremoved = scores.pop("Amy")\nprint(scores, removed)\nprint(sorted(scores.keys()), list(scores.values()))',
        explanation: [
          "update 把 Bo 合并进来；setdefault 发现没有 Cy，就写入 0。",
          "pop(\"Amy\") 取出 90 并把这一组删掉，所以剩下的字典只有 Bo 和 Cy。",
          "字典按插入顺序排列，这里用 sorted 让键的输出顺序稳定。",
        ],
        output: "{'Bo': 82, 'Cy': 0} 90\n['Bo', 'Cy'] [82, 0]",
      },
      {
        title: "去重再排序：set 加 sorted",
        code: 'data = [3, 1, 3, 2, 1]\nprint(sorted(set(data)))\nprint(len(set(data)), 3 in set(data))',
        symbols: [
          { token: "set(data)", note: "把列表交给 set，重复的 3 和 1 各只留一份，得到集合 {1, 2, 3}。这一步只去重，不管顺序。" },
          { token: "sorted(...)", note: "集合本身无序，所以套一层 sorted 变成有序列表，输出才是稳定的 [1, 2, 3]。「去重再排序」题基本就是这一句。" },
          { token: "len(set(data))", note: "数集合里有几个不同值，得到 3（不是原列表的 5）。" },
          { token: "3 in set(data)", note: "in 判断某个值在不在集合里，在就得到 True。" },
        ],
        explanation: [
          "set 先去掉重复项，sorted 再把集合转成有序列表。",
          "原列表有 5 个元素，但去重后只有 3 个不同值。",
        ],
        output: "[1, 2, 3]\n3 True",
      },
      {
        title: "集合的四种运算",
        code: 'a = {1, 2, 3}\nb = {3, 4}\nprint(sorted(a | b), sorted(a & b))\nprint(sorted(a - b), sorted(a ^ b))',
        symbols: [
          { token: "a | b", note: "并集：两边的元素都要。{1,2,3} 和 {3,4} 合起来是 {1,2,3,4}。" },
          { token: "a & b", note: "交集：两边都有的。只有 3 两边都有，所以是 {3}。" },
          { token: "a - b", note: "差集：左边有而右边没有的。a 里有 1、2、3，b 里有 3，扣掉共有的 3 剩 {1,2}。" },
          { token: "a ^ b", note: "对称差：只在一边出现的。两边都有的 3 被排除，剩 {1,2,4}。" },
          { token: "外层 sorted", note: "集合无序，输出前套 sorted 才能保证每次看到的结果一样。" },
        ],
        explanation: [
          "四个符号分别对应并集、交集、差集、对称差。",
          "差集不满足交换律：a - b 和 b - a 的结果不同。",
        ],
        output: "[1, 2, 3, 4] [3]\n[1, 2] [1, 2, 4]",
      },
      {
        title: "空集合的坑：{} 是字典",
        code: 'print(type({}).__name__, type(set()).__name__)\nprint(sorted(set("23484")))',
        symbols: [
          { token: "{}", note: "单独一对花括号是「空字典」，不是空集合——这是最常考的一个坑。" },
          { token: "set()", note: "空集合只能这样写。set() 里的括号是英文的，别写成中文的（）。" },
          { token: 'set("23484")', note: "把字符串交给 set，会拆成字符并去重，只剩 2、3、4、8 各一次。" },
          { token: "type(值).__name__", note: "想知道一个值到底是什么类型，用 type() 看；.__name__ 把结果变成好读的文字（dict / set）。" },
        ],
        explanation: [
          "空花括号被 Python 规定为字典，想建空集合必须写 set()。",
          "set 对字符串去重时按字符处理，所以 \"23484\" 只剩 2、3、4、8。",
        ],
        output: "dict set\n['2', '3', '4', '8']",
      },
      {
        title: "集合的增删与不可变元素",
        code: 's = {1, 2}\ns.add(3)\ns.update([4, 5])\ns.discard(9)\nprint(sorted(s), len(s))',
        symbols: [
          { token: "add(3)", note: "往集合里加一个元素。集合本身无序，加进去后不保证排在哪个位置。" },
          { token: "update([4, 5])", note: "批量加：把列表里的 4、5 逐个加进集合。注意加进去的是元素，不是把整个列表当成一个元素。" },
          { token: "discard(9)", note: "删除 9，但集合里本来没有 9——discard 不会报错。如果换成 remove(9) 就会报 KeyError。" },
          { token: "元素必须不可变", note: "集合里的元素只能是字符串、数字、元组这类不可变对象。{[1, 2]} 会报 TypeError，因为列表可变。" },
        ],
        explanation: [
          "add 加一个、update 批量加，discard 删除不存在的值也不报错。",
          "集合元素必须不可变，列表和字典不能当集合元素。",
          "最后剩 1、2、3、4、5 共 5 个元素；discard(9) 因为集合里没有 9，什么也没删。",
        ],
        output: "[1, 2, 3, 4, 5] 5",
      },
    ],
    topics: [
      "字典查值、遍历、计数与清空",
    ],
    programNumbers: ["948", "950", "951", "952", "953", "954", "956"],
  },
  {
    id: "functions",
    title: "函数与递归",
    summary: "用参数和返回值组织程序，并理解递归停止条件。",
    objective: "能定义函数、传递参数、区分 print 与 return，并读懂基础递归。",
    intro: [
      "你已经写过不少代码了，但都堆在一起、从头执行到尾。一旦某个计算要反复用（比如求阶乘、算面积），每用一次就重写一遍太蠢了。函数就是「把一段能重复用的代码打包，起个名字，要用就喊一声」。",
      "这一章要分清两个最容易被混的词：print 是「显示给人看」，return 是「把结果交回去接着用」。",
      "递归听起来唬人，其实就是「函数自己喊自己」，关键是必须有个「喊到什么时候停」的条件，否则会无限循环。",
    ],
    rules: [
      "函数是给一段可重复使用的代码起名字。用 def 定义，用函数名加括号来调用。参数是传给函数的输入；按顺序传入叫位置参数，写出参数名再传值叫关键字参数。",
      "print() 把内容显示给人看；return 把结果交回给调用函数的地方，之后还能继续计算。",
      "在函数里新建的普通变量通常只在函数内部使用，叫局部变量。列表等可修改对象若被传进函数，函数改它的内容时外面也会看到变化。",
      "在函数里给一个名字赋值，默认建立的是局部变量，即使外面有同名变量也不会改到它。要真的修改外层的值，需要在函数里写 global 名字 声明；如果是修改外层函数（不是最外层）的变量，用 nonlocal。改列表内容不需要声明，重新给列表名赋值才需要。",
      "递归是函数再次调用自己。必须有一个不用再调用自己的停止情况（基本情况），并让每次调用离停止情况更近，否则会一直调用下去。",
      "汉诺塔把 n 个盘的任务拆成三步：先移开 n-1 个盘，移动最大盘，再把 n-1 个盘移到目标柱。",
      "函数尽量只负责一件清楚的事：参数提供输入，return 交回结果。这样更容易理解、测试和重复使用。",
      "lambda 是写短小函数的简写形式；排序时 key 可以指定“按什么内容比较”，例如按分数排序。",
      "map(函数, 序列) 把函数逐个作用到元素上，filter(函数, 序列) 只留下函数返回真的元素。两者都返回惰性对象，要看内容需套一层 list()。它们常与 lambda 搭配，也可以用列表推导式替代。",
      "默认参数是在调用时没提供该输入就使用的备用值；*args 可接收任意数量的位置参数，并把它们收集成一个元组；**kwargs 接收任意数量的关键字参数，收集成一个字典。定义时的顺序是：普通参数、默认参数、*args、**kwargs。",
      "默认值不要用列表或字典这类可变对象。默认值只在定义函数时创建一次，之后每次调用共用同一份，会出现上一次的内容残留。正确写法是把默认值设成 None，在函数体里判断后再新建列表。",
      "批量筛选可把判断写成返回布尔值的函数；递归调用必须 return 下一层结果。",
      "遇到循环版和递归版同题时，分别明确状态更新与递归基例，避免漏掉 n=0 或边界值。",
    ],
    example: {
      code: "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))",
      explanation: [
        "n <= 1 是递归的停止条件；factorial(1) 返回 1。",
        "factorial(5) 依次调用更小的数字，最后计算 5 * 4 * 3 * 2 * 1。",
        "return 把计算结果交回上一层调用，最外层 print() 再显示结果。",
      ],
      output: "120",
    },
    additionalExamples: [
      {
        title: "默认参数与关键字参数",
        code: 'def greet(name, prefix="Hi"):\n    return prefix + ", " + name\n\nprint(greet("Ada", prefix="Hello"))',
        output: "Hello, Ada",
      },
      {
        title: "可变数量参数",
        code: "def total(*values):\n    result = 0\n    for value in values:\n        result += value\n    return result\n\nprint(total(2, 3, 4))",
        output: "9",
      },
      {
        title: "global 与 nonlocal",
        code: "count = 0\ndef bump():\n    global count\n    count += 1\nbump()\nbump()\nprint(count)\n\ndef outer():\n    total = 0\n    def inner():\n        nonlocal total\n        total += 5\n    inner()\n    return total\nprint(outer())",
        explanation: [
          "bump 里声明 global count，改的就是最外层那个 count，两次调用后是 2。",
          "inner 要改的是外层函数 outer 的 total，不是最外层变量，所以用 nonlocal。",
          "去掉这两句声明，赋值只会建立局部变量，外面的值不变。",
        ],
        output: "2\n5",
      },
      {
        title: "默认值不要用可变对象",
        code: "def bad(item, bucket=[]):\n    bucket.append(item)\n    return bucket\nprint(bad(1))\nprint(bad(2))\n\ndef good(item, bucket=None):\n    if bucket is None:\n        bucket = []\n    bucket.append(item)\n    return bucket\nprint(good(1))\nprint(good(2))",
        explanation: [
          "bad 的默认列表只在定义时创建一次，第二次调用沿用了上一次的内容，所以变成 [1, 2]。",
          "good 把默认值设为 None，每次调用在函数体里新建列表，两次结果互不影响。",
        ],
        output: "[1]\n[1, 2]\n[1]\n[2]",
      },
      {
        title: "参数顺序与 **kwargs",
        code: 'def show(a, b=2, *args, **kwargs):\n    print(a, b, args, kwargs)\nshow(1)\nshow(1, 3, 4, 5, name="Ada")',
        explanation: [
          "只传 1 时，b 用默认值 2，多余的位置参数和关键字参数都是空的。",
          "第二次调用里 3 覆盖 b，4 和 5 进入 args 元组，name=\"Ada\" 进入 kwargs 字典。",
        ],
        output: "1 2 () {}\n1 3 (4, 5) {'name': 'Ada'}",
      },
      {
        title: "map 与 filter",
        code: "nums = [1, 2, 3, 4]\nprint(list(map(lambda n: n * n, nums)))\nprint(list(filter(lambda n: n % 2 == 0, nums)))",
        explanation: [
          "map 把每个元素平方；filter 只保留判断为真的偶数。",
          "两者返回惰性对象，所以套 list() 才能看到全部内容。",
        ],
        output: "[1, 4, 9, 16]\n[2, 4]",
      },
    ],
    topics: [
      "局部名字、全局名字和共享列表",
      "递归、自调用与停止条件",
      "定义、位置参数与关键字参数",
      "return、print 与调用顺序",
      "函数的用途、内聚与耦合",
      "lambda 与排序规则",
    ],
    programNumbers: ["932", "939", "941", "942", "926", "928", "929", "930", "931", "933", "934", "935", "936", "937"],
  },
  {
    id: "modules-files",
    title: "模块、异常与文件",
    summary: "导入常用功能、处理异常并读写文本和 CSV。",
    objective: "能理解异常分支，并按题意读写文件、处理编码。",
    intro: [
      "写程序不可能什么都从零造——Python 自带了一大批现成的「工具箱」（模块），比如算开方、阶乘、处理日期。用 import 把它们引进来就行。",
      "程序运行中难免出错（比如把文字当数字算、文件不存在）。与其直接崩掉，不如用 try / except 提前接住错误、给个友好提示。",
      "最后是文件：把结果存到硬盘、或从文件里读数据，是很多期末题的要求。这一章把「借工具、防出错、读写文件」三件事一起讲。",
    ],
    rules: [
      "模块是装有一组相关功能的代码文件。import 把模块引入当前程序；Python 自带的标准库通常不需要另外安装。三种写法：import math 之后要写 math.sqrt(4)；from math import sqrt 之后直接写 sqrt(4)；import math as m 是起别名，之后写 m.sqrt(4)。",
      "异常是程序运行时遇到的问题，例如把 \"abc\" 转成整数会失败。try / except 让程序尝试运行一段代码，并在指定错误发生时执行备用处理。",
      "完整的异常语句是 try / except / else / finally：没有异常时走 else，无论有没有异常 finally 都会执行，常用来做收尾。except 可以写多个，自上而下匹配第一个符合的类型；except Exception as error 能拿到错误对象查看原因。",
      "raise 用来主动抛出异常，例如 if b == 0: raise ValueError(\"除数不能为 0\")。常见异常类型：ValueError 值格式不对，TypeError 类型不匹配，ZeroDivisionError 除以零，IndexError 下标越界，KeyError 字典没有这个键，NameError 名字未定义，FileNotFoundError 文件不存在，SyntaxError 与 IndentationError 属于写法错误，在运行前就会报出。",
      "with open(...) as file: 打开文件；缩进代码结束后会自动关闭文件，不必手动处理关闭步骤。",
      "read() 读取文件内容，readline() 读取一行，readlines() 把剩余各行读成列表（行末换行会保留），write() 写入内容，writelines() 把字符串列表依次写入但不自动补换行。文件位置是程序下一次读写从哪里开始，seek(0) 回到开头，tell() 报告当前位置。",
      "打开模式决定能做什么：r 只读（文件必须存在），w 只写（会清空原有内容，不存在则新建），a 追加写到末尾，r+ 可读可写且不清空，w+ 可读可写但会清空，a+ 可读可追加。模式里加 b 表示按字节读写二进制文件，此时不能指定 encoding。路径指出文件在哪里，编码决定文字如何转换为字节。",
      "CSV 是用逗号分隔栏位的表格文本，例如 name,score；处理时通常一行一行读取。编码是文字在文件中的存储方式，打开文件时要与实际编码一致，否则可能乱码或报错。",
      "math.factorial() 是 Python 自带数学工具箱里的阶乘函数；阶乘只接受非负整数，例如 5! = 5×4×3×2×1。",
      "ValueError 表示值的格式不符合转换要求，例如 int(\"abc\")。把可能失败的转换放在 try 中，成功后再计算和格式化。",
      "csv.reader 可以把 CSV 文件逐行拆成栏位；普通文本文件可以用 split(\",\") 按逗号拆分。先去掉行末换行，再按题意筛选和处理。",
      "汇总型文件题先累计所有符合条件的记录，再整体排序；日期范围边界和空文件要单独检查。",
    ],
    example: {
      code: 'try:\n    number = int("12")\nexcept ValueError:\n    print("输入无效")\nelse:\n    print(number)',
      explanation: [
        "try 中的 int(\"12\") 可以成功转换，所以 except 分支不会执行。",
        "没有发生异常时会执行 else，打印转换后的整数 12。",
      ],
      output: "12",
    },
    additionalExamples: [
      {
        title: "用 with 读写文本",
        code: 'with open("message.txt", "w", encoding="utf-8") as file:\n    file.write("Python")\n\nwith open("message.txt", "r", encoding="utf-8") as file:\n    print(file.read())',
        output: "Python",
      },
      {
        title: "捕获输入转换错误",
        code: 'try:\n    number = float("3.5")\nexcept ValueError:\n    print("输入无效")\nelse:\n    print(number ** 2)',
        output: "12.25",
      },
      {
        title: "按指定编码筛选文本行",
        input: "records.txt：\n08:00,12\n09:00,20",
        code: 'with open("records.txt", encoding="gbk") as file:\n    for line in file:\n        fields = line.rstrip("\\n").split(",")\n        if len(fields) == 2 and fields[0] == "08:00":\n            print(fields[1])',
        output: "12",
      },
      {
        title: "读取 CSV 并按月份累计",
        input: "sales.csv：\ndate,product,units\n2026-06-02,tea,3\n2026-06-10,tea,4",
        code: 'import csv\n\ntotals = {}\nwith open("sales.csv", newline="", encoding="utf-8") as file:\n    for date, product, units in csv.reader(file):\n        if date == "date":\n            continue\n        month = int(date[5:7])\n        if 6 <= month <= 10:\n            totals[product] = totals.get(product, 0) + int(units)\n\nranking = sorted(totals.items(), key=lambda item: item[1], reverse=True)\nprint(ranking[:5])',
        output: "[('tea', 7)]",
      },
      {
        title: "导入标准库函数",
        code: "import math\nprint(math.factorial(5))",
        output: "120",
      },
      {
        title: "import 的三种写法",
        code: "import math\nfrom math import sqrt\nimport math as m\nprint(math.pi, sqrt(16), m.floor(2.7))",
        explanation: [
          "import math 之后要用 math. 前缀访问里面的名字。",
          "from math import sqrt 把 sqrt 直接引进来，调用时不用前缀。",
          "import math as m 只是起别名，m 和 math 指向同一个模块。",
        ],
        output: "3.141592653589793 4.0 2",
      },
      {
        title: "raise 主动抛出与 finally 收尾",
        code: 'def divide(a, b):\n    if b == 0:\n        raise ValueError("除数不能为 0")\n    return a / b\ntry:\n    print(divide(6, 0))\nexcept ValueError as error:\n    print("捕获:", error)\nfinally:\n    print("总会执行")',
        explanation: [
          "除数为 0 时用 raise 主动抛出 ValueError，而不是让程序算出错误结果。",
          "except 接住异常，as error 拿到错误对象，打印出抛出时写的说明。",
          "finally 不论有没有异常都会执行，适合放关闭资源之类的收尾动作。",
        ],
        output: "捕获: 除数不能为 0\n总会执行",
      },
      {
        title: "认识常见异常类型",
        code: 'samples = [lambda: int("abc"), lambda: 1 / 0, lambda: [1][5], lambda: {}["k"]]\nfor sample in samples:\n    try:\n        sample()\n    except Exception as error:\n        print(type(error).__name__)',
        explanation: [
          "四个片段分别触发：值格式不对、除以零、下标越界、字典缺键。",
          "type(error).__name__ 取出异常类型的名字，读报错时先看这个名字就知道问题类别。",
        ],
        output: "ValueError\nZeroDivisionError\nIndexError\nKeyError",
      },
      {
        title: "readlines 与 seek 回到开头",
        code: "with open(\"demo.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.writelines([\"第一行\\n\", \"第二行\\n\"])\nwith open(\"demo.txt\", encoding=\"utf-8\") as file:\n    print(file.readlines())\n    file.seek(0)\n    print(file.readline().strip())",
        explanation: [
          "writelines 按顺序写入列表里的字符串，换行要自己写在字符串里。",
          "readlines 把各行读成列表，行末的换行符保留，所以显示成 \\n。",
          "读完后位置已在末尾，seek(0) 回到开头才能再读到第一行。",
        ],
        output: "['第一行\\n', '第二行\\n']\n第一行",
      },
    ],
    topics: [
      "导入、标准库和第三方库",
      "异常的捕获和执行顺序",
      "逗号分隔的文件与行列",
      "文件模式、路径与编码",
      "文件读写接口与读写位置",
    ],
    programNumbers: ["893", "919", "921", "957", "958"],
  },
  {
    id: "oop",
    title: "面向对象编程",
    summary: "用类和对象把数据和操作组织在一起，掌握继承与封装。",
    objective: "能读懂并编写带类的程序，理解对象、属性、方法与继承的含义。",
    intro: [
      "前面你写的代码，数据和操作是分开的。面向对象（OOP）换一种思路：把「数据」和「对数据的操作」打包成一体，用一个「类」当模板，照着造出一个个「对象」。",
      "打个比方：class Dog 是「狗」的蓝图，dog = Dog() 是照着蓝图造出一只具体的狗。这只狗有自己的属性（名字、年龄）和动作（叫、跑）。",
      "这一章是进阶内容，但很多学校的期末会考。重点掌握四件事：类怎么定义、对象怎么造、属性方法怎么用、继承怎么复用代码。",
    ],
    rules: [
      "面向对象是一种把数据和对数据的操作打包在一起的写法。类（class）是模板，用 class 关键字定义；对象（也叫实例）是照着模板造出来的具体个体，例如 class Dog 定义狗的蓝图，dog = Dog() 造出一只具体的狗。",
      "类名通常用大写字母开头的驼峰式，例如 Student、MyClass；变量和方法名用小写加下划线，例如 total_score、get_name。",
      "__init__ 是初始化方法，在创建对象时自动调用，用来给对象设置初始数据。它的第一个参数固定叫 self，指向正在创建的那个对象；self.name = name 就是把传入的 name 存到这个对象的 name 属性上。",
      "属性是对象身上的数据，通过 对象名.属性名 访问，例如 student.name。方法是对象身上的函数，通过 对象名.方法名() 调用；定义方法时第一个参数必须写 self，调用时不用手动传 self。",
      "构造函数是类用来制造对象的入口；在 Python 里就是 __init__。给 __init__ 定义几个参数，创建对象时就要对应传几个值，例如 Student(\"小林\", 18) 对应 def __init__(self, name, age)。",
      "继承让新类复用已有类的代码：class Dog(Animal) 表示 Dog 继承 Animal，Dog 自动拥有 Animal 的属性和方法。子类可以用 super().__init__(...) 调用父类的初始化方法，也可以重写（覆盖）父类的方法实现自己的行为。",
      "封装指把数据收在对象内部、通过方法访问，隐藏实现细节。约定以单下划线开头的属性（如 _name）表示\"内部使用，不要直接改\"；两个下划线开头的（如 __password）会触发名字改写，但仍可通过 _类名__password 访问，Python 没有真正意义上的私有。",
      "类属性和实例属性是两回事：写在 class 体内、方法外面的是类属性，所有实例共享；写在 __init__ 里用 self. 赋值的是实例属性，每个实例各自一份。",
      "isinstance(对象, 类) 判断一个对象是不是某个类（或其子类）的实例；多态指不同子类对同名方法给出不同实现，调用时统一用 对象.方法() 即可，程序会自动按对象的实际类型选择对应版本。",
    ],
    example: {
      code: 'class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def introduce(self):\n        print("我叫 {}，今年 {} 岁".format(self.name, self.age))\n\nxiaolin = Student("小林", 18)\nxiaolin.introduce()',
      explanation: [
        "class Student 定义了一个类；__init__ 在创建对象时执行，把 name 和 age 存成实例属性。",
        "introduce 是实例方法，第一个参数 self 指向调用它的对象。",
        "Student(\"小林\", 18) 调用 __init__ 造出对象 xiaolin；xiaolin.introduce() 调用时不用传 self。",
      ],
      output: "我叫 小林，今年 18 岁",
    },
    additionalExamples: [
      {
        title: "类和对象的区别",
        code: 'class Dog:\n    def bark(self):\n        print("汪汪")\n\na = Dog()\nb = Dog()\nprint(a is b)\na.bark()',
        explanation: [
          "Dog 是类，a 和 b 是照着它造出的两个独立对象。",
          "a is b 判断是不是同一个对象，两次 Dog() 造出不同对象，所以是 False。",
          "每个对象都能调用类里定义的方法 bark()。",
        ],
        output: "False\n汪汪",
      },
      {
        title: "构造函数与属性初始化",
        code: 'class Rectangle:\n    def __init__(self, w, h):\n        self.width = w\n        self.height = h\n\n    def area(self):\n        return self.width * self.height\n\nrect = Rectangle(3, 5)\nprint(rect.area())',
        explanation: [
          "__init__ 接收 w、h 两个参数，存成 width、height 两个实例属性。",
          "Rectangle(3, 5) 创建对象时传入 3 和 5。",
          "area() 方法用 self.width 和 self.height 计算面积。",
        ],
        output: "15",
      },
      {
        title: "继承与重写方法",
        code: 'class Animal:\n    def speak(self):\n        return "某种声音"\n\nclass Cat(Animal):\n    def speak(self):\n        return "喵喵"\n\nclass Dog(Animal):\n    def speak(self):\n        return "汪汪"\n\nfor animal in [Cat(), Dog()]:\n    print(animal.speak())',
        explanation: [
          "Cat 和 Dog 都继承 Animal，自动拥有 speak 方法。",
          "两个子类各自重写了 speak，给出不同实现，这就是多态。",
          "for 循环里统一调用 animal.speak()，程序按实际类型选择对应版本。",
        ],
        output: "喵喵\n汪汪",
      },
      {
        title: "用 super 调用父类初始化",
        code: 'class Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Student(Person):\n    def __init__(self, name, sid):\n        super().__init__(name)\n        self.sid = sid\n\ns = Student("小林", "202601")\nprint(s.name, s.sid)',
        explanation: [
          "Student 继承 Person，它的 __init__ 里用 super().__init__(name) 调用父类的初始化，设置 name。",
          "再单独设置自己的属性 sid。",
          "这样 s 同时拥有父类设置的 name 和子类新增的 sid。",
        ],
        output: "小林 202601",
      },
      {
        title: "类属性与实例属性",
        code: 'class Counter:\n    total = 0\n\n    def __init__(self):\n        self.own = 1\n\nc1 = Counter()\nc2 = Counter()\nCounter.total = 10\nc1.own = 5\nprint(c2.total, c2.own)',
        explanation: [
          "total 是类属性，所有实例共享，所以 c2.total 也是 10。",
          "own 是在 __init__ 里用 self. 赋值的实例属性，每个实例各自一份，c2.own 仍是初始的 1。",
        ],
        output: "10 1",
      },
      {
        title: "isinstance 判断类型",
        code: 'class Animal:\n    pass\n\nclass Dog(Animal):\n    pass\n\nd = Dog()\nprint(isinstance(d, Dog))\nprint(isinstance(d, Animal))',
        explanation: [
          "isinstance(d, Dog) 判断 d 是不是 Dog 的实例。",
          "由于 Dog 继承 Animal，Dog 的实例也属于 Animal，所以第二个也是 True。",
        ],
        output: "True\nTrue",
      },
    ],
    topics: [
      "类、对象与构造函数",
      "实例属性与实例方法",
      "继承、重写与多态",
      "super() 调用父类",
      "类属性与实例属性的区别",
    ],
    programNumbers: [],
  },
];
const state = {
  kind: "choice",
  topic: "all",
  wrongOnly: false,
  moduleTopics: null,
  moduleProgramNumbers: null,
  view: "course",
  moduleId: null,
};
const STORAGE_KEY = "python-quickstart.answers.v1";
const COURSE_PROGRESS_KEY = "python-quickstart.course-progress.v1";
const storage = {
  available: true,
  notice: "",
};
const answers = new Map();
const completedModules = new Set();
const courseStorage = {
  available: true,
  notice: "",
};
const overview = document.querySelector("#overview");
const viewButtons = [...document.querySelectorAll("[data-view]")];
const courseView = document.querySelector("#course-view");
const practiceView = document.querySelector("#practice-view");
const courseMap = document.querySelector("#course-map");
const lessonPage = document.querySelector("#lesson-page");
const bankButtons = [...document.querySelectorAll("[data-bank]")];
const topicFilter = document.querySelector("#topic-filter");
const wrongToggle = document.querySelector("#wrong-toggle");
const progress = document.querySelector("#progress");
const progressText = document.querySelector("#progress-text");
const jumpForm = document.querySelector("#jump");
const numberInput = document.querySelector("#number");
const statusMessage = document.querySelector("#status");
const courseProgressStatus = document.querySelector("#course-progress-status");
const questionList = document.querySelector("#question-list");
const clearProgressButton = document.querySelector("#clear-progress");

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function answerKey(item) {
  return `${item.kind}:${item.number}`;
}

const questionByKey = new Map(questions.map(item => [answerKey(item), item]));

function showStorageNotice() {
  statusMessage.textContent = storage.notice;
  statusMessage.classList.toggle("warning", Boolean(storage.notice));
}

function loadSavedAnswers() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.version !== 1 || !saved.answers || typeof saved.answers !== "object" || Array.isArray(saved.answers)) {
      throw new TypeError("Unexpected local answer record format.");
    }

    for (const [key, result] of Object.entries(saved.answers)) {
      const item = questionByKey.get(key);
      if (!item || item.kind !== "choice" || !result || typeof result !== "object") {
        throw new TypeError("Unknown question in local answer record.");
      }
      const parsed = parseChoice(item);
      const validOption = parsed?.options.some(option => option.label === result.selected);
      const marked = Array.isArray(item.marked) ? item.marked : [];
      const expectedResult = marked.length ? marked.includes(result.selected) : null;
      if (
        !validOption ||
        result.correct !== expectedResult ||
        !Number.isFinite(result.updatedAt)
      ) {
        throw new TypeError("Invalid answer in local answer record.");
      }
      answers.set(key, {
        selected: result.selected,
        correct: result.correct,
        updatedAt: result.updatedAt,
      });
    }
  } catch (error) {
    answers.clear();
    storage.available = false;
    storage.notice = "无法读取本地答题记录；本次作答仅在当前页面保留。可清空本地记录后重新开始。";
    console.error("Could not load saved Python quiz progress.", error);
  }
}

function saveAnswers() {
  if (!storage.available) return;
  try {
    const saved = Object.fromEntries(answers);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, answers: saved }));
    storage.notice = "";
    showStorageNotice();
  } catch (error) {
    storage.available = false;
    storage.notice = "无法保存答题进度；当前页面仍可继续练习，但刷新后记录会丢失。";
    console.error("Could not save Python quiz progress.", error);
    showStorageNotice();
  }
}

function updateCourseProgressNotice() {
  courseProgressStatus.textContent = courseStorage.notice;
  courseProgressStatus.classList.toggle("warning", Boolean(courseStorage.notice));
}

function loadCompletedModules() {
  try {
    const raw = window.localStorage.getItem(COURSE_PROGRESS_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    const moduleIds = new Set(courseModules.map(module => module.id));
    if (
      saved.version !== 1 ||
      !Array.isArray(saved.completed) ||
      saved.completed.some(id => typeof id !== "string" || !moduleIds.has(id))
    ) {
      throw new TypeError("Unexpected local course progress format.");
    }
    saved.completed.forEach(id => completedModules.add(id));
  } catch (error) {
    completedModules.clear();
    courseStorage.available = false;
    courseStorage.notice = "无法读取课程进度；本次学习仍可继续，但完成状态不会保留。";
    console.error("Could not load saved Python course progress.", error);
  }
}

function saveCompletedModules() {
  if (!courseStorage.available) {
    courseStorage.notice = "课程完成状态仅在当前页面暂存，刷新后可能丢失。";
    updateCourseProgressNotice();
    return;
  }
  try {
    window.localStorage.setItem(COURSE_PROGRESS_KEY, JSON.stringify({
      version: 1,
      completed: [...completedModules],
    }));
    courseStorage.notice = "";
  } catch (error) {
    courseStorage.available = false;
    courseStorage.notice = "无法保存课程进度；完成状态仅在当前页面暂存。";
    console.error("Could not save Python course progress.", error);
  }
  updateCourseProgressNotice();
}

function clearSavedAnswers() {
  if (!window.confirm("确定清空此浏览器保存的答题记录、错题记录和课程学习进度吗？")) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem(COURSE_PROGRESS_KEY);
  } catch (error) {
    storage.available = false;
    storage.notice = "无法完整清空本地记录，请检查浏览器的站点存储权限。";
    console.error("Could not clear saved Python quiz progress.", error);
    showStorageNotice();
    return;
  }
  answers.clear();
  completedModules.clear();
  storage.available = true;
  courseStorage.available = true;
  storage.notice = "已清空此浏览器保存的答题和课程学习进度。";
  courseStorage.notice = "";
  updateCourseProgressNotice();
  renderCourse();
  render();
}

function parseChoice(item) {
  const text = item.question
    .map(block => block.text || "")
    .filter(Boolean)
    .join("\n");
  const lines = text.split(/\r?\n/);
  const marker = /^\s*[（(]([A-E])[）)]\s*(.*)$/;
  const firstOption = lines.findIndex(line => marker.test(line));
  if (firstOption === -1) return null;

  const stem = lines.slice(0, firstOption).join("\n")
    .replace(/^\s*第\s*\d+\s*题\s*/, "")
    .trim();
  const options = [];
  let current = null;
  for (const line of lines.slice(firstOption)) {
    const match = line.match(marker);
    if (match) {
      if (options.some(option => option.label === match[1])) return null;
      current = { label: match[1], text: match[2] };
      options.push(current);
    } else if (current) {
      current.text += `\n${line}`;
    }
  }
  if (options.length < 2) return null;
  return { stem, options };
}

function appendFormattedText(parent, text) {
  const codeBlock = /```(?:python|py)?\s*([\s\S]*?)```/gi;
  let cursor = 0;
  let match;
  while ((match = codeBlock.exec(text)) !== null) {
    const prose = text.slice(cursor, match.index).trim();
    if (prose) parent.append(makeElement("p", "", prose));
    const pre = makeElement("pre");
    pre.append(makeElement("code", "", match[1].trim()));
    parent.append(pre);
    cursor = codeBlock.lastIndex;
  }
  const remainder = text.slice(cursor).trim();
  if (remainder) parent.append(makeElement("p", "", remainder));
}

function createFigures(blocks, item, label) {
  const container = makeElement("div", "figure-list");
  blocks.forEach((block, index) => {
    const panel = makeElement("div", "figure");
    const link = document.createElement("a");
    link.href = block.src;
    link.target = "_blank";
    link.rel = "noopener";
    const image = document.createElement("img");
    image.src = block.src;
    image.width = block.width;
    image.height = block.height;
    image.loading = "lazy";
    image.decoding = "async";
    image.alt = block.text || `${item.topic} ${label} ${index + 1}`;
    link.append(image);
    panel.append(link);
    container.append(panel);
  });
  return container;
}

function createSourceLink(item) {
  if (!item.original) return document.createDocumentFragment();
  const link = makeElement("a", "source-link", `查看原题 PDF · 第 ${item.question[0]?.page || "—"} 页`);
  link.href = item.original;
  link.target = "_blank";
  link.rel = "noopener";
  return link;
}

function createNotes(item) {
  if (!item.notes?.length) return null;
  const details = makeElement("details", "analysis");
  details.append(makeElement("summary", "", "查看考点解析"));
  const notes = makeElement("dl", "notes");
  const labels = ["本题要点", "解题思路", "检查方法"];
  item.notes.forEach((note, index) => {
    notes.append(
      makeElement("dt", "", labels[index] || `补充提示 ${index - 2}`),
      makeElement("dd", "", note),
    );
  });
  details.append(notes);
  return details;
}

function createOriginalQuestion(item) {
  const details = makeElement("details", "original-question");
  details.append(makeElement("summary", "", "查看原题图片"));
  details.append(createFigures(item.question, item, "题目"));
  return details;
}

function displayAnswer(card, item, result) {
  const feedback = card.querySelector(".feedback");
  feedback.hidden = false;
  if (result.correct === null) {
    feedback.className = "feedback neutral";
    feedback.textContent = `已记录你的选择 ${result.selected}。题库未录入本题标准答案，暂不能自动判分。`;
    return;
  }
  feedback.className = `feedback ${result.correct ? "correct" : "incorrect"}`;
  feedback.textContent = result.correct
    ? `回答正确 · ${result.selected}`
    : `再想一想 · 你的选择 ${result.selected}，参考答案 ${item.marked.join("、")}`;
}

function createChoiceCard(item, card) {
  const parsed = parseChoice(item);
  if (!parsed) {
    card.append(
      makeElement("p", "feedback neutral", "题目选项文字暂未整理，请查看原题图片。"),
      createFigures(item.question, item, "题目"),
    );
    const notes = createNotes(item);
    if (notes) card.append(notes);
    card.append(createSourceLink(item));
    return;
  }

  const stem = makeElement("div", "question-stem text-content");
  appendFormattedText(stem, parsed.stem);
  card.append(stem);

  const fieldset = makeElement("fieldset", "options");
  fieldset.append(makeElement("legend", "", "选择一个答案"));
  const saved = answers.get(answerKey(item));
  parsed.options.forEach(option => {
    const label = makeElement("label", "option");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = `answer-${item.number}`;
    input.value = option.label;
    input.checked = saved?.selected === option.label;
    const text = makeElement("div", "option-text");
    appendFormattedText(text, `${option.label}. ${option.text.trim()}`);
    label.append(input, text);
    fieldset.append(label);
  });
  card.append(fieldset);

  const actions = makeElement("div", "question-actions");
  const submit = makeElement("button", "submit-answer", "提交答案");
  submit.type = "button";
  actions.append(submit);
  card.append(actions);

  const feedback = makeElement("p", "feedback");
  feedback.hidden = true;
  feedback.setAttribute("role", "status");
  card.append(feedback);

  const details = createNotes(item);
  if (details) card.append(details);
  card.append(createOriginalQuestion(item), createSourceLink(item));

  if (saved) {
    displayAnswer(card, item, saved);
    if (details) details.open = true;
  }

  submit.addEventListener("click", () => {
    const selected = card.querySelector('input[type="radio"]:checked');
    if (!selected) {
      feedback.className = "feedback neutral";
      feedback.textContent = "请先选择一个选项。";
      feedback.hidden = false;
      return;
    }
    const marked = Array.isArray(item.marked) ? item.marked : [];
    const result = {
      selected: selected.value,
      correct: marked.length ? marked.includes(selected.value) : null,
      updatedAt: Date.now(),
    };
    answers.set(answerKey(item), result);
    displayAnswer(card, item, result);
    if (details) details.open = true;
    saveAnswers();
    updateProgress();
  });
}

function createProgramCard(item, card) {
  const prompt = makeElement("p", "program-prompt", "先独立完成，再展开参考代码核对。");
  card.append(prompt, createFigures(item.question, item, "题目"));
  const details = makeElement("details", "reference-answer");
  details.append(makeElement("summary", "", "查看参考代码"));
  if (item.answer?.length) {
    details.append(createFigures(item.answer, item, "参考代码"));
  } else {
    details.append(makeElement("p", "", "本题暂未提供参考代码图片。"));
  }
  card.append(details);
  const notes = createNotes(item);
  if (notes) card.append(notes);
  card.append(createSourceLink(item));
}

function createQuestionCard(item) {
  const card = makeElement("article", "question-card");
  card.id = `question-${item.kind}-${item.number}`;
  const header = makeElement("header", "question-header");
  const number = item.number.startsWith("附")
    ? `附加选择题 ${item.number.slice(1)}`
    : `${item.kind === "choice" ? "选择题" : "程序题"} ${item.number}`;
  header.append(
    makeElement("span", "question-number", number),
    makeElement("span", "question-kind", item.topic),
  );
  card.append(header);
  if (item.kind === "choice") createChoiceCard(item, card);
  else createProgramCard(item, card);
  return card;
}

function createTopicGroup(topic, items, index) {
  const group = makeElement("section", "topic-group");
  group.id = `topic-${state.kind}-${index}`;
  const header = makeElement("header", "topic-heading");
  header.append(
    makeElement("h2", "", topic),
    makeElement("span", "topic-count", `${items.length} 题`),
  );
  group.append(header);
  for (const item of items) group.append(createQuestionCard(item));
  return group;
}

function questionsForModule(module) {
  return banks.choice.filter(item => module.topics.includes(item.topic));
}

function programQuestionsForModule(module) {
  return banks.program.filter(item => module.programNumbers.includes(item.number));
}

function openModule(module) {
  state.moduleId = module.id;
  renderCourse();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openModulePractice(module) {
  state.kind = "choice";
  state.topic = "all";
  state.moduleTopics = module.topics;
  state.moduleProgramNumbers = null;
  state.wrongOnly = false;
  setView("practice");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openTopicPractice(topic) {
  state.kind = "choice";
  state.topic = topic;
  state.moduleTopics = null;
  state.moduleProgramNumbers = null;
  state.wrongOnly = false;
  setView("practice");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openModuleProgramPractice(module) {
  state.kind = "program";
  state.topic = "all";
  state.moduleTopics = null;
  state.moduleProgramNumbers = module.programNumbers;
  state.wrongOnly = false;
  setView("practice");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openProgramTopicPractice(topic) {
  state.kind = "program";
  state.topic = topic;
  state.moduleTopics = null;
  state.moduleProgramNumbers = null;
  state.wrongOnly = false;
  setView("practice");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openProgramPractice() {
  state.kind = "program";
  state.topic = "all";
  state.moduleTopics = null;
  state.moduleProgramNumbers = null;
  state.wrongOnly = false;
  setView("practice");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCourseMap() {
  const root = makeElement("div", "map-root", "Python 从零到学会");
  const grid = makeElement("div", "module-grid");
  const completedCount = completedModules.size;
  const nextModule = courseModules.find(module => !completedModules.has(module.id));
  const progressSummary = makeElement("section", "course-progress");
  const progressCopy = makeElement("div", "course-progress-copy");
  progressCopy.append(
    makeElement("strong", "", `学习进度：${completedCount} / ${courseModules.length} 章`),
    makeElement("p", "", "按章节顺序推进；每章完成知识点、示例和练习后，再继续下一章。"),
  );
  const progressBar = document.createElement("progress");
  progressBar.max = courseModules.length;
  progressBar.value = completedCount;
  progressBar.setAttribute("aria-label", "课程完成进度");
  const continueButton = makeElement(
    "button",
    "primary course-continue",
    nextModule ? `从第 ${String(courseModules.indexOf(nextModule) + 1).padStart(2, "0")} 章继续：${nextModule.title}` : `${courseModules.length} 章已完成，可选择任一章节复习`,
  );
  continueButton.type = "button";
  if (nextModule) continueButton.addEventListener("click", () => openModule(nextModule));
  else continueButton.disabled = true;
  progressSummary.append(progressCopy, progressBar, continueButton);
  updateCourseProgressNotice();

  const nextModuleId = nextModule?.id;
  courseModules.forEach((module, index) => {
    const choiceCount = questionsForModule(module).length;
    const programCount = programQuestionsForModule(module).length;
    const card = makeElement("button", "module-card");
    card.type = "button";
    const status = completedModules.has(module.id)
      ? "已完成"
      : module.id === nextModuleId
        ? "建议下一章"
        : "待学习";
    card.append(
      makeElement("span", "module-index", `MODULE ${String(index + 1).padStart(2, "0")}`),
      makeElement("strong", "", module.title),
      makeElement("p", "", module.summary),
      makeElement("span", "module-count", choiceCount || programCount
        ? `${module.topics.length} 个选择题考点 · ${choiceCount} 道选择题 · ${programCount} 道程序题`
        : "基础知识 · 暂无配套题目"),
      makeElement("span", `module-status${completedModules.has(module.id) ? " is-complete" : ""}`, status),
    );
    card.addEventListener("click", () => openModule(module));
    grid.append(card);
  });
  courseMap.replaceChildren(progressSummary, root, grid);
}

function createLessonSection(title, content) {
  const section = makeElement("section", "lesson-section");
  section.append(makeElement("h3", "", title), content);
  return section;
}

function appendLessonExample(container, example, title) {
  container.append(makeElement("h4", "example-title", title));
  if (example.input) {
    container.append(makeElement("p", "example-caption", "输入"));
    container.append(makeElement("pre", "lesson-code", example.input));
  }
  container.append(makeElement("p", "example-caption", "示例代码"));
  container.append(makeElement("pre", "lesson-code", example.code));
  if (example.symbols?.length) {
    container.append(makeElement("p", "example-caption", "逐个符号看"));
    const symbols = makeElement("dl", "example-symbols");
    for (const item of example.symbols) {
      symbols.append(
        makeElement("dt", "", item.token),
        makeElement("dd", "", item.note),
      );
    }
    container.append(symbols);
  }
  if (example.explanation?.length) {
    container.append(makeElement("p", "example-caption", "逐步理解"));
    const explanation = makeElement("ol", "example-explanation");
    for (const step of example.explanation) explanation.append(makeElement("li", "", step));
    container.append(explanation);
  }
  container.append(makeElement("p", "example-caption", "结果"));
  container.append(makeElement("pre", "example-output", example.output));
}

function renderLesson() {
  const module = courseModules.find(item => item.id === state.moduleId);
  if (!module) {
    state.moduleId = null;
    renderCourseMap();
    return;
  }
  const moduleIndex = courseModules.indexOf(module);
  const relatedQuestions = questionsForModule(module);
  const relatedPrograms = programQuestionsForModule(module);
  const lesson = [];
  const layout = makeElement("div", "lesson-layout");
  const sidebar = makeElement("aside", "lesson-sidebar");
  const sidebarProgress = document.createElement("progress");
  sidebarProgress.max = courseModules.length;
  sidebarProgress.value = completedModules.size;
  sidebarProgress.setAttribute("aria-label", "课程完成进度");
  sidebar.append(
    makeElement("p", "lesson-sidebar-title", "按顺序学习"),
    makeElement("p", "lesson-sidebar-progress", `${completedModules.size} / ${courseModules.length} 章完成`),
    sidebarProgress,
  );
  const sidebarNav = makeElement("nav", "lesson-sidebar-nav");
  sidebarNav.setAttribute("aria-label", "课程章节");
  courseModules.forEach((item, index) => {
    const step = makeElement("button", "lesson-step");
    step.type = "button";
    if (item.id === module.id) {
      step.setAttribute("aria-current", "step");
    } else {
      step.addEventListener("click", () => openModule(item));
    }
    step.append(
      makeElement("span", "lesson-step-number", String(index + 1).padStart(2, "0")),
      makeElement("span", "lesson-step-title", item.title),
      makeElement("span", `lesson-step-status${completedModules.has(item.id) ? " is-complete" : ""}`, completedModules.has(item.id) ? "完成" : "未完成"),
    );
    sidebarNav.append(step);
  });
  sidebar.append(sidebarNav);
  const content = makeElement("div", "lesson-content");

  const back = makeElement("button", "lesson-back", "返回考点地图");
  back.type = "button";
  back.addEventListener("click", () => {
    state.moduleId = null;
    renderCourse();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  lesson.push(back);

  const heading = makeElement("header", "lesson-heading");
  heading.append(
    makeElement("p", "eyebrow", `MODULE ${String(moduleIndex + 1).padStart(2, "0")} / ${courseModules.length}`),
    makeElement("h2", "", module.title),
    makeElement("p", "", module.objective),
    makeElement("p", "lesson-study-method", "学习顺序：先读要点，再推演示例，接着完成选择题和程序题，最后标记本章完成。"),
  );
  lesson.push(heading);

  if (module.intro) {
    const intro = makeElement("div", "lesson-intro");
    intro.append(makeElement("h3", "", "为什么学这个"));
    for (const paragraph of module.intro) intro.append(makeElement("p", "", paragraph));
    lesson.push(intro);
  }

  const rules = makeElement("ul", "lesson-rules");
  for (const rule of module.rules) rules.append(makeElement("li", "", rule));
  lesson.push(createLessonSection("本章要掌握", rules));

  const example = makeElement("div", "lesson-example");
  appendLessonExample(example, module.example, "主示例");
  (module.additionalExamples || []).forEach((item, index) => {
    appendLessonExample(example, item, item.title || `补充示例 ${index + 1}`);
  });
  lesson.push(createLessonSection("看一个例子", example));

  if (module.topics.length) {
    const topics = makeElement("div", "lesson-topics");
    for (const topic of module.topics) {
      const count = banks.choice.filter(item => item.topic === topic).length;
      const button = makeElement("button", "lesson-topic", `${topic} · ${count} 题`);
      button.type = "button";
      button.addEventListener("click", () => openTopicPractice(topic));
      topics.append(button);
    }
    lesson.push(createLessonSection("本章关联选择题考点", topics));
  }

  if (relatedPrograms.length) {
    const programTopics = makeElement("div", "lesson-topics");
    for (const topic of new Set(relatedPrograms.map(item => item.topic))) {
      const count = relatedPrograms.filter(item => item.topic === topic).length;
      const button = makeElement("button", "lesson-topic", `${topic} · ${count} 题`);
      button.type = "button";
      button.addEventListener("click", () => openProgramTopicPractice(topic));
      programTopics.append(button);
    }
    lesson.push(createLessonSection(`本章关联程序题考点 · ${relatedPrograms.length} 题`, programTopics));
  }

  if (!relatedQuestions.length && !relatedPrograms.length) {
    lesson.push(makeElement("p", "scope-note", "本章讲的是代码的书写约定，题库里没有对应题目。把规则和示例读懂，再进入下一章。"));
  }

  const actions = makeElement("div", "lesson-actions");
  if (relatedQuestions.length) {
    const practice = makeElement("button", "primary", `练本章选择题 · ${relatedQuestions.length} 题`);
    practice.type = "button";
    practice.addEventListener("click", () => openModulePractice(module));
    actions.append(practice);
  }
  if (relatedPrograms.length) {
    const programs = makeElement("button", "", `练本章程序题 · ${relatedPrograms.length} 题`);
    programs.type = "button";
    programs.addEventListener("click", () => openModuleProgramPractice(module));
    actions.append(programs);
  }
  const allPrograms = makeElement("button", "", "打开完整程序题库");
  allPrograms.type = "button";
  allPrograms.addEventListener("click", openProgramPractice);
  const isComplete = completedModules.has(module.id);
  const completionButton = makeElement("button", "course-complete", isComplete ? "取消本章完成" : "我已完成本章学习");
  completionButton.type = "button";
  completionButton.setAttribute("aria-pressed", String(isComplete));
  completionButton.addEventListener("click", () => {
    if (completedModules.has(module.id)) completedModules.delete(module.id);
    else completedModules.add(module.id);
    saveCompletedModules();
    renderCourse();
  });
  actions.append(allPrograms, completionButton);
  lesson.push(actions);

  const navigation = makeElement("div", "lesson-actions chapter-navigation");
  if (moduleIndex > 0) {
    const previous = makeElement("button", "", `上一章：${courseModules[moduleIndex - 1].title}`);
    previous.type = "button";
    previous.addEventListener("click", () => openModule(courseModules[moduleIndex - 1]));
    navigation.append(previous);
  }
  if (moduleIndex < courseModules.length - 1) {
    const next = makeElement("button", "", `下一章：${courseModules[moduleIndex + 1].title}`);
    next.type = "button";
    next.addEventListener("click", () => openModule(courseModules[moduleIndex + 1]));
    navigation.append(next);
  }
  lesson.push(navigation);
  content.replaceChildren(...lesson);
  layout.append(sidebar, content);
  lessonPage.replaceChildren(layout);
}

function renderCourse() {
  const hasLesson = Boolean(state.moduleId);
  courseMap.hidden = hasLesson;
  lessonPage.hidden = !hasLesson;
  if (hasLesson) renderLesson();
  else renderCourseMap();
}

function setView(view) {
  state.view = view;
  viewButtons.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.view === view));
  });
  courseView.hidden = view !== "course";
  practiceView.hidden = view !== "practice";
  if (view === "practice") render();
}

function populateOverview() {
  const choiceTopics = new Set(banks.choice.map(item => item.topic));
  const values = [
    [banks.choice.length, "选择题"],
    [banks.program.length, "程序题"],
    [choiceTopics.size, "选择题考点"],
  ];
  overview.replaceChildren(...values.map(([value, label]) => {
    const item = makeElement("div", "overview-item");
    item.append(
      makeElement("span", "overview-number", String(value)),
      makeElement("span", "overview-label", label),
    );
    return item;
  }));
}

function populateTopicFilter() {
  const counts = new Map();
  for (const item of banks[state.kind]) {
    counts.set(item.topic, (counts.get(item.topic) || 0) + 1);
  }
  topicFilter.replaceChildren(new Option(`全部知识点（${banks[state.kind].length} 题）`, "all"));
  if (state.moduleTopics || state.moduleProgramNumbers) {
    const moduleCount = state.kind === "choice"
      ? banks.choice.filter(item => state.moduleTopics?.includes(item.topic)).length
      : banks.program.filter(item => state.moduleProgramNumbers?.includes(item.number)).length;
    topicFilter.add(new Option(`本章相关题目（${moduleCount} 题）`, "module"));
  }
  for (const [topic, count] of counts) {
    topicFilter.add(new Option(`${topic}（${count} 题）`, topic));
  }
  topicFilter.value = state.moduleTopics || state.moduleProgramNumbers ? "module" : state.topic;
}

function updateProgress() {
  const currentBank = banks[state.kind];
  const graded = currentBank
    .map(item => answers.get(answerKey(item)))
    .filter(Boolean);
  const correct = graded.filter(result => result.correct === true).length;
  const wrong = graded.filter(result => result.correct === false).length;
  wrongToggle.textContent = `只看错题${wrong ? `（${wrong}）` : ""}`;
  wrongToggle.disabled = state.kind !== "choice";
  if (state.kind === "program") {
    progress.hidden = true;
    const visibleCount = state.moduleProgramNumbers
      ? banks.program.filter(item => state.moduleProgramNumbers.includes(item.number)).length
      : state.topic === "all"
        ? banks.program.length
        : banks.program.filter(item => item.topic === state.topic).length;
    progressText.textContent = `${visibleCount} 道程序题 · 参考代码可展开`;
    return;
  }
  progress.hidden = false;
  progress.max = currentBank.length;
  progress.value = graded.length;
  const saveLabel = storage.available ? "自动保存在本浏览器" : "仅当前页面有效";
  progressText.textContent = `已答 ${graded.length} / ${currentBank.length} · 答对 ${correct} · ${saveLabel}`;
}

function render() {
  bankButtons.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.bank === state.kind));
  });
  if (state.kind !== "choice") {
    state.wrongOnly = false;
    state.moduleTopics = null;
  }
  wrongToggle.setAttribute("aria-pressed", String(state.wrongOnly));
  populateTopicFilter();
  updateProgress();
  statusMessage.classList.remove("error");
  showStorageNotice();

  const filtered = banks[state.kind].filter(item => {
    const matchesTopic = state.kind === "choice" && state.moduleTopics
      ? state.moduleTopics.includes(item.topic)
      : state.kind === "program" && state.moduleProgramNumbers
        ? state.moduleProgramNumbers.includes(item.number)
        : state.topic === "all" || item.topic === state.topic;
    const result = answers.get(answerKey(item));
    const matchesWrong = !state.wrongOnly || result?.correct === false;
    return matchesTopic && matchesWrong;
  });
  if (!filtered.length) {
    questionList.replaceChildren(makeElement(
      "p",
      "empty-state",
      state.wrongOnly ? "还没有答错的题目。答错的选择题会出现在这里。" : "这个知识点下暂时没有题目。",
    ));
    return;
  }

  const groups = new Map();
  for (const item of filtered) {
    if (!groups.has(item.topic)) groups.set(item.topic, []);
    groups.get(item.topic).push(item);
  }
  questionList.replaceChildren(
    ...[...groups].map(([topic, items], index) => createTopicGroup(topic, items, index)),
  );
}

function normalizeQuestionNumber(value) {
  return value.trim()
    .replace(/^(选择题|程序题)\s*/, "")
    .replace(/^第\s*/, "")
    .replace(/\s*题$/, "")
    .replace(/^附加\s*/, "附");
}

for (const button of bankButtons) {
  button.addEventListener("click", () => {
    if (state.kind === button.dataset.bank) return;
    state.kind = button.dataset.bank;
    state.topic = "all";
    state.moduleTopics = null;
    state.moduleProgramNumbers = null;
    state.wrongOnly = false;
    render();
  });
}

viewButtons.forEach(button => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

topicFilter.addEventListener("change", () => {
  if (topicFilter.value === "module" && (state.moduleTopics || state.moduleProgramNumbers)) {
    state.topic = "all";
  } else {
    state.moduleTopics = null;
    state.moduleProgramNumbers = null;
    state.topic = topicFilter.value;
  }
  render();
});

wrongToggle.addEventListener("click", () => {
  if (state.kind !== "choice") return;
  state.wrongOnly = !state.wrongOnly;
  render();
});

jumpForm.addEventListener("submit", event => {
  event.preventDefault();
  const query = normalizeQuestionNumber(numberInput.value);
  const item = questions.find(question => question.number === query);
  if (!item) {
    statusMessage.textContent = "找不到这个题号。";
    statusMessage.classList.add("error");
    return;
  }
  state.kind = item.kind;
  state.topic = item.topic;
  state.moduleTopics = null;
  state.moduleProgramNumbers = null;
  state.wrongOnly = false;
  render();
  requestAnimationFrame(() => {
    const target = document.getElementById(`question-${item.kind}-${item.number}`);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

clearProgressButton.addEventListener("click", clearSavedAnswers);

loadSavedAnswers();
loadCompletedModules();
populateOverview();
renderCourse();
updateProgress();
