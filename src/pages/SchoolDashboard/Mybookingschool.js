import moment from "moment";
import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import DatePicker from "react-datepicker";
import { BiSolidError } from "react-icons/bi";
import { IoCloseSharp, IoSearchSharp } from "react-icons/io5";
import { RiDeleteBin6Fill, RiEditFill } from "react-icons/ri";
import "react-loading-skeleton/dist/skeleton.css";
import ReactPaginate from "react-paginate";
import { toast } from "react-toastify";
import { useDebounce } from "use-debounce";
import DocumentPreview from "../../component/DocumentPreview";

import { server } from "../../App";
import BusBooking from "../../component/BusBooking";
import SkeletonLoading from "../../component/SkeletonLoading";
import {
  useDeleteReservationMutation,
  useGetAllReservationsQuery,
  useUpdateReservationMutation,
} from "../../store/api/school/ReservationSlice";
import { multiPartData2 } from "../../utils";
import {
  convertUtcToLocal,
  formatDateToLocal,
} from "../../utils/dateAndTimeConversion";
import { Link } from "react-router-dom";
import { convertTime } from "./../../utils/dateAndTimeConversion";

const initialActions = { search: "" };

const initialPagination = {
  limit: 10,
  page: 1,
  total: "",
  totalPages: "",
};

