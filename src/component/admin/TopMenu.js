import { useEffect, useRef, useState } from "react";
import "./VendorMenu.scss";

import Dropdown from "react-bootstrap/Dropdown";
import { CiLogout } from "react-icons/ci";
import { FaPlusCircle, FaRegEdit } from "react-icons/fa";
import { IoIosArrowDown, IoMdSettings } from "react-icons/io";
//import ReactPaginate from "react-paginate";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
//import { toast } from "react-toastify";
import Logo from "../../assets/images/logo-icon.png";
import userImage from "../../assets/images/user.jpg";
import {
  IoMdNotificationsOutline,
} from "react-icons/io";
import { server } from "../../App";
//import { useLogoutMutation } from "../../store/api/authSlice";
//import { logOutUser } from "../../store/reducer/UserReducer";
//import { removeToken } from "../../utils/localStorageMethods";
import { connectSocketWithUserId, socket } from "../../utils/socket.js";
import { useGetAllAdminNotificationsQuery,useMarkNotificationsAsSeenMutation } from "../../store/api/admin/notificationsSlice";


const OutsideClickHandler = ({ children, onOutsideClick }) => {
  const wrapperRef = useRef(null);
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
       // onOutsideClick();
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [onOutsideClick]);
  return <div ref={wrapperRef}>{children}</div>;
};


const TopMenu = ({ logOut }) => {
  const { user } = useSelector((state) => state.UserReducer);
  const [notifications, setVehicles] = useState([]);
  const [page, setPage] = useState(1);
  const [adminNotifications, setNotifications] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const limit = 10;
  const [totalNotification,setTotalNotifications] = useState(0);
  const [markNotificationsAsSeen] = useMarkNotificationsAsSeenMutation();

  const { data, isSuccess, refetch, isFetching } = useGetAllAdminNotificationsQuery({
    page,
    limit,
    search: "",
    type:"compliance"
  });

  
  useEffect(() => {
    if (isSuccess && data?.data?.notifications) {
      if (page === 1) {
        setNotifications(data.data.notifications);
      } else {
        setNotifications((prev) => [...prev, ...data.data.notifications]);
      }
      setTotalNotifications(data.data.pagination.total);
      setHasMore(data.data.notifications.length === limit);
    } else if (isSuccess) {
      setHasMore(false);
    }
  }, [isSuccess, data, page]);

  const handleLoadMore =async () => {
    setPage((prev) => prev + 1);
    await handleMarkNotificationsAsSeen();
  };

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
      socket.on("regulatory-compliance-notification", complianceHandler);
      // Cleanup for notification and debug handlers
      return () => {
        socket.off("regulatory-compliance-notification", complianceHandler);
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

  const [show, setShow] = useState(false);
  const [perPage, SetcurrentPage] = useState(5);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

const handleMarkNotificationsAsSeen = async () => {
  const unseenIds = adminNotifications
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

  const toggleVisibility = async () => {
    setIsVisible(!isVisible);
    if (!isVisible) {
        await handleMarkNotificationsAsSeen();
    }
  };
  
  const handleOutsideClick = () => {
    setIsVisible(false);
  };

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

        {location.pathname === "/admin/user-management" ? (
          <NavLink
            to="/admin/user-management/add"
            className="addVehicle me-3 d-flex gap-2 align-items-center"
          >
            <FaPlusCircle />
            Add Vendors/School Owner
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
          {adminNotifications.length > 0 ? (
            adminNotifications.map((compliance, index) => {
              const isCompliance = compliance.type === 'compliance';
              const isUnread = compliance.is_seen ===0;          
              const updatedAt = compliance.updated_at;
              let message = '';
              if (isCompliance) {
                 if (!updatedAt || updatedAt === null) {
                message = `There is a Regulatory Compliance notification from ${compliance.vendor_name} with vehicle license number ${compliance.vehicle_license_number}. Status: ${compliance.compliance_status}.`;

                 }else{
                message = `Updated: Regulatory Compliance notification from ${compliance.vendor_name} with vehicle license number ${compliance.vehicle_license_number} has changed. Status: ${compliance.compliance_status}.`;

                 }
              }

              return (
                  <li className={isUnread ? "unread-notification" : "read-notification"}>
                    <a>
                   {message}
                    </a>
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

  
      <div className="notificationBox" onClick={handleUpdateNotification}>
          <OutsideClickHandler onOutsideClick={handleOutsideClick}>
            {/* <NavLink
              onClick={toggleVisibility}
              className="notification me-3 d-flex align-items-center justify-content-center rounded-circle"
            >
              <IoMdNotificationsOutline />
              {schoolNotificationData?.notification_count > 0 ? (
                <span className="badge rounded-circle d-flex align-items-center justify-content-center">
                  {schoolNotificationData.notification_count}
                </span>
              ) : (
                ""
              )}
            </NavLink>
            {isVisible && (
              <div className="notificationPoup">
                <ul className="p-0 m-0">
                  {schoolNotificationData?.data?.length > 0 ? (
                    schoolNotificationData.data.map((data) => {
                      return (
                        <NavLink
                          to={`${
                            data.type === "Booking"
                              ? "/my-school-reservations"
                              : data.type === "Payment"
                              ? "/payment-history"
                              : ""
                          }`}
                        >
                          <li>
                            <a>
                              <span>
                                {data.type === "Booking"
                                  ? "Reservation"
                                  : data.type}
                              </span>
                              {data.message}
                            </a>
                          </li>
                        </NavLink>
                      );
                    })
                  ) : (
                    <div className=" p-4 d-flex justify-content-center align-item-center">
                      no notification found
                    </div>
                  )}
                </ul>
                <div className="d-flex align-items-center justify-content-center mb-3">
                  <ReactPaginate
                    pageRangeDisplayed={1}
                    marginPagesDisplayed={0}
                    pageCount={Math.ceil(
                      schoolNotificationData?.pagination_data?.total / 5
                    )}
                    onPageChange={handlePageChange}
                    containerClassName={"paging m-0 p-0 pt-3 d-flex"}
                    activeClassName={"active"}
                    previousLabel={"<"}
                    nextLabel={">"}
                  />
                </div>
              </div>
            )} */}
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
            <NavLink to="/admin/profile" className="d-flex align-items-center">
              <FaRegEdit className="me-2 icon" /> My Profile
            </NavLink>
            <NavLink to="/admin/settings" className="d-flex align-items-center">
              <IoMdSettings className="me-2 icon" /> Settings
            </NavLink>
            <NavLink className="d-flex align-items-center" onClick={logOut}>
              <CiLogout className="me-2 icon" /> Logout
            </NavLink>
          </Dropdown.Menu>
        </Dropdown>
      </div>
    </>
  );
};

export default TopMenu;
