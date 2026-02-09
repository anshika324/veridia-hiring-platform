import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { applicationAPI } from '../services/api';
import { toast } from 'react-toastify';

const ApplicationForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    },
    education: {
      degree: '',
      institution: '',
      graduationYear: '',
      gpa: ''
    },
    experience: [],
    skills: '',
    portfolioUrl: '',
    linkedinUrl: '',
    githubUrl: '',
    coverLetter: '',
    position: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData({
        ...formData,
        [parent]: {
          ...formData[parent],
          [child]: value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submitData = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()).filter(s => s)
      };

      await applicationAPI.submit(submitData);
      toast.success('Application submitted successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', color: '#7c3aed', marginBottom: '2rem' }}>
          Job Application Form
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Personal Information */}
          <h3 style={{ marginBottom: '1rem', color: '#1f2937' }}>Personal Information</h3>
          
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              name="fullName"
              className="form-input"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input
                type="email"
                name="email"
                className="form-input"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone *</label>
              <input
                type="tel"
                name="phone"
                className="form-input"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Date of Birth *</label>
            <input
              type="date"
              name="dateOfBirth"
              className="form-input"
              value={formData.dateOfBirth}
              onChange={handleChange}
              required
            />
          </div>

          {/* Address */}
          <h3 style={{ marginTop: '2rem', marginBottom: '1rem', color: '#1f2937' }}>Address</h3>
          
          <div className="form-group">
            <label className="form-label">Street</label>
            <input
              type="text"
              name="address.street"
              className="form-input"
              value={formData.address.street}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">City</label>
              <input
                type="text"
                name="address.city"
                className="form-input"
                value={formData.address.city}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">State</label>
              <input
                type="text"
                name="address.state"
                className="form-input"
                value={formData.address.state}
                onChange={handleChange}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">ZIP Code</label>
              <input
                type="text"
                name="address.zipCode"
                className="form-input"
                value={formData.address.zipCode}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Country</label>
              <input
                type="text"
                name="address.country"
                className="form-input"
                value={formData.address.country}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Education */}
          <h3 style={{ marginTop: '2rem', marginBottom: '1rem', color: '#1f2937' }}>Education</h3>
          
          <div className="form-group">
            <label className="form-label">Degree *</label>
            <input
              type="text"
              name="education.degree"
              className="form-input"
              value={formData.education.degree}
              onChange={handleChange}
              required
              placeholder="e.g., Bachelor of Science in Computer Science"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Institution *</label>
            <input
              type="text"
              name="education.institution"
              className="form-input"
              value={formData.education.institution}
              onChange={handleChange}
              required
              placeholder="e.g., Stanford University"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Graduation Year *</label>
              <input
                type="number"
                name="education.graduationYear"
                className="form-input"
                value={formData.education.graduationYear}
                onChange={handleChange}
                required
                min="1950"
                max="2030"
              />
            </div>

            <div className="form-group">
              <label className="form-label">GPA</label>
              <input
                type="text"
                name="education.gpa"
                className="form-input"
                value={formData.education.gpa}
                onChange={handleChange}
                placeholder="e.g., 3.8/4.0"
              />
            </div>
          </div>

          {/* Skills & Links */}
          <h3 style={{ marginTop: '2rem', marginBottom: '1rem', color: '#1f2937' }}>Skills & Portfolio</h3>
          
          <div className="form-group">
            <label className="form-label">Skills (comma-separated)</label>
            <input
              type="text"
              name="skills"
              className="form-input"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g., JavaScript, React, Node.js, MongoDB"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Portfolio URL</label>
            <input
              type="url"
              name="portfolioUrl"
              className="form-input"
              value={formData.portfolioUrl}
              onChange={handleChange}
              placeholder="https://yourportfolio.com"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">LinkedIn URL</label>
              <input
                type="url"
                name="linkedinUrl"
                className="form-input"
                value={formData.linkedinUrl}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </div>

            <div className="form-group">
              <label className="form-label">GitHub URL</label>
              <input
                type="url"
                name="githubUrl"
                className="form-input"
                value={formData.githubUrl}
                onChange={handleChange}
                placeholder="https://github.com/yourusername"
              />
            </div>
          </div>

          {/* Position & Cover Letter */}
          <h3 style={{ marginTop: '2rem', marginBottom: '1rem', color: '#1f2937' }}>Application Details</h3>
          
          <div className="form-group">
            <label className="form-label">Position Applying For *</label>
            <select
              name="position"
              className="form-select"
              value={formData.position}
              onChange={handleChange}
              required
            >
              <option value="">Select a position</option>
              <option value="Web Developer">Web Developer</option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Backend Developer">Backend Developer</option>
              <option value="Full Stack Developer">Full Stack Developer</option>
              <option value="UI/UX Designer">UI/UX Designer</option>
              <option value="Software Engineer">Software Engineer</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Cover Letter</label>
            <textarea
              name="coverLetter"
              className="form-textarea"
              value={formData.coverLetter}
              onChange={handleChange}
              rows="6"
              placeholder="Tell us why you're a great fit for this position..."
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ flex: 1 }}
            >
              {loading ? 'Submitting...' : 'Submit Application'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/dashboard')}
              style={{ flex: 1 }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplicationForm;