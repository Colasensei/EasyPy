import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Card, CardContent, CardActions,
  Button, AppBar, Toolbar, IconButton, Chip, LinearProgress,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ComputerIcon from '@mui/icons-material/Computer';
import EditIcon from '@mui/icons-material/Edit';
import CallSplitIcon from '@mui/icons-material/CallSplit';
import LoopIcon from '@mui/icons-material/Loop';
import PsychologyIcon from '@mui/icons-material/Psychology';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LockIcon from '@mui/icons-material/Lock';
import { useStore } from '../store/useStore';
import { courses } from '../data';

const icons = [ComputerIcon, EditIcon, CallSplitIcon, LoopIcon, PsychologyIcon];

export default function CourseListPage() {
  const navigate = useNavigate();
  const isCourseCompleted = useStore((s) => s.isCourseFullyCompleted);
  const getCompletedSections = useStore((s) => s.getCompletedSections);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <IconButton color="inherit" onClick={() => navigate('/')} edge="start">
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, ml: 1 }}>
            课程学习
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>选择课程</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          共 {courses.length} 课，请按顺序学习。每课包含知识点讲解、选择题、任务题和OJ编程题。
        </Typography>

        {courses.map((course, idx) => {
          const Icon = icons[idx] || ComputerIcon;
          const completed = isCourseCompleted(course.id);
          const prevCompleted = idx === 0 || isCourseCompleted(courses[idx - 1].id);
          const locked = !prevCompleted;
          const compSections = getCompletedSections(course.id);
          const totalSections = course.sections.length;
          const progress = totalSections > 0 ? (compSections / totalSections) * 100 : 0;

          return (
            <Card
              key={course.id}
              sx={{
                mb: 3,
                cursor: locked ? 'default' : 'pointer',
                transition: 'transform 0.2s',
                '&:hover': locked ? {} : { transform: 'translateY(-2px)' },
                border: completed ? '2px solid' : 'none',
                borderColor: completed ? 'success.main' : 'transparent',
                opacity: locked ? 0.55 : 1,
              }}
              onClick={() => { if (!locked) navigate(`/course/${course.id}`); }}
            >
              <CardContent sx={{ py: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Icon sx={{ fontSize: 40, color: locked ? 'grey.400' : completed ? 'success.main' : 'primary.main' }} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="h6" color={locked ? 'text.disabled' : 'text.primary'}>
                        {course.title}
                      </Typography>
                      {completed && <CheckCircleIcon color="success" fontSize="small" />}
                      {locked && <LockIcon color="disabled" fontSize="small" />}
                    </Box>
                    <Typography variant="body2" color={locked ? 'text.disabled' : 'text.secondary'}>
                      {locked ? '请先完成上一课' : course.subtitle}
                    </Typography>
                  </Box>
                  <Chip
                    label={`${compSections}/${totalSections} 节`}
                    size="small"
                    color={locked ? 'default' : completed ? 'success' : compSections > 0 ? 'primary' : 'default'}
                    variant={locked ? 'outlined' : 'filled'}
                  />
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={locked ? 0 : progress}
                  sx={{ height: 6, borderRadius: 3 }}
                  color={locked ? 'inherit' : completed ? 'success' : 'primary'}
                />
              </CardContent>
              <CardActions sx={{ px: 3, pb: 2 }}>
                <Button size="small" variant="contained" sx={{ ml: 'auto' }} disabled={locked}>
                  {locked ? '未解锁' : compSections > 0 && !completed ? '继续学习' : completed ? '复习课程' : '开始学习'}
                </Button>
              </CardActions>
            </Card>
          );
        })}
      </Container>
    </Box>
  );
}
