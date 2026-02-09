import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isHR } = useAuth();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate(isHR ? '/hr-dashboard' : '/dashboard');
    } else {
      navigate('/register');
    }
  };

  return (
    <div style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)', minHeight: 'calc(100vh - 60px)' }}>
      <div className="container" style={{ paddingTop: '5rem', paddingBottom: '5rem', textAlign: 'center', color: 'white' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
          Welcome to Veridia Hiring Platform
        </h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '3rem', opacity: 0.9 }}>
          Streamline your hiring process with our professional platform
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '4rem' }}>
          <button
            className="btn btn-secondary"
            style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}
            onClick={handleGetStarted}
          >
            Get Started
          </button>
          {!isAuthenticated && (
            <button
              className="btn"
              style={{ 
                fontSize: '1.125rem', 
                padding: '1rem 2rem',
                background: 'transparent',
                border: '2px solid white',
                color: 'white'
              }}
              onClick={() => navigate('/login')}
            >
              Sign In
            </button>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '5rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '12px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
            <h3 style={{ marginBottom: '0.5rem' }}>Easy Application</h3>
            <p style={{ opacity: 0.8 }}>Submit your application with our user-friendly form</p>
          </div>
          
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '12px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
            <h3 style={{ marginBottom: '0.5rem' }}>Track Progress</h3>
            <p style={{ opacity: 0.8 }}>Monitor your application status in real-time</p>
          </div>
          
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '12px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✉️</div>
            <h3 style={{ marginBottom: '0.5rem' }}>Email Notifications</h3>
            <p style={{ opacity: 0.8 }}>Get updates on your application via email</p>
          </div>
          
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '12px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👔</div>
            <h3 style={{ marginBottom: '0.5rem' }}>HR Dashboard</h3>
            <p style={{ opacity: 0.8 }}>Comprehensive tools for managing applications</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;