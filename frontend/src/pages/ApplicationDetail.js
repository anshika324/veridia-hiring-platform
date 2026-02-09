import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { applicationAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const ApplicationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isHR } = useAuth();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplication();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchApplication = async () => {
    try {
      const response = await applicationAPI.getApplication(id);
      setApplication(response.data.application);
    } catch (error) {
      toast.error('Failed to fetch application details');
      navigate(-1);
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
        <p>Loading application...</p>
      </div>
    );
  }

  if (!application) {
    return null;
  }

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <button
          className="btn btn-secondary"
          onClick={() => navigate(-1)}
          style={{ marginBottom: '1rem' }}
        >
          ← Back
        </button>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '2rem' }}>
            <div>
              <h2 style={{ marginBottom: '0.5rem' }}>{application.fullName}</h2>
              <p style={{ color: '#6b7280', fontSize: '1.125rem' }}>{application.position}</p>
            </div>
            <span className={`status-badge ${getStatusClass(application.status)}`} style={{ fontSize: '1rem' }}>
              {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
            </span>
          </div>

          {/* Contact Information */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', color: '#1f2937' }}>Contact Information</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
              <div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Email</p>
                <p style={{ fontWeight: '500' }}>{application.email}</p>
              </div>
              <div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Phone</p>
                <p style={{ fontWeight: '500' }}>{application.phone}</p>
              </div>
              <div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Date of Birth</p>
                <p style={{ fontWeight: '500' }}>
                  {format(new Date(application.dateOfBirth), 'MMM dd, yyyy')}
                </p>
              </div>
            </div>
          </div>

          {/* Address */}
          {application.address && (
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: '#1f2937' }}>Address</h3>
              <p>
                {[
                  application.address.street,
                  application.address.city,
                  application.address.state,
                  application.address.zipCode,
                  application.address.country
                ].filter(Boolean).join(', ')}
              </p>
            </div>
          )}

          {/* Education */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', color: '#1f2937' }}>Education</h3>
            <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: '8px' }}>
              <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>{application.education.degree}</p>
              <p style={{ color: '#6b7280' }}>{application.education.institution}</p>
              <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                Graduated: {application.education.graduationYear}
                {application.education.gpa && ` • GPA: ${application.education.gpa}`}
              </p>
            </div>
          </div>

          {/* Skills */}
          {application.skills && application.skills.length > 0 && (
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: '#1f2937' }}>Skills</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {application.skills.map((skill, index) => (
                  <span
                    key={index}
                    style={{
                      background: '#e0e7ff',
                      color: '#4338ca',
                      padding: '0.5rem 1rem',
                      borderRadius: '9999px',
                      fontSize: '0.875rem',
                      fontWeight: '500'
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Links */}
          {(application.portfolioUrl || application.linkedinUrl || application.githubUrl) && (
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: '#1f2937' }}>Links</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {application.portfolioUrl && (
                  <a href={application.portfolioUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#7c3aed' }}>
                    Portfolio: {application.portfolioUrl}
                  </a>
                )}
                {application.linkedinUrl && (
                  <a href={application.linkedinUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#7c3aed' }}>
                    LinkedIn: {application.linkedinUrl}
                  </a>
                )}
                {application.githubUrl && (
                  <a href={application.githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#7c3aed' }}>
                    GitHub: {application.githubUrl}
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Cover Letter */}
          {application.coverLetter && (
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: '#1f2937' }}>Cover Letter</h3>
              <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: '8px', whiteSpace: 'pre-wrap' }}>
                {application.coverLetter}
              </div>
            </div>
          )}

          {/* HR Notes */}
          {isHR && application.hrNotes && (
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: '#1f2937' }}>HR Notes</h3>
              <div style={{ background: '#fef3c7', padding: '1rem', borderRadius: '8px' }}>
                {application.hrNotes}
              </div>
            </div>
          )}

          {/* Timestamps */}
          <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '1rem', marginTop: '2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Submitted</p>
                <p style={{ fontWeight: '500' }}>
                  {format(new Date(application.submittedAt), 'MMM dd, yyyy h:mm a')}
                </p>
              </div>
              <div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Last Updated</p>
                <p style={{ fontWeight: '500' }}>
                  {format(new Date(application.updatedAt), 'MMM dd, yyyy h:mm a')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetail;