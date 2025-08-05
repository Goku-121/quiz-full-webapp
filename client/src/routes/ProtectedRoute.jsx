import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAdminAuth } from '../contexts/AdminAuthContext';

export default function ProtectedRoute({ children }) {
  const { adminToken, loading } = useAdminAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!adminToken) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
}