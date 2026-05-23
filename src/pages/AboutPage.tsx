import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, AppBar, Toolbar, IconButton, Button, Paper, Avatar,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CodeIcon from '@mui/icons-material/Code';
import SchoolIcon from '@mui/icons-material/School';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import BuildIcon from '@mui/icons-material/Build';
import LockIcon from '@mui/icons-material/Lock';
import { useStore } from '../store/useStore';

const DEV_KEY = 'EASYPY_DEV_2026';

export default function AboutPage() {
  const navigate = useNavigate();
  const setDevPanelUnlocked = useStore((s) => s.setDevPanelUnlocked);
  const [clickCount, setClickCount] = useState(0);
  const [showDialog, setShowDialog] = useState(false);
  const [inputKey, setInputKey] = useState('');
  const [keyError, setKeyError] = useState('');
  const [unlocked, setUnlocked] = useState(false);

  const handleNameClick = () => {
    const next = clickCount + 1;
    setClickCount(next);
    if (next >= 5) {
      setClickCount(0);
      setShowDialog(true);
      setInputKey('');
      setKeyError('');
    }
  };

  const handleActivate = () => {
    if (inputKey.trim().toUpperCase() === DEV_KEY) {
      setDevPanelUnlocked(true);
      setUnlocked(true);
      setShowDialog(false);
    } else {
      setKeyError('密钥错误，请重试');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={0} color="primary">
        <Toolbar>
          <IconButton color="inherit" onClick={() => navigate('/')} edge="start">
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, ml: 1 }}>
            关于 EasyPy
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ mt: 6, mb: 4 }}>
        <Paper sx={{ p: 5, textAlign: 'center' }}>
          <SchoolIcon sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            EasyPy
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>
            专为洛阳中考信息技术考试设计的 Python 学习平台。
            从零开始，系统学习，助你轻松通过中考信息考试。
          </Typography>

          <Box sx={{ borderTop: '1px solid', borderColor: 'divider', pt: 4, mb: 4 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              制作者
            </Typography>
            <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 2, bgcolor: 'primary.main', fontSize: 32 }}>
              C
            </Avatar>
            <Typography
              variant="h5"
              sx={{ fontWeight: 700, mb: 1, cursor: 'pointer', userSelect: 'none',
                '&:hover': { color: unlocked ? 'success.main' : 'primary.light' },
                color: unlocked ? 'success.main' : 'text.primary',
              }}
              onClick={handleNameClick}
              title="点击5次解锁开发者面板"
            >
              {unlocked ? 'ColaSensei ✓' : 'ColaSensei'}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Python & Web 开发者 / 编程教育爱好者
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, alignItems: 'center' }}>
              <Button
                variant="outlined"
                startIcon={<CodeIcon />}
                endIcon={<OpenInNewIcon />}
                href="https://github.com/ColaSensei"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ minWidth: 220 }}
              >
                GitHub: ColaSensei
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                startIcon={<CodeIcon />}
                endIcon={<OpenInNewIcon />}
                href="https://space.bilibili.com/"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ minWidth: 220 }}
              >
                哔哩哔哩: ColaSensei
              </Button>
              {useStore.getState().isDevPanelUnlocked() && (
                <Button
                  variant="contained"
                  color="warning"
                  startIcon={<BuildIcon />}
                  onClick={() => navigate('/devpanel')}
                  sx={{ minWidth: 220, mt: 1 }}
                >
                  开发者面板
                </Button>
              )}
            </Box>
          </Box>

          <Typography variant="caption" color="text.disabled">
            Built with React + TypeScript + MUI | 2026
          </Typography>
        </Paper>
      </Container>

      {/* Activation Dialog */}
      <Dialog open={showDialog} onClose={() => setShowDialog(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <LockIcon color="warning" /> 开发者面板激活
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            请输入激活密钥以解锁开发者面板。
          </Typography>
          <TextField
            autoFocus
            fullWidth
            label="激活密钥"
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleActivate()}
            error={!!keyError}
            helperText={keyError}
            placeholder="输入密钥..."
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDialog(false)}>取消</Button>
          <Button onClick={handleActivate} variant="contained" color="warning">
            激活
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
