import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn } from 'lucide-react';
// import api from '../services/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // TODO: Connect to real Spring Boot backend
      // const response = await api.post('/auth/login', { email, password });
      // login(response.data.user, response.data.token);
      
      // Mock login for frontend dev
      setTimeout(() => {
        if (email && password) {
          login({ name: email.split('@')[0], email }, 'mock-jwt-token');
          navigate('/dashboard');
        } else {
          setError('Please enter both email and password.');
        }
        setLoading(false);
      }, 1000);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
      <div className="col-12 col-md-6 col-lg-5">
        <div className="card glass-card border-0 p-4">
          <div className="card-body">
            <div className="text-center mb-4">
              <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
                <LogIn size={30} />
              </div>
              <h3 className="fw-bold">Welcome Back</h3>
              <p className="text-muted">Login to continue your interview practice</p>
            </div>
            
            {error && <div className="alert alert-danger py-2">{error}</div>}
            
            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label className="form-label fw-medium">Email address</label>
                <input 
                  type="email" 
                  className="form-control form-control-lg bg-light" 
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="form-label fw-medium">Password</label>
                <input 
                  type="password" 
                  className="form-control form-control-lg bg-light" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button 
                type="submit" 
                className="btn btn-primary w-100 btn-lg fw-bold mb-3"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
            
            <div className="text-center mt-4">
              <p className="text-muted">
                Don't have an account? <Link to="/signup" className="text-decoration-none fw-bold" style={{ color: 'var(--secondary-color)' }}>Sign up here</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
