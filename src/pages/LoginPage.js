import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Card, CardContent, TextField, Button, Typography,
  CircularProgress, Alert, Container
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        sessionStorage.setItem('auth', JSON.stringify({
          email: data.user.email,
          name: data.user.name,
          role: data.role,
        }));
        navigate('/app');
      } else {
        setError(data.detail || 'Invalid credentials');
      }
    } catch (err) {
      setError('Cannot connect to server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      bgcolor: '#f5f5f5',
    }}>
      <Container maxWidth="xs">
        <Card elevation={1} sx={{ borderRadius: 2 }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Box sx={{
                width: 48, height: 48, borderRadius: '50%',
                bgcolor: '#1976d2', display: 'flex', alignItems: 'center',
                justifyContent: 'center', mx: 'auto', mb: 2
              }}>
                <LockOutlinedIcon sx={{ color: '#fff' }} />
              </Box>
              <Typography variant="h5" fontWeight={600} color="text.primary">
                Company Portal
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                Sign in to access the internal system
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth label="Email Address" type="email"
                value={email} onChange={e => setEmail(e.target.value)}
                required margin="normal" size="small" autoComplete="email"
              />
              <TextField
                fullWidth label="Password" type="password"
                value={password} onChange={e => setPassword(e.target.value)}
                required margin="normal" size="small" autoComplete="current-password"
              />
              <Button
                type="submit" fullWidth variant="contained"
                disabled={loading}
                sx={{ mt: 2, py: 1.2, textTransform: 'none', fontWeight: 600 }}
              >
                {loading ? <CircularProgress size={22} color="inherit" /> : 'Sign In'}
              </Button>
            </Box>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: 'center' }}>
              Admin?{' '}
              <Typography
                component="a" href="/admin-login" variant="body2"
                sx={{ color: '#1976d2', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
              >
                Access Security Console
              </Typography>
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
