import { useState } from "react";
import { BsChatTextFill } from "react-icons/bs";
import {
  FaBus,
  FaCar,
  FaCashRegister,
  FaCity,
  FaGlobeAsia,
  FaHistory,
  FaIndustry,
  FaList,
  FaRegCalendarAlt,
  FaSchool,
  FaUserCog,
} from "react-icons/fa";
import { GrTroubleshoot } from "react-icons/gr";
import {
  IoIosArrowDown,
  IoIosArrowUp,
  IoIosColorPalette,
  IoMdArrowDropdown,
  IoMdMenu,
} from "react-icons/io";
import { IoDocumentText } from "react-icons/io5";
import { RiDashboardFill, RiInfoCardLine, RiParentFill } from "react-icons/ri";
import { SiSimpleanalytics } from "react-icons/si";
import { TbSettingsFilled } from "react-icons/tb";
import { NavLink, useLocation } from "react-router-dom";
import Logo from "../../assets/images/logo.png";
import { AiFillDollarCircle } from "react-icons/ai";

import "./VendorMenu.scss";

const SideMenu = () => {
  const [isActive, setActive] = useState("false");
  const ToggleClass = () => {
    setActive(!isActive);
  };

  const vehicleInfoPaths = [
    "/vehicle-document",
    "/vehicle-make",
    "/vehicle-type",
    "/vehicle-year",
    "/vehicle-color",
    "/vehicle-model",
    "/country",
    "/state",
    "/manage-bus-fee",
  ];

  const location = useLocation();
  const isVehiclesInfo = vehicleInfoPaths.some((path) =>
    location.pathname.startsWith(path)
  );

  return (
    <>
      <div className="admin mobMenu" onClick={ToggleClass}>
        <IoMdMenu />
      </div>
      <div className={isActive ? "admindashboard" : "admindashboard open"}>
        <div className="top">
          <div className="dbLogo">
            <NavLink to="/admin">
              <img src={Logo} alt="" />
            </NavLink>
          </div>

          <ul className="dashboardMenu">
            <li>
              <NavLink to="/admin/dashboard">
                <RiDashboardFill /> Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/vendors">
                <FaCar />
                My Vendors
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/schools">
                <FaSchool /> My Schools
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/drivers">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="21.644"
                  height="27.069"
                  viewBox="0 0 21.644 27.069"
                >
                  <g
                    id="noun-driver-3917676"
                    transform="translate(-11.014 -4.751)"
                  >
                    <g
                      id="Group_2965"
                      data-name="Group 2965"
                      transform="translate(11.014 4.751)"
                    >
                      <path
                        id="Path_1610"
                        data-name="Path 1610"
                        d="M43.7,48.718a.319.319,0,0,1,.026.272.325.325,0,0,1-.242.2l-1.428.27.775,1.516a.325.325,0,0,1-.15.441A28.35,28.35,0,0,0,38.486,53.9v2.8a21.308,21.308,0,0,0,9.745-3.386C47.757,50.99,46.014,49.8,43.7,48.718Z"
                        transform="translate(-26.587 -29.675)"
                        fill="#727782"
                      />
                      <path
                        id="Path_1611"
                        data-name="Path 1611"
                        d="M31.053,50.128a38.09,38.09,0,0,0,1.675,3.592l.225.429c.1.2.181.346.242.465a46.415,46.415,0,0,0,2.137-4.476A3.649,3.649,0,0,1,31.053,50.128Z"
                        transform="translate(-22.374 -30.474)"
                        fill="#727782"
                      />
                      <path
                        id="Path_1612"
                        data-name="Path 1612"
                        d="M35.723,62.012a.325.325,0,0,1-.117.022h-.343a.324.324,0,0,1-.117-.022.328.328,0,0,1-.1-.062l-.039-.034v2.307l.11,0q.32,0,.622,0l.125,0v-2.3l-.04.035A.327.327,0,0,1,35.723,62.012Z"
                        transform="translate(-24.615 -37.156)"
                        fill="#727782"
                      />
                      <path
                        id="Path_1613"
                        data-name="Path 1613"
                        d="M16.4,51.231a.325.325,0,0,1,.018-.252l.772-1.517-1.425-.27a.324.324,0,0,1-.242-.2.32.32,0,0,1,.026-.272c-2.323,1.079-4.068,2.274-4.536,4.6l.027.018c.132.085.263.17.395.252s.234.144.351.211a19.568,19.568,0,0,0,8.969,2.917V53.9a28.4,28.4,0,0,0-4.187-2.481A.326.326,0,0,1,16.4,51.231Z"
                        transform="translate(-11.014 -29.675)"
                        fill="#727782"
                      />
                      <path
                        id="Path_1614"
                        data-name="Path 1614"
                        d="M32.7,24.565V24.5a1.276,1.276,0,0,0,0-2.538V21.48l.069-.029a.318.318,0,0,0,.191-.295V19.965a.324.324,0,0,0-.325-.325H21.084a.324.324,0,0,0-.325.325v1.191a.318.318,0,0,0,.191.295l.074.031v.48a1.276,1.276,0,0,0,0,2.538v.221A5.935,5.935,0,0,0,22.854,29c.108.1.221.2.335.29v.945A18.349,18.349,0,0,0,21.9,31.607l-.007.008s-.006.011-.01.015l-.006,0c-.169.2-.32.385-.441.536l1.326.252a.326.326,0,0,1,.229.467L22.171,34.5a29.33,29.33,0,0,1,3.561,2.081,33.164,33.164,0,0,1-1.894-4.247V29.754a5.742,5.742,0,0,0,3.306.844A5.56,5.56,0,0,0,30,29.639v2.345a31.666,31.666,0,0,1-2.009,4.589A29.31,29.31,0,0,1,31.548,34.5l-.821-1.608a.325.325,0,0,1,.229-.467l1.33-.252c-.127-.159-.285-.352-.464-.564-.422-.489-.813-.905-1.173-1.253V29.143s0,0,0,0A6.152,6.152,0,0,0,32.7,24.565Zm-5.586,5.384A5.108,5.108,0,0,1,23.3,28.532a5.212,5.212,0,0,1-1.629-3.811V21.758a13.657,13.657,0,0,0,10.378,0v2.81A5.344,5.344,0,0,1,27.114,29.949Z"
                        transform="translate(-16.037 -13.191)"
                        fill="#727782"
                      />
                      <path
                        id="Path_1615"
                        data-name="Path 1615"
                        d="M30,29.522a.324.324,0,0,0,.121-.443,1.073,1.073,0,0,0-1.864,0,.325.325,0,0,0,.564.321.438.438,0,0,1,.736,0A.325.325,0,0,0,30,29.522Z"
                        transform="translate(-20.762 -18.235)"
                        fill="#727782"
                      />
                      <path
                        id="Path_1616"
                        data-name="Path 1616"
                        d="M39.333,29.08a.325.325,0,1,0,.564.321.437.437,0,0,1,.736,0,.325.325,0,0,0,.564-.321A1.072,1.072,0,0,0,39.333,29.08Z"
                        transform="translate(-27.044 -18.235)"
                        fill="#727782"
                      />
                      <path
                        id="Path_1617"
                        data-name="Path 1617"
                        d="M35.68,35.18a.325.325,0,1,0-.459-.459.256.256,0,0,1-.354,0,.325.325,0,1,0-.46.459A.9.9,0,0,0,35.68,35.18Z"
                        transform="translate(-24.221 -21.686)"
                        fill="#727782"
                      />
                      <path
                        id="Path_1618"
                        data-name="Path 1618"
                        d="M35.256,37.332a.325.325,0,0,0-.429.163,1.412,1.412,0,0,1-2.353,0,.325.325,0,0,0-.592.266,2.049,2.049,0,0,0,3.537,0A.325.325,0,0,0,35.256,37.332Z"
                        transform="translate(-22.827 -23.204)"
                        fill="#727782"
                      />
                      <path
                        id="Path_1619"
                        data-name="Path 1619"
                        d="M19.045,11.169a.972.972,0,0,1,.905-.619H31.5a.972.972,0,0,1,.905.619,2.083,2.083,0,0,0,1.169-1.681c0-1.828-3.591-4.738-7.848-4.738s-7.852,2.911-7.852,4.738A2.072,2.072,0,0,0,19.045,11.169Zm3.946-4.5H23.9v.91h.909v-.91h.914v.91h.91v-.91h.914v.91h.91v.914h-.91V7.579h-.914v.914h-.91V7.579h-.914v.914H23.9V7.579h-.914Z"
                        transform="translate(-14.904 -4.751)"
                        fill="#727782"
                      />
                    </g>
                  </g>
                </svg>{" "}
                My Drivers
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/parents">
                <RiParentFill /> Parents
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/user-management">
                <FaUserCog /> User Management
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/vehicles">
                <FaBus /> Vehicles
              </NavLink>
            </li>
            {/* <li>
              <NavLink to="/admin/vehicle-info"></NavLink>
            </li> */}

            <li>
              <NavLink to="/admin/bookings">
                <FaList /> My Bookings
              </NavLink>
              <NavLink to="/admin/plans-&-payment">
                <FaCashRegister /> Plans & Payments
              </NavLink>
            </li>
            {/* <li>
              <NavLink to="/admin/system-config">
                <TbSettingsFilled /> System Configuration
              </NavLink>
            </li> */}
            {/* <li>
              <NavLink to="/admin/system-health">
                <FaChartLine /> System Health Monitoring
              </NavLink>
            </li> */}

            <li>
              <NavLink to="/admin/user-activity-logs">
                <FaHistory /> User Activity Logs
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/reporting-analytics">
                <SiSimpleanalytics /> Reporting and Analytics
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/user-communication">
                <BsChatTextFill /> User Communication
              </NavLink>
            </li>
            <li>
              <a
                data-bs-toggle="collapse"
                href="#collapseExample"
                role="button"
                aria-expanded={isVehiclesInfo ? "true" : "false"}
                aria-controls="collapseExample"
                className={isVehiclesInfo ? "active" : ""}
              >
                <TbSettingsFilled />{" "}
                <span className="me-auto">System Configuration</span>{" "}
                <IoMdArrowDropdown />
              </a>
              <div
                className={`collapse ${isVehiclesInfo ? "show" : ""}`}
                id="collapseExample"
              >
                <div className="border-0 border-bottom border-top mt-1">
                  <ul className="p-0">
                    <li>
                      <NavLink to="/manage-bus-fee">
                        <AiFillDollarCircle />
                        Manage Bus Fee
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/vehicle-document">
                        <IoDocumentText /> Vehicle Document
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/vehicle-make">
                        <FaIndustry /> Vehicle Make
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/vehicle-model">
                        <FaBus /> Vehicle Model
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/vehicle-year">
                        <FaRegCalendarAlt /> Vehicle Year
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/vehicle-color">
                        <IoIosColorPalette /> Vehicle Color
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/vehicle-type">
                        <FaBus /> Vehicle Type
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/country">
                        <FaGlobeAsia /> Country
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/state">
                        <FaCity /> State
                      </NavLink>
                    </li>
                  </ul>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default SideMenu;
