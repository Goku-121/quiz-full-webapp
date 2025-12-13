import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import axios from 'axios';
import '../../styles/dashboard.css';
import { FiLogOut, FiTrash2, FiSettings, FiBarChart2, FiClock } from 'react-icons/fi';

export default function AdminDashboard() {
  const { logout } = useAdminAuth();
  const navigate = useNavigate();
  const [admins, setAdmins] = useState([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [timerMinutes, setTimerMinutes] = useState(30); // Default 30 minutes
  const [showTimerModal, setShowTimerModal] = useState(false);

  const fetchAdmins = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/auth/admins');
      setAdmins(res.data);
    } catch (err) {
      setError('Failed to fetch admins');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTimerSetting = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/settings/timer');
      setTimerMinutes(res.data.minutes || 30);
    } catch (err) {
      console.error('Failed to fetch timer setting', err);
    }
  };

  const saveTimerSetting = async () => {
    try {
      await axios.post('http://localhost:5000/api/settings/timer', { minutes: timerMinutes });
      setShowTimerModal(false);
      alert('Timer setting saved successfully!');
    } catch (err) {
      setError('Failed to save timer setting');
      console.error(err);
    }
  };

  const deleteAdmin = async (id) => {
    if (!window.confirm('Are you sure to delete this admin?')) return;

    try {
      await axios.delete(`http://localhost:5000/api/auth/admins/${id}`);
      setAdmins(admins.filter(admin => admin._id !== id));
    } catch (err) {
      setError('Delete failed');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAdmins();
    fetchTimerSetting();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/admin-login');
  };

  if (isLoading) return (
    <div className="loading-spinner">
      <div className="spinner"></div>
      <p>Loading dashboard...</p>
    </div>
  );

  return (
    <div className="admin-dashboard">
      <header>
        <h2>Admin Dashboard</h2>
        <button onClick={handleLogout} className="btn logout-btn">
          <FiLogOut className="icon" /> Logout
        </button>
      </header>

      <div className="admin-menu">
        <button onClick={() => setShowTimerModal(true)} className="btn">
          <FiClock className="icon" /> Set Quiz Timer ({timerMinutes} min)
        </button>
        <button onClick={() => navigate('/admin/questions')} className="btn">
          <FiSettings className="icon" /> Manage Questions
        </button>
        <button onClick={() => navigate('/admin/results')} className="btn">
          <FiBarChart2 className="icon" /> View All Results
        </button>
      </div>

      {/* Timer Setting Modal */}
      {showTimerModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Set Quiz Timer Duration</h3>
            <p>Select time between 10 minutes and 60 minutes</p>
            
            <div className="timer-controls">
              <button 
                onClick={() => setTimerMinutes(prev => Math.max(10, prev - 5))}
                disabled={timerMinutes <= 10}
              >
                -5
              </button>
              
              <input
                type="number"
                min="10"
                max="60"
                value={timerMinutes}
                onChange={(e) => {
                  const value = parseInt(e.target.value);
                  if (!isNaN(value) && value >= 10 && value <= 60) {
                    setTimerMinutes(value);
                  }
                }}
              />
              
              <button 
                onClick={() => setTimerMinutes(prev => Math.min(60, prev + 5))}
                disabled={timerMinutes >= 60}
              >
                +5
              </button>
            </div>
            
            <div className="modal-actions">
              <button onClick={() => setShowTimerModal(false)} className="btn cancel-btn">
                Cancel
              </button>
              <button onClick={saveTimerSetting} className="btn save-btn">
                Save Timer
              </button>
            </div>
          </div>
        </div>
      )}

      <h3>Registered Admins</h3>
      {error && <p className="error-message">{error}</p>}
      
      <ul className="admin-list">
        {admins.length > 0 ? (
          admins.map(admin => (
            <li key={admin._id}>
              <span>{admin.adminID} - {admin.email}</span>
              <button 
                onClick={() => deleteAdmin(admin._id)} 
                className="btn delete-btn"
              >
                <FiTrash2 className="icon" /> Delete
              </button>
            </li>
          ))
        ) : (
          <li className="no-admins">
            <span>No admin accounts found</span>
          </li>
        )}
      </ul>
    </div>
  );
}