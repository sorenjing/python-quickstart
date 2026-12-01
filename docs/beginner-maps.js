const BEGINNER_MAPS = {
  "从第一行代码读起": {
    "src": "learning-maps/first-lines.svg",
    "width": 240,
    "height": 227,
    "summary": "键盘输入和直接写下的文字，都可以用一个名字保存，再交给 print 显示。",
    "code": "name = input()\nprint(name)",
    "input": "李白",
    "output": "李白"
  },
  "数字和运算": {
    "src": "learning-maps/numbers.svg",
    "width": 175,
    "height": 317,
    "summary": "先认出整数、小数等类型。数值经运算产生结果，再按需要控制显示位数。",
    "code": "price = 12.5\nprint(price * 2)",
    "input": "",
    "output": "25.0"
  },
  "字符串、下标和文字处理": {
    "src": "learning-maps/strings.svg",
    "width": 291,
    "height": 202,
    "summary": "字符串是一段有顺序的文字。下标取一个字符，切片取其中一段；也可以按分隔符拆成几段。",
    "code": "text = \"Python\"\nprint(text[0])\nprint(text[0:2])",
    "input": "",
    "output": "P\nPy"
  },
  "列表、元组、集合和字典": {
    "src": "learning-maps/collections.svg",
    "width": 379,
    "height": 177,
    "summary": "一组值可以按位置存为列表或元组，也可以用集合去重，或用字典按键查值。",
    "code": "scores = [72, 85]\nby_name = {\"小李\": 72, \"小王\": 85}\nprint(scores[0], by_name[\"小李\"])",
    "input": "",
    "output": "72 72"
  },
  "比较、真假和条件分支": {
    "src": "learning-maps/branches.svg",
    "width": 348,
    "height": 202,
    "summary": "比较式会得到真或假。分支根据真假决定执行哪一块代码。",
    "code": "score = 72\nif score >= 60:\n    print(\"及格\")\nelse:\n    print(\"未及格\")",
    "input": "",
    "output": "及格"
  },
  "循环、累加和循环控制": {
    "src": "learning-maps/loops.svg",
    "width": 291,
    "height": 227,
    "summary": "同一动作可以重复执行。for 每次从一组数据取一项，while 每次先检查条件。循环里可逐次更新总数。",
    "code": "total = 0\nfor score in [60, 70, 80]:\n    total += score\nprint(total)",
    "input": "",
    "output": "210"
  },
  "函数、参数和返回值": {
    "src": "learning-maps/functions.svg",
    "width": 205,
    "height": 267,
    "summary": "定义函数时先给这段代码起名。调用时把值传进去，函数里的 return 再把结果交回调用处。",
    "code": "def twice(n):\n    return n * 2\n\nprint(twice(5))",
    "input": "",
    "output": "10"
  },
  "函数内外的变量和递归": {
    "src": "learning-maps/scope-recursion.svg",
    "width": 349,
    "height": 202,
    "summary": "每次调用都有自己的参数名。函数也能用更小的问题再次调用自己，到停止条件才直接返回。",
    "code": "def count(n):\n    if n == 0:\n        return 0\n    return 1 + count(n - 1)\n\nprint(count(3))",
    "input": "",
    "output": "3"
  },
  "模块与随机数": {
    "src": "learning-maps/modules.svg",
    "width": 173,
    "height": 267,
    "summary": "模块是一组现成工具。导入 random 后，可以用模块名调用随机函数。",
    "code": "import random\n\nprint(random.randint(3, 3))",
    "input": "",
    "output": "3"
  },
  "异常和报错": {
    "src": "learning-maps/exceptions.svg",
    "width": 205,
    "height": 202,
    "summary": "可能失败的操作放在 try 中。成功时继续执行，失败时交给能匹配该错误的 except。",
    "code": "try:\n    print(int(\"abc\"))\nexcept ValueError:\n    print(\"请输入整数\")",
    "input": "",
    "output": "请输入整数"
  },
  "文件、CSV 和数据组织": {
    "src": "learning-maps/file-data.svg",
    "width": 158,
    "height": 292,
    "summary": "打开文件后，每次能读到一行文字。CSV 以一行为一条记录，简单字段可以按逗号拆开。",
    "code": "line = \"小李,72\"\nname, score = line.split(\",\")\nprint(name, int(score))",
    "input": "",
    "output": "小李 72"
  },
  "输入、输出和数字": {
    "src": "learning-maps/program-input.svg",
    "width": 158,
    "height": 292,
    "summary": "读到的输入先是文字。只有要参与计算的值才转换成数字，计算完成后再决定怎样显示。",
    "code": "price = float(input())\nprint(\"{:.2f}\".format(price * 2))",
    "input": "12.5",
    "output": "25.00"
  },
  "条件和异常": {
    "src": "learning-maps/program-branches.svg",
    "width": 274,
    "height": 227,
    "summary": "先把输入转为能比较的数。转换失败时给提示，成功后再按条件选分支。",
    "code": "try:\n    score = int(input())\n    if score >= 60:\n        print(\"及格\")\n    else:\n        print(\"未及格\")\nexcept ValueError:\n    print(\"请输入整数\")",
    "input": "59",
    "output": "未及格"
  },
  "循环和图形": {
    "src": "learning-maps/program-loops.svg",
    "width": 174,
    "height": 292,
    "summary": "用循环决定画几行。本轮的行号还能决定这一行输出几个字符。",
    "code": "for i in range(1, 4):\n    print(\"*\" * i)",
    "input": "",
    "output": "*\n**\n***"
  },
  "文字和列表": {
    "src": "learning-maps/program-lists.svg",
    "width": 157,
    "height": 317,
    "summary": "把一行文字按空格拆成列表，再逐项转换成数字，才能按数值大小排序。",
    "code": "words = \"10 2 7\".split()\nnumbers = []\nfor word in words:\n    numbers.append(int(word))\nprint(sorted(numbers))",
    "input": "",
    "output": "[2, 7, 10]"
  },
  "函数和递归": {
    "src": "learning-maps/program-functions.svg",
    "width": 284,
    "height": 202,
    "summary": "先确定函数要接收什么和交回什么。需要反复做的小任务可写循环；自己调用自己时要先写停止条件。",
    "code": "def fact(n):\n    if n == 0:\n        return 1\n    return n * fact(n - 1)\n\nprint(fact(3))",
    "input": "",
    "output": "6"
  },
  "随机数": {
    "src": "learning-maps/program-random.svg",
    "width": 158,
    "height": 292,
    "summary": "随机抽取位置后逐个判断是否命中。命中次数除以抽取次数，就得到命中比例。",
    "code": "import random\n\nrandom.seed(42)\nhits = 0\nfor i in range(4):\n    if random.random() < 0.5:\n        hits += 1\nprint(hits / 4)",
    "input": "",
    "output": "0.75"
  },
  "字典和文件": {
    "src": "learning-maps/program-files.svg",
    "width": 174,
    "height": 267,
    "summary": "文件拆出多条记录后，用姓名或商品名作字典的键。遇到同一个键就累计，最后再输出。",
    "code": "totals = {}\nfor line in [\"苹果,2\", \"苹果,3\"]:\n    name, quantity = line.split(\",\")\n    totals[name] = totals.get(name, 0) + int(quantity)\nprint(totals[\"苹果\"])",
    "input": "",
    "output": "5"
  }
};
