import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, AppBar, Toolbar, IconButton, Button,
  Stepper, Step, StepLabel, Paper, Chip, Fade, Grow,
  Radio, RadioGroup, FormControlLabel, FormControl, Alert, Snackbar, Dialog, DialogTitle, DialogContent, DialogActions,
  Tabs, Tab,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import HelpOutlineIcon from '@mui/icons-material/HelpOutlineOutlined';
import { getCourse } from '../data';
import { useStore } from '../store/useStore';
import { runPython } from '../utils/pythonRuntime';
import type { ChoiceQuestion, OJProblem, TaskQuestion } from '../types';
import KnowledgeRenderer from '../components/KnowledgeRenderer';
import CodeEditor from '../components/CodeEditor';

export default function CoursePage() {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const course = getCourse(Number(courseId));

  const isStepCompleted = useStore((s) => s.isStepCompleted);
  const completeSectionStep = useStore((s) => s.completeSectionStep);
  const isOJCompleted = useStore((s) => s.isOJCompleted);
  const completeOJ = useStore((s) => s.completeOJ);

  const [currentSection, setCurrentSection] = useState(0);
  const [mode, setMode] = useState<'knowledge' | 'choice' | 'task'>('knowledge');
  const [knowledgePage, setKnowledgePage] = useState(0);

  // Choice state
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>([]);
  const [choiceSubmitted, setChoiceSubmitted] = useState(false);

  // Task state
  const [taskCode, setTaskCode] = useState('');
  const [taskOutput, setTaskOutput] = useState('');
  const [taskPassed, setTaskPassed] = useState(false);

  // OJ state
  const [ojTab, setOjTab] = useState(0);
  const [ojCode, setOjCode] = useState('');
  const [ojOutput, setOjOutput] = useState('');
  const [ojDone, setOjDone] = useState<boolean[]>([]);
  const [ojShowSolution, setOjShowSolution] = useState<boolean[]>([]);
  const [ojConfirmDialog, setOjConfirmDialog] = useState<number | null>(null);
  const [snackbar, setSnackbar] = useState('');

  // Score for choice
  const [choiceScore, setChoiceScore] = useState(0);

  useEffect(() => {
    if (!course) return;
    setCurrentSection(0);
    setMode('knowledge');
    setKnowledgePage(0);
    setChoiceSubmitted(false);
    setSelectedAnswers([]);
    setTaskPassed(false);
    setTaskOutput('');
    const section = course.sections[0];
    setTaskCode(section.taskQuestion.template);
    setOjTab(0);
    setOjCode(course.ojProblems.map(() => ''));
    setOjDone(course.ojProblems.map(() => false));
    setOjShowSolution(course.ojProblems.map(() => false));
  }, [course]);

  if (!course) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <AppBar position="static" elevation={0}>
          <Toolbar>
            <IconButton color="inherit" onClick={() => navigate('/courses')} edge="start">
              <ArrowBackIcon />
            </IconButton>
            <Typography variant="h6">课程未找到</Typography>
          </Toolbar>
        </AppBar>
        <Container sx={{ mt: 4 }}>
          <Button onClick={() => navigate('/courses')}>返回课程列表</Button>
        </Container>
      </Box>
    );
  }

  const section = course.sections[currentSection];
  const totalPages = section.knowledgePages.length;
  const isLastPage = knowledgePage >= totalPages - 1;
  const isLastSection = currentSection >= course.sections.length - 1;

  const handleKnowledgeComplete = () => {
    completeSectionStep(course.id, section.id, 'knowledge');
    setMode('choice');
    setChoiceSubmitted(false);
    setSelectedAnswers(section.choiceQuestions.map(() => null));
    setChoiceScore(0);
  };

  const handleChoiceSubmit = () => {
    if (selectedAnswers.some((a) => a === null)) {
      setSnackbar('请回答所有选择题');
      return;
    }
    setChoiceSubmitted(true);
    let score = 0;
    section.choiceQuestions.forEach((q, i) => {
      if (selectedAnswers[i] === q.answer) score++;
    });
    setChoiceScore(score);
    completeSectionStep(course.id, section.id, 'choice');
  };

  const handleTaskRun = () => {
    const expected = section.taskQuestion.expectedOutput;
    const testInput = section.taskQuestion.testInput || '';
    const inputs = testInput ? testInput.split('\n') : [];

    const result = runPython(taskCode, inputs);
    if (result.error) {
      setTaskOutput('错误: ' + result.error);
      setTaskPassed(false);
    } else {
      const output = result.output.join('\n').trim();
      setTaskOutput(output || '(无输出)');

      if (expected && expected.trim()) {
        if (output === expected.trim()) {
          setTaskPassed(true);
          completeSectionStep(course.id, section.id, 'task');
        } else {
          setTaskPassed(false);
        }
      } else {
        // No strict output check, just check if it runs
        if (result.output.length > 0) {
          setTaskPassed(true);
          completeSectionStep(course.id, section.id, 'task');
        } else {
          setTaskPassed(false);
        }
      }
    }
  };

  const handleOJRun = (idx: number) => {
    const problem = course.ojProblems[idx];
    const testCase = problem.testCases[0];
    const inputs = testCase.input ? testCase.input.split('\n') : [];
    const result = runPython(ojCode[idx] || '', inputs);

    if (result.error) {
      setOjOutput('错误: ' + result.error);
    } else {
      const output = result.output.join('\n').trim();
      const expected = testCase.expectedOutput.trim();
      if (output === expected) {
        setOjOutput('通过! 输出: ' + output);
        const newDone = [...ojDone];
        newDone[idx] = true;
        setOjDone(newDone);
        if (newDone.every((d) => d)) {
          completeOJ(course.id);
        }
      } else {
        setOjOutput('未通过。\n期望输出:\n' + expected + '\n实际输出:\n' + output);
      }
    }
  };

  const handleShowSolution = (idx: number) => {
    setOjConfirmDialog(idx);
  };

  const confirmShowSolution = () => {
    if (ojConfirmDialog !== null) {
      const newShow = [...ojShowSolution];
      newShow[ojConfirmDialog] = true;
      setOjShowSolution(newShow);
      setOjConfirmDialog(null);
    }
  };

  const handleNextSection = () => {
    if (currentSection < course.sections.length - 1) {
      const nextSec = currentSection + 1;
      setCurrentSection(nextSec);
      setMode('knowledge');
      setKnowledgePage(0);
      setChoiceSubmitted(false);
      setSelectedAnswers([]);
      setTaskPassed(false);
      setTaskOutput('');
      setTaskCode(course.sections[nextSec].taskQuestion.template);
    }
  };

  const isSectionComplete = isStepCompleted(course.id, section.id, 'knowledge') &&
    isStepCompleted(course.id, section.id, 'choice') &&
    isStepCompleted(course.id, section.id, 'task');

  const allOJDone = ojDone.every((d) => d) || isOJCompleted(course.id);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <IconButton color="inherit" onClick={() => navigate('/courses')} edge="start">
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, ml: 1 }}>
            {course.title}: {course.subtitle}
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 3, mb: 6 }}>
        {/* Section Stepper */}
        <Paper sx={{ p: 2, mb: 3 }}>
          <Stepper activeStep={currentSection} alternativeLabel>
            {course.sections.map((s) => (
              <Step key={s.id} completed={isStepCompleted(course.id, s.id, 'knowledge') && isStepCompleted(course.id, s.id, 'choice') && isStepCompleted(course.id, s.id, 'task')}>
                <StepLabel>{s.title}</StepLabel>
              </Step>
            ))}
            <Step completed={allOJDone}>
              <StepLabel>课后OJ</StepLabel>
            </Step>
          </Stepper>
        </Paper>

        {/* Mode Tabs */}
        <Box sx={{ mb: 3 }}>
          <Tabs
            value={mode}
            onChange={(_, v) => {
              if (v === 'knowledge' || isStepCompleted(course.id, section.id, 'knowledge')) {
                setMode(v);
              }
            }}
            sx={{ mb: 2 }}
          >
            <Tab label="知识点" value="knowledge" />
            <Tab
              label="选择题"
              value="choice"
              disabled={!isStepCompleted(course.id, section.id, 'knowledge')}
            />
            <Tab
              label="任务题"
              value="task"
              disabled={!isStepCompleted(course.id, section.id, 'choice')}
            />
            <Tab
              label="课后OJ"
              value="oj"
              disabled={!isSectionComplete && !allOJDone}
              onClick={() => {
                if (isSectionComplete || allOJDone) setMode('oj');
              }}
            />
          </Tabs>
        </Box>

        {/* Content Area */}
        {mode === 'knowledge' && (
          <Grow in>
            <Paper sx={{ p: 4, minHeight: 400 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" color="primary.main">
                  {section.title} ({knowledgePage + 1}/{totalPages})
                </Typography>
                <Chip label={`第${currentSection + 1}节`} size="small" color="primary" variant="outlined" />
              </Box>
              <KnowledgeRenderer blocks={section.knowledgePages[knowledgePage]} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                <Button
                  startIcon={<NavigateBeforeIcon />}
                  onClick={() => setKnowledgePage(Math.max(0, knowledgePage - 1))}
                  disabled={knowledgePage === 0}
                >
                  上一页
                </Button>
                {isLastPage ? (
                  <Button
                    variant="contained"
                    endIcon={<NavigateNextIcon />}
                    onClick={handleKnowledgeComplete}
                    disabled={isStepCompleted(course.id, section.id, 'knowledge')}
                  >
                    {isStepCompleted(course.id, section.id, 'knowledge') ? '已完成' : '完成学习，进入选择题'}
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    endIcon={<NavigateNextIcon />}
                    onClick={() => setKnowledgePage(knowledgePage + 1)}
                  >
                    下一页
                  </Button>
                )}
              </Box>
            </Paper>
          </Grow>
        )}

        {mode === 'choice' && (
          <Grow in>
            <Paper sx={{ p: 4, minHeight: 400 }}>
              <Typography variant="h6" color="primary.main" gutterBottom>
                {section.title} - 选择题
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                请认真作答以下选择题，检验你对本节知识点的掌握情况。
              </Typography>

              {section.choiceQuestions.map((q, qi) => (
                <Box key={q.id} sx={{ mb: 4, p: 3, bgcolor: 'grey.50', borderRadius: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                    {qi + 1}. {q.question}
                  </Typography>
                  <FormControl component="fieldset" sx={{ ml: 2 }}>
                    <RadioGroup
                      value={selectedAnswers[qi] !== null && selectedAnswers[qi] !== undefined ? selectedAnswers[qi] : -1}
                      onChange={(e) => {
                        const newAnswers = [...selectedAnswers];
                        newAnswers[qi] = Number(e.target.value);
                        setSelectedAnswers(newAnswers);
                      }}
                    >
                      {q.options.map((opt, oi) => (
                        <FormControlLabel
                          key={oi}
                          value={oi}
                          control={<Radio />}
                          label={`${String.fromCharCode(65 + oi)}. ${opt}`}
                          disabled={choiceSubmitted}
                        />
                      ))}
                    </RadioGroup>
                  </FormControl>
                  {choiceSubmitted && (
                    <Alert severity={selectedAnswers[qi] === q.answer ? 'success' : 'error'} sx={{ mt: 2 }}>
                      {selectedAnswers[qi] === q.answer
                        ? '回答正确!'
                        : `回答错误。正确答案是 ${String.fromCharCode(65 + q.answer)}. ${q.options[q.answer]}`}
                      {q.explanation && (
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          {q.explanation}
                        </Typography>
                      )}
                    </Alert>
                  )}
                </Box>
              ))}

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
                <Button onClick={() => setMode('knowledge')}>
                  返回知识点
                </Button>
                <Button
                  variant="contained"
                  onClick={handleChoiceSubmit}
                  disabled={choiceSubmitted}
                >
                  {choiceSubmitted ? '已提交' : '提交答案'}
                </Button>
              </Box>
              {choiceSubmitted && (
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                  <Button
                    variant="outlined"
                    endIcon={<NavigateNextIcon />}
                    onClick={() => {
                      completeSectionStep(course.id, section.id, 'choice');
                      setMode('task');
                      setTaskCode(section.taskQuestion.template);
                    }}
                  >
                    进入任务题
                  </Button>
                </Box>
              )}
            </Paper>
          </Grow>
        )}

        {mode === 'task' && (
          <Grow in>
            <Box sx={{ display: 'flex', gap: 3, minHeight: '60vh', flexDirection: { xs: 'column', md: 'row' } }}>
              {/* Left: Task description */}
              <Paper sx={{ flex: 1, p: 3 }}>
                <Typography variant="h6" color="primary.main" gutterBottom>
                  {section.taskQuestion.title}
                </Typography>
                <Typography variant="body1" sx={{ mb: 2, whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
                  {section.taskQuestion.description}
                </Typography>
                {section.taskQuestion.expectedOutput && (
                  <Alert severity="info" sx={{ mt: 2 }}>
                    <strong>期望输出：</strong>
                    <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{section.taskQuestion.expectedOutput}</pre>
                  </Alert>
                )}
                {taskPassed && (
                  <Alert severity="success" sx={{ mt: 2 }} icon={<CheckCircleIcon />}>
                    任务完成! 恭喜你掌握了本节内容。
                  </Alert>
                )}
                {taskOutput && !taskPassed && (
                  <Alert severity="warning" sx={{ mt: 2 }}>
                    <strong>运行输出：</strong>
                    <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{taskOutput}</pre>
                  </Alert>
                )}
              </Paper>

              {/* Right: Code Editor */}
              <Paper sx={{ flex: 1.2, p: 2, display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ flexGrow: 1 }}>
                  <CodeEditor
                    value={taskCode}
                    onChange={setTaskCode}
                    label="Python 代码编辑器"
                  />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                  <Button onClick={() => setMode('choice')}>返回选择题</Button>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button onClick={() => setTaskCode(section.taskQuestion.template)}>
                      重置代码
                    </Button>
                    <Button
                      variant="contained"
                      startIcon={<PlayArrowIcon />}
                      onClick={handleTaskRun}
                    >
                      运行
                    </Button>
                  </Box>
                </Box>
              </Paper>
            </Box>
          </Grow>
        )}

        {mode === 'oj' && (
          <Grow in>
            <Paper sx={{ p: 4, minHeight: 400 }}>
              <Typography variant="h6" color="primary.main" gutterBottom>
                {course.title} - 课后OJ题
              </Typography>
              <Tabs value={ojTab} onChange={(_, v) => setOjTab(v)} sx={{ mb: 3 }}>
                {course.ojProblems.map((_, i) => (
                  <Tab
                    key={i}
                    label={`OJ-${course.id}-${i + 1}`}
                    icon={ojDone[i] || isOJCompleted(course.id) ? <CheckCircleIcon color="success" fontSize="small" /> : undefined}
                    iconPosition="end"
                  />
                ))}
              </Tabs>

              {course.ojProblems.map((problem, idx) => (
                <Box key={problem.id} sx={{ display: ojTab === idx ? 'block' : 'none' }}>
                  <Typography variant="h6" gutterBottom>{problem.title}</Typography>
                  <Typography variant="body1" sx={{ mb: 2, whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
                    {problem.description}
                  </Typography>
                  <Paper variant="outlined" sx={{ p: 2, mb: 2, bgcolor: 'grey.50' }}>
                    <Typography variant="body2"><strong>输入格式：</strong>{problem.inputFormat}</Typography>
                    <Typography variant="body2"><strong>输出格式：</strong>{problem.outputFormat}</Typography>
                    <Typography variant="body2"><strong>样例输入：</strong>{problem.sampleInput}</Typography>
                    <Typography variant="body2"><strong>样例输出：</strong></Typography>
                    <pre style={{ margin: 0 }}>{problem.sampleOutput}</pre>
                  </Paper>

                  <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', md: 'row' } }}>
                    <Box sx={{ flex: 1 }}>
                      <CodeEditor
                        value={ojCode[idx] || ''}
                        onChange={(v) => {
                          const newOJ = [...ojCode];
                          newOJ[idx] = v;
                          setOjCode(newOJ);
                        }}
                        label="你的代码"
                      />
                    </Box>
                    <Box sx={{ flex: 0.6 }}>
                      {ojOutput && (
                        <Paper sx={{ p: 2, bgcolor: '#1E1E1E', color: '#D4D4D4', fontFamily: 'monospace', fontSize: '0.85rem' }}>
                          <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{ojOutput}</pre>
                        </Paper>
                      )}
                      {ojShowSolution[idx] && (
                        <Paper sx={{ p: 2, mt: 2, bgcolor: 'success.light', color: 'white' }}>
                          <Typography variant="subtitle2" gutterBottom>题解：</Typography>
                          <Typography variant="body2">{problem.solutionExplanation}</Typography>
                          <pre style={{ margin: '8px 0 0 0', fontSize: '0.85rem', whiteSpace: 'pre-wrap' }}>{problem.solution}</pre>
                        </Paper>
                      )}
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 2 }}>
                    {!ojShowSolution[idx] && !ojDone[idx] && (
                      <Button
                        startIcon={<HelpOutlineIcon />}
                        color="warning"
                        onClick={() => handleShowSolution(idx)}
                      >
                        我不会，查看题解
                      </Button>
                    )}
                    <Button
                      variant="contained"
                      startIcon={<PlayArrowIcon />}
                      onClick={() => handleOJRun(idx)}
                      disabled={ojDone[idx] || isOJCompleted(course.id)}
                    >
                      {ojDone[idx] || isOJCompleted(course.id) ? '已通过' : '运行测试'}
                    </Button>
                  </Box>
                </Box>
              ))}
            </Paper>
          </Grow>
        )}

        {/* Bottom navigation */}
        {mode !== 'oj' && (
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button
              startIcon={<NavigateBeforeIcon />}
              onClick={() => {
                if (currentSection > 0) {
                  const prev = currentSection - 1;
                  setCurrentSection(prev);
                  setMode('knowledge');
                  setKnowledgePage(0);
                  setChoiceSubmitted(false);
                  setSelectedAnswers([]);
                  setTaskPassed(false);
                  setTaskOutput('');
                  setTaskCode(course.sections[prev].taskQuestion.template);
                }
              }}
              disabled={currentSection === 0}
            >
              上一节
            </Button>
            {isLastSection && isSectionComplete && (
              <Button
                variant="contained"
                color="secondary"
                onClick={() => setMode('oj')}
              >
                进入课后OJ题
              </Button>
            )}
            {!isLastSection && isSectionComplete && (
              <Button
                variant="contained"
                endIcon={<NavigateNextIcon />}
                onClick={handleNextSection}
              >
                下一节
              </Button>
            )}
          </Box>
        )}

        {/* Solution confirmation dialog */}
        <Dialog open={ojConfirmDialog !== null} onClose={() => setOjConfirmDialog(null)}>
          <DialogTitle>确认查看题解</DialogTitle>
          <DialogContent>
            <Typography>
              你真的不会这道题吗？建议先认真思考，尝试自己编写代码。如果确认需要查看题解，请点击"确认"。
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOjConfirmDialog(null)}>再想想</Button>
            <Button onClick={confirmShowSolution} color="warning" variant="contained">确认查看题解</Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar for notifications */}
        <Snackbar
          open={!!snackbar}
          autoHideDuration={3000}
          onClose={() => setSnackbar('')}
          message={snackbar}
        />
      </Container>
    </Box>
  );
}
