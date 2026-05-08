import React, { useState } from 'react';

const LoginPage = ({ onLogin }) => {
  const [enrollment, setEnrollment] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    // Validation
    if (!enrollment.trim()) {
      setError('Please enter your Enrollment No/Username.');
      return;
    }

    // Validate enrollment is exactly 12 digits
    if (!/^\d{12}$/.test(enrollment)) {
      setError('Enrollment No must be a valid 12-digit number.');
      return;
    }

    if (!password.trim()) {
      setError('Please enter your password.');
      return;
    }

    // If valid, clear error and login
    setError('');
    onLogin();
  };

  return (
    <div className="login-page">
      <div className="login-header-section">
        <img src="/assets/Gtu-logo.png" alt="GTU Logo" className="login-logo" />
        <div className="login-title">
          GUJARAT TECHNOLOGICAL<br />UNIVERSITY.
        </div>
      </div>
      <div className="login-form-section">
        {error && <div style={{ color: 'red', marginBottom: '15px', fontSize: '14px', textAlign: 'center' }}>{error}</div>}

        <input
          type="text"
          placeholder="Enrollment No/Username"
          className="login-input"
          value={enrollment}
          onChange={(e) => setEnrollment(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="login-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="login-instructions">
          For Registered Student: Check your registered email ID for OTP to login to the student portal.
        </p>

        <div className="create-account">
          <a href="#">Create an account</a>
        </div>

        <p className="login-note">
          Note : Students who have already registerd themselves for recheck/reassment can use the same username and password to login to this portal.
        </p>

        <div className="faqs-link">
          FAQs
        </div>

        <div className="login-footer">
          Last Updated on- 07 May 2026 - S01
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
