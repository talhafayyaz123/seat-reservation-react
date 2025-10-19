import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import { IoSearchSharp } from "react-icons/io5";
import "react-loading-skeleton/dist/skeleton.css";
import ReactPaginate from "react-paginate";
import { useDebounce } from "use-debounce";
import { server } from "../../App";
import DocumentPreview from "../../component/DocumentPreview";
import DriverAssign from "../../component/DriverAssign";
import SkeletonLoading from "../../component/SkeletonLoading";
import { useGetAllReservationsQuery } from "../../store/api/school/ReservationSlice";
import { formatDateToLocal } from "../../utils/dateAndTimeConversion";

const initialActions = { search: "" };

const initialPagination = {
  limit: 10,
  page: 1,
  total: "",
  totalPages: "",
};

const MyStudentbooking = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search.trim(), 300);

  const [reservations, setReservations] = useState([]);
  const [action, setAction] = useState(initialActions);
  const [pagination, setPagination] = useState(initialPagination);

  const { data, isSuccess, isLoading, isFetching } = useGetAllReservationsQuery(
    {
      endPoint: "student-vendor-reservations",
      ...pagination,
      ...action,
    }
  );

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

  const handlePageChange = (selectedItem) => {
    const selectedPage = selectedItem.selected + 1;
    setPagination((prev) => ({ ...prev, page: selectedPage }));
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

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div>
            <div className="d-flex flex-wrap align-items-center justify-content-between">
              <div className="mb-2 total">
                Total Reservations: {pagination?.total}
              </div>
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
                  {/* <li>
                    <select
                      className="smallSelect"
                      name="driver_status"
                      // value={driver_status}
                      // onChange={handleFilterDriverStatus}
                    >
                      <option value="">Driver Status</option>
                      <option value="unassigned">Unassigned</option>
                      <option value="assigned">Assigned</option>
                    </select>
                  </li> */}
                  {/* <li className="date">
                    <div className="smallDatepicker position-relative">
                      <DatePicker
                        placeholderText="Date"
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
                    <th>Client Name</th>
                    <th>Contact Name</th>
                    <th>Driver Name</th>
                    <th>Reservation Sequence</th>
                    <th>Reservation Type</th>
                    <th>Vehicle Type</th>
                    <th>Vehicle License Plate</th>
                    {/* <th>Rate</th> */}
                    <th>Start Date</th>
                    <th>End Date</th>
                    {/* <th>Start Time</th> */}
                    {/* <th>End Time</th> */}
                    <th>Reserved Seats</th>
                    <th>Route Details</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <SkeletonLoading length={13} />
                  ) : reservations?.length > 0 ? (
                    reservations?.map((item, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td className="text-nowrap">{`${
                          item?.school?.company_name || ""
                        }`}</td>
                        <td className="text-nowrap">{`${
                          item?.school?.full_name || ""
                        }`}</td>
                        <td>
                          {item?.driver_name ? item?.driver_name : "Unassigned	"}
                        </td>
                        <td>
                          {item?.booking_type
                            ?.replace(/_/g, " ")
                            .replace(/\b\w/g, (c) => c.toUpperCase())}
                        </td>
                        <td>
                          {item?.reservation_type
                            ?.replace(/_/g, " ")
                            .replace(/\b\w/g, (c) => c.toUpperCase())}
                        </td>
                        <td className="text-nowrap">
                          {item?.vehicle?.vehicle_type_name}
                        </td>
                        <td>{item?.vehicle?.license_number}</td>
                        {/* <td className="text-nowrap">
                          $
                          {item?.vehicle?.fare_rate
                            ? item?.vehicle?.fare_rate
                            : 0}
                        </td> */}
                        <td className="text-nowrap">
                          {formatDateToLocal(item?.start_date)}
                        </td>
                        <td className="text-nowrap">
                          {item?.end_date
                            ? formatDateToLocal(item.end_date)
                            : ""}
                        </td>
                        {/* <td className="text-nowrap">{item.start_time}</td> */}
                        {/* <td className="text-nowrap">{item.end_time}</td> */}
                        <td>{item?.reserved_seats}</td>
                        <td className="text-nowrap">
                          {item?.student_list_file && (
                            <DocumentPreview
                              size="small"
                              preview={`${server}/${item?.student_list_file}`}
                            />
                          )}
                        </td>
                        <td>
                          <DriverAssign bookingId={item?.id} />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr className="text-center">
                      <td colSpan="13">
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
    </>
  );
};
export default MyStudentbooking;
