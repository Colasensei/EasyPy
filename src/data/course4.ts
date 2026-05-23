import type { Course } from '../types';

export const course4: Course = {
  id: 4,
  title: '第四课',
  subtitle: '综合应用与算法初步',
  icon: 'psychology',
  sections: [
    // 4.1 循环嵌套
    {
      id: '4-1',
      title: '循环嵌套',
      knowledgePages: [
        [
          { type: 'title', content: '循环嵌套——循环里面套循环' },
          { type: 'text', content: '就像俄罗斯套娃——大娃娃里面装着小娃娃。循环嵌套就是在一个循环的里面再写一个循环。外面的是"外层循环"，里面的是"内层循环"。' },
          { type: 'subtitle', content: '循环嵌套的基本格式' },
          { type: 'code', content: 'for i in range(外层次数):\n    for j in range(内层次数):\n        # 内层循环体（缩进两级）\n        print(i, j)', language: 'python' },
          { type: 'subtitle', content: '执行规律' },
          { type: 'text', content: '外层循环每执行1次，内层循环就要完整地执行一轮（所有次数）。' },
          { type: 'text', content: '总执行次数 = 外层次数 × 内层次数。' },
          { type: 'text', content: '比如外层3次、内层4次，内层代码总共执行 3×4=12 次。' },
          { type: 'code', content: 'for i in range(3):       # 外层：i=0,1,2\n    for j in range(4):   # 内层：j=0,1,2,3\n        print(i, j)\n# 输出顺序：(0,0)(0,1)(0,2)(0,3)(1,0)(1,1)(1,2)(1,3)(2,0)(2,1)(2,2)(2,3)', language: 'python' },
          { type: 'tip', content: '循环嵌套的关键是理解"外层走一步，内层跑一圈"。把外层想象成时钟的时针（慢），内层想象成分针（快）。' },
        ],
        [
          { type: 'title', content: '经典应用：九九乘法表' },
          { type: 'text', content: '九九乘法表是循环嵌套最经典的例子。外层控制行（被乘数），内层控制列（乘数）。' },
          { type: 'code', content: 'for i in range(1, 10):       # 外层：行，1到9\n    for j in range(1, i+1): # 内层：列，第i行有i列\n        print(i, "×", j, "=", i*j, end="  ")\n    print()  # 每行结束后换行', language: 'python' },
          { type: 'text', content: '注意：内层的 range(1, i+1) 让每行的列数等于行号——第1行1列，第2行2列……正是乘法表的三角形状。' },
          { type: 'subtitle', content: '循环嵌套的常见应用场景' },
          { type: 'text', content: '1. 打印图形：星号三角形、矩形、菱形等。' },
          { type: 'text', content: '2. 穷举组合：遍历所有可能的组合，如"百钱买百鸡"。' },
          { type: 'text', content: '3. 二维数据处理：处理表格、矩阵等。' },
          { type: 'text', content: '4. 排序算法：冒泡排序、选择排序等（中考不要求，了解即可）。' },
        ],
        [
          { type: 'title', content: '循环嵌套的注意事项' },
          { type: 'subtitle', content: '1. 缩进必须正确' },
          { type: 'text', content: '外层循环的代码缩进一级，内层循环的代码缩进两级。缩进错了，逻辑就错了。' },
          { type: 'code', content: '# 错误：内层缩进不对\nfor i in range(3):\nprint("*")          # 没缩进，不属于循环\n    for j in range(3):\n    print("*")      # 缩进不一致', language: 'python' },
          { type: 'subtitle', content: '2. 循环变量不要混淆' },
          { type: 'text', content: '通常外层用 i，内层用 j（这是惯例）。不要内外层用同一个变量名，否则内层会覆盖外层的值。' },
          { type: 'subtitle', content: '3. print() 的 end 参数' },
          { type: 'text', content: '在打印图形时，print("*", end="") 可以在输出星号后不换行（默认 end="\\n" 会换行）。单独 print() 输出一个换行。' },
          { type: 'code', content: '# 打印 3×4 的星号矩形\nfor i in range(3):\n    for j in range(4):\n        print("*", end="")  # 不换行\n    print()  # 一行结束，换行\n# 输出：\n# ****\n# ****\n# ****', language: 'python' },
        ],
      ],
      choiceQuestions: [
        {
          id: '4-1-c1',
          question: '外层3次、内层4次的循环嵌套，内层代码共执行多少次？',
          options: ['7次', '12次', '3次', '4次'],
          answer: 1,
          explanation: '总执行次数 = 外层3次 × 内层4次 = 12次。外层每执行1次，内层完整执行4次。',
        },
        {
          id: '4-1-c2',
          question: '循环嵌套中，内层循环的缩进应该怎样？',
          options: ['和外层一样', '比外层多一级缩进', '比外层少一级缩进', '不需要缩进'],
          answer: 1,
          explanation: '内层循环是外层循环的"下属"，缩进要比外层多一级（再多4个空格或1个Tab）。',
        },
        {
          id: '4-1-c3',
          question: '以下哪个问题最适合用循环嵌套解决？',
          options: ['判断奇偶', '百钱买百鸡', '求1到100的和', '判断闰年'],
          answer: 1,
          explanation: '百钱买百鸡需要穷举公鸡数和母鸡数的所有组合（两层循环），最适合循环嵌套。其他问题单层循环或判断就够了。',
        },
      ],
      taskQuestion: {
        id: '4-1-task',
        title: '任务13：九九乘法表（前三行）',
        description: '使用循环嵌套输出九九乘法表的前三行（即被乘数 1、2、3）。格式如：1×1=1  1×2=2  ...',
        template: `for i in range(1, 4):
    for j in range(1, i + 1):
        print(i, "×", j, "=", i * j, end="  ")
    print()`,
        checkType: 'output_match',
        expectedOutput: '1 × 1 = 1  \n2 × 1 = 2  2 × 2 = 4  \n3 × 1 = 3  3 × 2 = 6  3 × 3 = 9  ',
      },
    },

    // 4.2 穷举法与标记变量
    {
      id: '4-2',
      title: '穷举法与标记变量',
      knowledgePages: [
        [
          { type: 'title', content: '穷举法——暴力破解的智慧' },
          { type: 'text', content: '穷举法（也叫枚举法）是最朴素、最直观的算法思想：把所有的可能情况都列出来，一个一个检查，找到符合条件的答案。' },
          { type: 'subtitle', content: '穷举法的三个步骤' },
          { type: 'text', content: '步骤1：确定搜索范围（哪些是可能的情况）。' },
          { type: 'text', content: '步骤2：逐个检查（用循环遍历每种可能）。' },
          { type: 'text', content: '步骤3：用条件判断筛选（找到满足条件的）。' },
          { type: 'subtitle', content: '经典例题：判断质数（素数）' },
          { type: 'text', content: '质数（素数）是指除了1和它本身以外，不能被其他任何正整数整除的数。比如：2、3、5、7、11、13……' },
          { type: 'text', content: '判断思路：对于数 n，尝试用 2 到 n-1 之间的每个数去除它。如果有一个能整除，n 就不是质数；如果都不能整除，n 就是质数。' },
          { type: 'code', content: 'n = 17\nfor i in range(2, n):\n    if n % i == 0:\n        print("不是质数")\n        break\nelse:\n    print("是质数")  # for-else 用法', language: 'python' },
          { type: 'tip', content: '穷举法的优点：简单易懂，不会漏掉答案。缺点：如果范围太大，速度会很慢。但对于数据量小的问题（中考范围），穷举法完全够用。' },
        ],
        [
          { type: 'title', content: '标记变量（Flag）——记录状态' },
          { type: 'text', content: '有时候在循环中我们需要"记住某件事是否发生过"。比如"是否找到了因数"——这就需要标记变量。' },
          { type: 'subtitle', content: '什么是标记变量？' },
          { type: 'text', content: '标记变量（Flag，旗帜）是一个布尔型变量，用来记录某种状态。通常命名为 flag、found、is_prime 等。' },
          { type: 'subtitle', content: '标记变量的经典模式' },
          { type: 'code', content: '# 判断质数（用标记变量）\nn = 17\nis_prime = True  # 步骤1：先假设是质数\nfor i in range(2, n):\n    if n % i == 0:\n        is_prime = False  # 步骤2：发现因数，推翻假设\n\nif is_prime:      # 步骤3：根据标记输出结果\n    print("Yes")\nelse:\n    print("No")', language: 'python' },
          { type: 'text', content: '标记变量模式的要点：' },
          { type: 'text', content: '初始值一般是 True（假设成立/找到了）或 False（假设不成立/没找到）。' },
          { type: 'text', content: '在循环中一旦发现不符合条件的情况，立即修改标记。' },
          { type: 'text', content: '循环结束后根据标记的值做不同处理。' },
          { type: 'tip', content: '标记变量就像"开关"——先设定一个初始状态，遇到特定情况就翻转它。这是编程中非常常用的技巧。' },
        ],
        [
          { type: 'title', content: '穷举法进阶：百钱买百鸡' },
          { type: 'text', content: '这是一个经典的穷举法问题：100元买100只鸡，公鸡5元/只，母鸡3元/只，小鸡1元3只。问有多少种买法？' },
          { type: 'subtitle', content: '分析思路' },
          { type: 'text', content: '设公鸡 x 只，母鸡 y 只，则小鸡 z = 100 - x - y 只。' },
          { type: 'text', content: '约束条件：5x + 3y + z/3 = 100，且 z 必须是3的倍数。' },
          { type: 'text', content: '穷举范围：公鸡最多 100/5 = 20 只，母鸡最多 100/3 ≈ 33 只。' },
          { type: 'code', content: 'for x in range(0, 21):        # 公鸡 0~20\n    for y in range(0, 34):    # 母鸡 0~33\n        z = 100 - x - y\n        if z >= 0 and z % 3 == 0 and 5*x + 3*y + z//3 == 100:\n            print(f"公鸡{x}只 母鸡{y}只 小鸡{z}只")', language: 'python' },
          { type: 'text', content: '两层循环穷举公鸡和母鸡的数量，小鸡数量自动确定，然后检查是否满足金额条件。' },
          { type: 'tip', content: '这道题是中考常考的综合题，融合了循环嵌套、穷举法、条件判断。务必掌握！' },
        ],
      ],
      choiceQuestions: [
        {
          id: '4-2-c1',
          question: '判断一个数是否为质数，最适合的方法是什么？',
          options: ['顺序计算', '穷举检查', '数学公式', '递归'],
          answer: 1,
          explanation: '判断质数需要逐一检查是否有因数，这正是穷举法的典型应用。中考范围内，穷举检查是最实用的方法。',
        },
        {
          id: '4-2-c2',
          question: '标记变量 flag 通常被初始化为什么？',
          options: ['0', '1', '取决于具体场景', '随便'],
          answer: 2,
          explanation: '标记变量的初始值取决于场景。判断质数时初始为 True（假设是质数），查找元素时初始为 False（假设没找到）。',
        },
        {
          id: '4-2-c3',
          question: '以下哪个是标记变量的典型用法？',
          options: ['累加求和', '记录"是否找到"', '输出结果', '接收输入'],
          answer: 1,
          explanation: '标记变量最常见的用途是记录"是否找到/是否满足条件"这类状态信息，在循环结束后根据标记判断。',
        },
      ],
      taskQuestion: {
        id: '4-2-task',
        title: '任务14：判断质数',
        description: '输入一个正整数 n（n>1），判断它是否为质数。是质数输出 Yes，否则输出 No。要求使用标记变量。',
        template: `n = int(input())
is_prime = True
for i in range(2, n):
    if n % i == 0:
        is_prime = False
if is_prime:
    print("Yes")
else:
    print("No")`,
        checkType: 'output_match',
        expectedOutput: '',
      },
    },

    // 4.3 字符串基础
    {
      id: '4-3',
      title: '字符串基础操作',
      knowledgePages: [
        [
          { type: 'title', content: '字符串到底是什么？' },
          { type: 'text', content: '字符串（String，简称 str）就是一串有序的字符序列。每个字符都有它的位置编号（索引）。Python 中的字符串用单引号或双引号括起来。' },
          { type: 'subtitle', content: '字符串的索引（下标）' },
          { type: 'text', content: '字符串中的每个字符都有一个编号，叫做"索引"或"下标"。索引从 0 开始（不是从1开始！）。' },
          { type: 'code', content: 's = "Python"\n# 索引: 0=P, 1=y, 2=t, 3=h, 4=o, 5=n\nprint(s[0])   # P\nprint(s[1])   # y\nprint(s[5])   # n\nprint(s[-1])  # n（负数索引从末尾倒着数）', language: 'python' },
          { type: 'subtitle', content: 'len() 函数——获取字符串长度' },
          { type: 'code', content: 's = "Hello"\nprint(len(s))   # 5（5个字符）\n\ns = "中国"\nprint(len(s))   # 2（2个字符）', language: 'python' },
          { type: 'subtitle', content: '字符串的遍历' },
          { type: 'text', content: '你可以用 for 循环遍历字符串中的每个字符：' },
          { type: 'code', content: 's = "Hello"\nfor ch in s:\n    print(ch)\n# 依次输出：H, e, l, l, o', language: 'python' },
        ],
        [
          { type: 'title', content: '字符判断方法' },
          { type: 'text', content: 'Python 的字符串提供了一些非常实用的方法，用来判断字符的类型。这些方法是中考的重要考点！' },
          { type: 'subtitle', content: 'ch.isdigit() —— 判断是否是数字字符' },
          { type: 'code', content: 'print("5".isdigit())    # True\nprint("a".isdigit())    # False\nprint("?".isdigit())    # False', language: 'python' },
          { type: 'subtitle', content: 'ch.isupper() —— 判断是否是大写字母' },
          { type: 'code', content: 'print("A".isupper())    # True\nprint("z".isupper())    # False\nprint("5".isupper())    # False（数字不是字母）', language: 'python' },
          { type: 'subtitle', content: 'ch.islower() —— 判断是否是小写字母' },
          { type: 'code', content: 'print("a".islower())    # True\nprint("Z".islower())    # False', language: 'python' },
          { type: 'subtitle', content: 'ch.isalpha() —— 判断是否是字母' },
          { type: 'text', content: '不管是大小写字母，isalpha() 都返回 True。数字和符号返回 False。' },
          { type: 'tip', content: '调用方法的方式是：变量.方法名()。注意方法名后面的括号不能省略！isdigit 是错的，isdigit() 才是对的。' },
        ],
        [
          { type: 'title', content: '字符串操作综合应用' },
          { type: 'subtitle', content: '应用：字符分类统计' },
          { type: 'text', content: '这是中考超级高频的题型：给你一个字符串，统计其中大写字母、小写字母、数字各有多少个。' },
          { type: 'code', content: 's = input()\nupper = 0\nlower = 0\ndigit = 0\nfor ch in s:\n    if ch.isupper():\n        upper += 1\n    elif ch.islower():\n        lower += 1\n    elif ch.isdigit():\n        digit += 1\nprint(upper, lower, digit)', language: 'python' },
          { type: 'subtitle', content: '字符串拼接与重复' },
          { type: 'code', content: '# 拼接\ns = "Hello" + " " + "World"\nprint(s)   # Hello World\n\n# 重复\nprint("=" * 20)   # ====================', language: 'python' },
          { type: 'subtitle', content: '字符串内容判断' },
          { type: 'code', content: 'print("py" in "Python")     # True\nprint("xyz" in "Python")    # False', language: 'python' },
        ],
      ],
      choiceQuestions: [
        {
          id: '4-3-c1',
          question: '"Python"[0] 的值是什么？',
          options: ['P', 'y', 'Python', '0'],
          answer: 0,
          explanation: '字符串索引从0开始，[0] 取第一个字符。所以 "Python"[0] = \'P\'。',
        },
        {
          id: '4-3-c2',
          question: '判断字符 ch 是否为数字，应使用什么方法？',
          options: ['ch == "数字"', 'ch.isdigit()', 'ch.isnumber()', 'ch == int'],
          answer: 1,
          explanation: '字符串的 .isdigit() 方法用来判断字符是否为数字。isnumber() 不是标准方法。注意方法后面要加括号 ()。',
        },
        {
          id: '4-3-c3',
          question: 'len("Hello") 的值是多少？',
          options: ['4', '5', '6', '0'],
          answer: 1,
          explanation: '"Hello" 有5个字符：H, e, l, l, o。所以 len("Hello") = 5。',
        },
      ],
      taskQuestion: {
        id: '4-3-task',
        title: '任务15：字符分类统计',
        description: '输入一个字符串（不含空格），统计其中大写字母、小写字母、数字的个数，空格隔开输出。',
        template: `s = input()
upper = 0
lower = 0
digit = 0
for ch in s:
    if ch.isupper():
        upper += 1
    elif ch.islower():
        lower += 1
    elif ch.isdigit():
        digit += 1
print(upper, lower, digit)`,
        checkType: 'output_match',
        expectedOutput: '',
      },
    },
  ],
  ojProblems: [
    {
      id: 'OJ-4-1',
      title: '百钱买百鸡',
      description: '100元买100只鸡。公鸡5元/只，母鸡3元/只，小鸡1元3只（必须是3的倍数）。输出所有购买方案。',
      inputFormat: '无输入。',
      outputFormat: '每种方案一行，格式：公鸡x只 母鸡y只 小鸡z只。按公鸡数从小到大排列。',
      sampleInput: '(无)',
      sampleOutput: '公鸡0只 母鸡25只 小鸡75只\n公鸡4只 母鸡18只 小鸡78只\n公鸡8只 母鸡11只 小鸡81只\n公鸡12只 母鸡4只 小鸡84只',
      testCases: [
        { input: '', expectedOutput: '公鸡0只 母鸡25只 小鸡75只\n公鸡4只 母鸡18只 小鸡78只\n公鸡8只 母鸡11只 小鸡81只\n公鸡12只 母鸡4只 小鸡84只' },
      ],
      solution: 'for x in range(0, 21):\n    for y in range(0, 34):\n        z = 100 - x - y\n        if z >= 0 and z % 3 == 0 and 5*x + 3*y + z//3 == 100:\n            print(f"公鸡{x}只 母鸡{y}只 小鸡{z}只")',
      solutionExplanation: '穷举公鸡（0~20只）和母鸡（0~33只），小鸡 = 100 - 公鸡 - 母鸡。检查：小鸡数量非负、是3的倍数、总价等于100元。三层检查都满足的才是答案。',
    },
    {
      id: 'OJ-4-2',
      title: '字符分类统计',
      description: '输入一个字符串（不含空格），统计其中字母个数、数字个数、其他字符个数，空格隔开输出。',
      inputFormat: '一行，一个不含空格的字符串。',
      outputFormat: '三个整数，空格隔开（字母数 数字数 其他数）。',
      sampleInput: 'Hello123!@#',
      sampleOutput: '5 3 3',
      testCases: [
        { input: 'Hello123!@#', expectedOutput: '5 3 3' },
        { input: 'ABCabc', expectedOutput: '6 0 0' },
        { input: '12345', expectedOutput: '0 5 0' },
      ],
      solution: 's = input()\nalpha = 0\ndigit = 0\nother = 0\nfor ch in s:\n    if ch.isalpha():\n        alpha += 1\n    elif ch.isdigit():\n        digit += 1\n    else:\n        other += 1\nprint(alpha, digit, other)',
      solutionExplanation: '遍历字符串每个字符，用 isalpha() 判断字母，isdigit() 判断数字，都不满足的就是其他字符。分别用三个计数器累加。',
    },
    {
      id: 'OJ-4-3',
      title: '考拉兹猜想',
      description: '输入一个正整数 n，按考拉兹猜想规则变换：偶数则除以2，奇数则乘3加1，直到变为1。输出变换序列，空格隔开。',
      inputFormat: '一行，一个正整数 n。',
      outputFormat: '一行，变换序列，数字间空格隔开（从 n 开始，到 1 结束）。',
      sampleInput: '6',
      sampleOutput: '6 3 10 5 16 8 4 2 1',
      testCases: [
        { input: '6', expectedOutput: '6 3 10 5 16 8 4 2 1' },
        { input: '1', expectedOutput: '1' },
        { input: '5', expectedOutput: '5 16 8 4 2 1' },
      ],
      solution: 'n = int(input())\nwhile n != 1:\n    print(n, end=" ")\n    if n % 2 == 0:\n        n //= 2\n    else:\n        n = n * 3 + 1\nprint(1)',
      solutionExplanation: '用 while 循环，条件为 n != 1。每轮先输出当前值（end=" " 空格分隔不换行），然后根据奇偶变换。循环结束后输出最后的1。',
    },
  ],
};
