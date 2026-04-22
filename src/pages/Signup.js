import React, { useState } from "react";
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setCredentials } from '../redux/slices/authSlice';
import { showLoading, hideLoading } from '../redux/slices/loadingSlice';
import "./SignupPage.css";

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

const PersonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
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
export default function SignupPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [error, setError] = useState("");

  const validateForm = () => {
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      return false;
    }
    
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return false;
    }
    
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return false;
    }
    
    return true;
  };

  const handleCreateAccount = async () => {
    setError("");
    
    if (!validateForm()) {
      return;
    }
    
    dispatch(showLoading());
    
    try {
      // Mock API call - replace with actual registration
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful signup
      const userData = {
        user: { 
          id: 1, 
          name: `${firstName} ${lastName}`, 
          email: email 
        },
        token: "mock-jwt-token-12345"
      };
      
      dispatch(setCredentials(userData));
      navigate('/dashboard/home');
    } catch (err) {
      setError("Signup failed. Please try again.");
    } finally {
      dispatch(hideLoading());
    }
  };

  const handleSocialSignup = (provider) => {
    console.log(`Signup with ${provider}`);
    // Implement social signup logic here
  };

  return (
    <ThemeProvider theme={muiTheme}>
      <div className="sp-root">
        <div className="sp-container">

          {/* ── Header ── */}
          <div className="sp-header">
            <button 
              className="sp-back-btn" 
              aria-label="Go back"
              onClick={() => navigate('/')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <div className="sp-logo-wrap">
              <img
                src="https://storage.googleapis.com/beturtl/logo2.png"
                alt="beturtl"
                className="sp-logo"
              />
            </div>
            <div className="sp-header-spacer" />
          </div>

          {/* ── Body ── */}
          <div className="sp-body">
            <h1 className="sp-title">Create account</h1>
            <p className="sp-subtitle">Fill in your details to get started.</p>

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

            {/* ── First Name & Last Name Row ── */}
            <div className="sp-name-row">
              <div className="sp-mui-field sp-name-field">
                <TextField
                  label="First name"
                  type="text"
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </div>
              <div className="sp-mui-field sp-name-field">
                <TextField
                  label="Last name"
                  type="text"
                  placeholder="Last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </div>
            </div>

            {/* ── Email ── */}
            <div className="sp-mui-field">
              <TextField
                label="Email address"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AtIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            {/* ── Password ── */}
            <div className="sp-mui-field">
              <TextField
                label="Password"
                type={showPass ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

            {/* ── Confirm Password ── */}
            <div className="sp-mui-field sp-mui-field--last">
              <TextField
                label="Confirm password"
                type={showConfirmPass ? "text" : "password"}
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowConfirmPass(!showConfirmPass)}
                        edge="end"
                        aria-label="Toggle confirm password visibility"
                        sx={{
                          color: "#9a9a9a",
                          "&:hover": { color: "#4a3de8", background: "transparent" },
                        }}
                      >
                        <EyeIcon visible={showConfirmPass} />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            {/* ── Create Account Button ── */}
            <button 
              className="sp-create-btn" 
              type="button"
              onClick={handleCreateAccount}
            >
              Create account <span className="sp-arrow">→</span>
            </button>

            {/* ── Divider ── */}
            <div className="sp-divider">
              <span className="sp-divider-line" />
              <span className="sp-divider-text">Or sign up with</span>
              <span className="sp-divider-line" />
            </div>

            {/* ── Social Buttons ── */}
            <button 
              className="sp-social-btn sp-google-btn" 
              type="button"
              onClick={() => handleSocialSignup('Google')}
            >
              <GoogleIcon />
              <span>Sign up with Google</span>
            </button>

            <button 
              className="sp-social-btn sp-facebook-btn" 
              type="button"
              onClick={() => handleSocialSignup('Facebook')}
            >
              <FacebookIcon />
              <span>Sign up with Facebook</span>
            </button>

            <button 
              className="sp-social-btn sp-x-btn" 
              type="button"
              onClick={() => handleSocialSignup('X')}
            >
              <XIcon />
              <span>Sign up with X</span>
            </button>

            {/* ── Security Footer ── */}
            <div className="sp-security">
              <ShieldIcon />
              <span>Protected sign-up · TLS encryption</span>
            </div>

            <p className="sp-signin">
              Already have an account?{" "}
              <a 
                href="#" 
                className="sp-signin-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/login');
                }}
              >
                Sign in
              </a>
            </p>
          </div>

        </div>
      </div>
    </ThemeProvider>
  );
}