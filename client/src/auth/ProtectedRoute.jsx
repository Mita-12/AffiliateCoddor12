import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = !!localStorage.getItem("token"); // or "user"

  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
