import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Paper, Alert } from '@mui/material';
import axios from 'axios';
import '../Signup.css';
import Footer from '../common/Footer';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
  });

  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    try {
      const res = await axios.post('http://localhost:3004/api/auth/signup', form);
      setMessage(res.data.message);
      setForm({ username: '', email: '', password: '' });
      setTimeout(() => {
        navigate('/login');
      }, 1000);
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong';
      setError(msg);
    }
  };

  return (
    <div>
      <Box className="signup-bg">
        <Box className="overlays" />
        {/* Animated bubbles */}
        <div className="bubble b1"></div>
        <div className="bubble b2"></div>
        <div className="bubble b3"></div>
        <div className="bubble b4"></div>
        <div className="bubble b5"></div>

        <Paper
          elevation={8}
          className="signup-card-animate glass-card"
          sx={{
            position: 'relative',
            zIndex: 3,
            padding: 4,
            minWidth: 350,
            maxWidth: 420,
            borderRadius: 5,
            backgroundColor: 'rgba(255, 255, 255, 0.35)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
            backdropFilter: 'blur(4px)',
            mx: 'auto',
            textAlign: 'center',
            border: '1px solid rgba(59, 130, 246, 0.18)',
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Typography
              variant="h4"
              fontWeight="bold"
              className="animated-gradient-text"
              sx={{
                mb: 1,
                letterSpacing: 1,
              }}
            >
              Join ASIET Connect
            </Typography>
            <Typography variant="body1" fontWeight="bold" sx={{ color: 'black', mt: 1 }}>
              Unlock events, connect with peers, and explore societies.
            </Typography>
            <Typography
              variant="subtitle2"
              sx={{
                fontStyle: 'italic',
                color: 'black',
                mt: 1,
              }}
            >
              "One account. Endless connections."
            </Typography>
          </Box>

          {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <form onSubmit={handleSubmit}>
            <TextField
              label="Username"
              name="username"
              value={form.username}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2, fontWeight: 'bold', py: 1 }}
            >
              Sign Up
            </Button>
          </form>
        </Paper>
      </Box>
      <Footer />
      {/* Custom Animations */}
      <style>{`
        .glass-card {
          background: rgba(255,255,255,0.35);
          backdrop-filter: blur(4px);
          border-radius: 1.5rem;
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
          border: 1px solid rgba(59, 130, 246, 0.18);
        }
        .animated-gradient-text {
          background: linear-gradient(90deg, #2563eb, #3b82f6, #fde047, #fff, #2563eb);
          background-size: 400% 400%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 6s linear infinite; // <-- slowed down
        }
        @keyframes shimmer {
          0% {background-position:0% 50%;}
          50% {background-position:100% 50%;}
          100% {background-position:0% 50%;}
        }
        .slow-fade-up {
          opacity: 0;
          transform: translateY(40px);
          animation: fadeUpSlow 2s cubic-bezier(.4,0,.2,1) forwards;
        }
        @keyframes fadeUpSlow {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Signup;
