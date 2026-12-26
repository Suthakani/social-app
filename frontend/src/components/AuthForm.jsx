import { useState } from 'react';
import { Alert, Button, Card, Stack, TextField, Typography } from '@mui/material';
import { api } from '../api';
export default function AuthForm({ onLogin }) {
  const [signup, setSignup] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      onLogin(await api(`/auth/${signup ? 'signup' : 'login'}`, Object.fromEntries(new FormData(e.target))));
    } catch (err) { setError(err.message); setBusy(false); }
  }
  return (
    <Card sx={{ p: 3 }}>
      <Stack component="form" spacing={2} onSubmit={submit}>
        <Typography variant="h4" fontWeight={700} textAlign="center" color="primary">Social</Typography>
<Typography textAlign="center">
  {signup ? 'Create your account to start posting' : 'Welcome back! Log in to share, like and comment'}
</Typography>
        {error && <Alert severity="error">{error}</Alert>}
        {signup && <TextField name="username" label="Username" required />}
        <TextField name="email" type="email" label="Email" required />
        <TextField name="password" type="password" label="Password" required inputProps={{ minLength: 6 }} />
        <Button type="submit" variant="contained" disabled={busy}>{signup ? 'Sign up' : 'Log in'}</Button>
        <Button onClick={() => { setSignup(!signup); setError(''); }}>
          {signup ? 'I already have an account' : 'Create a new account'}
        </Button>
      </Stack>
    </Card>
  );
}