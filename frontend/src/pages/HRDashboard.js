import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { applicationAPI } from '../services/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const HRDashboard = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    search: ''
  });

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const fetchData = async () => {
    try {
      const [appsResponse, statsResponse] = await Promise.all([
        applicationAPI.getAllApplications(filters),
        applicationAPI.getStats()
      ]);
      
      setApplications(appsResponse.data.applications);
      setStats(statsResponse.data.stats);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await applicationAPI.updateStatus(id, { status: newStatus });
      toast.success('Status updated successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await applicationAPI.deleteApplication(id);
        toast.success('Application deleted successfully');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete application');
      }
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
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">HR Dashboard</h1>
        <p style={{ color: '#6b7280' }}>Manage and review applications</p>
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Applications</div>
          <div className="stat-value">{stats?.total || 0}</div>
        </div>
        {stats?.byStatus.map((item) => (
          <div className="stat-card" key={item._id}>
            <div className="stat-label">{item._id.charAt(0).toUpperCase() + item._id.slice(1)}</div>
            <div className="stat-value">{item.count}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1', minWidth: '200px' }}>
            <input
              type="text"
              className="form-input"
              placeholder="Search by name or email..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
          </div>
          <div style={{ flex: '1', minWidth: '200px' }}>
            <select
              className="form-select"
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="reviewing">Reviewing</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="interview">Interview</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Applications Table */}
      {applications.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <h3>No Applications Found</h3>
          <p style={{ color: '#6b7280' }}>No applications match your current filters.</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Applicant</th>
                <th>Position</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app._id}>
                  <td><strong>{app.fullName}</strong></td>
                  <td>{app.position}</td>
                  <td>{app.email}</td>
                  <td>{app.phone}</td>
                  <td>{format(new Date(app.submittedAt), 'MMM dd, yyyy')}</td>
                  <td>
                    <select
                      className={`form-select ${getStatusClass(app.status)}`}
                      value={app.status}
                      onChange={(e) => handleStatusUpdate(app._id, e.target.value)}
                      style={{ padding: '0.4rem', fontSize: '0.875rem' }}
                    >
                      <option value="pending">Pending</option>
                      <option value="reviewing">Reviewing</option>
                      <option value="shortlisted">Shortlisted</option>
                      <option value="interview">Interview</option>
                      <option value="accepted">Accepted</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        className="btn btn-secondary"
                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}
                        onClick={() => navigate(`/application/${app._id}`)}
                      >
                        View
                      </button>
                      <button
                        className="btn btn-danger"
                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}
                        onClick={() => handleDelete(app._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default HRDashboard;