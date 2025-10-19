import React from "react";
import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";
import { getToken } from "./utils/localStorageMethods";
const ProtectedRouteSchool = ({ children, userType }) => {
  let location = useLocation();
  const token = getToken();
  const { user } = useSelector((state) => state.UserReducer);

  if (token && user) {
    if (userType === user && user?.role) {
      return children;
    }

    if (user && user?.role === "vendor") {
      return <Navigate to="/dashboard" state={{ from: location }} replace />;
    } else if (user && user?.role === "super_admin") {
      return (
        <Navigate to="/admin/dashboard" state={{ from: location }} replace />
      );
    } else {
      return (
        <Navigate to="/school-dashboard" state={{ from: location }} replace />
      );
    }
  }
  return <Navigate to="/" state={{ from: location }} replace />;
};

export default ProtectedRouteSchool;
