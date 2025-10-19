import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { BiSolidError } from "react-icons/bi";
import { FiEdit } from "react-icons/fi";
import { IoCloseSharp, IoSearchSharp } from "react-icons/io5";
import { RiDeleteBin6Fill } from "react-icons/ri";
import "react-loading-skeleton/dist/skeleton.css";
import ReactPaginate from "react-paginate";
import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";
import { useDebounce } from "use-debounce";
import DriverInfo from "../component/DriverInfo";
import SkeletonLoading from "../component/SkeletonLoading";
import { getErrorMessage } from "../utils";
import {
  useDeleteDriverMutation,
  useGetDriversQuery,
} from "../store/api/vendor/driversSlice";

const initialActions = {
  search: "",
  duty_status: "",
  shift_type: "",
};

const initialPagination = {
  limit: 10,
  page: 1,
  total: "",
  totalPages: "",
};

const Drivers = () => {
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);

  const [id, setId] = useState("");
  const [driverDetails, setDriverDetails] = useState({});
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search.trim(), 300);
  const [drivers, setDrivers] = useState([]);
  const [action, setAction] = useState(initialActions);
  const [pagination, setPagination] = useState(initialPagination);

  const { data, isSuccess, isLoading, isError, error, isFetching } =
    useGetDriversQuery({ ...pagination, ...action });

  // delete query
  const [deleteDriver, { isLoading: isDeleteLoading }] =
    useDeleteDriverMutation();

  if (isError) {
    toast.dismiss();
    toast.error(getErrorMessage(error));
  }

  useEffect(() => {
    if (isSuccess && data?.data) {
      setDrivers(data.data.drivers);
      setPagination((prev) => ({
        ...prev,
        total: data.data.pagination.total,
        page: data.data.pagination.page,
        limit: data.data.pagination.limit,
        totalPages: data.data.pagination.pages,
      }));
    }
  }, [data, isSuccess]);

  const handleShow = (id) => {
    setShow(true);
    setId(id);
  };

  const handleShow2 = (data) => {
    setShow2(true);
    setDriverDetails(data);
  };
  // filters chnages
  const handleChange = (e) => {
    const { name, value } = e.target;
    setAction((prev) => ({ ...prev, [name]: value }));
    setPagination((prev) => ({ limit: 10, page: 1 }));
  };

  // delete function
  const handleDelte = async () => {
    try {
      const response = await deleteDriver(id).unwrap();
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

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div>
            <div className="d-flex flex-wrap align-items-center justify-content-between">
              <div className="mb-2 total">
                Total Drivers: {pagination?.total}
              </div>
              {/* {drivers.length} */}
              <div className="mb-2 filterBox">
                <ul className="d-flex flex-wrap align-items-center p-0 vehilcleFilter">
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
                  <li>
                    <select
                      className="smallSelect"
                      name="shift_type"
                      value={action.shift_type}
                      onChange={handleChange}
                    >
                      <option value="">Shift Type</option>
                      <option value="Monthly">Monthly</option>
                      <option value="Biweekly">Biweekly</option>
                      <option value="Weekly">Weekly</option>
                      <option value="Daily">Daily</option>
                    </select>
                  </li>
                  <li>
                    <select
                      className="smallSelect"
                      name="duty_status"
                      value={action.duty_status}
                      onChange={handleChange}
                    >
                      <option value="">Duty Status</option>
                      <option value="Reserved">Reserved</option>
                      <option value="Available">Available</option>
                    </select>
                  </li>
                  <li>
                    <a
                      className="addDriver me-2 d-flex align-items-center justify-content-center"
                      onClick={handleResetFilters}
                    >
                      Reset
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="table m-0">
              <table>
                <thead>
                  <tr>
                    <th>Sr.No.</th>
                    <th>Driver Name</th>
                    <th>Vehicle Type</th>
                    <th>Vehicle License Plate</th>
                    <th>Shift Time</th>
                    <th>Shift Type</th>
                    {/* <th>Drive Time</th> */}
                    <th>Duty Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <SkeletonLoading length={8} />
                  ) : drivers?.length > 0 ? (
                    drivers?.map((item, i) => (
                      <tr key={i}>
                        <td>
                          {" "}
                          {(pagination.page - 1) * pagination.limit + i + 1}
                        </td>
                        <td className="text-nowrap">
                          <NavLink onClick={() => handleShow2(item)}>
                            {item?.full_name}
                          </NavLink>
                          <div className="mt-1 call">
                            Call: <span>+{item.phone}</span>
                          </div>
                        </td>
                        <td>{item?.assigned_vehicle?.vehicle_type?.name}</td>
                        <td>{item?.assigned_vehicle?.license_number}</td>
                        <td className="text-nowrap">
                          {item?.shift_start_time} - {item?.shift_end_time}
                        </td>
                        <td>
                          {item?.shift_type.charAt(0).toUpperCase() +
                            item?.shift_type.slice(1)}
                        </td>
                        {/* <td>{item?.driver_assigned?.drive_time}</td> */}
                        <td>
                          <span
                            className={
                              item?.duty_status === "reserved"
                                ? "status pickupCom"
                                : item?.duty_status === "off_duty"
                                ? "status offDuty"
                                : "status unavailable"
                            }
                          >
                            {item?.duty_status === "off_duty"
                              ? "Off Duty"
                              : item?.duty_status === "on_route"
                              ? "On Route"
                              : item?.duty_status.charAt(0).toUpperCase() +
                                item?.duty_status.slice(1)}
                          </span>
                        </td>
                        <td>
                          <div className="actionBtn d-flex">
                            <Button
                              title="Driver Info"
                              className="rounded-circle iconBtn me-2"
                              onClick={() => handleShow2(item)}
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
                            <NavLink
                              to={`/drivers/${item?.driver_id}`}
                              className="me-2"
                            >
                              <Button title="Edit" className="rounded-circle">
                                <FiEdit />
                              </Button>
                            </NavLink>
                            <Button
                              title="Delete"
                              className="rounded-circle"
                              onClick={() => handleShow(item?.user_id)}
                            >
                              <RiDeleteBin6Fill />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr className="text-center">
                      <td colSpan="12">
                        <div>
                          <span>No driver found</span>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <ul className="paging m-0 p-0 pt-3 d-flex">
              <li>
                <ReactPaginate
                  pageCount={pagination.totalPages}
                  onPageChange={handlePageChange}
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
              <Button className="smallBtn auto" onClick={handleDelte}>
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

      <Modal
        className="driverInfoPopup"
        onClick={() => setShow2(false)}
        show={show2}
      >
        <Button className="closePopup" onClick={() => setShow2(false)}>
          <IoCloseSharp />
        </Button>
        <DriverInfo driverDetails={driverDetails} />
      </Modal>
    </>
  );
};
export default Drivers;
