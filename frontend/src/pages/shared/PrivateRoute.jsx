
import PropTypes from "prop-types";
import { Navigate } from "react-router-dom";

function PrivateRoute({ children, requiredRole }) {
  // Check if user is authenticated (you can implement your own logic here)
  const isAuthenticated = localStorage.getItem("token");
  const userRole = localStorage.getItem("userRole");

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}

PrivateRoute.propTypes = {
  children: PropTypes.node.isRequired,
  requiredRole: PropTypes.string.isRequired
};

export default PrivateRoute; 