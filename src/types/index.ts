// ========== 课程相关类型 ==========

/** 知识点内容块 */
export interface KnowledgeBlock {
  type: 'text' | 'code' | 'tip' | 'diagram' | 'example' | 'title' | 'subtitle';
  content: string;
  /** 可选的代码语言（type=code时使用） */
  language?: string;
}

/** 选择题 */
export interface ChoiceQuestion {
  id: string;
  question: string;
  options: string[];
  answer: number; // 正确选项的索引 (0-based)
  explanation?: string;
}

/** 任务题 */
export interface TaskQuestion {
  id: string;
  title: string;
  description: string;
  /** 初始代码模板 */
  template: string;
  /** 完成条件：输出匹配 */
  expectedOutput?: string;
  /** 完成条件：自定义检测函数名（在 runtime 中对应） */
  checkType?: 'output_match' | 'variable_check' | 'custom';
  /** 变量检查条件 */
  checkVariables?: Record<string, unknown>;
  /** 输入测试数据 */
  testInput?: string;
}

/** OJ题 */
export interface OJProblem {
  id: string;
  title: string;
  description: string;
  inputFormat: string;
  outputFormat: string;
  sampleInput: string;
  sampleOutput: string;
  /** 测试用例 */
  testCases: { input: string; expectedOutput: string }[];
  /** 题解 */
  solution: string;
  /** 题解思路说明 */
  solutionExplanation: string;
}

/** 一节的内容 */
export interface Section {
  id: string;
  title: string;
  /** 知识点内容（分页展示） */
  knowledgePages: KnowledgeBlock[][];
  /** 选择题（学完知识点后） */
  choiceQuestions: ChoiceQuestion[];
  /** 任务题 */
  taskQuestion: TaskQuestion;
}

/** 一课 */
export interface Course {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  sections: Section[];
  /** 课后OJ题 */
  ojProblems: OJProblem[];
}

// ========== 知识点相关类型 ==========

/** 知识点条目 */
export interface KnowledgePoint {
  id: string;
  title: string;
  /** 所属课程ID（完成该课程后解锁） */
  unlockCourseId: number;
  /** 所属节ID */
  sectionId: string;
  content: KnowledgeBlock[];
  tags: string[];
}

// ========== 模拟测试相关类型 ==========

/** 测试卷 */
export interface TestPaper {
  id: string;
  title: string;
  subtitle: string;
  timeMinutes: number;
  totalScore: number;
  /** 选择题 */
  choiceQuestions: ChoiceQuestion[];
  /** 填空题（代码补全） */
  fillQuestions: FillQuestion[];
  /** OJ编程题 */
  ojProblems: OJProblem[];
}

/** 填空题 */
export interface FillQuestion {
  id: string;
  description: string;
  template: string;
  /** 需要填空的位置和正确答案 */
  blanks: { position: string; answer: string }[];
}

// ========== 进度相关类型 ==========

export interface SectionProgress {
  sectionId: string;
  knowledgeCompleted: boolean;
  choiceCompleted: boolean;
  taskCompleted: boolean;
}

export interface CourseProgress {
  courseId: number;
  sections: SectionProgress[];
  ojCompleted: boolean;
}

export interface AppProgress {
  courses: CourseProgress[];
  unlockedKnowledge: string[];
  testUnlocked: boolean;
  completedTests: { testId: string; score: number }[];
  freeRunUnlocked: boolean;
  devPanelUnlocked: boolean;
}
