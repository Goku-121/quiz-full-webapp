import React from 'react';
import { useNavigate } from 'react-router-dom';
 import '../../styles/common.css';
export default function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1 className="title text-light">Welcome to the Quiz Platform</h1>
      <div className="role-buttons">
        <button className="btn" onClick={() => navigate('/student')}>Continue as Student</button>
        <button className="btn" onClick={() => navigate('/admin-login')}>Continue as Teacher</button>
      </div>
    </div>
  );
}