import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { applicationAPI } from '../services/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const CandidateDashboard = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await applicationAPI.getMyApplications();
      setApplications(response.data.applications);
    } catch (error) {
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    const statusClasses = {
      pending: 'status-pending',
      reviewing: 'status-reviewing',
      shortlisted: 'status-shortlisted',
      interview: 'status-interview',
      accepted: 'status-accepted',
      rejected: 'status-rejected'
    };
    return statusClasses[status] || 'status-pending';
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading your applications...</p>
      </div>
    );
  }

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">My Applications</h1>
        <p style={{ color: '#6b7280' }}>Track and manage your job applications</p>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/apply')}
        >
          Submit New Application
        </button>
      </div>

      {applications.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>No Applications Yet</h3>
          <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
            You haven't submitted any applications. Start by applying for a position!
          </p>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/apply')}
          >
            Submit Your First Application
          </button>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Position</th>
                <th>Submitted Date</th>
                <th>Status</th>
                <th>Last Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app._id}>
                  <td>
                    <strong>{app.position}</strong>
                  </td>
                  <td>{format(new Date(app.submittedAt), 'MMM dd, yyyy')}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(app.status)}`}>
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                  </td>
                  <td>{format(new Date(app.updatedAt), 'MMM dd, yyyy')}</td>
                  <td>
                    <button
                      className="btn btn-secondary"
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}
                      onClick={() => navigate(`/application/${app._id}`)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="stats-grid" style={{ marginTop: '2rem' }}>
        <div className="stat-card">
          <div className="stat-label">Total Applications</div>
          <div className="stat-value">{applications.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Pending Review</div>
          <div className="stat-value">
            {applications.filter(a => a.status === 'pending').length}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">In Progress</div>
          <div className="stat-value">
            {applications.filter(a => ['reviewing', 'shortlisted', 'interview'].includes(a.status)).length}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Accepted</div>
          <div className="stat-value" style={{ color: '#10b981' }}>
            {applications.filter(a => a.status === 'accepted').length}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;