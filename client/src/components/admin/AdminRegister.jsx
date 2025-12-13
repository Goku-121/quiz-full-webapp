import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/admin.css';

export default function AdminRegister() {
  const [formData, setFormData] = useState({
    adminID: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!/^\d{11,13}$/.test(formData.adminID)) {
      return setError('Admin ID must be 11-13 digits');
    }

    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }

    if (formData.password.length < 8) {
      return setError('Password must be at least 8 characters');
    }

    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminID: formData.adminID,
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      setSuccess('Registration complete! Now you can login.');
      setTimeout(() => navigate('/admin-login'), 2000);
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-auth-container">
      <div className="admin-auth-card">
        <h2 className="admin-auth-title">Admin Registration</h2>
        {error && <div className="admin-auth-error">{error}</div>}
        {success && <div className="admin-auth-success">{success}</div>}
        
        <form onSubmit={handleSubmit} className="admin-auth-form">
          <div className="admin-form-group">
            <label className="admin-form-label">Admin ID:</label>
            <input 
              type="text" 
              name="adminID"
              className="admin-form-input"
              value={formData.adminID}
              onChange={handleChange}
              pattern="\d{11,13}"
              title="11-13 digit Admin ID"
              required 
            />
          </div>
          
          <div className="admin-form-group">
            <label className="admin-form-label">Email:</label>
            <input 
              type="email" 
              name="email"
              className="admin-form-input"
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>
          
          <div className="admin-form-group">
            <label className="admin-form-label">Password:</label>
            <input 
              type="password" 
              name="password"
              className="admin-form-input"
              value={formData.password}
              onChange={handleChange}
              minLength="8"
              required 
            />
          </div>
          
          <div className="admin-form-group">
            <label className="admin-form-label">Confirm Password:</label>
            <input 
              type="password" 
              name="confirmPassword"
              className="admin-form-input"
              value={formData.confirmPassword}
              onChange={handleChange}
              minLength="8"
              required 
            />
          </div>
          
          <button 
            type="submit" 
            className="admin-auth-btn" 
            disabled={loading}
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        
        <p className="admin-auth-link">
          Already have an account?{' '}
          <span onClick={() => navigate('/admin-login')}>Login here</span>
        </p>
      </div>
    </div>
  );
}