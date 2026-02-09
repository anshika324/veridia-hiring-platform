import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children, requireHR = false }) => {
  const { isAuthenticated, isHR, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (requireHR && !isHR) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default PrivateRoute;