// src/App.jsx
import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import { UserProvider } from './contexts/UserContext';
import { AdminAuthProvider } from './contexts/AdminAuthContext';

import RoleSelection from './components/common/RoleSelection';
import Main from './components/student/Main';
import Quiz from './components/student/Quiz';
import Result from './components/student/Result';
import ResultTable from './components/student/ResultTable';

import AdminLogin from './components/admin/AdminLogin';
import AdminRegister from './components/admin/AdminRegister';
import AdminDashboard from './components/admin/AdminDashboard';
import QuestionManagement from './components/admin/QuestionManagement';
import ResultsManagement from './components/admin/ResultsManagement';
import AddQuestion from './components/admin/AddQuestion';
import EditQuestion from './components/admin/EditQuestion';

import ProtectedRoute from './routes/ProtectedRoute';

import './styles/common.css';

const router = createBrowserRouter([
  { path: '/', element: <RoleSelection /> },
  { path: '/student', element: <Main /> },
  { path: '/quiz', element: <Quiz /> },
  { path: '/result', element: <Result /> },
  { path: '/history', element: <ResultTable /> },
  { path: '/admin-login', element: <AdminLogin /> },
  { path: '/admin-register', element: <AdminRegister /> },

  {
    path: '/admin/dashboard',
    element: (
      <ProtectedRoute>
        <AdminDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/questions',
    element: (
      <ProtectedRoute>
        <QuestionManagement />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/questions/new',
    element: (
      <ProtectedRoute>
        <AddQuestion />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/questions/edit/:id',
    element: (
      <ProtectedRoute>
        <EditQuestion />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/results',
    element: (
      <ProtectedRoute>
        <ResultsManagement />
      </ProtectedRoute>
    ),
  },
]);

export default function App() {
  return (
    <AdminAuthProvider>
      <UserProvider>
        <RouterProvider router={router} />
      </UserProvider>
    </AdminAuthProvider>
  );
}
