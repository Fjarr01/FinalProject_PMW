import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-cream-50">
        <div className="spinner-border text-coffee-900" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const token = localStorage.getItem('accessToken');
  if (!user && !token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
