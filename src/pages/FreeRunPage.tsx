import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, AppBar, Toolbar, IconButton, Button, Paper, Alert,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import CodeIcon from '@mui/icons-material/Code';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import CodeEditor from '../components/CodeEditor';
import { runPython } from '../utils/pythonRuntime';

const DEFAULT_CODE = `# 自由运行 - 随便写点什么吧！
# 示例：
print("Hello, Python!")
print("=" * 20)

# 试试循环
for i in range(1, 6):
    print(i, "的平方是", i * i)

# 试试判断
score = 85
if score >= 60:
    print("及格了！")
else:
    print("不及格...")`;

export default function FreeRunPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState(DEFAULT_CODE);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleRun = () => {
    setError('');
    setOutput('');
    const result = runPython(code);
    if (result.error) {
      setError(result.error);
    } else {
      setOutput(result.output.join('\n'));
    }
  };

  const handleReset = () => {
    setCode(DEFAULT_CODE);
    setOutput('');
    setError('');
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: '#1a1a2e' }}>
        <Toolbar>
          <IconButton color="inherit" onClick={() => navigate('/')} edge="start">
            <ArrowBackIcon />
          </IconButton>
          <CodeIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, flexGrow: 1 }}>
            自由运行
          </Typography>
          <Button
            color="inherit"
            size="small"
            startIcon={<RestartAltIcon />}
            onClick={handleReset}
            sx={{ mr: 1 }}
          >
            重置
          </Button>
          <Button
            variant="contained"
            color="success"
            startIcon={<PlayArrowIcon />}
            onClick={handleRun}
          >
            运行
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 3, mb: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', gap: 2, flexGrow: 1, flexDirection: { xs: 'column', md: 'row' } }}>
          {/* Left: Code Editor */}
          <Paper sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column', minHeight: { xs: 300, md: 'auto' } }}>
            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, color: 'text.secondary' }}>
              Python 代码
            </Typography>
            <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
              <CodeEditor value={code} onChange={setCode} />
            </Box>
          </Paper>

          {/* Right: Output */}
          <Paper sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column', minHeight: { xs: 200, md: 'auto' } }}>
            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, color: 'text.secondary' }}>
              运行结果
            </Typography>
            <Box
              sx={{
                flexGrow: 1,
                bgcolor: '#1E1E1E',
                color: '#D4D4D4',
                p: 2,
                borderRadius: 2,
                fontFamily: '"Cascadia Code", "Fira Code", "JetBrains Mono", monospace',
                fontSize: '0.9rem',
                overflow: 'auto',
                whiteSpace: 'pre-wrap',
                lineHeight: 1.7,
              }}
            >
              {error ? (
                <Typography color="error.main">{error}</Typography>
              ) : output ? (
                output
              ) : (
                <Typography sx={{ opacity: 0.4 }}>点击"运行"查看输出结果</Typography>
              )}
            </Box>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}
