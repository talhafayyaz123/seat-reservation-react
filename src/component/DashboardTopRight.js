import { useEffect, useRef, useState } from "react";
import Dropdown from "react-bootstrap/Dropdown";
import { CiLogout } from "react-icons/ci";
import { FaRegEdit } from "react-icons/fa";
import {
  IoIosArrowDown,
  IoMdNotificationsOutline,
  IoMdSettings,
} from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Logo from "../assets/images/logo-icon.png";
import userImage from "../assets/images/user.jpg";
import { notificationUpdate } from "../utils/notificationUpdate";
import "./DashboardTopRight.scss";

import { useLogoutMutation } from "../store/api/authSlice";
import { logOutUser } from "../store/reducer/UserReducer";
import { removeToken } from "../utils/localStorageMethods";
import { server } from "../App";
import {
  useGetAllAdminNotificationsQuery,
  useMarkNotificationsAsSeenMutation,
} from "../store/api/admin/notificationsSlice";
import { connectSocketWithUserId, socket } from "../utils/socket.js";

const OutsideClickHandler = ({ children, onOutsideClick }) => {
  const wrapperRef = useRef(null);
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        onOutsideClick();
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [onOutsideClick]);
  return <div ref={wrapperRef}>{children}</div>;
};

const DashboardTopRight = ({ logOut }) => {
  const { user } = useSelector((state) => state.UserReducer);

  const [isVisible, setIsVisible] = useState(false);
  const [perPage, SetcurrentPage] = useState(5);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const limit = 10;
  const [totalNotification, setTotalNotifications] = useState(0);
  const [markNotificationsAsSeen] = useMarkNotificationsAsSeenMutation();
  const [notificationItems, setNotificationItems] = useState([]);
  const toggleVisibility = async () => {
    setIsVisible(!isVisible);
    if (!isVisible) {
      await handleMarkNotificationsAsSeen();
    }
  };
  const handleOutsideClick = () => {
    setIsVisible(false);
  };

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { data, isSuccess, refetch, isFetching } =
    useGetAllAdminNotificationsQuery({
      page,
      limit,
      search: "",
      type: "compliance_update",
    });

  useEffect(() => {
    if (isSuccess && data?.data?.notifications) {
      if (page === 1) {
        setNotificationItems(data.data.notifications);
      } else {
        setNotificationItems((prev) => [...prev, ...data.data.notifications]);
      }
      setTotalNotifications(data.data.pagination.total);
      setHasMore(data.data.notifications.length === limit);
    } else if (isSuccess) {
      setHasMore(false);
    }
  }, [isSuccess, data, page]);

  useEffect(() => {
    if (user && (user.id || user._id)) {
      connectSocketWithUserId(user.id || user._id);

      const onConnect = () => {
        console.log("Socket ID:", socket.id, "Connected:", socket.connected);

        // Listen for the event
        const complianceHandler = (data) => {
          console.log("Received regulatory compliance notification:", data);
          // Immediately refetch once
          refetch();

          // Set up interval to refetch every 10 seconds
          const interval = setInterval(() => {
            console.log(" Auto-refetching...");
            refetch();
          }, 10000);

          // Stop after 1 minute (6 times)
          setTimeout(() => {
            clearInterval(interval);
            console.log("Stopped auto-refetching.");
          }, 60000);
        };
        socket.on("update-compliance-notification", complianceHandler);
        // Cleanup for notification and debug handlers
        return () => {
          socket.off("update-compliance-notification", complianceHandler);
        };
      };

      socket.on("connect", onConnect);

      // If already connected (hot reload), call handler immediately
      if (socket.connected) {
        onConnect();
      }

      // Cleanup: remove connect listener and any others
      return () => {
        socket.off("connect", onConnect);
      };
    }
  }, [socket, user, refetch]);

  const handleLoadMore = async () => {
    setPage((prev) => prev + 1);
    await handleMarkNotificationsAsSeen();
  };
  const handleMarkNotificationsAsSeen = async () => {
    const unseenIds = notificationItems
      .filter((n) => !n.is_seen)
      .map((n) => n.id);

    if (unseenIds.length > 0) {
      try {
        await markNotificationsAsSeen(unseenIds).unwrap();
        refetch();
      } catch (err) {
        console.error("Failed to mark notifications as seen:", err);
      }
    }
  };

  // get notification data
  // useEffect(() => {
  //   const obj = {
  //     page: 1,
  //   };
  //   const getVendorNotificationDatas = async () => {
  //     try {
  //       await dispatch(getVendorNotificationData(obj));
  //       setNotificationItems(...notificationItems, vendorNotificationData.data);
  //     } catch (error) {
  //       console.error("Error fetching user profile details:", error);
  //     }
  //   };

  //   getVendorNotificationDatas();
  // }, [dispatch, getVendorNotificationData]);

  // useEffect(() => {
  //   const getProfileData = async () => {
  //     try {
  //       await dispatch(vendorProfileDetails());
  //     } catch (error) {
  //       console.error("Error fetching user profile details:", error);
  //     }
  //   };

  //   getProfileData();
  // }, [dispatch, vendorProfileDetails]);

  useEffect(() => {
    if (user && (user.id || user._id)) {
      connectSocketWithUserId(user.id || user._id);

      const onConnect = () => {
        console.log("Socket ID:", socket.id, "Connected:", socket.connected);

        // Listen for the event
        const complianceHandler = (data) => {
          console.log("Received regulatory compliance notification:", data);
          // Immediately refetch once
          refetch();

          // Set up interval to refetch every 10 seconds
          const interval = setInterval(() => {
            console.log(" Auto-refetching...");
            refetch();
          }, 10000);

          // Stop after 1 minute (6 times)
          setTimeout(() => {
            clearInterval(interval);
            console.log("Stopped auto-refetching.");
          }, 60000);
        };
        socket.on("update-compliance-notification", complianceHandler);
        // Cleanup for notification and debug handlers
        return () => {
          socket.off("update-compliance-notification", complianceHandler);
        };
      };

      socket.on("connect", onConnect);

      // If already connected (hot reload), call handler immediately
      if (socket.connected) {
        onConnect();
      }

      // Cleanup: remove connect listener and any others
      return () => {
        socket.off("connect", onConnect);
      };
    }
  }, [socket, user, refetch]);

  const handleUpdateNotification = () => {
    //notificationUpdate();
  };

  // const handlePageChange = async ({ selected }) => {
  //   let selectedPage = selected + 1;
  //   SetcurrentPage(5 * Number(selectedPage));
  //   const obj = {
  //     page: selectedPage,
  //   };
  //   await dispatch(getVendorNotificationData(obj));
  // };

  const profileimage = !!user.profile_image
    ? `${server}${user?.profile_image}`
    : userImage;

  const firstname = !!user?.full_name ? user?.full_name : "No Name";

  return (
    <>
      <div className="d-flex align-items-center justify-content-between dbheaderRight">
        <div className="dbLogoMob">
          <NavLink to="/dashboard">
            <img src={Logo} alt="" />
          </NavLink>
        </div>
        <div className="d-flex align-items-center">
          {location.pathname === "/vehicles" ||
          location.pathname === "/dashboard" ? (
            <NavLink
              to="/vehicles/add-vehicles"
              className="addVehicle me-3 d-flex align-items-center"
            >
              Add Vehicle
            </NavLink>
          ) : (
            ""
          )}

          {location.pathname === "/route-and-schedule" ? (
            <NavLink
              to="/route-and-schedule/add"
              className="addVehicle me-3 d-flex align-items-center"
            >
              Add Route & Schedule
            </NavLink>
          ) : (
            ""
          )}

          {location.pathname === "/seat-availability" ? (
            <NavLink
              to="/seat-availability/add"
              className="addVehicle me-3 d-flex align-items-center"
            >
              Add Seat Availability
            </NavLink>
          ) : (
            ""
          )}

          {location.pathname === "/maintenance-and-inspection" ? (
            <NavLink
              to="/maintenance-and-inspection/add"
              className="addVehicle me-3 d-flex align-items-center"
            >
              Add Maintenance & Inspection
            </NavLink>
          ) : (
            ""
          )}

          {location.pathname === "/parents" ? (
            <NavLink
              to="/parents/add-parent"
              className="addVehicle me-3 d-flex align-items-center"
            >
              + Add Parent
            </NavLink>
          ) : (
            ""
          )}

          {location.pathname === "/regulatory-compliance" ? (
            <NavLink
              to="/regulatory-compliance/add"
              className="addVehicle me-3 d-flex align-items-center"
            >
              Add Regulatory Compliance
            </NavLink>
          ) : (
            ""
          )}

          {location.pathname === "/drivers" ? (
            <NavLink
              to="/drivers/add-driver"
              className="addVehicle me-3 d-flex align-items-center"
            >
              Add Driver
            </NavLink>
          ) : (
            ""
          )}

          <div className="notificationBox" onClick={handleUpdateNotification}>
            <OutsideClickHandler onOutsideClick={handleOutsideClick}>
              <NavLink
                onClick={toggleVisibility}
                className="notification me-3 d-flex align-items-center justify-content-center rounded-circle"
              >
                <IoMdNotificationsOutline />
                {totalNotification > 0 && (
                  <span className="badge rounded-circle d-flex align-items-center justify-content-center">
                    {totalNotification}
                  </span>
                )}
              </NavLink>

              {isVisible && (
                <div className="notificationPoup">
                  <div className="p-2 border-bottom">
                    <span className="fw-bold text-danger">Notifications:</span>
                  </div>
                  <ul className="p-0 m-0">
                    {notificationItems.length > 0 ? (
                      notificationItems.map((compliance, index) => {
                        const isCompliance =
                          compliance.type === "compliance_update";
                        const isUnread = compliance.is_seen === 0;
                        let message = "";
                        if (isCompliance) {
                          message = `The admin has updated the Regulatory Compliance status for ${compliance.vendor_name}'s vehicle (License No: ${compliance.vehicle_license_number}). New Status: ${compliance.status}.`;
                        }

                        return (
                          <li
                            className={
                              isUnread
                                ? "unread-notification"
                                : "read-notification"
                            }
                          >
                            <a>{message}</a>
                          </li>
                        );
                      })
                    ) : (
                      <div className="p-4 d-flex justify-content-center align-item-center">
                        No notification found
                      </div>
                    )}
                  </ul>

                  {hasMore && (
                    <div className="d-flex justify-content-center p-2">
                      <button
                        className="btn btn-primary"
                        onClick={handleLoadMore}
                        disabled={isFetching}
                      >
                        {isFetching ? "Loading..." : "Load More"}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </OutsideClickHandler>
          </div>

          <Dropdown className="acLinkBox position-relative">
            <Dropdown.Toggle className="acLink">
              <img src={profileimage} alt="" className="rounded-circle me-2" />{" "}
              <span>
                {`${firstname}`}
                <IoIosArrowDown className="ms-1" />
              </span>
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <NavLink to="/profile" className="d-flex align-items-center">
                <FaRegEdit className="me-2 icon" /> My Profile
              </NavLink>
              <NavLink to="/settings" className="d-flex align-items-center">
                <IoMdSettings className="me-2 icon" /> Settings
              </NavLink>
              <NavLink className="d-flex align-items-center" onClick={logOut}>
                <CiLogout className="me-2 icon" /> Logout
              </NavLink>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>
    </>
  );
};
export default DashboardTopRight;
