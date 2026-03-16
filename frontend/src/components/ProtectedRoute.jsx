import { Navigate } from 'react-router-dom';
import { getRole } from '../api';

export default function ProtectedRoute({ children, allowedRoles }) {
  const role = getRole();
  if (!role) {
    return <Navigate to="/login" replace />;
  }
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }
  return children;
}
