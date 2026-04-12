import React, { useState } from 'react';
import { UserPlus } from 'lucide-react';

const Signup = ({ setAuthMetadata }) => {
  const [formData, setFormData] = useState({ email: '', password: '', companyName: '' });
  const [error, setError] = useState('');

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || 'Registration failed');
      
      setAuthMetadata({ token: data.token, user: data.user });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-header">
          <div className="auth-logo"><UserPlus size={32} /></div>
          <h2>Create Account</h2>
          <p>Start optimizing your recurring costs</p>
        </div>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={onSubmit} className="auth-form">
          <div className="form-group">
            <label>Company Name</label>
            <input 
              type="text" 
              name="companyName" 
              value={formData.companyName} 
              onChange={onChange} 
              placeholder="Acme Corp"
              required 
            />
          </div>
          <div className="form-group">
            <label>Work Email</label>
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
          <button type="submit" className="auth-submit-btn">Get Started</button>
        </form>
        <p className="auth-footer">
          Already have an account? <span className="auth-link" onClick={() => window.location.hash = ''}>Log In</span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
