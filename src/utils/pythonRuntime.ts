/**
 * 简易 Python 运行时模拟器
 * 支持中考要求的所有语句：print, input, 变量, 算术, 比较, 逻辑, if/elif/else, for/while, 字符串操作
 */

type PyValue = number | string | boolean;

interface RuntimeState {
  variables: Record<string, PyValue>;
  output: string[];
  inputQueue: string[];
  inputIndex: number;
}

function isDigit(ch: string): boolean {
  return ch >= '0' && ch <= '9';
}

function isAlpha(ch: string): boolean {
  return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch === '_';
}

function isAlphaNum(ch: string): boolean {
  return isAlpha(ch) || isDigit(ch);
}

// ========== 内置函数实现 ==========

function pyPrint(args: PyValue[], state: RuntimeState): void {
  state.output.push(args.map((a) => {
    if (typeof a === 'boolean') return a ? 'True' : 'False';
    return String(a);
  }).join(' '));
}

function pyInput(prompt: string, state: RuntimeState): string {
  if (prompt) state.output.push(prompt);
  if (state.inputIndex < state.inputQueue.length) {
    return state.inputQueue[state.inputIndex++];
  }
  return '';
}

function pyInt(v: PyValue): number {
  if (typeof v === 'number') return Math.floor(v);
  if (typeof v === 'boolean') return v ? 1 : 0;
  const n = Number(v);
  if (Number.isNaN(n)) throw new Error(`无法将 "${v}" 转换为 int`);
  return Math.floor(n);
}

function pyFloat(v: PyValue): number {
  if (typeof v === 'number') return v;
  if (typeof v === 'boolean') return v ? 1.0 : 0.0;
  const n = Number(v);
  if (Number.isNaN(n)) throw new Error(`无法将 "${v}" 转换为 float`);
  return n;
}

function pyStr(v: PyValue): string {
  if (typeof v === 'boolean') return v ? 'True' : 'False';
  return String(v);
}

function pyBool(v: PyValue): boolean {
  if (typeof v === 'boolean') return v;
  if (typeof v === 'number') return v !== 0;
  if (typeof v === 'string') return v !== '';
  return false;
}

function pyLen(s: string): number {
  return s.length;
}

function pyRound(v: number, digits: number = 0): number {
  const m = Math.pow(10, digits);
  return Math.round(v * m) / m;
}

function pyIsUpper(s: string): boolean {
  return s === s.toUpperCase() && s !== s.toLowerCase();
}

function pyIsLower(s: string): boolean {
  return s === s.toLowerCase() && s !== s.toUpperCase();
}

function pyIsDigit(s: string): boolean {
  return /^\d$/.test(s);
}

// ========== 词法分析 ==========

interface Token {
  type: string;
  value: string;
}

