import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignUp.css';

const Label = ({ htmlFor, children, className = '' }) => (
  <label htmlFor={htmlFor} className={`label ${className}`}>
    {children}
  </label>
);

const Input = ({ id, placeholder, type, className = '', value, onChange, ...props }) => (
  <div className="input-container">
    <input
      id={id}
      placeholder={placeholder}
      type={type}
      value={value}
      onChange={onChange}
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

const SignupForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    password: '',
    confirmpassword: '',
    institutionType: '',
  });
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('form'); // 'form' | 'verify'
  const [otp, setOtp] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    setError(''); // Clear error on input change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);

    try {
      if (mode === 'form') {
        // Client-side validation
        if (formData.password !== formData.confirmpassword) {
          setError('Passwords do not match');
          return;
        }
        if (formData.password.length < 6) {
          setError('Password must be at least 6 characters');
          return;
        }
        if (!['ENGINEERING', 'ARTS_SCIENCE', ''].includes(formData.institutionType.toUpperCase())) {
          setError('Invalid institution type');
          return;
        }

        const res = await fetch('http://localhost:3000/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            firstname: formData.firstname.trim(),
            lastname: formData.lastname.trim(),
            email: formData.email,
            password: formData.password,
            institutionType: formData.institutionType.toUpperCase() || undefined,
          }),
        });

        const contentTypeReg = res.headers.get('content-type') || '';
        const data = contentTypeReg.includes('application/json') ? await res.json() : await res.text();
        if (res.ok) {
          setInfo('OTP sent to your email. Please verify to complete registration.');
          setMode('verify');
        } else {
          const message = typeof data === 'string' ? data.slice(0, 200) : (data.error || data.message);
          setError(message || `Registration failed (status ${res.status}).`);
        }
      } else if (mode === 'verify') {
        const res = await fetch('http://localhost:3000/api/auth/verify-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: formData.email, otp }),
        });
        const contentTypeVer = res.headers.get('content-type') || '';
        const data = contentTypeVer.includes('application/json') ? await res.json() : await res.text();
        if (res.ok) {
          setInfo('Email verified successfully. You can now log in.');
          // Optionally redirect to login
          navigate('/login');
        } else {
          const message = typeof data === 'string' ? data.slice(0, 200) : (data.error || data.message);
          setError(message || `Invalid or expired OTP (status ${res.status}).`);
        }
      }
    } catch (err) {
      console.error('Registration/Verification error:', err);
      setError('Error connecting to server. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-form-container">
      <h1 className="title">Create Account</h1>
      <p className="subtitle">{mode === 'form' ? 'Fill in the details below to sign up' : 'Enter the OTP sent to your email'}</p>

      {error && <p className="error">{error}</p>}
      {info && <p className="info">{info}</p>}

      <form className="form" onSubmit={handleSubmit}>
        {mode === 'form' && (
          <>
            {/* First + Last Name */}
            <div className="name-fields">
              <LabelInputContainer>
                <Label htmlFor="firstname">First Name</Label>
                <Input
                  id="firstname"
                  placeholder="John"
                  type="text"
                  value={formData.firstname}
                  onChange={handleChange}
                  required
                />
              </LabelInputContainer>
              <LabelInputContainer>
                <Label htmlFor="lastname">Last Name</Label>
                <Input
                  id="lastname"
                  placeholder="Doe"
                  type="text"
                  value={formData.lastname}
                  onChange={handleChange}
                  required
                />
              </LabelInputContainer>
            </div>

            {/* Email */}
            <LabelInputContainer className="field-margin">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                placeholder="example@email.com"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </LabelInputContainer>

            {/* Password */}
            <LabelInputContainer className="field-margin">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                placeholder="••••••••"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </LabelInputContainer>

            {/* Confirm Password */}
            <LabelInputContainer className="field-margin">
              <Label htmlFor="confirmpassword">Confirm Password</Label>
              <Input
                id="confirmpassword"
                placeholder="••••••••"
                type="password"
                value={formData.confirmpassword}
                onChange={handleChange}
                required
              />
            </LabelInputContainer>

            {/* Institution Type */}
            <LabelInputContainer className="field-margin">
              <Label htmlFor="institutionType">Institution Type</Label>
              <select
                id="institutionType"
                className="input"
                value={formData.institutionType}
                onChange={handleChange}
                required
              >
                <option value="">Select Institution Type</option>
                <option value="ENGINEERING">Engineering</option>
                <option value="ARTS_SCIENCE">Arts & Science</option>
              </select>
            </LabelInputContainer>

            <button className="submit-btn" type="submit" disabled={loading}>
              {loading ? 'Signing up...' : 'Sign up →'}
            </button>
            <a href="/login" className="nav-link">Already have an account? Log in</a>
          </>
        )}

        {mode === 'verify' && (
          <>
            <LabelInputContainer className="field-margin">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                placeholder="example@email.com"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled
              />
            </LabelInputContainer>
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

            <button className="submit-btn" type="submit" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify OTP →'}
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => {
                setMode('form');
                setError('');
                setInfo('');
                setOtp('');
              }}
            >
              Edit details
            </button>
          </>
        )}
      </form>
    </div>
  );
};

export default SignupForm;