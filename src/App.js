import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import AdminLoginPage from './pages/AdminLoginPage';
import UserDashboard from './pages/UserDashboard';
import Dashboard from './pages/Dashboard';

function ProtectedRoute({ children, requiredRole }) {
  const stored = sessionStorage.getItem('auth');
  if (!stored) {
    return <Navigate to={requiredRole === 'ADMIN' ? '/admin-login' : '/login'} replace />;
  }
  try {
    const auth = JSON.parse(stored);
    if (requiredRole === 'ADMIN' && auth.role !== 'ADMIN') {
      return <Navigate to="/admin-login" replace />;
    }
    return children;
  } catch {
    return <Navigate to="/login" replace />;
  }
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin-login" element={<AdminLoginPage />} />
        <Route
          path="/app"
          element={
            <ProtectedRoute requiredRole="USER">
              <UserDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