function tokenize(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < line.length) {
    const ch = line[i];

    // 跳过空格
    if (ch === ' ' || ch === '\t') { i++; continue; }
    // 注释
    if (ch === '#') break;

    // 字符串
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let s = '';
      i++;
      while (i < line.length && line[i] !== quote) {
        s += line[i];
        i++;
      }
      i++; // skip closing quote
      tokens.push({ type: 'STRING', value: s });
      continue;
    }

    // 数字
    if (isDigit(ch) || (ch === '.' && i + 1 < line.length && isDigit(line[i + 1]))) {
      let num = '';
      while (i < line.length && (isDigit(line[i]) || line[i] === '.')) {
        num += line[i];
        i++;
      }
      tokens.push({ type: 'NUMBER', value: num });
      continue;
    }

    // 标识符/关键字
    if (isAlpha(ch)) {
      let id = '';
      while (i < line.length && isAlphaNum(line[i])) {
        id += line[i];
        i++;
      }
      const keywords = ['if', 'elif', 'else', 'for', 'in', 'while', 'not', 'and', 'or', 'True', 'False', 'range', 'print', 'input', 'int', 'float', 'str', 'bool', 'len', 'round'];
      if (keywords.includes(id)) {
        tokens.push({ type: 'KEYWORD', value: id });
      } else if (id === 'True' || id === 'False') {
        tokens.push({ type: 'BOOL', value: id });
      } else {
        tokens.push({ type: 'IDENTIFIER', value: id });
      }
      continue;
    }

    // 运算符和分隔符
    if (ch === '=' && line[i + 1] === '=') { tokens.push({ type: 'OP', value: '==' }); i += 2; continue; }
    if (ch === '!' && line[i + 1] === '=') { tokens.push({ type: 'OP', value: '!=' }); i += 2; continue; }
    if (ch === '>' && line[i + 1] === '=') { tokens.push({ type: 'OP', value: '>=' }); i += 2; continue; }
    if (ch === '<' && line[i + 1] === '=') { tokens.push({ type: 'OP', value: '<=' }); i += 2; continue; }
    if (ch === '*' && line[i + 1] === '*') { tokens.push({ type: 'OP', value: '**' }); i += 2; continue; }
    if (ch === '/' && line[i + 1] === '/') { tokens.push({ type: 'OP', value: '//' }); i += 2; continue; }
    if (ch === '+' && line[i + 1] === '=') { tokens.push({ type: 'OP', value: '+=' }); i += 2; continue; }
    if (ch === '-' && line[i + 1] === '=') { tokens.push({ type: 'OP', value: '-=' }); i += 2; continue; }
    if (ch === '*' && line[i + 1] === '=') { tokens.push({ type: 'OP', value: '*=' }); i += 2; continue; }
    if (ch === '/' && line[i + 1] === '=') { tokens.push({ type: 'OP', value: '/=' }); i += 2; continue; }

    const singles: Record<string, string> = {
      '=': 'ASSIGN', '+': 'OP', '-': 'OP', '*': 'OP', '/': 'OP', '%': 'OP',
      '>': 'OP', '<': 'OP', '(': 'LPAREN', ')': 'RPAREN',
      '[': 'LBRACKET', ']': 'RBRACKET', ':': 'COLON', ',': 'COMMA', '.': 'DOT'
    };
    if (singles[ch]) {
      tokens.push({ type: singles[ch], value: ch });
      i++;
      continue;
    }

    throw new Error(`无法识别的字符: "${ch}"`);
  }
  return tokens;
}

// ========== 表达式求值 ==========

class Parser {
  tokens: Token[];
  pos: number;
  state: RuntimeState;

  constructor(tokens: Token[], state: RuntimeState) {
    this.tokens = tokens;
    this.pos = 0;
    this.state = state;
  }

  peek(): Token | null {
    return this.pos < this.tokens.length ? this.tokens[this.pos] : null;
  }

  consume(): Token {
    const t = this.peek();
    if (!t) throw new Error('意外的代码结尾');
    this.pos++;
    return t;
  }

  expect(type: string, value?: string): Token {
    const t = this.consume();
    if (t.type !== type || (value !== undefined && t.value !== value)) {
      throw new Error(`期望 ${value || type}，但得到 ${t.value}`);
    }
    return t;
  }

  // 解析表达式（比较级别）
  parseExpression(): PyValue {
    return this.parseOr();
  }

  parseOr(): PyValue {
    let left = this.parseAnd();
    while (this.peek()?.value === 'or') {
      this.consume();
      const right = this.parseAnd();
      left = pyBool(left) || pyBool(right);
    }
    return left;
  }

  parseAnd(): PyValue {
    let left = this.parseNot();
    while (this.peek()?.value === 'and') {
      this.consume();
      const right = this.parseNot();
      left = pyBool(left) && pyBool(right);
    }
    return left;
  }

  parseNot(): PyValue {
    if (this.peek()?.value === 'not') {
      this.consume();
      return !pyBool(this.parseComparison());
    }
    return this.parseComparison();
  }

