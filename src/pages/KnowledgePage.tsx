import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, AppBar, Toolbar, IconButton,
  Card, CardContent, Chip, Dialog, DialogTitle, DialogContent, DialogActions, Button, Paper,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import SearchIcon from '@mui/icons-material/Search';
import { useStore } from '../store/useStore';
import { getKnowledgePoints } from '../data';
import KnowledgeRenderer from '../components/KnowledgeRenderer';

export default function KnowledgePage() {
  const navigate = useNavigate();
  const isKnowledgeUnlocked = useStore((s) => s.isKnowledgeUnlocked);
  const progress = useStore((s) => s.progress);

  const knowledgePoints = getKnowledgePoints();
  const [selectedKP, setSelectedKP] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');

  const openKP = knowledgePoints.find((k) => k.id === selectedKP);

  const filteredKP = knowledgePoints.filter((k) => {
    if (searchText && !k.title.includes(searchText) && !k.tags.some((t) => t.includes(searchText))) {
      return false;
    }
    return true;
  });

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <IconButton color="inherit" onClick={() => navigate('/')} edge="start">
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, ml: 1 }}>
            知识点
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Typography variant="body2" sx={{ mr: 2 }}>
            已解锁: {progress.unlockedKnowledge.length}/{knowledgePoints.length}
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        {/* Search */}
        <Paper sx={{ p: 2, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
          <SearchIcon color="action" />
          <input
            type="text"
            placeholder="搜索知识点..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{
              border: 'none', outline: 'none', flexGrow: 1, fontSize: '1rem',
              fontFamily: 'inherit', background: 'transparent',
            }}
          />
        </Paper>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          {filteredKP.map((kp) => {
            const unlocked = isKnowledgeUnlocked(kp.id);
            return (
              <Card
                key={kp.id}
                sx={{
                  cursor: unlocked ? 'pointer' : 'default',
                  opacity: unlocked ? 1 : 0.6,
                  transition: 'transform 0.2s',
                  '&:hover': unlocked ? { transform: 'translateY(-2px)' } : {},
                }}
                onClick={() => unlocked && setSelectedKP(kp.id)}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    {unlocked ? <LockOpenIcon color="success" fontSize="small" /> : <LockIcon color="disabled" fontSize="small" />}
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {kp.title}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                    {kp.tags.map((tag) => (
                      <Chip key={tag} label={tag} size="small" variant="outlined" />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            );
          })}
        </Box>

        {/* Knowledge Point Dialog */}
        <Dialog
          open={!!selectedKP}
          onClose={() => setSelectedKP(null)}
          maxWidth="md"
          fullWidth
        >
          {openKP && (
            <>
              <DialogTitle>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {openKP.title}
                  {openKP.tags.map((tag) => (
                    <Chip key={tag} label={tag} size="small" color="primary" variant="outlined" />
                  ))}
                </Box>
              </DialogTitle>
              <DialogContent dividers>
                <KnowledgeRenderer blocks={openKP.content} />
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setSelectedKP(null)}>关闭</Button>
              </DialogActions>
            </>
          )}
        </Dialog>
      </Container>
    </Box>
  );
}
