import React, { useState, useEffect, useRef } from "react";
import "./DashboardTopRight.scss";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import Button from "react-bootstrap/Button";
import { IoMdNotificationsOutline } from "react-icons/io";
import { toast } from "react-toastify";
import { IoIosArrowDown } from "react-icons/io";
import Logo from "../assets/images/logo-icon.png";
import Dropdown from "react-bootstrap/Dropdown";
import { FaRegEdit } from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";
import { CiLogout } from "react-icons/ci";
import Modal from "react-bootstrap/Modal";
import AddVendor from "../component/AddVendor";
import { IoCloseSharp } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import {
  userProfileDetails,
  getSchoolNotificationData,
} from "../redux/action/schoolAction";
import { logout } from "../redux/action/loginAction";
import { notificationUpdate } from "../utils/notificationUpdate";
import ReactPaginate from "react-paginate";
import userImage from "../assets/images/user.jpg";
import { server } from "../App";
import { connectSocketWithUserId, socket } from "../utils/socket.js";
import {
  useGetAllAdminNotificationsQuery,
  useMarkNotificationsAsSeenMutation,
} from "../store/api/admin/notificationsSlice";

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

  const [show, setShow] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const limit = 10;
  const [perPage, SetcurrentPage] = useState(5);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const detailData = useSelector((state) => state.school);

  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();
  const toggleVisibility = async () => {
      setIsVisible(!isVisible);
      if (!isVisible) {
        await handleMarkNotificationsAsSeen();
      }
    };
  const [totalNotification, setTotalNotifications] = useState(0);
  const [notificationItems, setNotificationItems] = useState([]);
  const [markNotificationsAsSeen] = useMarkNotificationsAsSeenMutation();
    const { data, isSuccess, refetch, isFetching } =
      useGetAllAdminNotificationsQuery({
        page,
        limit,
        search: "",
        type: "vehicle_driver_assigned",
      });

   useEffect(() => {
        if (user && (user.id || user._id)) {
          connectSocketWithUserId(user.id || user._id);
          const onConnect = () => {
            console.log("Socket ID:", socket.id, "Connected:", socket.connected);

            // Listen for the event
              const driverAssignHandler = (data) => {
                console.log("vehicle notification:", data);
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
                }, 40000);
              };
              socket.on("vehicle-driver_assign_notification", driverAssignHandler);
              // Cleanup for notification and debug handlers
              return () => {
                socket.off("vehicle-driver_assign_notification", driverAssignHandler);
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
      }, [socket, user]); 

  const handleOutsideClick = () => {
    setIsVisible(false);
  };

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

  // get notification data
  // useEffect(() => {
  //   const obj = {
  //     page: 1,
  //   };
  //   const getSchoolNotificationDatas = async () => {
  //     try {
  //       await dispatch(getSchoolNotificationData(obj));
  //     } catch (error) {
  //       console.error("Error fetching user profile details:", error);
  //     }
  //   };

  //   getSchoolNotificationDatas();
  // }, [dispatch, getSchoolNotificationData]);

  const handleUpdateNotification = () => {
    // notificationUpdate();
  };

  // const handlePageChange = async ({ selected }) => {
  //   let selectedPage = selected + 1;
  //   SetcurrentPage(5 * Number(selectedPage));
  //   const obj = {
  //     page: selectedPage,
  //   };
  //   await dispatch(getSchoolNotificationData(obj));
  // };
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
  const profileimage = !!user.profile_image
    ? `${server}${user?.profile_image}`
    : userImage;

  const firstname = !!user?.full_name ? user?.full_name : "No Name";

  return (
    <>
      <div className="d-flex align-items-center justify-content-between dbheaderRight">
        <div className="dbLogoMob">
          <NavLink to="/school-dashboard">
            <img src={Logo} alt="" />
          </NavLink>
        </div>

        <div className="d-flex align-items-center">
          {location.pathname === "/my-school-reservations" ? (
            <NavLink
              to="/vendors"
              className="addVehicle me-3 d-flex align-items-center"
            >
              Reserve now
            </NavLink>
          ) : (
            ""
          )}

          {location.pathname === "/registered-vehicles" ? (
            <NavLink
              to="/registered-vehicles/add-vehicles"
              className="addVehicle me-3 d-flex align-items-center"
            >
              + Add Vehicle
            </NavLink>
          ) : (
            ""
          )}

          {/* {location.pathname === "/vendors" ? (
            <NavLink
              // to=""
              onClick={handleShow}
              className="addVehicle me-3 d-flex align-items-center"
            >
              + Add Vendor
            </NavLink>
          ) : (
            ""
          )} */}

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

          {/* {location.pathname === "/students" ? (
            <NavLink
              to="/students/add-student"
              className="addVehicle me-3 d-flex align-items-center"
            >
              + Add Student
            </NavLink>
          ) : (
            ""
          )} */}

          {/* {location.pathname === "/students" ? (
            <NavLink
              to="#"
              className="addVehicle me-3 d-flex align-items-center"
            >
              Bulk Enrollment
            </NavLink>
          ) : (
            ""
          )} */}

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
                                    compliance.type === "vehicle_driver_assigned";
                                  const isUnread = compliance.is_seen === 0;
                                  let message = "";
                                  if (isCompliance) {
                                    message = `The driver ${compliance.driver_name} has been assigned to the vehicle with License No: ${compliance.vehicle_license_number}.`;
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
              <NavLink
                to="/school-profile"
                className="d-flex align-items-center"
              >
                <FaRegEdit className="me-2 icon" /> My Profile
              </NavLink>
              <NavLink
                to="/school-settings"
                className="d-flex align-items-center"
              >
                <IoMdSettings className="me-2 icon" /> Settings
              </NavLink>
              <NavLink className="d-flex align-items-center" onClick={logOut}>
                <CiLogout className="me-2 icon" /> Logout
              </NavLink>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>
      <Modal show={show}>
        <Button className="closePopup" onClick={handleClose}>
          <IoCloseSharp />
        </Button>
        <AddVendor onClose={handleClose} />
      </Modal>
    </>
  );
};
export default DashboardTopRight;
