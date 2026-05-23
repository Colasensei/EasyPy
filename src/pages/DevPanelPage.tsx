import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, AppBar, Toolbar, IconButton, Button, Paper,
  Alert, Snackbar, Chip, Divider,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BuildIcon from '@mui/icons-material/Build';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import ScienceIcon from '@mui/icons-material/Science';
import DataObjectIcon from '@mui/icons-material/DataObject';
import { useStore } from '../store/useStore';

export default function DevPanelPage() {
  const navigate = useNavigate();
  const progress = useStore((s) => s.progress);
  const resetProgress = useStore((s) => s.resetProgress);
  const completeOJ = useStore((s) => s.completeOJ);
  const completeSectionStep = useStore((s) => s.completeSectionStep);
  const unlockKnowledge = useStore((s) => s.unlockKnowledge);
  const unlockTest = useStore((s) => s.unlockTest);
  const setDevPanelUnlocked = useStore((s) => s.setDevPanelUnlocked);

  const [snackbar, setSnackbar] = useState('');
  const [showRaw, setShowRaw] = useState(false);

  if (!useStore.getState().isDevPanelUnlocked()) {
    navigate('/');
    return null;
  }

  const unlockAllCourses = () => {
    for (let cid = 0; cid < 5; cid++) {
      completeOJ(cid);
      for (let si = 0; si < 3; si++) {
        completeSectionStep(cid, `${cid}-${si + 1}`, 'knowledge');
        completeSectionStep(cid, `${cid}-${si + 1}`, 'choice');
        completeSectionStep(cid, `${cid}-${si + 1}`, 'task');
      }
    }
    const allK = ['k-0-1','k-0-2','k-0-3','k-0-4','k-1-1','k-1-2','k-1-3','k-1-4','k-2-1','k-2-2','k-2-3','k-3-1','k-3-2','k-3-3','k-4-1','k-4-2','k-4-3'];
    allK.forEach((k) => unlockKnowledge(k));
    unlockTest();
    setSnackbar('全部课程已解锁！');
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#1a1a2e' }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: '#0d0d1a' }}>
        <Toolbar>
          <IconButton color="inherit" onClick={() => navigate('/')} edge="start">
            <ArrowBackIcon />
          </IconButton>
          <BuildIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, flexGrow: 1 }}>
            开发者面板
          </Typography>
          <Button color="inherit" size="small" onClick={() => setShowRaw(!showRaw)}>
            {showRaw ? '隐藏数据' : '原始数据'}
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Alert severity="info" sx={{ mb: 3 }}>
          <strong>开发者模式已激活</strong> — 小心操作，本面板提供底层控制功能。
        </Alert>

        {/* 进度管理 */}
        <Paper sx={{ p: 3, mb: 3, bgcolor: '#16213e', color: 'white' }}>
          <Typography variant="h6" gutterBottom sx={{ color: '#00e676', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
            <ScienceIcon /> 进度管理
          </Typography>
          <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.1)' }} />
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button variant="contained" color="success" startIcon={<LockOpenIcon />} onClick={unlockAllCourses}>
              一键解锁全部
            </Button>
            <Button variant="outlined" color="error" startIcon={<RestartAltIcon />} onClick={() => {
              resetProgress();
              setDevPanelUnlocked(true);
              setSnackbar('进度已重置（开发者模式保留）');
            }}>
              重置进度
            </Button>
          </Box>
        </Paper>

        {/* 进度摘要 */}
        <Paper sx={{ p: 3, mb: 3, bgcolor: '#16213e', color: 'white' }}>
          <Typography variant="h6" gutterBottom sx={{ color: '#90caf9', fontWeight: 600 }}>
            当前进度摘要
          </Typography>
          <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.1)' }} />
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            <Box>
              <Typography variant="body2" sx={{ color: 'grey.400' }}>课程完成</Typography>
              <Chip label={`${progress.courses.filter(c => c.ojCompleted).length}/5 课`} color="primary" size="small" />
            </Box>
            <Box>
              <Typography variant="body2" sx={{ color: 'grey.400' }}>知识点解锁</Typography>
              <Chip label={`${progress.unlockedKnowledge.length}/17`} color="secondary" size="small" />
            </Box>
            <Box>
              <Typography variant="body2" sx={{ color: 'grey.400' }}>模拟测试</Typography>
              <Chip label={progress.testUnlocked ? '已解锁' : '未解锁'} color={progress.testUnlocked ? 'success' : 'default'} size="small" />
            </Box>
            <Box>
              <Typography variant="body2" sx={{ color: 'grey.400' }}>自由运行</Typography>
              <Chip label={progress.freeRunUnlocked ? '已解锁' : '未解锁'} color={progress.freeRunUnlocked ? 'success' : 'default'} size="small" />
            </Box>
            <Box>
              <Typography variant="body2" sx={{ color: 'grey.400' }}>测试完成</Typography>
              <Chip label={`${progress.completedTests.length}/3`} color="primary" size="small" />
            </Box>
          </Box>
        </Paper>

        {/* 原始数据 */}
        {showRaw && (
          <Paper sx={{ p: 3, mb: 3, bgcolor: '#0d0d1a', color: '#00e676', fontFamily: 'monospace', fontSize: '0.8rem', overflow: 'auto', maxHeight: 400 }}>
            <Typography variant="subtitle2" gutterBottom sx={{ color: '#90caf9' }}>localStorage 原始数据</Typography>
            <pre>{JSON.stringify(progress, null, 2)}</pre>
          </Paper>
        )}

        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Typography variant="caption" sx={{ color: 'grey.600' }}>
            EasyPy Developer Panel v1.0
          </Typography>
        </Box>
      </Container>

      <Snackbar
        open={!!snackbar}
        autoHideDuration={3000}
        onClose={() => setSnackbar('')}
        message={snackbar}
      />
    </Box>
  );
}
