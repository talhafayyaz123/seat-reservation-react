import React from "react";
import DashboardTopRight from "./DashboardTopRight";
import SchoolTopRight from "./SchoolTopRight";
import { useLocation, useNavigate } from "react-router-dom";
import Chatbot from "./chatbot/Chatbot";
import TopMenu from "./admin/TopMenu";
import { useDispatch, useSelector } from "react-redux";
import { removeToken } from "../utils/localStorageMethods";
import { toast } from "react-toastify";
import { logOutUser } from "../store/reducer/UserReducer";
const Header = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.UserReducer);
  let path = location.pathname
    .split("/")[1]
    .replace("/", "")
    .replace("-", " ")
    .replace("-", " ");
  if (location.pathname === "/my-school-reservations") {
    path = "Reservations";
  }
  if (location.pathname === "/school-dashboard") {
    path = "Dashboard";
  }
  if (location.pathname === "/admin") {
    path = "Dashboard";
  }
  if (location.pathname === "/admin/dashboard") {
    path = "Dashboard";
  }
  if (location.pathname === "/admin/plans-&-payment") {
    path = "Plans & Payments Management";
  }
  if (location.pathname === "/admin/vendors") {
    path = "My Vendors";
  }
  if (location.pathname === "/admin/vehicles") {
    path = "Vehicles";
  }
  if (location.pathname === "/admin/schools") {
    path = "My Schools";
  }
  if (location.pathname === "/admin/drivers") {
    path = "My Drivers";
  }
  if (location.pathname === "/admin/parents") {
    path = "My Parents";
  }
  if (location.pathname === "/admin/user-management") {
    path = "User Management";
  }
  if (location.pathname === "/admin/bookings") {
    path = "My Bookings";
  }
  if (location.pathname === "/admin/plans-&-payment") {
    path = "Plans & Payment";
  }
  if (location.pathname === "/admin/system-config") {
    path = "System Configuration";
  }
  // if (location.pathname === "/admin/system-health") {
  //   path = "System Health Monitoring";
  // }
  if (location.pathname === "/admin/support") {
    path = "Support and Troubleshooting";
  }
  if (location.pathname === "/admin/user-activity-logs") {
    path = "User Activity Logs";
  }
  if (location.pathname === "/admin/reporting-analytics") {
    path = "Reporting And Analytics";
  }
  if (location.pathname === "/admin/user-communication") {
    path = "User Communication";
  }
  if (location.pathname === "/admin/user-management/add") {
    path = "Add User";
  }
  if (location.pathname === "/vehicle-make") {
    path = "Vehicle Make";
  }
  if (location.pathname === "/vehicle-model") {
    path = "Vehicle Model";
  }
  if (location.pathname === "/vehicle-year") {
    path = "Vehicle Year";
  }
  if (location.pathname === "/vehicle-color") {
    path = "Vehicle Color";
  }
  if (location.pathname === "/vehicle-type") {
    path = "Vehicle Type";
  }
  if (location.pathname === "/country") {
    path = "Country";
  }
  if (location.pathname === "/state") {
    path = "State";
  }

  const handleLogout = async () => {
    toast.dismiss();
    toast.success("Logged out successfully.");
    navigate("/admin/login");
    dispatch(logOutUser());
    removeToken();
  };

  if (
    location.pathname === "/" ||
    location.pathname === "/admin/login" ||
    location.pathname === "/reset-password" ||
    location.pathname === "/register-school"
  ) {
    return "";
  } else {
    if (user && user?.role === "vendor") {
      return (
        <header className="dbHeader d-flex align-items-center justify-content-between">
          <div className="dbHd text-capitalize">{path}</div>
          <DashboardTopRight logOut={handleLogout} />
          {/* <Chatbot /> */}
        </header>
      );
    }

    if (user && user?.role === "school") {
      return (
        <header className="dbHeader d-flex align-items-center justify-content-between">
          <div className="dbHd text-capitalize">{path}</div>
          <SchoolTopRight logOut={handleLogout} />
          {/* <Chatbot /> */}
        </header>
      );
    }

    if (user && user?.role === "super_admin") {
      return (
        <header className="dbHeader d-flex align-items-center justify-content-between">
          <div className="dbHd text-capitalize">{path}</div>
          <TopMenu logOut={handleLogout} />
          {/* <Chatbot /> */}
        </header>
      );
    }
  }
};

export default Header;
