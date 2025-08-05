import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import axios from 'axios';
import '../../styles/dashboard.css';
import { FiLogOut, FiTrash2, FiSettings, FiBarChart2 } from 'react-icons/fi';

export default function AdminDashboard() {
  const { logout } = useAdminAuth();
  const navigate = useNavigate();
  const [admins, setAdmins] = useState([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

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
        <button onClick={() => navigate('/admin/questions')} className="btn">
          <FiSettings className="icon" /> Manage Questions
        </button>
        <button onClick={() => navigate('/admin/results')} className="btn">
          <FiBarChart2 className="icon" /> View All Results
        </button>
      </div>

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