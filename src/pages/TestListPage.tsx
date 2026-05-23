import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, AppBar, Toolbar, IconButton,
  Card, CardContent, CardActions, Button, Chip,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import QuizIcon from '@mui/icons-material/Quiz';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { getTestPapers } from '../data';
import { useStore } from '../store/useStore';

export default function TestListPage() {
  const navigate = useNavigate();
  const progress = useStore((s) => s.progress);
  const testPapers = getTestPapers();
  const testUnlocked = progress.testUnlocked;

  if (!testUnlocked) {
    navigate('/');
    return null;
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={0} color="warning">
        <Toolbar>
          <IconButton color="inherit" onClick={() => navigate('/')} edge="start">
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, ml: 1 }}>
            模拟测试
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>选择测试卷</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          共 3 套测试卷，每套满分100分，建议40分钟完成。模拟测试期间不能查看任何知识点。
        </Typography>

        {testPapers.map((test) => {
          const done = progress.completedTests.includes(test.id);
          return (
            <Card
              key={test.id}
              sx={{
                mb: 3,
                cursor: 'pointer',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'translateY(-2px)' },
                border: done ? '2px solid' : 'none',
                borderColor: done ? 'success.main' : 'transparent',
              }}
              onClick={() => navigate(`/test/${test.id}`)}
            >
              <CardContent sx={{ py: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <QuizIcon sx={{ fontSize: 40, color: done ? 'success.main' : 'warning.main' }} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="h6">{test.title}</Typography>
                      {done && <CheckCircleIcon color="success" fontSize="small" />}
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {test.subtitle}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Chip icon={<AccessTimeIcon />} label={`${test.timeMinutes}分钟`} size="small" sx={{ mb: 0.5 }} />
                    <Typography variant="body2" color="text.secondary">
                      {test.totalScore}分 | {test.choiceQuestions.length}选择 + {test.fillQuestions.length}填空 + {test.ojProblems.length}OJ
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
              <CardActions sx={{ px: 3, pb: 2 }}>
                <Button size="small" variant="contained" color="warning" sx={{ ml: 'auto' }}>
                  {done ? '重新测试' : '开始测试'}
                </Button>
              </CardActions>
            </Card>
          );
        })}
      </Container>
    </Box>
  );
}
