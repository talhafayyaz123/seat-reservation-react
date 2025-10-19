import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { BiSolidError } from "react-icons/bi";
import { FiEdit } from "react-icons/fi";
import { IoCloseSharp, IoSearchSharp } from "react-icons/io5";
import { RiDeleteBin6Fill } from "react-icons/ri";
import ReactPaginate from "react-paginate";
import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";
import { useDebounce } from "use-debounce";
import SkeletonLoading from "../../component/SkeletonLoading";
import {
  useDeleteRoutesSchedulesMutation,
  useGetAllRoutesSchedulesQuery,
} from "../../store/api/vendor/routesSchedulesSlice";
import { formatDateToLocal } from "../../utils/dateAndTimeConversion";

const initialPagination = {
  limit: 10,
  page: 1,
  total: 0,
  totalPages: 0,
};
const initialActions = {
  search: "",
};

const RouteSchedule = () => {
  const [show, setShow] = useState(false);
  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search.trim(), 300);
  const [action, setAction] = useState(initialActions);
  const [pagination, setPagination] = useState(initialPagination);
  const [Routes, setRoutes] = useState([]);
  const [id, setId] = useState("");

  const { data, isSuccess, isLoading, isFetching } =
    useGetAllRoutesSchedulesQuery({ ...pagination, ...action });

  // delete query
  const [deleteRoutesSchedules, { isLoading: isDeleteLoading }] =
    useDeleteRoutesSchedulesMutation();

  useEffect(() => {
    if (isSuccess && data?.data) {
      setRoutes(data.data.routes);
      setPagination((prev) => ({
        ...prev,
        total: data.data.pagination.total,
        page: data.data.pagination.page,
        limit: data.data.pagination.limit,
        totalPages: data.data.pagination.pages,
      }));
    }
  }, [data, isSuccess]);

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

  // Model Show Function
  const handleShow2 = (id) => {
    setShow(true);
    setId(id);
  };

  // Delete Route Shedule
  const handleDelete = async () => {
    toast.dismiss();
    try {
      const response = await deleteRoutesSchedules(id).unwrap();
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

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div>
            <div className="d-flex flex-wrap align-items-center justify-content-between">
              <div className="mb-2 total">
                Total Routes: {pagination?.total}
                {/* Show the total number of routes */}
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
                      />
                      <Button className="searchBtn">
                        <IoSearchSharp />
                      </Button>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="table m-0">
              <table>
                <thead>
                  <tr>
                    <th>Sr.No.</th>
                    <th>Route Name</th>
                    <th>Start Point</th>
                    <th>End Point</th>
                    <th>Departure</th>
                    <th>Repeat</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <SkeletonLoading length={7} />
                  ) : Routes?.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center">
                        No routes available
                      </td>
                    </tr>
                  ) : (
                    Routes.map((route, i) => (
                      <tr key={route.id}>
                        <td>
                          {(pagination.page - 1) * pagination.limit + i + 1}
                        </td>
                        <td>{route.route_name}</td>
                        <td>{route.start_point}</td>
                        <td>{route.end_point}</td>
                        <td>{formatDateToLocal(route.departure)}</td>
                        <td>{route.repeat_day}</td>
                        <td>
                          <div className="actionBtn d-flex">
                            <NavLink
                              to={`/route-and-schedule/edit/${route.id}`}
                              className="me-2"
                            >
                              <Button title="Edit" className="rounded-circle">
                                <FiEdit />
                              </Button>
                            </NavLink>

                            <Button
                              title="Delete"
                              className="rounded-circle"
                              onClick={() => handleShow2(route.id)}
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

            {/* Pagination */}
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
                  selectedPage={pagination.page}
                />
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Modal for Delete */}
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
                onClick={handleDelete}
                disabled={isDeleteLoading}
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
    </>
  );
};

export default RouteSchedule;