  parseComparison(): PyValue {
    let left = this.parseAddSub();
    const op = this.peek()?.value;
    if (op === '==' || op === '!=' || op === '>' || op === '<' || op === '>=' || op === '<=') {
      this.consume();
      const right = this.parseAddSub();
      switch (op) {
        case '==': return left == right;
        case '!=': return left != right;
        case '>': return Number(left) > Number(right);
        case '<': return Number(left) < Number(right);
        case '>=': return Number(left) >= Number(right);
        case '<=': return Number(left) <= Number(right);
      }
    }
    return left;
  }

  parseAddSub(): PyValue {
    let left = this.parseMulDiv();
    while (true) {
      const op = this.peek()?.value;
      if (op === '+' || op === '-') {
        this.consume();
        const right = this.parseMulDiv();
        if (op === '+') {
          // String concatenation
          if (typeof left === 'string' || typeof right === 'string') {
            left = String(left) + String(right);
          } else {
            left = Number(left) + Number(right);
          }
        } else {
          left = Number(left) - Number(right);
        }
      } else break;
    }
    return left;
  }

  parseMulDiv(): PyValue {
    let left = this.parsePower();
    while (true) {
      const op = this.peek()?.value;
      if (op === '*' || op === '/' || op === '//' || op === '%') {
        this.consume();
        const right = this.parsePower();
        // 字符串重复: "=" * 3 = "==="
        if (op === '*' && (typeof left === 'string' || typeof right === 'string')) {
          const str = typeof left === 'string' ? left : String(right);
          const count = typeof left === 'string' ? Number(right) : Number(left);
          left = str.repeat(Math.max(0, Math.floor(count)));
          continue;
        }
        const a = Number(left), b = Number(right);
        switch (op) {
          case '*': left = a * b; break;
          case '/': left = a / b; break;
          case '//': left = Math.floor(a / b); break;
          case '%': left = a % b; break;
        }
      } else break;
    }
    return left;
  }

  parsePower(): PyValue {
    let left = this.parseUnary();
    if (this.peek()?.value === '**') {
      this.consume();
      const right = this.parseUnary();
      left = Math.pow(Number(left), Number(right));
    }
    return left;
  }

  parseUnary(): PyValue {
    if (this.peek()?.value === '-') {
      this.consume();
      return -Number(this.parseAtom());
    }
    if (this.peek()?.value === '+') {
      this.consume();
      return Number(this.parseAtom());
    }
    return this.parseAtom();
  }

  parseAtom(): PyValue {
    const t = this.peek();
    if (!t) throw new Error('表达式不完整');

    if (t.type === 'NUMBER') {
      this.consume();
      return t.value.includes('.') ? parseFloat(t.value) : parseInt(t.value, 10);
    }
    if (t.type === 'STRING') {
      this.consume();
      return t.value;
    }
    if (t.type === 'KEYWORD' && (t.value === 'True' || t.value === 'False')) {
      this.consume();
      return t.value === 'True';
    }
    if (t.type === 'LPAREN') {
      this.consume();
      const v = this.parseExpression();
      this.expect('RPAREN');
      return v;
    }
    if (t.type === 'IDENTIFIER') {
      return this.parseIdentifierOrCall();
    }

    // 函数名关键字：range, print, input, int, float, str, bool, len, round
    if (t.type === 'KEYWORD' && !['True', 'False', 'if', 'elif', 'else', 'for', 'while', 'and', 'or', 'not', 'in'].includes(t.value)) {
      return this.parseIdentifierOrCall();
    }

    throw new Error(`意外的 token: ${t.value}`);
  }

  parseIdentifierOrCall(): PyValue {
    const name = this.consume().value;

    // 函数调用
    if (this.peek()?.type === 'LPAREN') {
      const callResult = this.parseCall(name);
      // 支持链式调用: func().method()
      if (this.peek()?.type === 'DOT') {
        return this.parseMethodOnValue(callResult);
      }
      // 支持链式索引: func()[0]
      if (this.peek()?.type === 'LBRACKET') {
        return this.parseIndexOnValue(callResult);
      }
      return callResult;
    }

    // 属性访问 .isdigit() .split() 等
    if (this.peek()?.type === 'DOT') {
      const target = this.state.variables[name];
      const targetVal = (typeof target === 'string' || Array.isArray(target)) ? target : name;
      return this.parseMethodOnValue(targetVal as PyValue);
    }

    // 索引访问 s[0]
    if (this.peek()?.type === 'LBRACKET') {
      const target = this.state.variables[name];
      return this.parseIndexOnValue(target as PyValue);
    }

    // 变量引用
    if (name in this.state.variables) {
      return this.state.variables[name];
    }
    throw new Error(`变量 "${name}" 未定义`);
  }

