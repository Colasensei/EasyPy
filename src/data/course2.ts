import type { Course } from '../types';

export const course2: Course = {
  id: 2,
  title: '第二课',
  subtitle: '分支结构与逻辑判断',
  icon: 'call_split',
  sections: [
    // 2.1 比较运算符与布尔值
    {
      id: '2-1',
      title: '比较运算符与布尔值',
      knowledgePages: [
        [
          { type: 'title', content: '布尔类型——真与假' },
          { type: 'text', content: '在编程中，经常需要判断"是"或"否"——比如"这个数大于10吗？""密码正确吗？""成绩及格了吗？"。这些问题的答案只有两种可能：真（True）或假（False）。' },
          { type: 'subtitle', content: '布尔类型的两个值' },
          { type: 'text', content: 'Python 用 bool 类型来表示真和假。bool 只有两个值：' },
          { type: 'text', content: 'True：表示"真""是""正确""成立"。' },
          { type: 'text', content: 'False：表示"假""否""错误""不成立"。' },
          { type: 'text', content: '注意：True 和 False 的首字母必须大写！写成 true 或 false 会报错。' },
          { type: 'subtitle', content: '布尔值的来源' },
          { type: 'text', content: '布尔值通常来自"比较运算"的结果。你对两个数据做比较，结果要么是 True，要么是 False。' },
          { type: 'code', content: 'print(5 > 3)    # True（5大于3成立）\nprint(5 < 3)    # False（5小于3不成立）\nprint(10 == 10) # True（10等于10成立）', language: 'python' },
          { type: 'subtitle', content: 'bool() 函数——看一个值是真还是假' },
          { type: 'text', content: '在 Python 中，每个值都有"真值"：' },
          { type: 'text', content: '数字 0 的布尔值是 False，任何非0数字的布尔值是 True。' },
          { type: 'text', content: '空字符串 "" 的布尔值是 False，任何非空字符串的布尔值是 True。' },
          { type: 'code', content: 'print(bool(0))       # False\nprint(bool(1))       # True\nprint(bool(-5))      # True\nprint(bool(""))      # False\nprint(bool("Hello")) # True', language: 'python' },
        ],
        [
          { type: 'title', content: '比较运算符' },
          { type: 'text', content: '比较运算符用来比较两个数据之间的关系，结果一定是布尔值（True 或 False）。Python 共有6种比较运算符：' },
          { type: 'subtitle', content: '六大比较运算符' },
          { type: 'text', content: '1. == 等于：判断两个值是否相等。注意是两个等号，不是数学中的一个！' },
          { type: 'code', content: 'print(5 == 5)   # True\nprint(5 == 3)   # False\nprint("ab" == "ab")  # True（字符串也可以比较相等）', language: 'python' },
          { type: 'text', content: '2. != 不等于：判断两个值是否不相等。' },
          { type: 'code', content: 'print(5 != 3)   # True（5不等于3成立）\nprint(5 != 5)   # False（5不等于5不成立）', language: 'python' },
          { type: 'text', content: '3. > 大于：判断左边是否大于右边。' },
          { type: 'text', content: '4. < 小于：判断左边是否小于右边。' },
          { type: 'text', content: '5. >= 大于等于：判断左边是否大于或等于右边。' },
          { type: 'text', content: '6. <= 小于等于：判断左边是否小于或等于右边。' },
          { type: 'code', content: 'print(10 > 5)    # True\nprint(10 >= 10)  # True（大于等于，等于也算成立）\nprint(3 <= 1)    # False', language: 'python' },
          { type: 'tip', content: '最容易犯的错误：把 ==（等于）写成 =（赋值）。= 是赋值运算符，== 才是比较运算符。在 if 条件中尤其要注意！' },
        ],
        [
          { type: 'title', content: '比较运算符的应用' },
          { type: 'subtitle', content: '连比写法（Python 独有）' },
          { type: 'text', content: 'Python 支持一种非常直观的"连比"写法，这在其他语言中很少见：' },
          { type: 'code', content: 'x = 15\nprint(10 < x < 20)   # True（等价于 x > 10 and x < 20）\nprint(1 <= x <= 10) # False', language: 'python' },
          { type: 'subtitle', content: '字符串也可以比较' },
          { type: 'text', content: '字符串按字母顺序（其实是 Unicode 编码顺序）比较大小：' },
          { type: 'code', content: 'print("a" < "b")     # True（a在b前面）\nprint("apple" > "banana")  # False（a在b前面）', language: 'python' },
          { type: 'subtitle', content: '比较运算在程序中的作用' },
          { type: 'text', content: '比较运算最主要的作用是作为"条件"出现在 if 语句中，让程序能根据不同情况执行不同的代码。这是下一节要学的内容。' },
        ],
      ],
      choiceQuestions: [
        {
          id: '2-1-c1',
          question: '表达式 5 > 3 的结果是什么？',
          options: ['5', '3', 'True', 'False'],
          answer: 2,
          explanation: '比较运算符 > 的结果是布尔值。5 确实大于 3，所以结果为 True。',
        },
        {
          id: '2-1-c2',
          question: '判断 x 等于 10 的正确写法是？',
          options: ['x = 10', 'x == 10', 'x != 10', 'x equals 10'],
          answer: 1,
          explanation: '== 是比较运算符（判断是否相等），= 是赋值运算符（把值赋给变量）。判断相等必须用 ==。',
        },
        {
          id: '2-1-c3',
          question: 'bool(0) 的结果是什么？',
          options: ['True', 'False', '0', '报错'],
          answer: 1,
          explanation: '数字 0 的布尔值是 False。任何非0数字的布尔值才是 True。',
        },
      ],
      taskQuestion: {
        id: '2-1-task',
        title: '任务7：比较大小',
        description: '输入两个整数 a 和 b，分别输出 a > b、a == b、a < b 的比较结果。',
        template: `a = int(input())
b = int(input())
print("a > b:", a > b)
print("a == b:", a == b)
print("a < b:", a < b)`,
        checkType: 'output_match',
        expectedOutput: '',
      },
    },

    // 2.2 单分支与双分支
    {
      id: '2-2',
      title: '单分支与双分支',
      knowledgePages: [
        [
          { type: 'title', content: 'if 语句——让程序做判断' },
          { type: 'text', content: '前面我们写的程序都是"一条路走到黑"——从第一行按顺序执行到最后一行。但现实中我们经常需要根据条件做出选择："如果下雨就带伞""如果及格就通过，否则补考"。' },
          { type: 'text', content: 'if 语句就是让程序具备"判断能力"的关键。if 是英文"如果"的意思。' },
          { type: 'subtitle', content: '单分支结构：if' },
          { type: 'text', content: '最基本的 if 语句格式：满足条件就执行某段代码，不满足就跳过。' },
          { type: 'code', content: 'if 条件:\n    条件成立时执行的代码\n    （缩进！缩进！缩进！）', language: 'python' },
          { type: 'text', content: '关键语法要点：' },
          { type: 'text', content: 'if 后面必须跟一个条件表达式（结果是 True 或 False）。' },
          { type: 'text', content: '条件后面必须跟一个英文冒号 : ，千万不能忘！' },
          { type: 'text', content: '条件成立时要执行的代码必须缩进（通常4个空格）。' },
          { type: 'code', content: 'score = 85\nif score >= 60:\n    print("恭喜你，及格了！")\n    print("继续加油！")\nprint("程序结束")  # 这句没缩进，不受if控制', language: 'python' },
          { type: 'tip', content: '冒号 : 和缩进是 Python if 语句的灵魂。没有冒号会报语法错误，没有缩进代码就不属于 if 语句。' },
        ],
        [
          { type: 'title', content: '双分支结构：if-else' },
          { type: 'text', content: '很多时候，我们不仅需要在条件成立时做一件事，还需要在条件不成立时做另一件事。这时就用 if-else（如果……否则……）。' },
          { type: 'code', content: 'if 条件:\n    条件成立时执行的代码\nelse:\n    条件不成立时执行的代码', language: 'python' },
          { type: 'text', content: 'else 是"否则"的意思。if 和 else 的缩进必须在同一层级。' },
          { type: 'code', content: 'score = 55\nif score >= 60:\n    print("及格！")\nelse:\n    print("不及格，需要努力！")\n# 输出：不及格，需要努力！', language: 'python' },
          { type: 'subtitle', content: 'if-else 执行流程图' },
          { type: 'diagram', content: '判断条件 → True → 执行if代码块 → 继续\n              → False → 执行else代码块 → 继续' },
          { type: 'text', content: 'if-else 保证两个代码块有且只有一个会被执行。程序先判断条件，条件为 True 就执行 if 块跳过 else 块；条件为 False 就跳过 if 块执行 else 块。' },
          { type: 'tip', content: 'else 后面也要加冒号 : ，else 下面的代码也要缩进。else 不能单独出现，必须有对应的 if。' },
        ],
        [
          { type: 'title', content: 'if 语句的常见陷阱' },
          { type: 'subtitle', content: '陷阱1：混淆 = 和 ==' },
          { type: 'code', content: '# 错误写法：\nif x = 10:   # 这是赋值，不是比较！会报错或结果不对\n    ...\n\n# 正确写法：\nif x == 10:  # 这才是判断是否相等\n    ...', language: 'python' },
          { type: 'subtitle', content: '陷阱2：缩进不一致' },
          { type: 'code', content: '# 错误写法：\nif x > 10:\n    print("大")\n  print("于10")  # 缩进不一致，会报错\n\n# 正确写法：\nif x > 10:\n    print("大")\n    print("于10")  # 缩进一致', language: 'python' },
          { type: 'subtitle', content: '陷阱3：忘记冒号' },
          { type: 'code', content: 'if x > 10   # 错误：少了冒号\n    print("大")\n\nif x > 10:  # 正确\n    print("大")', language: 'python' },
        ],
      ],
      choiceQuestions: [
        {
          id: '2-2-c1',
          question: 'Python 中 if 语句的条件后面必须跟什么符号？',
          options: ['分号 ;', '冒号 :', '逗号 ,', '句号 .'],
          answer: 1,
          explanation: 'if 条件后面必须跟英文冒号 :。这是 Python 语法的强制要求。',
        },
        {
          id: '2-2-c2',
          question: '以下代码 x=8 时输出什么？\nif x > 10:\n    print("大")\nelse:\n    print("小")',
          options: ['大', '小', '大小', '无输出'],
          answer: 1,
          explanation: '8 > 10 是 False，所以执行 else 分支，输出"小"。',
        },
        {
          id: '2-2-c3',
          question: '关于缩进，以下说法正确的是？',
          options: ['缩进可有可无', '同一代码块缩进必须一致', '缩进只能用空格', '缩进只能用Tab'],
          answer: 1,
          explanation: '同一层级的代码缩进必须一致（同数量的空格或同样的Tab），否则会报 IndentationError。可以用空格也可以用Tab，但不能混用。',
        },
      ],
      taskQuestion: {
        id: '2-2-task',
        title: '任务8：及格判断',
        description: '输入一个分数（整数），判断是否及格（≥60分）。如果及格输出"及格"，否则输出"不及格"。',
        template: `score = int(input("请输入分数："))
if score >= 60:
    print("及格")
else:
    print("不及格")`,
        checkType: 'output_match',
        expectedOutput: '',
      },
    },

    // 2.3 多分支与逻辑运算符
    {
      id: '2-3',
      title: '多分支与逻辑运算符',
      knowledgePages: [
        [
          { type: 'title', content: '多分支结构：if-elif-else' },
          { type: 'text', content: '生活中经常需要从多个选项中选一个："如果分数 ≥ 90 给 A，≥ 75 给 B，≥ 60 给 C，否则给 D"。这种"多选一"的场景就需要多分支结构。' },
          { type: 'subtitle', content: 'if-elif-else 语法' },
          { type: 'code', content: 'if 条件1:\n    代码块1\nelif 条件2:\n    代码块2\nelif 条件3:\n    代码块3\nelse:\n    代码块4（以上条件都不满足时执行）', language: 'python' },
          { type: 'text', content: 'elif 是 "else if" 的缩写，意思是"否则如果"。elif 可以有任意多个，也可以没有。else 是可选的，放在最后。' },
          { type: 'text', content: '执行规则：从上到下依次检查每个条件。一旦某个条件为 True，就执行对应的代码块，然后跳过整个 if-elif-else 结构。如果所有条件都为 False，则执行 else 块（如果有的话）。' },
          { type: 'code', content: 'score = 82\nif score >= 90:\n    print("A")\nelif score >= 75:\n    print("B")    # 82 >= 75 成立，输出 B，后面的跳过\nelif score >= 60:\n    print("C")\nelse:\n    print("D")', language: 'python' },
          { type: 'tip', content: '注意条件的顺序！把范围小的条件放前面，范围大的放后面。比如先判断 >= 90，再判断 >= 75，再判断 >= 60。如果反过来写，就会出错。' },
        ],
        [
          { type: 'title', content: '逻辑运算符' },
          { type: 'text', content: '有时候一个条件不够，需要同时满足多个条件，或者满足其中一个就行。这时就需要逻辑运算符来组合条件。' },
          { type: 'subtitle', content: 'and（与/并且）——所有条件都成立才为True' },
          { type: 'text', content: 'and 连接多个条件，只有当所有条件都为 True 时，整体结果才为 True。类似于"既要……又要……"。' },
          { type: 'code', content: 'print(True and True)    # True\nprint(True and False)   # False\nprint(False and False)  # False\n\n# 判断 x 在 10 到 20 之间：\nif x >= 10 and x <= 20:\n    print("在范围内")', language: 'python' },
          { type: 'subtitle', content: 'or（或/或者）——任一条件成立就为True' },
          { type: 'text', content: 'or 连接多个条件，只要有一个条件为 True，整体结果就为 True。类似于"要么……要么……"或者"或者……或者……"。' },
          { type: 'code', content: 'print(True or False)    # True\nprint(False or False)   # False\n\n# 判断是否是周末：\nif day == "周六" or day == "周日":\n    print("今天是周末！")', language: 'python' },
          { type: 'subtitle', content: 'not（非/取反）——真变假，假变真' },
          { type: 'code', content: 'print(not True)    # False\nprint(not False)   # True\nprint(not (5 > 3)) # False（因为5>3是True，取反后是False）', language: 'python' },
        ],
        [
          { type: 'title', content: '逻辑运算符的优先级与复杂条件' },
          { type: 'subtitle', content: '优先级：not > and > or' },
          { type: 'text', content: '当多种逻辑运算符混合出现时，not 最先计算，然后 and，最后 or。建议使用括号明确优先级，让代码更清晰。' },
          { type: 'code', content: '# 判断闰年的条件：能被400整除 或 (能被4整除且不能被100整除)\nif year % 400 == 0 or (year % 4 == 0 and year % 100 != 0):\n    print("闰年")', language: 'python' },
          { type: 'subtitle', content: '复杂条件组合示例' },
          { type: 'text', content: '判断一个字符是否是大写字母：ch.isupper()（字符串方法，后面会学）' },
          { type: 'text', content: '判断一个数是否在某个区间内：x >= 10 and x <= 20（或写成 10 <= x <= 20）' },
          { type: 'text', content: '判断是否为3或5的倍数：n % 3 == 0 or n % 5 == 0' },
          { type: 'text', content: '判断既不是3也不是5的倍数：not (n % 3 == 0 or n % 5 == 0) 或 n % 3 != 0 and n % 5 != 0' },
          { type: 'tip', content: '逻辑运算符是中考的重点考点。记住：and 是"并且"（必须全满足），or 是"或者"（满足一个就行），not 是"取反"。' },
        ],
      ],
      choiceQuestions: [
        {
          id: '2-3-c1',
          question: 'score=75 时，以下代码输出什么？\nif score>=90: print("A")\nelif score>=75: print("B")\nelse: print("C")',
          options: ['A', 'B', 'C', '无输出'],
          answer: 1,
          explanation: '75 >= 90 不成立，检查下一个条件。75 >= 75 成立（大于等于），输出 B，然后跳过后续分支。',
        },
        {
          id: '2-3-c2',
          question: '条件"x 在 10 到 20 之间（含两端）"的正确写法是？',
          options: ['10 < x < 20', 'x >= 10 and x <= 20', 'x >= 10 or x <= 20', 'x > 10 and x < 20'],
          answer: 1,
          explanation: 'x >= 10 and x <= 20 正确表达了"在10到20之间含两端"。选项A不含两端，选项C用or意思完全不同，选项D也不含两端。',
        },
        {
          id: '2-3-c3',
          question: 'not (5 > 3) 的结果是什么？',
          options: ['True', 'False', '5', '3'],
          answer: 1,
          explanation: '5 > 3 是 True，not True 是 False。',
        },
      ],
      taskQuestion: {
        id: '2-3-task',
        title: '任务9：成绩等级评定',
        description: '输入一个成绩（0-100的整数），输出对应的等级：≥90→A，≥75→B，≥60→C，<60→D。',
        template: `score = int(input("请输入成绩："))
if score >= 90:
    print("A")
elif score >= 75:
    print("B")
elif score >= 60:
    print("C")
else:
    print("D")`,
        checkType: 'output_match',
        expectedOutput: '',
      },
    },
  ],
  ojProblems: [
    {
      id: 'OJ-2-1',
      title: '奇偶数判断',
      description: '输入一个整数，如果它是奇数输出 Odd，如果是偶数输出 Even。',
      inputFormat: '一行，一个整数。',
      outputFormat: 'Odd 或 Even。',
      sampleInput: '7',
      sampleOutput: 'Odd',
      testCases: [
        { input: '7', expectedOutput: 'Odd' },
        { input: '12', expectedOutput: 'Even' },
        { input: '0', expectedOutput: 'Even' },
      ],
      solution: 'n = int(input())\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")',
      solutionExplanation: '判断奇偶的核心：n % 2。余数为0是偶数，余数为1是奇数。注意：0 % 2 = 0，所以0被判定为偶数，这在数学上也是正确的。',
    },
    {
      id: 'OJ-2-2',
      title: '闰年判断',
      description: '输入一个年份，判断是否为闰年。闰年条件：能被400整除，或者（能被4整除且不能被100整除）。是闰年输出 Yes，否则输出 No。',
      inputFormat: '一行，一个正整数年份。',
      outputFormat: 'Yes 或 No。',
      sampleInput: '2000',
      sampleOutput: 'Yes',
      testCases: [
        { input: '2000', expectedOutput: 'Yes' },
        { input: '2024', expectedOutput: 'Yes' },
        { input: '1900', expectedOutput: 'No' },
        { input: '2023', expectedOutput: 'No' },
      ],
      solution: 'year = int(input())\nif year % 400 == 0 or (year % 4 == 0 and year % 100 != 0):\n    print("Yes")\nelse:\n    print("No")',
      solutionExplanation: '闰年规则两个条件：①能被400整除（year % 400 == 0）②能被4整除但不能被100整除（year % 4 == 0 and year % 100 != 0）。两者用 or 连接。注意：1900年能被4整除也能被100整除，但不是闰年。',
    },
    {
      id: 'OJ-2-3',
      title: '三个数最大值',
      description: '输入三个整数，输出其中最大的那个数。',
      inputFormat: '一行，三个整数，空格隔开。',
      outputFormat: '一行，最大的整数。',
      sampleInput: '10 25 8',
      sampleOutput: '25',
      testCases: [
        { input: '10 25 8', expectedOutput: '25' },
        { input: '5 5 5', expectedOutput: '5' },
        { input: '100 50 75', expectedOutput: '100' },
      ],
      solution: 'a, b, c = map(int, input().split())\nif a >= b and a >= c:\n    print(a)\nelif b >= a and b >= c:\n    print(b)\nelse:\n    print(c)',
      solutionExplanation: '思路：依次比较。先假设 a 最大，如果 a ≥ b 且 a ≥ c，则 a 最大；否则检查 b 是否最大；如果都不是，那 c 就是最大的。也可以用内置函数 max(a, b, c) 一行搞定。',
    },
  ],
};
