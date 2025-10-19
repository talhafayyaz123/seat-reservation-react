import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { BiSolidError } from "react-icons/bi";
// import { FiEdit } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
// import { RiDeleteBin6Fill } from "react-icons/ri";
import "react-loading-skeleton/dist/skeleton.css";
// import ReactPaginate from "react-paginate";
import { NavLink } from "react-router-dom";
import SkeletonLoading from "../../../component/SkeletonLoading";
import { FaTimes, FaSortAlphaUp } from "react-icons/fa";
import "./mybooking.scss";
import AdminPagination from "../../../component/pagination/AdminPagination";
import { useGetAllUsersQuery } from "../../../store/api/userSlice";

const BookingPage = () => {
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);
  const [email, setEmail] = useState("");
  const [pagination, setPagination] = useState({
    limit: 10,
    page: 1,
    role: "my_bookings",
    email: "",
  });
  const { data, isSuccess, isLoading, isError, error, isFetching } =
    useGetAllUsersQuery(pagination);

  const handlePageChange = (page) => {
    setPagination((prev) => ({ ...prev, page }));
  };
  const handleLimitChange = (limit) => {
    setPagination((prev) => ({ ...prev, limit, page: 1 }));
  };

  useEffect(() => {});

  //   const [isDeleteLoading, setIsDeleteLoading] = useState(false);
  //   const handleShow = (key) => (key === "show" ? setShow(true) : setShow2(true));
  const handleClose = (key) =>
    key === "show" ? setShow(false) : setShow2(false);

  return (
    <>
      <div className="dbCon adminBookings">
        <div className="dbRight">
          <div>
            <div className="d-flex flex-wrap align-items-center email-container">
              <div className="mb-2 total">
                {/* Total Drivers: 1 */}
                {/* {driverList?.pagination_data?.total} */}{" "}
              </div>
              <div className="mb-2 filterBox justify-content-start align-items-start">
                <li>
                  <div className="d-flex">
                    <input
                      type="text"
                      className="form-control custom-field me-2"
                      placeholder="Search by Schools,Liscense or Booking Type"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <button className="btn btn-primary me-2">Search</button>
                  </div>
                </li>
              </div>
            </div>

            <div className="table m-0">
              <table className="table-head responsive">
                <thead>
                  <tr>
                    <th width="90px">
                      ID
                      <FaTimes
                        className="ms-1 text-white remove-icon"
                        title="Remove ID Column"
                      />
                      <FaSortAlphaUp
                        className="ms-1 text-white sort-icon"
                        title="Sort by ID"
                      />
                    </th>
                    <th>School</th>
                    <th>Vehicle License Plate</th>
                    <th>Reservation Type</th>
                    <th>Total Rate</th>
                    <th>Shift Start</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Payment Status</th>
                    <th>Balance Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {false ? (
                    <SkeletonLoading length={6} />
                  ) : (
                    <tr>
                      <td>
                        <a
                          href="/admin-venders"
                          className="fw-bold"
                          style={{ color: "#007bff" }}
                        >
                          501
                        </a>
                      </td>
                      <td className="text-nowrap">
                        <NavLink>Grand Prairie Elementary School</NavLink>
                      </td>
                      <td>DC 12345</td>
                      <td> One Time</td>
                      <td>800.0</td>
                      <td>2025-05-25 16:00</td>
                      <td>2025-05-25</td>
                      <td>-</td>
                      <td>-</td>
                      <td>-</td>

                      {/* <td>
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
                      </td> */}
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <AdminPagination
              totalPages={pagination.totalPages}
              currentPage={pagination.page}
              limit={pagination.limit}
              onPageChange={handlePageChange}
              onLimitChange={handleLimitChange}
            />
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
            <h2 className="text-center fpHd mb-3">Verification</h2>
            <ul className="form p-0 m-0">
              <li>
                <label className="filedHd">Name</label>
                <select
                  //   value={status}
                  //   onChange={(e) => setStatus(e.target.value)}
                  className="formSelect"
                >
                  <option>Pending</option>
                  <option>Verified</option>
                  <option>Rejected</option>
                </select>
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

export default BookingPage;
