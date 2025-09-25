import React, { useState } from 'react';
import './Login.css';
import axios from 'axios'; // Import axios for making HTTP requests

const Label = ({ htmlFor, children, className = '' }) => (
  <label htmlFor={htmlFor} className={`label ${className}`}>
    {children}
  </label>
);

const Input = ({ id, placeholder, type, className = '', ...props }) => (
  <div className="input-container">
    <input
      id={id}
      placeholder={placeholder}
      type={type}
      className={`input ${className}`}
      {...props}
    />
  </div>
);

const LabelInputContainer = ({ children, className = '' }) => (
  <div className={`label-input-container ${className}`}>
    {children}
  </div>
);

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('login'); // 'login' | 'forgot' | 'reset'
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);

    try {
      if (mode === 'login') {
        const response = await axios.post('http://localhost:3000/api/auth/login', {
          email,
          password,
        });
        localStorage.setItem('token', response.data.token);
        setInfo('Login successful.');
        // Example: window.location.href = '/';
      } else if (mode === 'forgot') {
        await axios.post('http://localhost:3000/api/auth/forgot-password', { email });
        setInfo('OTP sent to your email. Please enter it below to reset your password.');
        setMode('reset');
      } else if (mode === 'reset') {
        if (newPassword !== confirmNewPassword) {
          setError('Passwords do not match');
          return;
        }
        await axios.post('http://localhost:3000/api/auth/update-password', {
          email,
          otp,
          newPassword,
        });
        setInfo('Password updated successfully. You can now log in.');
        // Clear sensitive fields and switch back to login
        setOtp('');
        setNewPassword('');
        setConfirmNewPassword('');
        setMode('login');
      }
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || 'Request failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-form-container">
      <h1 className="title">Log In</h1>
      <p className="subtitle">{mode === 'login' ? 'Enter your credentials to access your account' : mode === 'forgot' ? 'Enter your email to receive OTP for password reset' : 'Enter OTP and new password to reset'}</p>

      {error && <p className="error">{error}</p>}
      {info && <p className="info">{info}</p>}

      <form className="form" onSubmit={handleSubmit}>
        {/* Email */}
        <LabelInputContainer className="field-margin">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            placeholder="example@email.com"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </LabelInputContainer>

        {mode === 'login' && (
          <LabelInputContainer className="field-margin">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              placeholder="••••••••"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="forgot-password"
              onClick={() => {
                setError('');
                setInfo('');
                setMode('forgot');
              }}
            >
              Forgot Password?
            </button>
          </LabelInputContainer>
        )}

        {mode === 'forgot' && (
          <LabelInputContainer className="field-margin">
            <Label htmlFor="email">We will send an OTP to this email</Label>
            {/* Only email field is needed here, already shown above */}
          </LabelInputContainer>
        )}

        {mode === 'reset' && (
          <>
            <LabelInputContainer className="field-margin">
              <Label htmlFor="otp">OTP</Label>
              <Input
                id="otp"
                placeholder="Enter 6-digit OTP"
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                required
              />
            </LabelInputContainer>
            <LabelInputContainer className="field-margin">
              <Label htmlFor="newPassword">New Password</Label>
              <Input
                id="newPassword"
                placeholder="••••••••"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </LabelInputContainer>
            <LabelInputContainer className="field-margin">
              <Label htmlFor="confirmNewPassword">Confirm New Password</Label>
              <Input
                id="confirmNewPassword"
                placeholder="••••••••"
                type="password"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                required
              />
            </LabelInputContainer>
          </>
        )}

        {/* Submit */}
        <button className="submit-btn" type="submit" disabled={loading}>
          {loading
            ? mode === 'login'
              ? 'Logging In...'
              : mode === 'forgot'
              ? 'Sending OTP...'
              : 'Updating Password...'
            : mode === 'login'
            ? 'Log In →'
            : mode === 'forgot'
            ? 'Send OTP →'
            : 'Update Password →'}
        </button>

        {/* Navigation Links */}
        {mode !== 'login' && (
          <button
            type="button"
            className="nav-link"
            onClick={() => {
              setMode('login');
              setError('');
              setInfo('');
              setOtp('');
              setNewPassword('');
              setConfirmNewPassword('');
            }}
          >
            Back to Login
          </button>
        )}
        {mode === 'login' && (
          <a href="/signup" className="nav-link">Don't have an account? Sign up</a>
        )}
      </form>
    </div>
  );
};

export default LoginForm;