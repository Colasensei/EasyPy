import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, AppBar, Toolbar, IconButton, Button,
  Paper, Radio, RadioGroup, FormControlLabel, FormControl, Alert, Chip,
  Stepper, Step, StepLabel, Tabs, Tab, Dialog, DialogTitle, DialogContent, DialogActions,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import TimerIcon from '@mui/icons-material/Timer';
import { getTestPaper } from '../data';
import { useStore } from '../store/useStore';
import { runPython } from '../utils/pythonRuntime';
import CodeEditor from '../components/CodeEditor';

export default function TestPage() {
  const { testId } = useParams<{ testId: string }>();
  const navigate = useNavigate();
  const completeTest = useStore((s) => s.completeTest);
  const testPaper = getTestPaper(testId || '');

  const [activeStep, setActiveStep] = useState(0);
  const [choiceAnswers, setChoiceAnswers] = useState<(number | null)[]>([]);
  const [fillAnswers, setFillAnswers] = useState<string[][]>([]);
  const [ojCodes, setOJCodes] = useState<string[]>([]);
  const [ojOutputs, setOjOutputs] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [choiceScore, setChoiceScore] = useState(0);
  const [fillScore, setFillScore] = useState(0);
  const [ojScore, setOjScore] = useState(0);
  const [choiceResults, setChoiceResults] = useState<boolean[]>([]);
  const [fillResults, setFillResults] = useState<boolean[]>([]);
  const [ojResults, setOjResults] = useState<string[]>([]);
  const [ojTabValue, setOjTabValue] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  useEffect(() => {
    if (!testPaper) return;
    setChoiceAnswers(testPaper.choiceQuestions.map(() => null));
    setFillAnswers(testPaper.fillQuestions.map((fq) => fq.blanks.map(() => '')));
    setOJCodes(testPaper.ojProblems.map(() => ''));
    setOjOutputs(testPaper.ojProblems.map(() => ''));
    setSubmitted(false);
    setScore(0);
    setActiveStep(0);
    setOjTabValue(0);
  }, [testPaper]);

  // Debug hook for setting OJ code programmatically
  useEffect(() => {
    (window as any).__setOJCodes = (codes: string[]) => { setOJCodes(codes); };
  }, []);

  if (!testPaper) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <AppBar position="static" elevation={0} color="warning">
          <Toolbar>
            <IconButton color="inherit" onClick={() => navigate('/tests')} edge="start">
              <ArrowBackIcon />
            </IconButton>
            <Typography variant="h6">测试卷未找到</Typography>
          </Toolbar>
        </AppBar>
        <Container sx={{ mt: 4 }}>
          <Button onClick={() => navigate('/tests')}>返回</Button>
        </Container>
      </Box>
    );
  }

  const handleSubmit = () => {
    let total = 0;
    // Choice questions: 3 points each
    const cResults: boolean[] = [];
    testPaper.choiceQuestions.forEach((q, i) => {
      const correct = choiceAnswers[i] === q.answer;
      cResults.push(correct);
      if (correct) total += 3;
    });
    setChoiceResults(cResults);
    setChoiceScore(cResults.filter(Boolean).length * 3);

    // Fill questions: 10 points each
    const fResults: boolean[] = [];
    testPaper.fillQuestions.forEach((fq, fi) => {
      let allCorrect = true;
      fq.blanks.forEach((blank, bi) => {
        const userAnswer = (fillAnswers[fi]?.[bi] || '').trim().replace(/\s+/g, ' ');
        const correctAnswer = blank.answer.trim().replace(/\s+/g, ' ');
        if (userAnswer !== correctAnswer) allCorrect = false;
      });
      fResults.push(allCorrect);
      if (allCorrect) total += 10;
    });
    setFillResults(fResults);
    setFillScore(fResults.filter(Boolean).length * 10);

    // OJ: 20 points each
    const oResults: string[] = [];
    let ojTotal = 0;
    testPaper.ojProblems.forEach((_, oi) => {
      const code = ojCodes[oi] || '';
      const testCase = testPaper.ojProblems[oi].testCases[0];
      const inputs = testCase.input ? testCase.input.split('\n') : [];
      const result = runPython(code, inputs);
      if (!result.error) {
        const output = result.output.join('\n').trim();
        if (output === testCase.expectedOutput.trim()) {
          ojTotal += 20;
          oResults.push(`通过`);
          setOjOutputs((prev) => { const n = [...prev]; n[oi] = '通过!'; return n; });
        } else {
          oResults.push(`输出: ${output}`);
          setOjOutputs((prev) => { const n = [...prev]; n[oi] = '未通过: ' + output; return n; });
        }
      } else {
        oResults.push(`错误: ${result.error}`);
        setOjOutputs((prev) => { const n = [...prev]; n[oi] = '错误: ' + result.error; return n; });
      }
    });
    setOjResults(oResults);
    setOjScore(ojTotal);
    total += ojTotal;

    setScore(total);
    setSubmitted(true);
    completeTest(testPaper.id, total);
  };

  const steps = ['选择题', '填空题', 'OJ编程题'];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={0} color="warning">
        <Toolbar>
          <IconButton color="inherit" onClick={() => navigate('/tests')} edge="start" disabled={submitted}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, ml: 1 }}>
            {testPaper.title}: {testPaper.subtitle}
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Chip icon={<TimerIcon />} label={`${testPaper.timeMinutes}分钟`} color="default" size="small" />
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 3, mb: 6 }}>
        {submitted ? (
          <Box>
            {/* Results summary */}
            <Paper sx={{ p: 4, textAlign: 'center', mb: 3 }}>
              <CheckCircleIcon sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
              <Typography variant="h4" gutterBottom>测试完成!</Typography>
              <Typography variant="h3" color="primary.main" sx={{ mb: 2 }}>{score}/{testPaper.totalScore} 分</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                {score >= 90 ? '优秀! 你已经掌握了所有知识点!' :
                 score >= 70 ? '良好! 继续加油!' :
                 score >= 60 ? '及格了，但还需要多多练习!' :
                 '需要认真复习，重新学习薄弱的知识点。'}
              </Typography>
            </Paper>

            {/* Score breakdown */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>得分分析</Typography>

              {/* Choices */}
              <Box sx={{ mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                  一、选择题：{choiceScore}/{testPaper.choiceQuestions.length * 3} 分
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {choiceResults.map((correct, i) => (
                    <Chip
                      key={i}
                      label={`第${i + 1}题 ${correct ? '✓' : '✗'}`}
                      color={correct ? 'success' : 'error'}
                      size="small"
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Box>

              {/* Fill */}
              <Box sx={{ mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                  二、填空题：{fillScore}/{testPaper.fillQuestions.length * 10} 分
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {fillResults.map((correct, i) => (
                    <Chip
                      key={i}
                      label={`第${i + 1}题 ${correct ? '✓' : '✗'}`}
                      color={correct ? 'success' : 'error'}
                      size="small"
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Box>

              {/* OJ */}
              <Box sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                  三、OJ编程题：{ojScore}/{testPaper.ojProblems.length * 20} 分
                </Typography>
                {ojResults.map((r, i) => (
                  <Chip
                    key={i}
                    label={`${testPaper.ojProblems[i].title}: ${r.includes('通过') ? '✓ 通过' : '✗ ' + r}`}
                    color={r.includes('通过') ? 'success' : 'error'}
                    size="small"
                    variant="outlined"
                    sx={{ mr: 1, mb: 1 }}
                  />
                ))}
              </Box>
            </Paper>

            <Box sx={{ textAlign: 'center' }}>
              <Button variant="contained" onClick={() => navigate('/tests')}>
                返回测试列表
              </Button>
            </Box>
          </Box>
        ) : (
          <>
            <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
              {steps.map((label, idx) => (
                <Step key={label} onClick={() => setActiveStep(idx)} sx={{ cursor: 'pointer' }}>
                  <StepLabel>{label} ({idx === 0 ? testPaper.choiceQuestions.length : idx === 1 ? testPaper.fillQuestions.length : testPaper.ojProblems.length}题)</StepLabel>
                </Step>
              ))}
            </Stepper>

            {/* Choice Questions */}
            {activeStep === 0 && (
              <Paper sx={{ p: 4 }}>
                <Typography variant="h6" gutterBottom>一、选择题（每题3分，共{testPaper.choiceQuestions.length * 3}分）</Typography>
                {testPaper.choiceQuestions.map((q, qi) => (
                  <Box key={q.id} sx={{ mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                      {qi + 1}. {q.question}
                    </Typography>
                    <FormControl component="fieldset" sx={{ ml: 2 }}>
                      <RadioGroup
                        value={choiceAnswers[qi] ?? -1}
                        onChange={(e) => {
                          const newAns = [...choiceAnswers];
                          newAns[qi] = Number(e.target.value);
                          setChoiceAnswers(newAns);
                        }}
                      >
                        {q.options.map((opt, oi) => (
                          <FormControlLabel key={oi} value={oi} control={<Radio />} label={`${String.fromCharCode(65 + oi)}. ${opt}`} />
                        ))}
                      </RadioGroup>
                    </FormControl>
                  </Box>
                ))}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <Button variant="contained" onClick={() => setActiveStep(1)}>下一部分</Button>
                </Box>
              </Paper>
            )}

            {/* Fill Questions */}
            {activeStep === 1 && (
              <Paper sx={{ p: 4 }}>
                <Typography variant="h6" gutterBottom>二、填空题（每题10分，共{testPaper.fillQuestions.length * 10}分）</Typography>
                {testPaper.fillQuestions.map((fq, fi) => (
                  <Box key={fq.id} sx={{ mb: 4, p: 3, bgcolor: 'grey.50', borderRadius: 2 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                      {fi + 1}. {fq.description}
                    </Typography>
                    <Paper sx={{ p: 2, bgcolor: '#1E1E1E', color: '#D4D4D4', fontFamily: 'monospace', fontSize: '0.85rem', whiteSpace: 'pre-wrap', mb: 2 }}>
                      {fq.template}
                    </Paper>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      请依次填写每个空（{fq.blanks.length}个空）：
                    </Typography>
                    {fq.blanks.map((blank, bi) => (
                      <Box key={bi} sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip label={`空${bi + 1}`} size="small" sx={{ minWidth: 44 }} />
                        <input
                          type="text"
                          value={fillAnswers[fi]?.[bi] || ''}
                          onChange={(e) => {
                            const newAns = [...fillAnswers];
                            if (!newAns[fi]) newAns[fi] = [];
                            const row = [...(newAns[fi] || [])];
                            row[bi] = e.target.value;
                            newAns[fi] = row;
                            setFillAnswers(newAns);
                          }}
                          style={{
                            flexGrow: 1, padding: '10px', fontSize: '1rem',
                            border: '1px solid #ccc', borderRadius: 8,
                            fontFamily: 'monospace',
                          }}
                          placeholder={`第${bi + 1}个空`}
                        />
                      </Box>
                    ))}
                  </Box>
                ))}
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Button onClick={() => setActiveStep(0)}>上一部分</Button>
                  <Button variant="contained" onClick={() => setActiveStep(2)}>下一部分</Button>
                </Box>
              </Paper>
            )}

            {/* OJ */}
            {activeStep === 2 && (
              <Paper sx={{ p: 4 }}>
                <Typography variant="h6" gutterBottom>三、OJ编程题（每题20分，共{testPaper.ojProblems.length * 20}分）</Typography>
                <Tabs value={ojTabValue} onChange={(_, v) => setOjTabValue(v)} sx={{ mb: 2 }}>
                  {testPaper.ojProblems.map((_, i) => (
                    <Tab key={i} label={testPaper.ojProblems[i].title} />
                  ))}
                </Tabs>
                {testPaper.ojProblems.map((problem, pi) => (
                  <Box key={problem.id} sx={{ mb: 4, display: ojTabValue === pi ? 'block' : 'none' }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{problem.title}</Typography>
                    <Typography variant="body2" sx={{ mb: 1, whiteSpace: 'pre-wrap' }}>{problem.description}</Typography>
                    <Paper variant="outlined" sx={{ p: 2, mb: 2, bgcolor: 'grey.50' }}>
                      <Typography variant="body2"><strong>输入：</strong>{problem.inputFormat}</Typography>
                      <Typography variant="body2"><strong>输出：</strong>{problem.outputFormat}</Typography>
                      <Typography variant="body2"><strong>样例输入：</strong>{problem.sampleInput}</Typography>
                      <Typography variant="body2"><strong>样例输出：</strong>{problem.sampleOutput}</Typography>
                    </Paper>
                    <Box sx={{ height: 250 }}>
                      <CodeEditor
                        value={ojCodes[pi]}
                        onChange={(v) => {
                          const newCodes = [...ojCodes];
                          newCodes[pi] = v;
                          setOJCodes(newCodes);
                        }}
                      />
                    </Box>
                    {ojOutputs[pi] && (
                      <Alert severity={ojOutputs[pi].includes('通过') ? 'success' : 'error'} sx={{ mt: 1 }}>
                        {ojOutputs[pi]}
                      </Alert>
                    )}
                  </Box>
                ))}
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Button onClick={() => setActiveStep(1)}>上一部分</Button>
                  <Button
                    variant="contained"
                    color="warning"
                    onClick={() => setConfirmSubmit(true)}
                  >
                    提交测试
                  </Button>
                </Box>
              </Paper>
            )}
          </>
        )}
      </Container>

      <Dialog open={confirmSubmit} onClose={() => setConfirmSubmit(false)}>
        <DialogTitle>确认提交</DialogTitle>
        <DialogContent>
          <Typography>
            提交后无法修改答案，确定要提交吗？请确保所有题目都已作答。
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmSubmit(false)}>继续检查</Button>
          <Button onClick={() => { setConfirmSubmit(false); handleSubmit(); }} variant="contained" color="warning">
            确认提交
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