  parseCall(name: string): PyValue {
    this.expect('LPAREN');
    const args: PyValue[] = [];
    if (this.peek()?.type !== 'RPAREN') {
      args.push(this.parseExpression());
      while (this.peek()?.type === 'COMMA') {
        this.consume();
        args.push(this.parseExpression());
      }
    }
    this.expect('RPAREN');

    switch (name) {
      case 'print': pyPrint(args, this.state); return '';
      case 'input': return pyInput(args.length > 0 ? String(args[0]) : '', this.state);
      case 'int': return pyInt(args[0]);
      case 'float': return pyFloat(args[0]);
      case 'str': return pyStr(args[0]);
      case 'bool': return pyBool(args[0]);
      case 'len': return pyLen(String(args[0]));
      case 'round': return pyRound(Number(args[0]), args.length > 1 ? Number(args[1]) : 0);
      case 'range': {
        const start = args.length > 2 ? Number(args[0]) : (args.length > 1 ? Number(args[0]) : 0);
        const stop = args.length > 2 ? Number(args[1]) : (args.length > 1 ? Number(args[0]) : Number(args[0]));
        const step = args.length > 2 ? Number(args[2]) : 1;
        // We return a special marker that the for-loop handler understands
        // Actually, let's return the array directly
        const result: number[] = [];
        if (args.length === 1) {
          for (let i = 0; i < Number(args[0]); i++) result.push(i);
        } else if (args.length === 2) {
          for (let i = Number(args[0]); i < Number(args[1]); i++) result.push(i);
        } else {
          if (step > 0) for (let i = start; i < stop; i += step) result.push(i);
          else for (let i = start; i > stop; i += step) result.push(i);
        }
        return result as unknown as PyValue;
      }
      default: throw new Error(`未知函数: ${name}()`);
    }
  }

  // 解析赋值语句
  parseAssignment(varName: string): void {
    // 复合赋值 += -= *= /=
    const op = this.peek();
    if (op && op.type === 'OP' && ['+=', '-=', '*=', '/='].includes(op.value)) {
      this.consume();
      const right = this.parseExpression();
      const current = this.state.variables[varName];
      const curVal = typeof current === 'number' ? current : 0;
      const rVal = Number(right);
      switch (op.value) {
        case '+=': this.state.variables[varName] = curVal + rVal; break;
        case '-=': this.state.variables[varName] = curVal - rVal; break;
        case '*=': this.state.variables[varName] = curVal * rVal; break;
        case '/=': this.state.variables[varName] = curVal / rVal; break;
      }
      return;
    }
    this.expect('ASSIGN');
    const value = this.parseExpression();
    this.state.variables[varName] = value;
  }

  /** 在任意值上调用方法: value.method() */
  parseMethodOnValue(target: PyValue): PyValue {
    this.consume(); // .
    const method = this.consume().value;
    if (method === 'split') {
      this.expect('LPAREN');
      let separator: string | undefined;
      if (this.peek()?.type !== 'RPAREN') {
        separator = String(this.parseExpression());
      }
      this.expect('RPAREN');
      const strVal = String(target);
      if (separator) {
        return strVal.split(separator) as unknown as PyValue;
      }
      return strVal.split(/\s+/).filter(s => s.length > 0) as unknown as PyValue;
    }
    this.expect('LPAREN');
    this.expect('RPAREN');
    const strVal = String(target);
    switch (method) {
      case 'isdigit': return pyIsDigit(strVal);
      case 'isupper': return pyIsUpper(strVal);
      case 'islower': return pyIsLower(strVal);
      case 'isalpha': return /^[a-zA-Z]+$/.test(strVal);
      default: throw new Error(`未知方法: .${method}()`);
    }
  }

