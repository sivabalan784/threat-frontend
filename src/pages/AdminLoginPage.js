import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Card, CardContent, TextField, Button, Typography,
  CircularProgress, Alert, Container
} from '@mui/material';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export default function AdminLoginPage() {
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
        if (data.role !== 'ADMIN') {
          setError('Access denied. Admin credentials required.');
          setLoading(false);
          return;
        }
        sessionStorage.setItem('auth', JSON.stringify({
          email: data.user.email,
          name: data.user.name,
          role: data.role,
        }));
        navigate('/admin-dashboard');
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
      bgcolor: '#f8fafc',
    }}>
      <Container maxWidth="xs">
        <Card elevation={0} sx={{ borderRadius: 2, border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Box sx={{
                width: 48, height: 48, borderRadius: '50%',
                bgcolor: '#eff6ff', border: '1px solid #bfdbfe',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', mx: 'auto', mb: 2
              }}>
                <ShieldOutlinedIcon sx={{ color: '#2563eb' }} />
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b', fontFamily: 'Inter, sans-serif', fontSize: 22 }}>
                Security Console
              </Typography>
              <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5, fontFamily: 'Inter, sans-serif' }}>
                Authorized personnel only
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth label="Admin Email" type="email"
                value={email} onChange={e => setEmail(e.target.value)}
                required margin="normal" size="small" autoComplete="email"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    fontFamily: 'Inter, sans-serif',
                    '& fieldset': { borderColor: '#e2e8f0' },
                    '&:hover fieldset': { borderColor: '#2563eb' },
                    '&.Mui-focused fieldset': { borderColor: '#2563eb' },
                  },
                  '& .MuiInputLabel-root': { fontFamily: 'Inter, sans-serif', color: '#64748b' },
                }}
              />
              <TextField
                fullWidth label="Password" type="password"
                value={password} onChange={e => setPassword(e.target.value)}
                required margin="normal" size="small" autoComplete="current-password"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    fontFamily: 'Inter, sans-serif',
                    '& fieldset': { borderColor: '#e2e8f0' },
                    '&:hover fieldset': { borderColor: '#2563eb' },
                    '&.Mui-focused fieldset': { borderColor: '#2563eb' },
                  },
                  '& .MuiInputLabel-root': { fontFamily: 'Inter, sans-serif', color: '#64748b' },
                }}
              />
              <Button
                type="submit" fullWidth variant="contained"
                disabled={loading}
                sx={{
                  mt: 2, py: 1.2, textTransform: 'none', fontWeight: 600,
                  fontFamily: 'Inter, sans-serif', fontSize: 14,
                  bgcolor: '#2563eb', boxShadow: 'none',
                  '&:hover': { bgcolor: '#1d4ed8', boxShadow: 'none' }
                }}
              >
                {loading ? <CircularProgress size={22} color="inherit" /> : 'Access Dashboard'}
              </Button>
            </Box>

            <Typography variant="body2" sx={{ mt: 3, textAlign: 'center', color: '#94a3b8', fontFamily: 'Inter, sans-serif' }}>
              Not an admin?{' '}
              <Typography
                component="a" href="/login" variant="body2"
                sx={{ color: '#2563eb', textDecoration: 'none', fontFamily: 'Inter, sans-serif', '&:hover': { textDecoration: 'underline' } }}
              >
                User Login
              </Typography>
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
