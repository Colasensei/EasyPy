import { Box, Typography, Paper, Alert } from '@mui/material';
import type { KnowledgeBlock } from '../types';

interface KnowledgeRendererProps {
  blocks: KnowledgeBlock[];
}

export default function KnowledgeRenderer({ blocks }: KnowledgeRendererProps) {
  return (
    <Box>
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'title':
            return (
              <Typography key={idx} variant="h5" sx={{ fontWeight: 700, mb: 2, mt: idx > 0 ? 3 : 0 }}>
                {block.content}
              </Typography>
            );
          case 'subtitle':
            return (
              <Typography key={idx} variant="h6" sx={{ fontWeight: 600, mb: 1.5, mt: 2.5, color: 'primary.main' }}>
                {block.content}
              </Typography>
            );
          case 'text':
            return (
              <Typography key={idx} variant="body1" sx={{ mb: 1, lineHeight: 1.9 }}>
                {block.content}
              </Typography>
            );
          case 'code':
            return (
              <Paper
                key={idx}
                sx={{
                  bgcolor: '#1E1E1E',
                  color: '#D4D4D4',
                  p: 2,
                  mb: 2,
                  borderRadius: 2,
                  fontFamily: '"Cascadia Code", "Fira Code", "JetBrains Mono", monospace',
                  fontSize: '0.9rem',
                  overflowX: 'auto',
                  whiteSpace: 'pre-wrap',
                  lineHeight: 1.7,
                }}
              >
                {block.content}
              </Paper>
            );
          case 'tip':
            return (
              <Alert key={idx} severity="info" sx={{ mb: 2, '& .MuiAlert-message': { lineHeight: 1.7 } }}>
                <strong>提示：</strong>{block.content}
              </Alert>
            );
          case 'example':
            return (
              <Alert key={idx} severity="success" sx={{ mb: 2, '& .MuiAlert-message': { lineHeight: 1.7 } }}>
                <strong>示例：</strong>{block.content}
              </Alert>
            );
          case 'diagram':
            return (
              <Paper
                key={idx}
                variant="outlined"
                sx={{ p: 2, mb: 2, textAlign: 'center', bgcolor: 'grey.50', fontFamily: 'monospace' }}
              >
                <Typography variant="body2">{block.content}</Typography>
              </Paper>
            );
          default:
            return (
              <Typography key={idx} variant="body1" sx={{ mb: 1 }}>
                {block.content}
              </Typography>
            );
        }
      })}
    </Box>
  );
}
