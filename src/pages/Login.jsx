import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [selectedRole, setSelectedRole] = useState('user');
  const navigate = useNavigate();
  const { login } = useAuth();

  function handleLogin(e) {
    e.preventDefault();
    setErrors({});
    
    // Basic validation
    if (!email || !password) {
      setErrors({ general: 'Please fill in all fields' });
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      const success = login(email, password, selectedRole);
      setIsLoading(false);
      
      if (success) {
        // Navigate based on role
        if (selectedRole === 'admin') {
          navigate("/dashboard");
        } else {
          navigate("/main");
        }
      } else {
        setErrors({ general: 'Invalid credentials' });
      }
    }, 1000);
  }

  function handleSignUp(e) {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate("/main");
    }, 1000);
  }

  function resetForm() {
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setFullName("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  }

  function toggleMode() {
    setIsSignUp(!isSignUp);
    resetForm();
  }

  return (
    <div className="login-container">
      {/* Left Panel - Login/Sign Up Form */}
      <div className="login-left-panel">
        {/* Logo/Branding */}
        <div className="login-logo">
          <div className="logo-icon">🏔️</div>
          <span className="logo-text">Rockfall AI</span>
        </div>

        {/* Form Container */}
        <div className="login-form-container">
          <div className="login-header">
            <h1>{isSignUp ? "Create Account" : "Welcome Back"}</h1>
            <p>{isSignUp ? "Sign up to get started" : "Sign in to your account"}</p>
          </div>

          {/* Login/Sign Up Form */}
          <form onSubmit={isSignUp ? handleSignUp : handleLogin} className="login-form">
            {isSignUp && (
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  disabled={isLoading}
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="password-input-container">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Role Selection */}
            <div className="form-group">
              <label htmlFor="role">Login As</label>
              <div className="role-selection">
                <div className="role-options">
                  <label className={`role-option ${selectedRole === 'user' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="role"
                      value="user"
                      checked={selectedRole === 'user'}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      disabled={isLoading}
                    />
                    <div className="role-content">
                      <div className="role-icon">👤</div>
                      <div className="role-info">
                        <span className="role-title">User</span>
                        <span className="role-desc">Access prediction tools</span>
                      </div>
                    </div>
                  </label>
                  <label className={`role-option ${selectedRole === 'admin' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="role"
                      value="admin"
                      checked={selectedRole === 'admin'}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      disabled={isLoading}
                    />
                    <div className="role-content">
                      <div className="role-icon">⚙️</div>
                      <div className="role-info">
                        <span className="role-title">Admin</span>
                        <span className="role-desc">Full system access</span>
                      </div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {isSignUp && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="password-input-container">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    required
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    disabled={isLoading}
                  >
                    {showConfirmPassword ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            )}

            <button 
              type="submit"
              className="signin-btn"
              disabled={isLoading || !email || !password || (isSignUp && (!fullName || !confirmPassword))}
            >
              {isLoading ? (
                <>
                  <div className="loading-spinner"></div>
                  {isSignUp ? "Creating Account..." : "Signing in..."}
                </>
              ) : (
                isSignUp ? "Create Account" : "Sign In"
              )}
            </button>
          </form>

          {/* Toggle Link */}
          <div className="toggle-mode">
            <p>
              {isSignUp ? "Already have an account? " : "Don't have an account? "}
              <button 
                type="button" 
                className="toggle-link"
                onClick={toggleMode}
                disabled={isLoading}
              >
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Welcome Message */}
      <div className="login-right-panel">
        <div className="welcome-content">
          <div className="welcome-icon">🚀</div>
          <h2>{isSignUp ? "Welcome!" : "Join Us Today"}</h2>
          <p>
            {isSignUp 
              ? "You're about to join our advanced AI-powered rockfall monitoring system. Get ready to experience cutting-edge technology!"
              : "Start monitoring rockfall risks with our advanced AI-powered system. Join thousands of professionals who trust our platform."
            }
          </p>
          <div className="features-list">
            <div className="feature-item">
              <span className="feature-icon">🎯</span>
              <span>Real-time Risk Assessment</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📊</span>
              <span>Advanced Analytics</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🔔</span>
              <span>Instant Alerts</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}