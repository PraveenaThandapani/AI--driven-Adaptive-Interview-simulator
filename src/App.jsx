import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import InterviewRoom from './pages/InterviewRoom';
import InterviewReview from './pages/InterviewReview';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Public Routes */}
        <Route index element={
          <div className="text-center mt-5">
            <h1 className="display-4 fw-bold mb-4">Master Your Next Interview</h1>
            <p className="lead mb-5 text-muted">Practice with an AI-driven adaptive interviewer that personalizes questions to your resume.</p>
          </div>
        } />
        
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        
        {/* Protected Routes */}
        <Route path="dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="interview/start" element={
          <ProtectedRoute>
            <InterviewRoom />
          </ProtectedRoute>
        } />
        <Route path="interview/review/:id" element={
          <ProtectedRoute>
            <InterviewReview />
          </ProtectedRoute>
        } />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
