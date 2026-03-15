import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { Trophy, TrendingUp, AlertTriangle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

// Register ChartJS components
ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend
);

const Dashboard = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  
  // Mock Data (To be replaced by API call)
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    // Simulate API fetch delay
    setTimeout(() => {
      setAnalytics({
        totalSessions: 12,
        averageScore: 78.5,
        trendData: {
          labels: ['Session 1', 'Session 2', 'Session 3', 'Session 4', 'Session 5'],
          scores: [65, 70, 68, 85, 92]
        },
        skillData: {
          labels: ['Java', 'Spring Boot', 'React', 'MongoDB', 'System Design'],
          scores: [85, 90, 75, 60, 45]
        },
        weakAreas: ['System Design', 'MongoDB Indexes', 'React Hooks'],
        history: [
          { id: '105', date: '2026-03-10', role: 'Full Stack Developer', score: 92 },
          { id: '104', date: '2026-03-05', role: 'Java Backend', score: 85 },
          { id: '103', date: '2026-02-28', role: 'React Frontend', score: 68 },
        ]
      });
      setLoading(false);
    }, 800);
  }, []);

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
      <div className="spinner-border text-primary" role="status">
         <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );

  const lineChartData = {
    labels: analytics.trendData.labels,
    datasets: [
      {
        label: 'Overall Score over Time',
        data: analytics.trendData.scores,
        borderColor: '#1488cc',
        backgroundColor: 'rgba(20, 136, 204, 0.2)',
        tension: 0.4,
        fill: true,
      }
    ]
  };

  const barChartData = {
    labels: analytics.skillData.labels,
    datasets: [
      {
        label: 'Skill Proficiency (%)',
        data: analytics.skillData.scores,
        backgroundColor: [
          'rgba(43, 50, 178, 0.8)',
          'rgba(20, 136, 204, 0.8)',
          'rgba(0, 210, 255, 0.8)',
          'rgba(255, 159, 64, 0.8)',
          'rgba(255, 99, 132, 0.8)'
        ],
        borderRadius: 5,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
    }
  };

  return (
    <div className="row g-4">
      <div className="col-12 mb-2">
        <h2 className="fw-bold">Welcome back, {currentUser?.name || 'User'} 👋</h2>
        <p className="text-muted">Here is your interview performance overview based on your parsed resume.</p>
      </div>

      {/* Top Stats Cards */}
      <div className="col-12 col-md-6 col-lg-3">
        <div className="card glass-card border-0 p-3 h-100 shadow-sm">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <p className="text-muted mb-1 fw-medium">Total Sessions</p>
              <h3 className="fw-bold mb-0">{analytics.totalSessions}</h3>
            </div>
            <div className="bg-primary text-white p-2 rounded">
              <Clock size={24} />
            </div>
          </div>
        </div>
      </div>
      
      <div className="col-12 col-md-6 col-lg-3">
        <div className="card glass-card border-0 p-3 h-100 shadow-sm">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <p className="text-muted mb-1 fw-medium">Average Score</p>
              <h3 className="fw-bold mb-0">{analytics.averageScore}%</h3>
            </div>
            <div className="bg-success text-white p-2 rounded">
              <Trophy size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-6">
        <div className="card glass-card border-0 p-3 h-100 shadow-sm action-card bg-primary text-white">
          <div className="d-flex justify-content-between align-items-center h-100">
            <div>
              <h4 className="fw-bold mb-1">Ready for a challenge?</h4>
              <p className="mb-0 text-white-50">Start a new adaptive interview session to improve your weak areas.</p>
            </div>
            <Link to="/interview/start" className="btn btn-light fw-bold text-primary shadow-sm">
              Start Interview
            </Link>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="col-12 col-lg-8">
        <div className="card glass-card border-0 p-4 h-100 shadow-sm">
          <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
            <TrendingUp size={20} className="text-primary" /> Overall Improvement
          </h5>
          <div style={{ height: '300px' }}>
            <Line data={lineChartData} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-4">
        <div className="card glass-card border-0 p-4 h-100 shadow-sm">
          <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
            <AlertTriangle size={20} className="text-warning" /> Weak Areas
          </h5>
          <ul className="list-group list-group-flush mb-4">
            {analytics.weakAreas.map((area, index) => (
              <li key={index} className="list-group-item bg-transparent d-flex justify-content-between align-items-center px-0">
                {area}
                <span className="badge bg-danger rounded-pill">Needs Review</span>
              </li>
            ))}
          </ul>
          <p className="text-muted small mt-auto mb-0">
            * The AI adaptive engine will focus more on these areas in future interviews based on your resume.
          </p>
        </div>
      </div>

      {/* Skills Bar Chart & History */}
      <div className="col-12 col-lg-6">
        <div className="card glass-card border-0 p-4 h-100 shadow-sm">
          <h5 className="fw-bold mb-4">Skill Proficiency</h5>
          <div style={{ height: '300px' }}>
             <Bar data={barChartData} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-6">
        <div className="card glass-card border-0 p-4 h-100 shadow-sm">
          <h5 className="fw-bold mb-4">Recent Session History</h5>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Date</th>
                  <th>Target Role</th>
                  <th>Score</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {analytics.history.map((session) => (
                  <tr key={session.id}>
                    <td>{session.date}</td>
                    <td>{session.role}</td>
                    <td>
                      <span className={`badge ${session.score >= 80 ? 'bg-success' : session.score >= 60 ? 'bg-warning text-dark' : 'bg-danger'}`}>
                        {session.score}%
                      </span>
                    </td>
                    <td>
                      <Link to={`/interview/review/${session.id}`} className="btn btn-sm btn-outline-primary">
                        View Report
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
