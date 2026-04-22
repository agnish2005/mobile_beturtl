import React, { useState } from "react";
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { setCredentials } from '../redux/slices/authSlice';
import { showLoading, hideLoading } from '../redux/slices/loadingSlice';
import "./LoginPage.css";

import {
  TextField,
  InputAdornment,
  IconButton,
  ThemeProvider,
  createTheme,
} from "@mui/material";

// ── MUI theme: purple brand focus, rounded fieldset ──────────────────────────
const muiTheme = createTheme({
  palette: {
    primary: { main: "#4a3de8" },
  },
  components: {
    MuiTextField: {
      defaultProps: { variant: "outlined", fullWidth: true },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: "14px",
          backgroundColor: "#ffffff",
          fontFamily: "inherit",
          fontSize: "clamp(14px, 3.4vw, 17px)",
          color: "#1a1a1a",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#d8d8d8",
            borderWidth: "1.5px",
            transition: "border-color 0.2s ease, box-shadow 0.2s ease",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#b0b0b0",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#4a3de8",
            borderWidth: "1.5px",
          },
          "&.Mui-focused": {
            boxShadow: "0 0 0 3px rgba(74, 61, 232, 0.12)",
            borderRadius: "14px",
          },
        },
        input: {
          padding: "18px 16px",
          height: "auto",
          "&::placeholder": { color: "#c0c0c0", opacity: 1 },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontFamily: "inherit",
          fontSize: "15px",
          color: "#9a9a9a",
          "&.Mui-focused": { color: "#4a3de8" },
        },
        outlined: {
          "&.MuiInputLabel-shrink": {
            transform: "translate(14px, -9px) scale(0.8)",
          },
        },
      },
    },
    MuiInputAdornment: {
      styleOverrides: {
        root: { color: "#9a9a9a" },
      },
    },
  },
});

// ── SVG Icons ─────────────────────────────────────────────────────────────────
const EyeIcon = ({ visible }) =>
  visible ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );

const LockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const AtIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
    <circle cx="12" cy="12" r="4" />
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
  </svg>
);

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
);

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.741l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

// ── Component ─────────────────────────────────────────────────────────────────
export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const handleSignIn = async () => {
    // Basic validation
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setError("");
    dispatch(showLoading());
    
    try {
      // Mock API call - replace with actual authentication
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful login
      const userData = {
        user: { 
          id: 1, 
          name: email.split('@')[0], 
          email: email 
        },
        token: "mock-jwt-token-12345"
      };
      
      dispatch(setCredentials(userData));
      navigate('/dashboard/home');
    } catch (err) {
      setError("Invalid email or password. Please try again.");
    } finally {
      dispatch(hideLoading());
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
    // Implement social login logic here
  };

  return (
    <ThemeProvider theme={muiTheme}>
      <div className="lp-root">
        <div className="lp-container">

          {/* ── Header ── */}
          <div className="lp-header">
            <button 
              className="lp-back-btn" 
              aria-label="Go back"
              onClick={() => navigate('/')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <div className="lp-logo-wrap">
              <img
                src="https://storage.googleapis.com/beturtl/logo2.png"
                alt="beturtl"
                className="lp-logo"
              />
            </div>
            <div className="lp-header-spacer" />
          </div>

          {/* ── Body ── */}
          <div className="lp-body">
            <h1 className="lp-title">Sign in</h1>
            <p className="lp-subtitle">Use your credentials or a social account.</p>

            {error && (
              <div style={{
                backgroundColor: '#fee',
                color: '#c33',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '20px',
                fontSize: '14px'
              }}>
                {error}
              </div>
            )}

            {/* ── Email — MUI TextField with @ icon ── */}
            <div className="lp-mui-field">
              <TextField
                label="Email address"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSignIn()}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AtIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            {/* ── Password — MUI TextField with lock icon ── */}
            <div className="lp-mui-field lp-mui-field--pass">
              <TextField
                label="Password"
                type={showPass ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSignIn()}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPass(!showPass)}
                        edge="end"
                        aria-label="Toggle password visibility"
                        sx={{
                          color: "#9a9a9a",
                          "&:hover": { color: "#4a3de8", background: "transparent" },
                        }}
                      >
                        <EyeIcon visible={showPass} />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            {/* ── Forgot Password ── */}
            <div className="lp-forgot-wrap">
              <a href="#" className="lp-forgot" onClick={(e) => e.preventDefault()}>
                Forgot password?
              </a>
            </div>

            {/* ── Sign In Button ── */}
            <button 
              className="lp-signin-btn" 
              type="button"
              onClick={handleSignIn}
            >
              Sign in <span className="lp-arrow">→</span>
            </button>

            {/* ── Divider ── */}
            <div className="lp-divider">
              <span className="lp-divider-line" />
              <span className="lp-divider-text">Or continue with</span>
              <span className="lp-divider-line" />
            </div>

            {/* ── Social Buttons ── */}
            <button 
              className="lp-social-btn lp-google-btn" 
              type="button"
              onClick={() => handleSocialLogin('Google')}
            >
              <GoogleIcon />
              <span>Continue with Google</span>
            </button>

            <button 
              className="lp-social-btn lp-facebook-btn" 
              type="button"
              onClick={() => handleSocialLogin('Facebook')}
            >
              <FacebookIcon />
              <span>Continue with Facebook</span>
            </button>

            <button 
              className="lp-social-btn lp-x-btn" 
              type="button"
              onClick={() => handleSocialLogin('X')}
            >
              <XIcon />
              <span>Continue with X</span>
            </button>

            {/* ── Security Footer ── */}
            <div className="lp-security">
              <ShieldIcon />
              <span>Protected sign-in · TLS encryption</span>
            </div>

            <p className="lp-register">
              New to Quantniti?{" "}
              <a 
                href="#" 
                className="lp-register-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/signup');
                }}
              >
                Create account
              </a>
            </p>
          </div>

        </div>
      </div>
    </ThemeProvider>
  );
}
