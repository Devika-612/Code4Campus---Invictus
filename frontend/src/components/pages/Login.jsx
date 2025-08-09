import React, { useState } from 'react';
import { Box, Button, Paper, TextField, Typography } from '@mui/material';
import '../Login.css';
import Footer from '../common/Footer';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post('http://localhost:3004/api/auth/login', form);
      const { token, role, username } = res.data;
      localStorage.setItem('user', JSON.stringify({ token, role, username }));
      if (role === 'ieee-admin') {
        navigate('/admin');
      } else {
        navigate('/society');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div>
      <Box className="login-bg" sx={{ position: 'relative' }}>
        <Box className="overlay" />
        {/* Animated floating bubbles above college image */}
        <Box
          sx={{
            position: 'absolute',
            zIndex: 1,
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        >
          {/* Large bubbles */}
          <Box
            sx={{
              position: 'absolute',
              top: 30,
              left: 40,
              width: 140,
              height: 140,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #2563eb 60%, #3b82f6 100%)',
              opacity: 0.35,
              animation: 'float 6s ease-in-out infinite',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: 60,
              right: 60,
              width: 160,
              height: 160,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #fefefe 60%, #fde047 100%)',
              opacity: 0.25,
              animation: 'floatReverse 7s ease-in-out infinite',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '35%',
              width: 100,
              height: 100,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #3b82f6 60%, #fff 100%)',
              opacity: 0.20,
              animation: 'float 8s ease-in-out infinite',
            }}
          />
          {/* Small bubbles */}
          <Box
            sx={{
              position: 'absolute',
              top: 120,
              left: 200,
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #2563eb 60%, #fff 100%)',
              opacity: 0.30,
              animation: 'floatSmall 5s ease-in-out infinite',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: 150,
              right: 120,
              width: 30,
              height: 30,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #fde047 60%, #fff 100%)',
              opacity: 0.30,
              animation: 'floatSmallReverse 6s ease-in-out infinite',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              top: 300,
              left: 80,
              width: 25,
              height: 25,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #3b82f6 60%, #fefefe 100%)',
              opacity: 0.25,
              animation: 'floatSmall 7s ease-in-out infinite',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: 80,
              left: 300,
              width: 35,
              height: 35,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #2563eb 60%, #fde047 100%)',
              opacity: 0.25,
              animation: 'floatSmallReverse 8s ease-in-out infinite',
            }}
          />
        </Box>
        <Box
          sx={{
            position: 'relative',
            zIndex: 2,
            height: '100vh',
            width: '100vw',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Paper
            elevation={8}
            className="login-card-animate glass-card"
            sx={{
              padding: 4,
              width: 350,
              borderRadius: 5,
              textAlign: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.35)',
              boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
              backdropFilter: 'blur(4px)',
              border: '1px solid rgba(59, 130, 246, 0.18)',
            }}
          >
            <form onSubmit={handleSubmit}>
              <Typography
                variant="h4"
                sx={{
                  mb: 2,
                  fontWeight: 700,
                  color: '#2563eb', // Solid blue, no animation
                }}
              >
                One Login. Every Event
              </Typography>

              <TextField
                label="Username or Email"
                name="username"
                value={form.username}
                onChange={handleChange}
                variant="outlined"
                fullWidth
                sx={{
                  mb: 2,
                  backgroundColor: 'rgba(255,255,255,0.85)',
                  borderRadius: 2,
                }}
              />
              <TextField
                label="Password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                variant="outlined"
                fullWidth
                sx={{
                  mb: 3,
                  backgroundColor: 'rgba(255,255,255,0.85)',
                  borderRadius: 2,
                }}
              />

              {error && (
                <Typography color="error" sx={{ mb: 2 }}>
                  {error}
                </Typography>
              )}

              <Button
                variant="contained"
                color="primary"
                fullWidth
                sx={{
                  fontWeight: 'bold',
                  py: 1,
                  borderRadius: 2,
                  boxShadow: '0 2px 8px rgba(59,130,246,0.15)',
                  background: 'linear-gradient(90deg, #2563eb 60%, #3b82f6 100%)',
                }}
                type="submit"
              >
                Login
              </Button>
            </form>

            <Link to="/signup">
              <Button
                variant="text"
                fullWidth
                sx={{
                  mt: 2,
                  fontWeight: 'bold',
                  py: 1,
                  textDecoration: 'underline',
                  color: 'primary.main',
                  '&:hover': {
                    backgroundColor: 'rgba(0,0,0,0.04)',
                  },
                }}
              >
                Signup
              </Button>
            </Link>
          </Paper>
        </Box>
      </Box>
      <Footer />
      {/* Custom Animations */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0);}
          50% { transform: translateY(-30px);}
          100% { transform: translateY(0);}
        }
        @keyframes floatReverse {
          0% { transform: translateY(0);}
          50% { transform: translateY(30px);}
          100% { transform: translateY(0);}
        }
        @keyframes floatSmall {
          0% { transform: translateY(0);}
          50% { transform: translateY(-15px);}
          100% { transform: translateY(0);}
        }
        @keyframes floatSmallReverse {
          0% { transform: translateY(0);}
          50% { transform: translateY(15px);}
          100% { transform: translateY(0);}
        }
      `}</style>
    </div>
  );
};

export default Login;
