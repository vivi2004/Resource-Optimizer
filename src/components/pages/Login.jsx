import React, { useState } from 'react';
import { LogIn } from 'lucide-react';

const Login = ({ setAuthMetadata }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || 'Login failed');
      
      setAuthMetadata({ token: data.token, user: data.user });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-header">
          <div className="auth-logo"><LogIn size={32} /></div>
          <h2>Welcome Back</h2>
          <p>Login to manage your SaaS stack</p>
        </div>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={onSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={onChange} 
              placeholder="you@company.com"
              required 
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password" 
              value={formData.password} 
              onChange={onChange} 
              placeholder="••••••••"
              required 
            />
          </div>
          <button type="submit" className="auth-submit-btn">Sign In</button>
        </form>
        <p className="auth-footer">
          Don't have an account? <span className="auth-link" onClick={() => window.location.hash = 'signup'}>Sign Up</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
