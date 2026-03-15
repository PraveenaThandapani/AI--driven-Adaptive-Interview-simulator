import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, FileText } from 'lucide-react';
// import api from '../services/api';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [resume, setResume] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      // Basic validation for PDF/DOCX
      if (file.type === 'application/pdf' || file.type.includes('word')) {
        setResume(file);
        setError('');
      } else {
        setError('Please upload a PDF or DOCX file.');
        e.target.value = null;
      }
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match.');
    }

    if (!resume) {
      return setError('Please upload your resume to generate targeted interview questions.');
    }

    setLoading(true);

    try {
      // TODO: Connect to real Spring Boot backend
      /*
      const md = new FormData();
      md.append('name', formData.name);
      md.append('email', formData.email);
      md.append('password', formData.password);
      md.append('resume', resume);
      const response = await api.post('/auth/signup', md, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      login(response.data.user, response.data.token);
      */
      
      // Mock signup for frontend dev
      setTimeout(() => {
        login({ name: formData.name, email: formData.email }, 'mock-jwt-token');
        navigate('/dashboard');
        setLoading(false);
      }, 1500);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
      <div className="col-12 col-md-8 col-lg-6">
        <div className="card glass-card border-0 p-4">
          <div className="card-body">
            <div className="text-center mb-4">
              <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
                <UserPlus size={30} />
              </div>
              <h3 className="fw-bold">Create Account</h3>
              <p className="text-muted">Sign up and upload your resume to start practicing</p>
            </div>
            
            {error && <div className="alert alert-danger py-2">{error}</div>}
            
            <form onSubmit={handleSignup}>
              <div className="row mb-3">
                <div className="col-12 col-md-6 mb-3 mb-md-0">
                  <label className="form-label fw-medium">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    className="form-control bg-light" 
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label fw-medium">Email address</label>
                  <input 
                    type="email" 
                    name="email"
                    className="form-control bg-light" 
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-12 col-md-6 mb-3 mb-md-0">
                  <label className="form-label fw-medium">Password</label>
                  <input 
                    type="password" 
                    name="password"
                    className="form-control bg-light" 
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label fw-medium">Confirm Password</label>
                  <input 
                    type="password" 
                    name="confirmPassword"
                    className="form-control bg-light" 
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label fw-medium d-flex align-items-center gap-2">
                  <FileText size={18} /> Resume Upload
                </label>
                <div className="input-group">
                  <input 
                    type="file" 
                    className="form-control bg-light" 
                    id="resumeUpload" 
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    required
                  />
                </div>
                <div className="form-text">We'll parse this to generate personalized interview questions. (PDF or DOCX)</div>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary w-100 btn-lg fw-bold mb-3"
                disabled={loading}
              >
                {loading ? 'Creating Account & Analyzing Resume...' : 'Sign Up'}
              </button>
            </form>
            
            <div className="text-center mt-3">
              <p className="text-muted">
                Already have an account? <Link to="/login" className="text-decoration-none fw-bold" style={{ color: 'var(--secondary-color)' }}>Log in here</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
