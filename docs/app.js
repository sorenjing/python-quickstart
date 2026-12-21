const questions = JSON.parse(document.querySelector("#exam-data").textContent);
const banks = {
  choice: questions.filter(question => question.kind === "choice"),
  program: questions.filter(question => question.kind === "program"),
};
const courseModules = [
  {
    id: "basics",
    title: "基础与输入输出",
    summary: "认识 Python 程序、变量、输入和输出。",
    objective: "能读写简单脚本，获取输入并按要求输出结果。",
    rules: [
      ".py 是常用源文件扩展名；Python 按顺序执行语句，变量赋值不需要先声明类型。",
      "单行注释用 #；变量名不能以数字开头，关键字不能作为变量名。",
      "input() 得到字符串，计算前按题意用 int() 或 float() 转换。",
      "print() 负责输出；字符串格式化时注意占位符和空格。",
      "eval() 会解析并执行表达式，普通输入转换优先使用 int() 或 float()。",
    ],
    example: {
      code: 'name = input()\nage = int(input())\nprint("{} 明年 {} 岁".format(name, age + 1))',
      input: "小林\n18",
      explanation: [
        "input() 读入的内容是字符串；int() 把年龄转换成整数，才能进行加法。",
        "age + 1 先算出下一年的年龄，format() 再把姓名和年龄放入两个占位符。",
      ],
      output: "小林 明年 19 岁",
    },
    additionalExamples: [
      {
        title: "格式化小数位",
        code: 'price = 12.5\nprint("价格：{:.2f}".format(price))',
        output: "价格：12.50",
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
    rules: [
      "常见数字类型有 int、float、complex；type() 可查看对象类型，int() 和 float() 可转换兼容的数字文本。",
      "/ 是普通除法，// 是整除，% 求余，** 表示乘方。",
      "括号优先级最高；乘除和乘方等运算要按 Python 的运算优先级判断。",
      "bin()、oct()、hex() 分别生成二、八、十六进制表示；复数可用 .real 和 .imag 取实部、虚部。",
      "除法前检查分母是否为 0；round(x, n) 做数值舍入，固定显示 n 位小数应使用格式化。",
      "数学公式先拆出中间量再计算；单位换算、百分率和向上取整要按题意处理，可从 math 导入 ceil。",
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
    rules: [
      "if、elif、else 按顺序选择第一个成立的分支。",
      "比较运算可以连写，例如 0 <= score <= 100。",
      "and 和 or 会短路；可以用 not、and、or 组合条件。",
      "范围判断要明确上下界，避免边界值遗漏或重复；必要时先判断输入是否有效。",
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
    rules: [
      "range(start, stop) 会生成从 start 到 stop 前一位的整数。",
      "while 循环体内要更新条件相关变量，确保循环能够结束。",
      "break 结束循环，continue 跳过本轮；循环 else 在没有 break 时执行。",
      "双层循环中，内层循环通常为每个外层元素重复执行。",
      "a, b = b, a 可同时交换两个变量；random.seed() 可固定伪随机序列，randrange() 的右边界不包含在内。",
      "累计和或乘积要在循环外初始化；循环范围是否包含终点，要看 range 的 stop 参数和题意。",
      "素数判断先排除小于 2 的数，再找因子；欧几里得算法每轮更新 a, b = b, a % b。",
      "取十进制数字可用 % 10 取末位、// 10 去掉末位；重复处理时要明确输出顺序。",
      "图形题先列出每行的空格数和字符数，再用循环控制对齐；衰减级数要确认小于阈值的项是否计入。",
      "蒙特卡罗估算按命中比例近似面积；固定随机种子便于复现，边界条件按题面处理。",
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
        code: "import random\nrandom.seed(7)\nnumber = random.randrange(1, 7)  # 可能是 1 到 6",
        output: "randrange(1, 7) 不会生成 7。",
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
    rules: [
      "序列索引从 0 开始；切片右边界不包含在结果中。",
      "字符串不可原地修改；split()、join()、replace() 和大小写方法常用于文本处理。",
      "列表可以增删改；b = a.copy() 创建浅拷贝，b = a 只会让两个名字引用同一个列表。",
      "sorted(list) 返回新列表，list.sort() 会原地排序；二维列表可看作由多个列表组成。",
      "元组可用于打包与解包；ord() 与 chr() 可在字符和 Unicode 码点之间转换。",
      "insert(index, value) 在指定位置插入，append(value) 加到末尾；del 和切片可删除连续元素。",
      "列表可用 + 拼接、* 重复；set 可去重，配合 sorted 可得到稳定的排序结果。",
      "字符串 replace() 返回新字符串；split() 拆分文本时留意前导零和分隔符。",
      "统计题按结束标记收集数据后再排序；均值、中位数和方差的定义及空输入处理要按题目要求。",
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
    title: "字典与数据整理",
    summary: "用键值对查找、更新、遍历和统计数据。",
    objective: "能用字典完成计数、分组和按键查询。",
    rules: [
      "字典以 key:value 保存数据；key 用于查找对应的 value。",
      "get(key, default) 可在键不存在时提供默认值。",
      "遍历 items() 可同时获取键和值；重复键赋值会更新原值。",
      "计数题常用“读取旧值或 0，再加 1”的模式；可用 keys()、values()、items() 查看不同部分。",
      "用 in 检查键是否存在；字典字面量中的重复键会保留最后一次赋值，按题意决定是否覆盖。",
      "list(d.keys()) 可将键视图转成列表，sum(d.values()) 可累计数值；分组计数时用原值作为新字典的键。",
      "多行查询题要按规定顺序读取键和值；命中后可 break，缺失键时先判断再取值。",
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
    rules: [
      "def 定义函数；调用时可使用位置参数或关键字参数。",
      "print() 显示内容，return 把结果交还调用者；两者用途不同。",
      "函数内赋值通常创建局部名字；列表等可变对象的修改要特别留意。",
      "递归必须有明确的基本情况，并让每次调用朝基本情况推进。",
      "汉诺塔把 n 个盘拆成三步：先移开 n-1 个盘，移动最大盘，再把 n-1 个盘移到目标柱。",
      "函数尽量完成一个清楚的任务，通过参数输入、return 输出结果。",
      "lambda 可写简短函数；排序时可用 key 指定比较依据。",
      "默认参数在调用者省略该实参时使用；*args 可接收任意数量的位置参数，形成元组。",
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
    rules: [
      "import 用于导入模块；标准库功能通常不需要额外安装。",
      "try / except 捕获指定异常；尽量只处理预期会发生的错误。",
      "with open(...) 可在代码块结束后自动关闭文件。",
      "read()、readline()、write() 会从或向当前文件位置操作；读写时关注模式、路径和编码。",
      "CSV 题还需按行与列处理数据；文本编码要与文件实际编码匹配。",
      "math.factorial() 等标准库函数可直接导入使用；先确认输入属于函数定义域。",
      "数值转换可能触发 ValueError；把可能失败的转换放在 try 中，成功后再计算和格式化。",
      "CSV 可用 csv.reader 逐行处理；文本文件按题目编码打开，逐行去掉换行后再拆列和筛选。",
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
  const root = makeElement("div", "map-root", "Python 期末考纲");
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
    nextModule ? `从第 ${String(courseModules.indexOf(nextModule) + 1).padStart(2, "0")} 章继续：${nextModule.title}` : "8 章已完成，可选择任一章节复习",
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
      makeElement("span", "module-count", `${module.topics.length} 个选择题考点 · ${choiceCount} 道选择题 · ${programCount} 道程序题`),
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

  const rules = makeElement("ul", "lesson-rules");
  for (const rule of module.rules) rules.append(makeElement("li", "", rule));
  lesson.push(createLessonSection("本章要掌握", rules));

  const example = makeElement("div", "lesson-example");
  appendLessonExample(example, module.example, "主示例");
  (module.additionalExamples || []).forEach((item, index) => {
    appendLessonExample(example, item, item.title || `补充示例 ${index + 1}`);
  });
  lesson.push(createLessonSection("看一个例子", example));

  const topics = makeElement("div", "lesson-topics");
  for (const topic of module.topics) {
    const count = banks.choice.filter(item => item.topic === topic).length;
    const button = makeElement("button", "lesson-topic", `${topic} · ${count} 题`);
    button.type = "button";
    button.addEventListener("click", () => openTopicPractice(topic));
    topics.append(button);
  }
  lesson.push(createLessonSection("本章关联选择题考点", topics));

  const programTopics = makeElement("div", "lesson-topics");
  for (const topic of new Set(relatedPrograms.map(item => item.topic))) {
    const count = relatedPrograms.filter(item => item.topic === topic).length;
    const button = makeElement("button", "lesson-topic", `${topic} · ${count} 题`);
    button.type = "button";
    button.addEventListener("click", () => openProgramTopicPractice(topic));
    programTopics.append(button);
  }
  lesson.push(createLessonSection(`本章关联程序题考点 · ${relatedPrograms.length} 题`, programTopics));

  const actions = makeElement("div", "lesson-actions");
  const practice = makeElement("button", "primary", `练本章选择题 · ${relatedQuestions.length} 题`);
  practice.type = "button";
  practice.addEventListener("click", () => openModulePractice(module));
  const programs = makeElement("button", "", `练本章程序题 · ${relatedPrograms.length} 题`);
  programs.type = "button";
  programs.addEventListener("click", () => openModuleProgramPractice(module));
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
  actions.append(practice, programs, allPrograms, completionButton);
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
