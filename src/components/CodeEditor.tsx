import { useCallback } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { Box, Typography } from '@mui/material';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
  label?: string;
}

export default function CodeEditor({ value, onChange, readOnly = false, label }: CodeEditorProps) {
  const handleChange = useCallback(
    (val: string) => onChange(val),
    [onChange]
  );

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {label && (
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          {label}
        </Typography>
      )}
      <Box sx={{ flexGrow: 1, border: '1px solid', borderColor: 'divider', borderRadius: 2, overflow: 'hidden' }}>
        <CodeMirror
          value={value}
          onChange={handleChange}
          extensions={[python()]}
          readOnly={readOnly}
          height="100%"
          theme="dark"
          basicSetup={{
            lineNumbers: true,
            highlightActiveLine: true,
            foldGutter: false,
            autocompletion: false,
          }}
          style={{ height: '100%', fontSize: '0.9rem' }}
        />
      </Box>
    </Box>
  );
}
