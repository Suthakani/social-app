import { useCallback, useEffect, useState } from 'react';
import { Alert, AppBar, Button, Chip, CircularProgress, Container, Stack, Toolbar, Typography } from '@mui/material';
import { api } from './api';
import AuthForm from './components/AuthForm';
import CreatePost from './components/CreatePost';
import PostCard from './components/PostCard';
export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')));
  const [posts, setPosts] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showAuth, setShowAuth] = useState(() => !localStorage.getItem('user'));
  const [filter, setFilter] = useState('All Post');
  const count = { 'Most Liked': 'likes', 'Most Commented': 'comments' }[filter];
  const shown = count ? [...posts].sort((x, y) => y[count].length - x[count].length) : posts;
  const login = (u) => { localStorage.setItem('user', JSON.stringify(u)); setUser(u); setShowAuth(false); };
  const logout = () => { localStorage.removeItem('user'); setUser(null); setShowAuth(true); };
  const fail = (err) => {
    if (err.status === 401) { logout(); setShowAuth(true); }
    setError(err.message);
  };
  const load = useCallback(async (before) => {
    setLoading(true);
    try {
      const data = await api(`/posts${before ? `?before=${before}` : ''}`);
      setPosts((old) => (before ? [...old, ...data.posts] : data.posts));
      setHasMore(data.hasMore);
      setError('');
    } catch (err) { setError(err.message); }
    setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);
  const replace = (post) => setPosts((old) => old.map((p) => (p._id === post._id ? post : p)));
  return (
    <>
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'background.default', backgroundImage: 'none' }}>
        <Toolbar>
          <Typography variant="h6" fontWeight={700} sx={{ flexGrow: 1 }}>Social</Typography>
          <Button color="inherit" onClick={user ? logout : () => setShowAuth(!showAuth)}>
            {user ? `Log out (${user.username})` : showAuth ? 'Back to feed' : 'Log in'}
          </Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="sm" sx={{ py: 2, px: { xs: 1, sm: 3 } }}>
        <Stack spacing={2}>
          {error && <Alert severity="error" onClose={() => setError('')}>{error}</Alert>}
          {showAuth ? <AuthForm onLogin={login} /> : (
            <>
              {user && <CreatePost onCreate={(p) => setPosts((old) => [p, ...old])} onError={fail} />}
              <Stack direction="row" spacing={1} sx={{ overflowX: 'auto' }}>
                {['All Post', 'Most Liked', 'Most Commented'].map((f) => (
                  <Chip key={f} label={f} variant="outlined" color={f === filter ? 'primary' : 'default'} onClick={() => setFilter(f)} />
                ))}
              </Stack>
              {shown.map((p) => (
                <PostCard key={p._id} post={p} user={user} onChange={replace} onError={fail} onNeedLogin={() => setShowAuth(true)} />
              ))}
              {loading && <CircularProgress sx={{ alignSelf: 'center' }} />}
              {!loading && !posts.length && <Typography align="center">No posts yet. Be the first to share something.</Typography>}
              {!loading && hasMore && <Button variant="outlined" onClick={() => load(posts.at(-1)._id)}>Load more</Button>}
            </>
          )}
        </Stack>
      </Container>
    </>
  );
}