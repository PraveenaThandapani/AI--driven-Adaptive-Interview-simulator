import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, LayoutDashboard, CalendarDays } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Layout = () => {
  const { currentUser, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-vh-100 d-flex flex-column" style={{ background: '#f8f9fa' }}>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            <span style={{ color: '#00d2ff' }}>AI</span> Interview Sim
          </Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              {isAuthenticated && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link d-flex align-items-center gap-2" to="/dashboard">
                      <LayoutDashboard size={18} /> Dashboard
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link d-flex align-items-center gap-2" to="/interview/start">
                      <CalendarDays size={18} /> New Interview
                    </Link>
                  </li>
                </>
              )}
            </ul>
            
            <div className="d-flex align-items-center gap-3">
              {isAuthenticated ? (
                <>
                  <span className="text-light d-flex align-items-center gap-2">
                     <User size={18} /> {currentUser?.name || "User"}
                  </span>
                  <button 
                    onClick={handleLogout} 
                    className="btn btn-outline-light btn-sm d-flex align-items-center gap-2"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link className="btn btn-outline-light" to="/login">Login</Link>
                  <Link className="btn btn-info shadow-sm fw-bold" to="/signup">Sign Up</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow-1 container py-5">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-dark text-light py-4 text-center">
        <div className="container">
          <p className="mb-0 text-muted">© 2026 AI-Driven Adaptive Interview Simulator.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