const Mybookingschool = () => {
  const [show, setShow] = useState(false);
  const [editModelShow, setEditModelShow] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [bookingCancelModal, setBookingCancelModal] = useState(false);
  const [id, setId] = useState("");
  const [bookingCancelId, setBookingCancelId] = useState("");

  const handleCloseBookingCancelModal = () => setBookingCancelModal(false);
  const handleEditModelClose = () => setEditModelShow(false);
  const handleCloseDetail = () => setShowDetail(false);

  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search.trim(), 300);

  const [selectedReservation, setSelectedReservation] = useState(null);
  const [bokkingDetails, setBokkingDetails] = useState({});
  const [reservations, setReservations] = useState([]);
  const [action, setAction] = useState(initialActions);
  const [pagination, setPagination] = useState(initialPagination);

  const { data, isSuccess, isLoading, isFetching } = useGetAllReservationsQuery(
    {
      endPoint: "school-reservations",
      ...pagination,
      ...action,
    }
  );

  // delete query
  const [deleteReservation, { isLoading: isDeleteLoading }] =
    useDeleteReservationMutation();

  const [updateReservation, { isLoading: isUpdateLoading }] =
    useUpdateReservationMutation();

  useEffect(() => {
    if (isSuccess && data?.data) {
      setReservations(data.data.reservations);
      setPagination((prev) => ({
        ...prev,
        total: data.data.pagination.total,
        page: data.data.pagination.page,
        limit: data.data.pagination.limit,
        totalPages: data.data.pagination.pages,
      }));
    }
  }, [data, isSuccess]);

  // model show function
  const handleShow = (id) => {
    setShow(true);
    setId(id);
  };

  // delete function
  const handleDelete = async () => {
    toast.dismiss();
    try {
      const response = await deleteReservation(id).unwrap();
      if (response.statusCode === 200) {
        toast.success(response.message);
        setShow(false);
        setId("");
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  // search State & Debounce Setup
  useEffect(() => {
    if (debouncedSearch) {
      setPagination((prev) => ({ limit: 10, page: 1 }));
      setAction((prev) => ({ ...prev, search: search.trim() }));
    }
  }, [debouncedSearch]);

  useEffect(() => {
    if (!search.trim()) {
      setPagination((prev) => ({ limit: 10, page: 1 }));
      setAction((prev) => ({ ...prev, search: "" }));
    }
  }, [search]);

  const handlePageChange = (selectedItem) => {
    const selectedPage = selectedItem.selected + 1;
    setPagination((prev) => ({ ...prev, page: selectedPage }));
  };

  const handleResetFilters = () => {
    setAction(initialActions);
    setPagination(initialPagination);
  };

  const handleShowEditModel = (item) => {
    setSelectedReservation(item);
    setEditModelShow(true);
  };

  const handleBokkingDetails = (item) => {
    setBokkingDetails(item);
    setShowDetail(true);
  };

  const handleCancelled = (id) => {
    setBookingCancelModal(true);
    setBookingCancelId(id);
  };
  const handleRideCancel = async (e) => {
    e.preventDefault();
    toast.dismiss();

    const formdatas = multiPartData2({ status: "cancelled" });

    try {
      let response = await updateReservation({
        data: formdatas,
        id: bookingCancelId,
      }).unwrap();

      if (response.statusCode === 200 || response.statusCode === 201) {
        toast.success(response.message);
        setBookingCancelModal(false);
        setBookingCancelId("");
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  // search State & Debounce Setup
  useEffect(() => {
    if (debouncedSearch) {
      setPagination((prev) => ({ limit: 10, page: 1 }));
      setAction((prev) => ({ ...prev, search }));
    }
  }, [debouncedSearch]);

  useEffect(() => {
    if (!search.trim()) {
      setPagination((prev) => ({ limit: 10, page: 1 }));
      setAction((prev) => ({ ...prev, search: "" }));
    }
  }, [search]);

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div>
            <div className="d-flex flex-wrap align-items-center justify-content-between">
              <div className="mb-2 total">
                Total Reservations:
                {pagination?.total}
              </div>

              <div className="mb-2 filterBox">
                <ul className="d-flex flex-wrap align-items-center p-0 transactionsFilter">
                  <li>
                    <div className="searchBox">
                      <input
                        type="text"
                        className="input"
                        placeholder="Search.."
                        name="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />{" "}
                      <Button className="searchBtn">
                        <IoSearchSharp />
                      </Button>
                    </div>
                  </li>
                  {/* 
                  <li className="date">
                    <div className="smallDatepicker position-relative">
                      <DatePicker
                      // selected={showingDate}
                      // onChange={(date) => handleDateChange(date)}
                      />{" "}
                      <FaCalendarAlt className="icon" />
                    </div>
                  </li> */}
                </ul>
              </div>
            </div>
            <div className="table m-0">
              <table>
                <thead>
                  <tr>
                    <th>Sr.No.</th>
                    <th>Vendors</th>
                    <th>Driver Name</th>
                    <th>Reservation Repeat</th>
                    <th>Reservation Type</th>
                    <th>Vehicle Type</th>
                    <th>Vehicle License Plate</th>
                    <th>Rate</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Start Time</th>
                    <th>End Time</th>
                    <th>Reserved Seats</th>
                    <th>Status</th>
                    <th>Route Details</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <SkeletonLoading MainLength={10} length={15} />
                  ) : reservations?.length > 0 ? (
                    reservations?.map((item, i) => (
                      <tr key={i}>
                        <td>
                          {(pagination.page - 1) * pagination.limit + i + 1}
                        </td>
                        <td className="text-nowrap">{`${
                          item?.vendor?.company_name || ""
                        }`}</td>
                        <td>
                          {item?.driver_name ? item?.driver_name : "Unassigned"}
                        </td>
                        <td>
                          {item?.booking_type
                            ?.replace(/_/g, " ")
                            .replace(/\b\w/g, (c) => c.toUpperCase())}
                        </td>
                        {/* { "one_time".replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) } */}
                        <td>
                          {item?.reservation_type
                            ?.replace(/_/g, " ")
                            .replace(/\b\w/g, (c) => c.toUpperCase())}
                        </td>
                        <td className="text-nowrap">
                          {item?.vehicle?.vehicle_type_name}
                        </td>
                        <td>{item?.vehicle?.license_number}</td>
                        <td className="text-nowrap">
                          ${item?.fare_rate ? item.fare_rate : 0}
                        </td>
                        <td className="text-nowrap">
                          {formatDateToLocal(item?.start_date)}
                        </td>
                        <td className="text-nowrap">
                          {item?.booking_type === "one_time"
                            ? formatDateToLocal(item?.start_date)
                            : formatDateToLocal(item.end_date)}
                        </td>
                        <td>{convertTime(item?.start_time)}</td>
                        <td>{convertTime(item?.end_time)}</td>
                        <td>{item?.reserved_seats}</td>
                        <td>
                          {" "}
                          {item?.status
                            ?.replace(/_/g, " ")
                            .replace(/\b\w/g, (c) => c.toUpperCase())}
                        </td>
                        <td>
                          {item.student_list_file && (
                            <DocumentPreview
                              size="small"
                              preview={`${server}/${item.student_list_file}`}
                            />
                          )}
                        </td>

                        <td>
                          <div className="actionBtn d-flex disabled">
                            <Button
                              disabled={item.status === "cancelled"}
                              onClick={
                                item.status === "cancelled"
                                  ? undefined
                                  : () => handleCancelled(item.id)
                              }
                              title={
                                item.status === "cancelled"
                                  ? "Reservation Cancelled"
                                  : "Cancel Reservation"
                              }
                              className="rounded-circle iconBtn me-2"
                            >
                              X
                            </Button>
                            <Button
                              style={{
                                "&:hover": {
                                  color: "pink",
                                },
                              }}
                              title="Reservation Details"
                              className="rounded-circle iconBtn me-2"
                              onClick={() => handleBokkingDetails(item)}
                            >
                              <svg
                                id="Group_3073"
                                data-name="Group 3073"
                                xmlns="http://www.w3.org/2000/svg"
                                width="22.592"
                                height="22.592"
                                viewBox="0 0 22.592 22.592"
                              >
                                <path
                                  id="calendar-check"
                                  d="M17.886,1.883h-.941V.941a.941.941,0,0,0-1.883,0v.941H7.531V.941a.941.941,0,1,0-1.883,0v.941H4.707A4.712,4.712,0,0,0,0,6.589v11.3a4.712,4.712,0,0,0,4.707,4.707H17.886a4.712,4.712,0,0,0,4.707-4.707V6.589A4.712,4.712,0,0,0,17.886,1.883ZM4.707,3.765H17.886A2.827,2.827,0,0,1,20.71,6.589v.941H1.883V6.589A2.827,2.827,0,0,1,4.707,3.765ZM17.886,20.71H4.707a2.827,2.827,0,0,1-2.824-2.824V9.413H20.71v8.472A2.827,2.827,0,0,1,17.886,20.71Z"
                                  fill="#727782"
                                />
                                <g
                                  id="refresh"
                                  transform="translate(6.776 10.498)"
                                >
                                  <path
                                    id="Path_1637"
                                    data-name="Path 1637"
                                    d="M3.591,4.063a3.425,3.425,0,0,1,5.615-2.1L8.764,2.4a.379.379,0,0,0,.268.647H10.77a.379.379,0,0,0,.379-.379V.931A.379.379,0,0,0,10.5.663l-.493.493A4.557,4.557,0,0,0,2.469,3.9a.567.567,0,1,0,1.122.166Z"
                                    transform="translate(-2.461 0)"
                                    fill="#727782"
                                  />
                                  <path
                                    id="Path_1638"
                                    data-name="Path 1638"
                                    d="M30.356,256.891a.574.574,0,0,0-.563.5,3.425,3.425,0,0,1-5.615,2.1l.441-.441a.379.379,0,0,0-.268-.647H22.614a.379.379,0,0,0-.379.379v1.738a.379.379,0,0,0,.647.268l.493-.493a4.556,4.556,0,0,0,7.541-2.742.574.574,0,0,0-.474-.659A.555.555,0,0,0,30.356,256.891Z"
                                    transform="translate(-21.884 -252.328)"
                                    fill="#727782"
                                  />
                                </g>
                              </svg>
                            </Button>

                            <Button
                              title="Edit"
                              className="rounded-circle me-2"
                              onClick={() => handleShowEditModel(item)}
                            >
                              <RiEditFill />
                            </Button>
                            <Button
                              title="Delete"
                              className="rounded-circle"
                              onClick={() => handleShow(item.id)}
                            >
                              <RiDeleteBin6Fill />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr className="text-center">
                      <td colSpan="15">
                        <div>
                          <span>No Reservation Found</span>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {isLoading ? (
              ""
            ) : (
              <ReactPaginate
                pageCount={pagination.totalPages}
                onPageChange={handlePageChange}
                containerClassName={"paging m-0 p-0 pt-3 d-flex"}
                activeClassName={"active"}
                previousLabel={"Previous"}
                nextLabel={"Next"}
              />
            )}
          </div>
        </div>
      </div>
      <Modal show={showDetail}>
        <Button className="closePopup" onClick={handleCloseDetail}>
          <IoCloseSharp />
        </Button>
        <div className="popupBox p-3 p-md-5">
          <div>
            <div>
              <div className="bookingDetBox p-3 p-md-4 mb-4">
                <span className="hd pb-2">Reservation Details</span>
                <ul className="detInfo p-0 m-0">
                  <li>
                    <span>Vendor:</span>{" "}
                    {`${bokkingDetails?.vendor?.company_name}`}
                  </li>
                  <li>
                    <span>Vehicle:</span>{" "}
                    {`${
                      (bokkingDetails &&
                        bokkingDetails?.vehicle?.vehicle_type_name) ||
                      ""
                    }`}
                  </li>
                  <li>
                    <span>Vehicle License Plate:</span>
                    {(bokkingDetails &&
                      bokkingDetails?.vehicle?.license_number) ||
                      ""}
                  </li>
                  <li>
                    <span>Seats:</span>{" "}
                    {(bokkingDetails && bokkingDetails?.reserved_seats) || ""}
                  </li>
                  <li>
                    <span>Fare Rate:</span> $
                    {bokkingDetails && bokkingDetails?.fare_rate}
                  </li>
                  {/* <li>
                    <span>From:</span>  {`${bokkingDetails && bokkingDetails?.vehicle?.user?.address}`}
                  </li>
                  <li>
                    <span>Destination:</span>  {bokkingDetails && bokkingDetails?.destination_address ? bokkingDetails && bookingDetailDatas?.destination_address : bookingDetailDatas && bookingDetailDatas?.school?.address}
                  </li> */}
                  <li>
                    <span>
                      Date:
                      {moment(
                        bokkingDetails && bokkingDetails?.start_date
                      ).format("MMMM-DD-YYYY")}
                    </span>
                  </li>
                  <li>
                    <span>Time:</span>{" "}
                    {bokkingDetails && bokkingDetails?.start_time} -{" "}
                    {bokkingDetails && bokkingDetails?.end_time}
                  </li>
                </ul>
              </div>
              <div className="text-center">
                <Button
                  className="smallBtn cancel me-3"
                  onClick={handleCloseDetail}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      {/* delete model */}
      <Modal show={show}>
        <Button className="closePopup" onClick={() => setShow(false)}>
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
                onClick={() => setShow(false)}
              >
                Cancel
              </Button>
              <Button
                className="smallBtn auto"
                disabled={isDeleteLoading}
                onClick={handleDelete}
              >
                {isDeleteLoading ? (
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

      {/* confirmation modal for booking cancel */}
      <Modal show={bookingCancelModal}>
        <Button className="closePopup" onClick={handleCloseBookingCancelModal}>
          <IoCloseSharp />
        </Button>
        <div className="popupBox p-3 p-md-5">
          <div>
            <div className="text-center mb-3 errorIcon">
              <BiSolidError />
            </div>
            <div className="text-center mb-4 deleteHd">
              Are you sure you want to cancel the Reservation?
            </div>
            <div className="text-center">
              <Button
                className="smallBtn cancel me-3"
                onClick={handleCloseBookingCancelModal}
              >
                No
              </Button>
              <Button
                className="smallBtn auto"
                disabled={isUpdateLoading}
                onClick={handleRideCancel}
              >
                {isUpdateLoading ? (
                  <div className="spinner-border" role="status">
                    <span className="sr-only p-0"></span>
                  </div>
                ) : (
                  "Yes"
                )}
              </Button>
            </div>
          </div>
        </div>
      </Modal>

      <Modal show={editModelShow}>
        <Button className="closePopup" onClick={handleEditModelClose}>
          <IoCloseSharp />
        </Button>
        <BusBooking
          selectedReservation={selectedReservation}
          onClose={handleEditModelClose}
        />
      </Modal>
    </>
  );
};
export default Mybookingschool;
