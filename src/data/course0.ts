import type { Course, KnowledgePoint, TestPaper } from '../types';

// ==================== 第零课：计算机基础与Python入门 ====================

export const course0: Course = {
  id: 0,
  title: '第零课',
  subtitle: '计算机基础与Python入门',
  icon: 'computer',
  sections: [
    // --- 第0.1节：计算机与程序设计基础 ---
    {
      id: '0-1',
      title: '计算机与程序设计基础',
      knowledgePages: [
        // 第1页：计算机是什么
        [
          { type: 'title', content: '什么是计算机？' },
          { type: 'text', content: '计算机（Computer）俗称"电脑"，是一种能够按照程序自动、高速处理海量数据的现代化智能电子设备。你身边的台式机、笔记本电脑、平板电脑甚至智能手机，都属于计算机的范畴。' },
          { type: 'tip', content: '计算机 = 硬件 + 软件。硬件是看得见摸得着的物理部件；软件是运行在硬件上的程序和数据的统称。' },
          { type: 'subtitle', content: '计算机的五大组成部分' },
          { type: 'text', content: '计算机由五大基本部件组成，这个模型由数学家冯·诺依曼提出，所以也叫"冯·诺依曼结构"。几乎所有现代计算机都遵循这个结构：' },
          { type: 'diagram', content: '输入设备 → 存储器 ←→ 运算器 + 控制器（合称CPU） → 输出设备' },
          { type: 'text', content: '1. 输入设备：用来把数据输入到计算机中。比如：键盘、鼠标、扫描仪、麦克风、摄像头。' },
          { type: 'text', content: '2. 输出设备：用来把计算机处理的结果显示或输出。比如：显示器、打印机、音箱、耳机。' },
          { type: 'text', content: '3. 存储器：用来保存数据和程序。分为内存（运行内存，临时存储，断电即丢失）和外存（硬盘、U盘，永久存储）。' },
          { type: 'text', content: '4. 运算器：负责数学运算（加减乘除）和逻辑运算（比较大小）。' },
          { type: 'text', content: '5. 控制器：计算机的"大脑"，协调各个部件的工作，控制程序的执行顺序。' },
          { type: 'tip', content: '运算器和控制器合在一起叫做 CPU（Central Processing Unit，中央处理器），是计算机最核心的芯片。' },
        ],
        // 第2页：硬件与软件
        [
          { type: 'title', content: '硬件与软件' },
          { type: 'subtitle', content: '硬件（Hardware）' },
          { type: 'text', content: '硬件就是你能用手触摸到的物理设备。常见的硬件包括：' },
          { type: 'text', content: 'CPU：中央处理器，好比人的大脑，负责思考和计算。常见的品牌有 Intel（英特尔）和 AMD。' },
          { type: 'text', content: '内存（RAM）：随机存取存储器，好比人的短期记忆。计算机运行程序时，程序和数据会暂时存放在内存中。内存的读写速度非常快，但一断电，里面的数据就全没了。' },
          { type: 'text', content: '硬盘（Hard Disk / SSD）：好比人的长期记忆。你的文件、照片、安装的软件都存在硬盘里。即使关机，硬盘里的数据也不会丢失。SSD（固态硬盘）比传统机械硬盘快得多。' },
          { type: 'text', content: '主板（Motherboard）：一块巨大的电路板，CPU、内存、硬盘都插在上面，它们通过主板互相通信。' },
          { type: 'subtitle', content: '软件（Software）' },
          { type: 'text', content: '软件是一系列指令（程序）和数据的集合，告诉硬件该做什么。软件分为两大类：' },
          { type: 'text', content: '系统软件：管理计算机硬件和软件资源的程序。最重要的系统软件就是操作系统（OS），比如 Windows、macOS、Linux、Android、iOS。没有操作系统，计算机只是一堆废铁。' },
          { type: 'text', content: '应用软件：为用户解决特定任务的程序。比如：浏览器（Chrome）、办公软件（WPS/Office）、游戏、微信、还有你现在正在学习的 Python 编程环境。' },
          { type: 'tip', content: '简单理解：硬件是身体，软件是灵魂。没有软件的硬件什么也做不了；没有硬件，软件无处运行。' },
        ],
        // 第3页：程序与编程语言
        [
          { type: 'title', content: '什么是程序？' },
          { type: 'text', content: '程序（Program）就是一系列指令的集合。你可以把程序理解为一份"菜谱"：你告诉计算机第一步做什么、第二步做什么……计算机严格按照你的指令执行。' },
          { type: 'text', content: '比如，一个简单的"打招呼程序"包含两条指令：① 在屏幕上显示"你好！"；② 在屏幕上显示"欢迎学习Python"。计算机按顺序执行，不会跳过也不会乱序。' },
          { type: 'subtitle', content: '编程语言的分类' },
          { type: 'text', content: '编程语言是人类和计算机沟通的桥梁。计算机只认识0和1组成的机器码，人类很难直接读写。于是就有了不同层次的编程语言：' },
          { type: 'text', content: '1. 机器语言：由0和1组成的二进制代码，是计算机唯一能直接理解的语言。比如：10110000 01100001。完全没法读，早已不再人工编写。' },
          { type: 'text', content: '2. 汇编语言：用简短的英文助记符代替二进制。比如用 ADD 表示加法、MOV 表示移动数据。比机器语言好一点，但仍然非常底层，不同CPU的汇编语言不一样。' },
          { type: 'text', content: '3. 高级语言：接近人类自然语言（英语）的编程语言。Python、C++、Java、JavaScript 都属于高级语言。高级语言的代码需要"翻译"成机器语言才能运行。' },
          { type: 'tip', content: 'Python 是高级语言中的"超高级"语言，语法极简，非常适合初学者。中考信息技术考试选择 Python 作为考试语言，就是因为它简单易学。' },
          { type: 'subtitle', content: '编译与解释' },
          { type: 'text', content: '计算机不能直接理解高级语言，需要翻译。翻译方式分两种：' },
          { type: 'text', content: '编译型（Compile）：先把整个程序一次性翻译成机器码，再运行。好比把一本英文书全文翻译成中文后再阅读。C、C++、Go 是编译型语言。' },
          { type: 'text', content: '解释型（Interpret）：一边翻译一边运行，每次运行都需要重新翻译。好比有一个同声传译，你说一句他翻一句。Python 属于解释型语言。' },
          { type: 'tip', content: 'Python 是解释型语言，这意味着你写完代码就能立刻运行看效果，不需要等待漫长的编译过程。这对学习编程非常友好！' },
        ],
      ],
      choiceQuestions: [
        {
          id: '0-1-c1',
          question: '以下哪项属于计算机的输出设备？',
          options: ['键盘', '鼠标', '显示器', '扫描仪'],
          answer: 2,
          explanation: '显示器把计算机处理的结果显示出来给人看，是输出设备。键盘、鼠标、扫描仪都是输入设备——它们把外界信息送入计算机。',
        },
        {
          id: '0-1-c2',
          question: 'Python 属于哪一类编程语言？',
          options: ['机器语言', '汇编语言', '高级语言', '二进制语言'],
          answer: 2,
          explanation: 'Python 是高级语言。高级语言接近人类自然语言，语法简洁。机器语言和汇编语言都属于低级语言。',
        },
        {
          id: '0-1-c3',
          question: '计算机中负责运算和控制的部件是？',
          options: ['内存', '硬盘', 'CPU', '显示器'],
          answer: 2,
          explanation: 'CPU（中央处理器）包含运算器和控制器，负责计算和指挥协调。内存是临时存储，硬盘是永久存储，显示器是输出设备。',
        },
      ],
      taskQuestion: {
        id: '0-1-task',
        title: '任务1：认识编程环境',
        description: '请在右侧代码编辑器中输入以下代码并点击"运行"按钮，观察输出结果。这是你的第一个Python程序！',
        template: `print("Hello, World!")
print("我是洛阳中考生")`,
        expectedOutput: 'Hello, World!\n我是洛阳中考生',
        checkType: 'output_match',
      },
    },

    // --- 第0.2节：Python语言入门 ---
    {
      id: '0-2',
      title: 'Python语言入门',
      knowledgePages: [
        // 第1页：认识Python
        [
          { type: 'title', content: '认识 Python' },
          { type: 'text', content: 'Python（发音：派森）是一种非常流行的编程语言。它由荷兰人 Guido van Rossum（吉多·范罗苏姆）于1989年圣诞节期间创造，1991年首次发布。' },
          { type: 'subtitle', content: 'Python 名字的由来' },
          { type: 'text', content: '有趣的是，Python 这个名字并不是指"蟒蛇"，而是来源于 Guido 喜欢的一个英国喜剧团体——Monty Python（蒙提·派森）。所以 Python 的 logo 虽然是两条蛇，但初衷是向喜剧致敬！' },
          { type: 'subtitle', content: 'Python 的核心特点' },
          { type: 'text', content: '1. 语法简洁优雅：Python 的代码读起来几乎像英语一样自然。比如打印一句话，只需要写 print("你好")。不需要分号、不需要复杂的符号。' },
          { type: 'text', content: '2. 解释型语言：写完代码就可以直接运行，不需要先编译。改一行代码就能看到效果，学习效率极高。' },
          { type: 'text', content: '3. 缩进敏感：Python 用缩进（空格）来表示代码的层次结构，而不是用大括号 {}。这迫使程序员写出整齐、易读的代码。' },
          { type: 'text', content: '4. 跨平台：同一份 Python 代码可以在 Windows、macOS、Linux 上运行，几乎不需要修改。' },
          { type: 'text', content: '5. 开源免费：Python 完全免费，任何人都可以下载、使用和修改它。' },
          { type: 'tip', content: 'Python 是目前世界上最流行的编程语言之一，在人工智能、数据分析、网站开发等领域都有广泛应用。学会 Python，你就拥有了一把打开编程世界大门的钥匙！' },
        ],
        // 第2页：print()函数
        [
          { type: 'title', content: 'print() 函数——让计算机说话' },
          { type: 'text', content: 'print() 是 Python 中最基本也是最重要的函数之一。它的作用是在屏幕上输出（显示）内容。' },
          { type: 'subtitle', content: '基本用法' },
          { type: 'code', content: 'print("Hello, World!")', language: 'python' },
          { type: 'text', content: '这行代码会在屏幕上显示：Hello, World!' },
          { type: 'text', content: '注意要点：' },
          { type: 'text', content: 'print 是小写字母，不能写成 Print 或 PRINT。Python 是大小写敏感的语言。' },
          { type: 'text', content: '括号 () 是英文括号，不能用中文括号（）。' },
          { type: 'text', content: '引号 "" 也是英文引号。引号里面的内容叫"字符串"——就是一串文字。' },
          { type: 'text', content: '引号可以用双引号 "，也可以用单引号 \'，效果一样。但必须成对使用。' },
          { type: 'example', content: 'print(\'你好\') 和 print("你好") 效果完全相同。' },
          { type: 'subtitle', content: '输出多项内容' },
          { type: 'text', content: 'print() 可以同时输出多个内容，用逗号隔开。输出时，各项之间会自动加一个空格。' },
          { type: 'code', content: 'print("姓名：", "张三", "，年龄：", 15)', language: 'python' },
          { type: 'text', content: '输出结果：姓名： 张三 ，年龄： 15' },
          { type: 'subtitle', content: '输出数字和算式' },
          { type: 'text', content: '如果 print() 里面是数字或者数学算式，Python 会先计算再输出结果。但如果用引号包起来，就会被当成字符串原样输出。' },
          { type: 'code', content: 'print(3 + 5)      # 输出：8\nprint("3 + 5")    # 输出：3 + 5', language: 'python' },
          { type: 'tip', content: '关键区别：带引号 = 输出文字本身；不带引号 = 先计算再输出结果。' },
        ],
        // 第3页：注释与缩进
        [
          { type: 'title', content: '注释 —— 给代码加说明' },
          { type: 'text', content: '注释是写在代码中的说明文字，用来帮助人理解代码的含义。注释不会被 Python 执行，完全不影响程序的运行。' },
          { type: 'subtitle', content: '单行注释：使用 # 号' },
          { type: 'code', content: '# 这是注释，不会被执行\nprint("你好")  # 这行代码输出"你好"', language: 'python' },
          { type: 'text', content: '# 号后面的所有内容（到行尾为止）都是注释。在代码后面加注释是很好的习惯，可以帮助别人（和未来的自己）理解代码。' },
          { type: 'subtitle', content: '多行注释：使用三引号' },
          { type: 'text', content: '当需要写多行注释时，可以用三个双引号 """ 或三个单引号 \'\'\' 把注释内容包起来。' },
          { type: 'code', content: '"""\n这是多行注释的第一行\n这是多行注释的第二行\n这是多行注释的第三行\n"""', language: 'python' },
          { type: 'subtitle', content: 'Python 的缩进规则' },
          { type: 'text', content: 'Python 最独特的特点之一就是：用缩进来表示代码块。缩进就是在代码前面加的空白（空格或Tab）。' },
          { type: 'text', content: '大多数编程语言（如 C、Java）用大括号 {} 来标记代码块的开始和结束。但 Python 选择用缩进，这让代码看起来非常整齐。' },
          { type: 'text', content: '关键规则：' },
          { type: 'text', content: '同一层级的代码缩进必须一致：要么都用4个空格，要么都用1个Tab（推荐4个空格）。' },
          { type: 'text', content: '缩进不能混用空格和Tab，否则会报错。' },
          { type: 'text', content: '下一级代码比上一级多一级缩进（多4个空格或1个Tab）。' },
          { type: 'tip', content: '缩进是 Python 语法的一部分，不是可选的！缩进不对，程序就会报 IndentationError（缩进错误）。这是初学者最容易犯的错误之一。' },
        ],
      ],
      choiceQuestions: [
        {
          id: '0-2-c1',
          question: '在 Python 中，注释的符号是什么？',
          options: ['//', '#', '/*', '<!--'],
          answer: 1,
          explanation: 'Python 使用 # 开头的单行注释。// 是 Java/C++ 的单行注释，/* */ 是 C 系语言的多行注释，<!-- --> 是 HTML 的注释。',
        },
        {
          id: '0-2-c2',
          question: '以下哪个不是 Python 语言的特点？',
          options: ['语法简洁', '需要编译后运行', '跨平台', '开源免费'],
          answer: 1,
          explanation: 'Python 是解释型语言，不需要编译，写完即可运行。"需要编译后运行"描述的是 C、C++ 这类编译型语言。',
        },
        {
          id: '0-2-c3',
          question: 'print("3+5") 的输出结果是什么？',
          options: ['8', '3+5', '"3+5"', '报错'],
          answer: 1,
          explanation: '"3+5" 被双引号包裹，是字符串，所以原样输出 3+5。如果写成 print(3+5)（没有引号），则会计算并输出 8。',
        },
      ],
      taskQuestion: {
        id: '0-2-task',
        title: '任务2：多行输出与注释',
        description: '请完成一个程序，使用注释标注你的信息，并输出三行自我介绍内容。要求：必须包含至少一行注释（# 开头），并输出姓名、学校和目标三行。',
        template: `# 这是我的第一个程序
print("姓名：[请替换为你的姓名]")
print("学校：[请替换为你的学校]")
print("目标：学好Python")`,
        checkType: 'output_match',
        expectedOutput: '', // 不检查具体输出，只检查能运行
      },
    },

    // --- 第0.3节：开发环境与第一个程序 ---
    {
      id: '0-3',
      title: '开发环境与第一个程序',
      knowledgePages: [
        [
          { type: 'title', content: 'Python 开发环境' },
          { type: 'text', content: '要写 Python 程序，需要一个"写代码"的环境。这个环境通常包含：代码编辑器（用来写代码）和运行器（用来执行代码）。' },
          { type: 'subtitle', content: '常见的 Python 开发环境' },
          { type: 'text', content: '1. IDLE：Python 官方自带的最简开发环境，安装 Python 后就有。界面简单，适合初学者。按 F5 即可运行程序。' },
          { type: 'text', content: '2. VS Code：微软开发的功能强大的代码编辑器，安装 Python 插件后就是专业级的 Python 开发环境。免费好用。' },
          { type: 'text', content: '3. 在线编程平台：无需安装任何软件，打开浏览器就能写 Python。比如 Python 官方在线环境、各类OJ平台。' },
          { type: 'text', content: '4. PyCharm：JetBrains 公司开发的专业 Python IDE，功能最全面，但比较占用资源。' },
          { type: 'subtitle', content: 'Python 源文件' },
          { type: 'text', content: 'Python 程序的源文件以 .py 作为扩展名。比如 hello.py、calculator.py。这个 .py 后缀告诉操作系统"这是一个 Python 程序"。' },
          { type: 'subtitle', content: '运行 Python 程序的几种方式' },
          { type: 'text', content: '方式一：在 IDLE 中打开 .py 文件，按 F5 运行。' },
          { type: 'text', content: '方式二：在命令行（终端）中输入 python 文件名.py 来运行。' },
          { type: 'text', content: '方式三：在在线编程平台中点击"运行"按钮。' },
          { type: 'text', content: '方式四：在本软件中，直接在代码编辑器中输入代码，点击"运行"按钮即可。' },
          { type: 'tip', content: '本软件内置了代码编辑器和 Python 运行环境，你不需要安装任何额外软件，直接就能开始学习！' },
        ],
        [
          { type: 'title', content: '程序的基本结构' },
          { type: 'text', content: '一个最简单的 Python 程序只需要一行代码。但为了养成良好的编程习惯，我们来了解一下一个标准 Python 程序的基本结构：' },
          { type: 'code', content: '"""\n程序名称：自我介绍\n作者：[你的名字]\n日期：2026年\n"""\n\n# 输入部分（如果有需要用户输入的内容）\nname = input("请输入你的姓名：")\n\n# 处理部分（对数据进行计算或处理）\ngreeting = "你好，" + name + "！"\n\n# 输出部分（显示结果）\nprint(greeting)\nprint("欢迎来到 Python 的世界！")', language: 'python' },
          { type: 'text', content: '一个完整的程序通常包含三个部分：' },
          { type: 'text', content: '输入（Input）：获取数据，可以来自用户输入或预设的值。' },
          { type: 'text', content: '处理（Process）：对数据做运算、判断、转换等操作。' },
          { type: 'text', content: '输出（Output）：把处理结果显示给用户。' },
          { type: 'text', content: '这就是经典的 IPO 模型（Input → Process → Output）。几乎所有程序都遵循这个模式。' },
          { type: 'subtitle', content: 'print() 输出多项内容的进阶用法' },
          { type: 'text', content: 'print() 有一个参数 sep，可以指定多项输出之间的分隔符（默认是空格）。' },
          { type: 'code', content: 'print("A", "B", "C")           # 输出：A B C\nprint("A", "B", "C", sep="")   # 输出：ABC\nprint("A", "B", "C", sep="-")  # 输出：A-B-C', language: 'python' },
          { type: 'text', content: 'print() 还有一个参数 end，可以指定输出结束后追加的内容（默认是换行）。' },
          { type: 'code', content: 'print("第一行", end=" --- ")\nprint("第二行")\n# 输出：第一行 --- 第二行', language: 'python' },
        ],
      ],
      choiceQuestions: [
        {
          id: '0-3-c1',
          question: 'Python 源文件的扩展名通常是什么？',
          options: ['.txt', '.py', '.python', '.exe'],
          answer: 1,
          explanation: 'Python 源文件以 .py 为扩展名。.txt 是文本文件，.exe 是 Windows 可执行文件，.python 不是标准扩展名。',
        },
        {
          id: '0-3-c2',
          question: '以下哪种方式不能运行 Python 程序？',
          options: ['在 IDLE 中按 F5', '在命令行使用 python 命令', '用 Word 打开', '在在线平台点击运行'],
          answer: 2,
          explanation: 'Word 是文字处理软件，不能运行程序。IDLE、命令行和在线平台都是正确的运行方式。',
        },
        {
          id: '0-3-c3',
          question: 'print("A", "B", "C") 的输出是什么？',
          options: ['ABC', 'A B C', '"A" "B" "C"', 'A,B,C'],
          answer: 1,
          explanation: 'print() 输出多个内容时，默认用空格分隔，所以输出 A B C。如果用 sep="" 才会输出 ABC，用 sep="," 才会输出 A,B,C。',
        },
      ],
      taskQuestion: {
        id: '0-3-task',
        title: '任务3：个性化自我介绍',
        description: '请编写程序，输出一份格式完整的自我介绍。要求在开头输出一行分隔线（用 = 号，至少10个），然后依次输出姓名、年龄、爱好，最后再输出一行分隔线。',
        template: `print("========自我介绍========")
print("姓名：[你的姓名]")
print("年龄：[你的年龄]")
print("爱好：编程")
print("========================")`,
        checkType: 'output_match',
        expectedOutput: '',
      },
    },
  ],
  ojProblems: [
    {
      id: 'OJ-0-1',
      title: '输出诗词',
      description: '请编写程序，输出以下古诗《静夜思》的前两句，每句占一行。',
      inputFormat: '无输入。',
      outputFormat: '两行，每行一句诗。',
      sampleInput: '(无)',
      sampleOutput: '床前明月光\n疑是地上霜',
      testCases: [
        { input: '', expectedOutput: '床前明月光\n疑是地上霜' },
      ],
      solution: 'print("床前明月光")\nprint("疑是地上霜")',
      solutionExplanation: '这是最简单的输出题。用两个 print() 分别输出两句诗即可。每个 print() 输出一行后会自动换行，所以两句诗各占一行。注意引号必须是英文引号。',
    },
    {
      id: 'OJ-0-2',
      title: '绘制分隔线',
      description: '请编写程序，输出一条由30个等号组成的分隔线。',
      inputFormat: '无输入。',
      outputFormat: '一行，30个连续的等号。',
      sampleInput: '(无)',
      sampleOutput: '==============================',
      testCases: [
        { input: '', expectedOutput: '==============================' },
      ],
      solution: 'print("=" * 30)',
      solutionExplanation: '这道题有两种解法。方法一：直接 print("==============================")，把30个等号写进字符串。方法二（更聪明）：print("=" * 30)，用 * 运算符让 = 重复30次。记住：字符串 * 数字 = 字符串重复。',
    },
    {
      id: 'OJ-0-3',
      title: '输出数学表达式',
      description: '请编写程序，计算并输出 "3 + 5 = 8" 这个等式。注意：等号和加号两边要有空格。',
      inputFormat: '无输入。',
      outputFormat: '一行，格式为 3 + 5 = 8。',
      sampleInput: '(无)',
      sampleOutput: '3 + 5 = 8',
      testCases: [
        { input: '', expectedOutput: '3 + 5 = 8' },
      ],
      solution: 'print("3 + 5 =", 3 + 5)',
      solutionExplanation: '这道题的关键是：print() 可以同时输出字符串和计算结果。print("3 + 5 =", 3 + 5) 中，"3 + 5 =" 是字符串原样输出，后面的 3 + 5 没有引号，所以 Python 会计算出结果 8。最终输出：3 + 5 = 8（字符串和数字之间自动加空格）。',
    },
  ],
};

// For now, export course 0 only - others will follow same pattern
