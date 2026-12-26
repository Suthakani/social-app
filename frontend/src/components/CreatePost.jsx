import { useState } from 'react';
import { Box, Button, Card, Stack, TextField, Typography } from '@mui/material';
import { PhotoCameraOutlined, Send } from '@mui/icons-material';
import { api } from '../api';
export default function CreatePost({ onCreate, onError }) {
  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [busy, setBusy] = useState(false);
  function pick(e) {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) return onError(new Error('Choose an image under 2 MB'));
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(file);
  }
  async function submit() {
    setBusy(true);
    try {
      onCreate(await api('/posts', { text, image }));
      setText('');
      setImage('');
    } catch (err) { onError(err); }
    setBusy(false);
  }
  return (
    <Card sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight={700} mb={1}>Create Post</Typography>
      <TextField variant="standard" fullWidth multiline minRows={2} placeholder="What's on your mind?" value={text}
        onChange={(e) => setText(e.target.value)} inputProps={{ maxLength: 2000 }} />
      {image && <Box component="img" src={image} alt="Preview" sx={{ width: '100%', mt: 1 }} />}
      <Stack direction="row" justifyContent="space-between" mt={1}>
        <Button component="label" startIcon={<PhotoCameraOutlined />}>
          Photo<input hidden type="file" accept="image/*" onChange={pick} />
        </Button>
        {image && <Button onClick={() => setImage('')}>Remove photo</Button>}
        <Button variant="outlined" color="inherit" startIcon={<Send />} disabled={busy || (!text.trim() && !image)} onClick={submit}>Post</Button>
      </Stack>
    </Card>
  );
}