  /** 在任意值上索引: value[idx] */
  parseIndexOnValue(target: PyValue): PyValue {
    this.consume(); // [
    const idx = Number(this.parseExpression());
    this.expect('RBRACKET');
    if (Array.isArray(target)) {
      return (target as unknown[])[idx] as PyValue;
    }
    if (typeof target === 'string') {
      return target[idx] ?? '';
    }
    throw new Error(`无法对非字符串/非列表类型使用索引`);
  }
}

// ========== 主执行函数 ==========

export interface RunResult {
  output: string[];
  error: string | null;
}

export function runPython(code: string, inputs: string[] = []): RunResult {
  const state: RuntimeState = {
    variables: {},
    output: [],
    inputQueue: inputs,
    inputIndex: 0,
  };

  try {
    const lines = code.split('\n');
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      // 空行和纯注释
      if (!trimmed || trimmed.startsWith('#')) { i++; continue; }

      const indent = line.length - line.trimStart().length;

      // print 语句（直接处理）
      if (/^print\s*\(/.test(trimmed)) {
        const tokens = tokenize(trimmed);
        const parser = new Parser(tokens, state);
        parser.consume(); // 消费掉 'print' 标识符
        parser.parseCall('print');
        i++;
        continue;
      }

      // 赋值语句
      if (/^[a-zA-Z_]\w*\s*=/.test(trimmed) && !trimmed.includes('==') && !trimmed.includes('!=') && !trimmed.includes('<=') && !trimmed.includes('>=')) {
        const tokens = tokenize(trimmed);
        const parser = new Parser(tokens, state);
        const varName = parser.consume().value;
        parser.parseAssignment(varName);
        i++;
        continue;
      }

      // 复合赋值 += -= *= /=
      if (/^[a-zA-Z_]\w*\s*[+\-*/]=\s*/.test(trimmed)) {
        const tokens = tokenize(trimmed);
        const parser = new Parser(tokens, state);
        const varName = parser.consume().value;
        parser.parseAssignment(varName);
        i++;
        continue;
      }

      // input 赋值: var = input(...)
      if (/^[a-zA-Z_]\w*\s*=\s*input\s*\(/.test(trimmed)) {
        const tokens = tokenize(trimmed);
        const parser = new Parser(tokens, state);
        const varName = parser.consume().value;
        parser.expect('ASSIGN');
        parser.consume(); // 消费掉 'input' 标识符
        const inputVal = parser.parseCall('input');
        state.variables[varName] = inputVal;
        i++;
        continue;
      }

      // 类型转换赋值: var = int/float/str/bool(input(...))
      if (/^[a-zA-Z_]\w*\s*=\s*(int|float|str|bool)\s*\(/.test(trimmed)) {
        const tokens = tokenize(trimmed);
        const parser = new Parser(tokens, state);
        const varName = parser.consume().value;
        parser.expect('ASSIGN');
        const value = parser.parseExpression();
        state.variables[varName] = value;
        i++;
        continue;
      }

      // if/elif/else 语句
      if (trimmed.startsWith('if ') || trimmed.startsWith('elif ') || trimmed === 'else:') {
        const result = executeIfBlock(lines, i, indent, state);
        i = result.nextLine;
        continue;
      }

      // for 循环
      if (/^for\s+/.test(trimmed)) {
        const result = executeForLoop(lines, i, indent, state);
        i = result.nextLine;
        continue;
      }

      // while 循环
      if (/^while\s+/.test(trimmed)) {
        const result = executeWhileLoop(lines, i, indent, state);
        i = result.nextLine;
        continue;
      }

      // 独立表达式语句
      try {
        const tokens = tokenize(trimmed);
        new Parser(tokens, state).parseExpression();
      } catch {
        // ignore standalone expression errors for simplicity
      }
      i++;
    }

    return { output: state.output, error: null };
  } catch (e: unknown) {
    return { output: state.output, error: e instanceof Error ? e.message : String(e) };
  }
}

// ========== 控制流执行 ==========

function getLineIndent(line: string): number {
  return line.length - line.trimStart().length;
}

function executeIfBlock(lines: string[], startIdx: number, baseIndent: number, state: RuntimeState): { nextLine: number } {
  let i = startIdx;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    const indent = getLineIndent(line);

    if (indent !== baseIndent) break;
    if (!trimmed) { i++; continue; }

    if (trimmed.startsWith('if ') || trimmed.startsWith('elif ')) {
      const condStr = trimmed.startsWith('if ') ? trimmed.slice(3, -1).trim() : trimmed.slice(5, -1).trim();
      const condTokens = tokenize(condStr);
      const condResult = pyBool(new Parser(condTokens, state).parseExpression());

      if (condResult) {
        // Execute body with full control flow
        i++;
        while (i < lines.length && (getLineIndent(lines[i]) > baseIndent || !lines[i].trim())) {
          const bodyLine = lines[i];
          if (!bodyLine.trim()) { i++; continue; }
          const result = executeAnyStatement(lines, i, state);
          i = result.nextLine;
        }
        // Skip remaining elif/else at same level
        while (i < lines.length) {
          const nl = lines[i];
          const nTrim = nl.trim();
          const nIndent = getLineIndent(nl);
          if (nIndent === baseIndent && (nTrim.startsWith('elif ') || nTrim === 'else:')) {
            i++;
            while (i < lines.length && (getLineIndent(lines[i]) > baseIndent || !lines[i].trim())) {
              i++;
            }
          } else if (nIndent === baseIndent) {
            break;
          } else {
            i++;
          }
        }
        return { nextLine: i };
      } else {
        // Condition false: skip body (indented lines), then continue to elif/else
        i++;
        while (i < lines.length && (getLineIndent(lines[i]) > baseIndent || !lines[i].trim())) {
          i++;
        }
        // Now i points to elif/else/next-statement at baseIndent
        // Continue the while loop to process elif/else
        continue;
      }
    } else if (trimmed === 'else:') {
      i++;
      while (i < lines.length && (getLineIndent(lines[i]) > baseIndent || !lines[i].trim())) {
        const bodyLine = lines[i];
        if (!bodyLine.trim()) { i++; continue; }
        const result = executeAnyStatement(lines, i, state);
        i = result.nextLine;
      }
      return { nextLine: i };
    }
    // Not if/elif/else at baseIndent - done with this block
    break;
  }

  return { nextLine: i };
}

function executeForLoop(lines: string[], startIdx: number, baseIndent: number, state: RuntimeState): { nextLine: number } {
  const headerLine = lines[startIdx].trim();
  // for var in range(...):  or  for var in iterable:
  const match = headerLine.match(/^for\s+(\w+)\s+in\s+(.+):$/);
  if (!match) throw new Error(`无法解析 for 循环: ${headerLine}`);

  const varName = match[1];
  const iterExpr = match[2];

  // Evaluate the iterable expression
  const iterTokens = tokenize(iterExpr);
  const iterValue = new Parser(iterTokens, state).parseExpression();

  let iterArray: PyValue[];
  if (Array.isArray(iterValue)) {
    iterArray = iterValue as unknown as PyValue[];
  } else if (typeof iterValue === 'string') {
    iterArray = iterValue.split('') as unknown as PyValue[];
  } else {
    throw new Error(`无法遍历: ${iterExpr}`);
  }

  // Find body lines
  const bodyStart = startIdx + 1;
  let bodyEnd = bodyStart;
  while (bodyEnd < lines.length && (getLineIndent(lines[bodyEnd]) > baseIndent || !lines[bodyEnd].trim())) {
    bodyEnd++;
  }

  for (const item of iterArray) {
    state.variables[varName] = item;
    // Execute body with full control flow support
    let bi = bodyStart;
    while (bi < bodyEnd) {
      const bline = lines[bi];
      if (!bline.trim()) { bi++; continue; }
      const result = executeAnyStatement(lines, bi, state);
      bi = result.nextLine;
    }
  }

  return { nextLine: bodyEnd };
}

/** 执行任意语句（支持嵌套控制流），返回下一行索引 */
function executeAnyStatement(lines: string[], startIdx: number, state: RuntimeState): { nextLine: number } {
  const line = lines[startIdx];
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) return { nextLine: startIdx + 1 };

  const indent = getLineIndent(line);

  if (trimmed.startsWith('if ') || trimmed.startsWith('elif ') || trimmed === 'else:') {
    return executeIfBlock(lines, startIdx, indent, state);
  }
  if (/^for\s+/.test(trimmed)) {
    return executeForLoop(lines, startIdx, indent, state);
  }
  if (/^while\s+/.test(trimmed)) {
    return executeWhileLoop(lines, startIdx, indent, state);
  }
  if (/^print\s*\(/.test(trimmed)) {
    const tokens = tokenize(trimmed);
    const parser = new Parser(tokens, state);
    parser.consume();
    parser.parseCall('print');
    return { nextLine: startIdx + 1 };
  }

  // Assignment
  const tokens = tokenize(trimmed);
  const parser = new Parser(tokens, state);
  const first = parser.peek();
  if (first && first.type === 'IDENTIFIER') {
    const varName = parser.consume().value;
    parser.parseAssignment(varName);
    return { nextLine: startIdx + 1 };
  }

  // Expression
  try { parser.parseExpression(); } catch { /* ignore */ }
  return { nextLine: startIdx + 1 };
}

function executeWhileLoop(lines: string[], startIdx: number, baseIndent: number, state: RuntimeState): { nextLine: number } {
  const headerLine = lines[startIdx].trim();
  const condStr = headerLine.slice(6, -1).trim();

  const bodyStart = startIdx + 1;
  let bodyEnd = bodyStart;
  while (bodyEnd < lines.length && (getLineIndent(lines[bodyEnd]) > baseIndent || !lines[bodyEnd].trim())) {
    bodyEnd++;
  }

  let safety = 10000;
  while (safety-- > 0) {
    const condTokens = tokenize(condStr);
    if (!pyBool(new Parser(condTokens, state).parseExpression())) break;
    let bi = bodyStart;
    while (bi < bodyEnd) {
      const bline = lines[bi];
      if (!bline.trim()) { bi++; continue; }
      const result = executeAnyStatement(lines, bi, state);
      bi = result.nextLine;
    }
  }
  if (safety <= 0) throw new Error('while 循环可能陷入死循环，已强制终止');

  return { nextLine: bodyEnd };
}

function executeSimpleLine(line: string, state: RuntimeState): void {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) return;

  try {
    // print
    if (/^print\s*\(/.test(trimmed)) {
      const tokens = tokenize(trimmed);
      const parser = new Parser(tokens, state);
      parser.consume();
      parser.parseCall('print');
      return;
    }

    // Assignment
    const tokens = tokenize(trimmed);
    const parser = new Parser(tokens, state);
    const first = parser.peek();
    if (first && first.type === 'IDENTIFIER') {
      const varName = parser.consume().value;
      parser.parseAssignment(varName);
      return;
    }

    // Simple expression
    parser.parseExpression();
  } catch {
    // Silently ignore errors in simple line execution
  }
}

// ========== 便捷检测函数 ==========

export function checkOutputMatch(code: string, expectedOutput: string, inputs: string[] = []): boolean {
  const result = runPython(code, inputs);
  if (result.error) return false;
  const actual = result.output.join('\n').trim();
  const expected = expectedOutput.trim();
  return actual === expected;
}

export function checkOutputContains(code: string, expectedParts: string[], inputs: string[] = []): boolean {
  const result = runPython(code, inputs);
  if (result.error) return false;
  const actual = result.output.join('\n');
  return expectedParts.every(part => actual.includes(part));
}
