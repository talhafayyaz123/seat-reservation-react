import { Navigate, useLocation } from "react-router-dom";
import { ROLE_ROUTE_MAP } from "./utils/constant";
import { getToken } from "./utils/localStorageMethods";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children, userType }) => {
  const location = useLocation();
  const token = getToken();
  const { user } = useSelector((state) => state.UserReducer);

  if (!token || !user) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // If user role matches the required type, allow access
  if (userType.includes(user?.role)) {
    return children;
  }

  // Redirect to correct dashboard based on role
  const fallbackRoute = ROLE_ROUTE_MAP[user?.role] || "/"; // default to home if role is unknown
  return <Navigate to={fallbackRoute} state={{ from: location }} replace />;
};

export default ProtectedRoute;

// const ProtectedRoute = ({ children, userType }) => {
//   const location = useLocation();
//   const token = getToken();
//   const { user } = useSelector((state) => state.UserReducer);

//   if (!token || !user) {
//     return <Navigate to="/" state={{ from: location }} replace />;
//   }

//   if (user?.role === userType) {
//     return children;
//   }

//   switch (user?.role) {
//     case "school":
//       return <Navigate to="/school-dashboard" state={{ from: location }} replace />;
//     case "super_admin":
//       return <Navigate to="/admin/dashboard" state={{ from: location }} replace />;
//     default:
//       return <Navigate to="/dashboard" state={{ from: location }} replace />;
//   }
// };
