import { useState } from 'react';
import { Avatar, Box, Button, Card, CardContent, CardHeader, Divider, Stack, TextField, Typography } from '@mui/material';
import { Favorite, FavoriteBorder, ChatBubbleOutline } from '@mui/icons-material';
import { api } from '../api';
const ago = (date) => {
  const min = Math.floor((Date.now() - new Date(date)) / 60000);
  if (min < 1) return 'just now';
  if (min < 60) return `${min} min ago`;
  if (min < 1440) return `${Math.floor(min / 60)} hr ago`;
  return `${Math.floor(min / 1440)} day(s) ago`;
};
export default function PostCard({ post, user, onChange, onError, onNeedLogin }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const liked = post.likes.includes(user?.username);
  async function like() {
    if (!user) return onNeedLogin();
    setBusy(true);
    const likes = liked ? post.likes.filter((n) => n !== user.username) : [...post.likes, user.username];
    onChange({ ...post, likes });
    try { onChange(await api(`/posts/${post._id}/like`, {})); }
    catch (err) { onChange(post); onError(err); }
    setBusy(false);
  }
  async function comment(e) {
    e.preventDefault();
    if (!user) return onNeedLogin();
    if (!text.trim() || busy) return;
    setBusy(true);
    try { onChange(await api(`/posts/${post._id}/comments`, { text })); setText(''); }
    catch (err) { onError(err); }
    setBusy(false);
  }
  return (
    <Card>
      <CardHeader avatar={<Avatar sx={{ bgcolor: 'secondary.main' }}>{post.username[0].toUpperCase()}</Avatar>}
        title={<b>{post.username}</b>} subheader={`@${post.username} · ${ago(post.createdAt)}`} />
      {post.text && <CardContent sx={{ pt: 0, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{post.text}</CardContent>}
      {post.image && <Box component="img" src={post.image} alt={`Post by ${post.username}`} loading="lazy" sx={{ width: '100%', display: 'block' }} />}
      {post.likes.length > 0 && (
        <Typography variant="caption" component="p" px={2} pt={1}>Liked by {post.likes.join(', ')}</Typography>
      )}
      <Stack direction="row" justifyContent="space-around" p={1}>
        <Button onClick={like} disabled={busy} aria-pressed={liked} startIcon={liked ? <Favorite color="error" /> : <FavoriteBorder />}>
          {post.likes.length} Likes
        </Button>
        <Button onClick={() => setOpen(!open)} startIcon={<ChatBubbleOutline />}>{post.comments.length} Comments</Button>
      </Stack>
      {open && (
        <Box px={2} pb={2}>
          <Divider sx={{ mb: 1 }} />
          {post.comments.map((c) => (
            <Typography key={c._id} variant="body2" mb={1}><b>{c.username}</b> {c.text}</Typography>
          ))}
          <Stack component="form" direction="row" spacing={1} onSubmit={comment}>
            <TextField size="small" fullWidth placeholder="Write a comment" value={text}
              onChange={(e) => setText(e.target.value)} inputProps={{ maxLength: 500 }} />
            <Button type="submit" variant="contained" disabled={busy}>Send</Button>
          </Stack>
        </Box>
      )}
    </Card>
  );
}