import React, { useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Button from "react-bootstrap/Button";
import { IoCloseSharp, IoSearchSharp } from "react-icons/io5";
import { NavLink } from "react-router-dom";
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Fill } from "react-icons/ri";
import ReactPaginate from "react-paginate";
import { BiSolidError } from "react-icons/bi";
import { Modal } from "react-bootstrap";
import SkeletonLoading from "../../component/SkeletonLoading";

const dummyMessages = [
  {
    id: 1,
    sender: "Owner - Bus A",
    recipient: "All Parents",
    subject: "Route Delay",
    body: "Bus A will be 15 minutes late due to traffic.",
    timestamp: "2025-05-08 08:45 AM",
    read: false,
  },
  {
    id: 2,
    sender: "Owner - Bus B",
    recipient: "All Students",
    subject: "Route Change",
    body: "New pickup point for Route B is Park Gate.",
    timestamp: "2025-05-08 07:30 AM",
    read: true,
  },
];

const UserCommunication = () => {
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);
  const [messages, setMessages] = useState(dummyMessages);

  const markAsRead = (id) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, read: true } : msg))
    );
  };

  const [isDeleteLoading, setIsDeleteLoading] = useState(false);
  const [perPage, SetcurrentPage] = useState(10);

  const handleShow = (key) => (key === "show" ? setShow(true) : setShow2(true));
  const handleClose = (key) =>
    key === "show" ? setShow(false) : setShow2(false);
  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div>
            <div className="d-flex flex-wrap align-items-center justify-content-between">
              <div className="mb-2 total"></div>
              <div className="mb-2 filterBox">
                <ul className="d-flex flex-wrap align-items-center p-0 vehilcleFilter">
                  <li>
                    <div className="searchBox">
                      <input
                        type="text"
                        className="input"
                        placeholder="Search.."
                        name="search"
                        // value={search}
                        // onChange={handleSearch}
                      />{" "}
                      <Button className="searchBtn">
                        <IoSearchSharp />
                      </Button>
                    </div>
                  </li>
                  <li>
                    <select
                      className="smallSelect"
                      name="shift_type"
                      //   value={shift_type}
                      //   onChange={handleFilterShifttype}
                    >
                      <option value="">Select Rating</option>
                      <option value="Monthly">1 Star</option>
                      <option value="Monthly">2 Star</option>
                      <option value="Monthly">3 Star</option>
                      <option value="Monthly">4 Star</option>
                      <option value="Monthly">5 Star</option>
                    </select>
                  </li>
                </ul>
              </div>
            </div>
            <div className="table m-0">
              <table>
                <thead>
                  <tr>
                    <th>Sr.No.</th>
                    <th>Sender</th>
                    <th>Recipient</th>
                    <th>Subject</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {false ? (
                    <SkeletonLoading length={7} />
                  ) : (
                    messages.map((msg) => (
                      <tr key={msg.id}>
                        <td>{msg.id}</td>
                        <td>{msg.sender}</td>
                        <td>{msg.recipient}</td>
                        <td>{msg.subject}</td>
                        <td>{msg.timestamp}</td>
                        <td>
                          <NavLink onClick={() => markAsRead(msg.id)}>
                            {msg.read ? "Read" : "Unread"}
                          </NavLink>
                        </td>

                        <td>
                          <div className="actionBtn d-flex gap-2">
                            <Button
                              title="Edit"
                              className="rounded-circle"
                              onClick={() => handleShow("show2")}
                            >
                              <FiEdit />
                            </Button>
                            <Button
                              title="Delete"
                              className="rounded-circle"
                              onClick={() => handleShow("show")}
                            >
                              <RiDeleteBin6Fill />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <ul className="paging m-0 p-0 pt-3 d-flex">
              <li>
                {/* Math.ceil(driverList?.pagination_data?.total / 10) */}
                <ReactPaginate
                  pageCount={1}
                  //   onPageChange={handlePageChange}
                  containerClassName={"paging m-0 p-0 pt-3 d-flex"}
                  // marginPagesDisplayed={2}
                  // pageRangeDisplayed={5}
                  activeClassName={"active"}
                  previousLabel={"Previous"}
                  nextLabel={"Next"}
                />
              </li>
            </ul>
          </div>
        </div>
      </div>
      <Modal show={show}>
        <Button className="closePopup" onClick={() => handleClose("show")}>
          <IoCloseSharp />
        </Button>
        <div className="popupBox p-3 p-md-5">
          <div>
            <div className="text-center mb-3 errorIcon">
              <BiSolidError />
            </div>
            <div className="text-center mb-4 deleteHd">
              Are you sure you want to delete?
            </div>
            <div className="text-center">
              <Button
                className="smallBtn cancel me-3"
                onClick={() => handleClose("show")}
              >
                Cancel
              </Button>
              <Button className="smallBtn auto">
                {false ? (
                  <div className="spinner-border" role="status">
                    <span className="sr-only p-0"></span>
                  </div>
                ) : (
                  "Delete"
                )}
              </Button>
            </div>
          </div>
        </div>
      </Modal>

      <Modal show={show2}>
        <Button className="closePopup" onClick={() => handleClose("show2")}>
          <IoCloseSharp />
        </Button>
        <div className="popupBox p-3 p-md-5">
          {/* style={{ display: visible ? "none" : "block" }} */}
          <div>
            <h2 className="text-center fpHd mb-3">Ratings and Reviews</h2>
            <ul className="form p-0 m-0">
              <li>
                <label className="filedHd">Rating</label>
                <input
                  type="text"
                  className="formInput"
                  name="rating"
                  placeholder="Enter Rating"
                  //   value={route.start}
                  //   onChange={handleChange}
                />
              </li>
              <li>
                <label className="filedHd">Comment</label>
                <textarea
                  className="formInput"
                  placeholder="Description"
                  //   value={description}
                  //   onChange={(e) => setDescription(e.target.value)}
                />
              </li>

              <li className="d-flex">
                <div className="col-6 pe-2 pt-2">
                  <Button
                    className="smallBtn full cancel"
                    onClick={() => handleClose("show2")}
                  >
                    Cancel
                  </Button>
                </div>
                <div className="col-6 ps-2 pt-2">
                  <Button
                    className="smallBtn full"
                    // onClick={() => setVisible(!visible)}
                  >
                    Submit
                  </Button>
                </div>
              </li>
            </ul>
          </div>
          {/* <div style={{ display: visible ? "block" : "none" }}>
            <div className="text-center mb-3 checkIcon">
              <IoMdCheckboxOutline />
            </div>
            <div className="text-center mb-3 deleteHd">
              Vendor Added Successfully!
            </div>
            <div className="text-center mb-4">
              New vendor details have been added.
            </div>
            <div className="text-center">
              <Button
                className="smallBtn cancel me-3"
                onClick={handleModalClose}
              >
                Close
              </Button>
            </div>
          </div> */}
        </div>
      </Modal>
    </>
  );
};

export default UserCommunication;
