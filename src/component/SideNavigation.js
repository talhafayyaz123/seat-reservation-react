import React from "react";
import DashboardTopRight from "./DashboardTopRight";
import SchoolTopRight from "./SchoolTopRight";
import { useLocation } from "react-router-dom";
import VendorMenu from "./VendorMenu";
import SchoolMenu from "./SchoolMenu";
import SideMenu from "./admin/SideMenu";
import { useSelector } from "react-redux";

const Header = () => {
  const location = useLocation();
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
        <VendorMenu />

        // <header className="dbHeader d-flex align-items-center justify-content-between">
        //     <div className="dbHd text-capitalize">{path}</div>
        //     <DashboardTopRight />
        // </header>
      );
    }

    if (user && user?.role === "school") {
      return (
        <SchoolMenu />
        // <header className="dbHeader d-flex align-items-center justify-content-between">
        //     <div className="dbHd text-capitalize">{path}</div>
        //     <SchoolTopRight />
        // </header>
      );
    }

    if (user && user?.role === "super_admin") {
      return <SideMenu />;
    }
  }
};

export default Header;
