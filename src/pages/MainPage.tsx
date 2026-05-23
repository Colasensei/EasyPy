import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Card, CardContent, CardActions,
  Button, AppBar, Toolbar, Chip, Stack,
} from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import QuizIcon from '@mui/icons-material/Quiz';
import LockIcon from '@mui/icons-material/Lock';
import CodeIcon from '@mui/icons-material/Code';
import SchoolIcon from '@mui/icons-material/School';
import { useStore } from '../store/useStore';
import { courses } from '../data';

export default function MainPage() {
  const navigate = useNavigate();
  const progress = useStore((s) => s.progress);
  const areAllCoursesCompleted = useStore((s) => s.areAllCoursesCompleted);
  const isFreeRunUnlocked = useStore((s) => s.isFreeRunUnlocked);

  const totalSections = courses.reduce((sum, c) => sum + c.sections.length, 0);
  const completedSections = progress.courses.reduce((sum, cp) =>
    sum + cp.sections.filter((s) => s.knowledgeCompleted && s.choiceCompleted && s.taskCompleted).length, 0
  );
  const totalOJ = courses.reduce((sum, c) => sum + c.ojProblems.length, 0);
  const completedOJ = progress.courses.filter((cp) => cp.ojCompleted).length;

  const testUnlocked = progress.testUnlocked || areAllCoursesCompleted();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: 'primary.main' }}>
        <Toolbar>
          <SchoolIcon sx={{ mr: 1.5 }} />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            EasyPy - 洛阳中考 Python 学习平台
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Chip
            label={`进度: ${completedSections}/${totalSections} 节`}
            color="success"
            size="small"
            sx={{ mr: 1 }}
          />
          <Chip
            label={`OJ: ${completedOJ}/${courses.length} 课`}
            color="warning"
            size="small"
          />
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 6, mb: 4 }}>
        <Typography variant="h4" align="center" gutterBottom sx={{ mb: 1 }}>
          欢迎来到 EasyPy
        </Typography>
        <Typography variant="body1" align="center" color="text.secondary" sx={{ mb: 5 }}>
          专为洛阳中考信息技术考试设计的 Python 学习平台，从零开始，系统学习
        </Typography>

        <Stack spacing={3}>
          {/* 课程学习 */}
          <Card
            sx={{ cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 } }}
            onClick={() => navigate('/courses')}
          >
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 3, py: 3 }}>
              <MenuBookIcon sx={{ fontSize: 48, color: 'primary.main' }} />
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h5" gutterBottom>课程学习</Typography>
                <Typography variant="body2" color="text.secondary">
                  共 {courses.length} 课 | {totalSections} 节 | {totalOJ} 道 OJ 题
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  从计算机基础到综合算法，循序渐进掌握 Python 编程
                </Typography>
              </Box>
              <Box sx={{ textAlign: 'right' }}>
                <Typography variant="h6" color="primary.main">{completedSections}/{totalSections}</Typography>
                <Typography variant="caption" color="text.secondary">已完成</Typography>
              </Box>
            </CardContent>
            <CardActions sx={{ px: 3, pb: 2 }}>
              <Button size="small" variant="contained" sx={{ ml: 'auto' }}>
                进入学习
              </Button>
            </CardActions>
          </Card>

          {/* 知识点 */}
          <Card
            sx={{ cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 } }}
            onClick={() => navigate('/knowledge')}
          >
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 3, py: 3 }}>
              <LightbulbIcon sx={{ fontSize: 48, color: 'secondary.main' }} />
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h5" gutterBottom>知识点</Typography>
                <Typography variant="body2" color="text.secondary">
                  学完课程后解锁对应知识点，方便随时查阅复习
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  已解锁: {progress.unlockedKnowledge.length} 个
                </Typography>
              </Box>
            </CardContent>
            <CardActions sx={{ px: 3, pb: 2 }}>
              <Button size="small" variant="contained" color="secondary" sx={{ ml: 'auto' }}>
                查看知识点
              </Button>
            </CardActions>
          </Card>

          {/* 模拟测试 */}
          <Card
            sx={{
              cursor: testUnlocked ? 'pointer' : 'default',
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': testUnlocked ? { transform: 'translateY(-4px)', boxShadow: 6 } : {},
              opacity: testUnlocked ? 1 : 0.7,
            }}
            onClick={() => testUnlocked && navigate('/tests')}
          >
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 3, py: 3 }}>
              <QuizIcon sx={{ fontSize: 48, color: testUnlocked ? 'warning.main' : 'grey.400' }} />
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h5" gutterBottom>
                  模拟测试
                  {!testUnlocked && (
                    <Chip icon={<LockIcon />} label="完成所有课程后解锁" size="small" color="warning" sx={{ ml: 2 }} />
                  )}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  3套综合测试卷 | 每套含选择题 + 填空题 + OJ编程题
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  模拟真实考试环境，检验学习成果
                </Typography>
              </Box>
              {testUnlocked && (
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="h6" color="warning.main">{progress.completedTests.length}/3</Typography>
                  <Typography variant="caption" color="text.secondary">已完成</Typography>
                </Box>
              )}
            </CardContent>
            <CardActions sx={{ px: 3, pb: 2 }}>
              <Button
                size="small"
                variant="contained"
                color="warning"
                sx={{ ml: 'auto' }}
                disabled={!testUnlocked}
              >
                {testUnlocked ? '进入测试' : '尚未解锁'}
              </Button>
            </CardActions>
          </Card>

          {/* 自由运行（隐藏功能） */}
          {(isFreeRunUnlocked()) && (
            <Card
              sx={{
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 },
                border: '2px solid',
                borderColor: 'primary.main',
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
              }}
              onClick={() => navigate('/freerun')}
            >
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 3, py: 3 }}>
                <CodeIcon sx={{ fontSize: 48, color: '#00e676' }} />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" gutterBottom sx={{ color: '#00e676', fontWeight: 700 }}>
                    自由运行
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#90caf9' }}>
                    完全自由的 Python 运行环境，随便写点什么吧！
                  </Typography>
                </Box>
              </CardContent>
              <CardActions sx={{ px: 3, pb: 2 }}>
                <Button
                  size="small"
                  variant="contained"
                  sx={{ ml: 'auto', bgcolor: '#00e676', color: '#000', '&:hover': { bgcolor: '#00c853' } }}
                >
                  打开
                </Button>
              </CardActions>
            </Card>
          )}
        </Stack>

        <Box sx={{ textAlign: 'center', mt: 6, mb: 2 }}>
          <Button
            size="small"
            variant="text"
            color="inherit"
            onClick={() => navigate('/about')}
            sx={{ opacity: 0.5, '&:hover': { opacity: 1 } }}
          >
            关于 EasyPy
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
