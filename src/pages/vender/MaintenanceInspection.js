import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { BiSolidError } from "react-icons/bi";
import { FiEdit } from "react-icons/fi";
import { IoCloseSharp, IoSearchSharp } from "react-icons/io5";
import { RiDeleteBin6Fill } from "react-icons/ri";
import "react-loading-skeleton/dist/skeleton.css";
import ReactPaginate from "react-paginate";
import { NavLink } from "react-router-dom";
import SkeletonLoading from "../../component/SkeletonLoading";
import {
  useDeleteMaintainanceMutation,
  useGetAllMaintainanceQuery,
} from "../../store/api/vendor/MaintainanceSlice";
import { toast } from "react-toastify";
import { useDebounce } from "use-debounce";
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

const MaintenanceInspection = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search.trim(), 300);
  const [action, setAction] = useState(initialActions);
  const [maintainance, setMaintainance] = useState([]);
  const [id, setId] = useState("");
  const [pagination, setPagination] = useState(initialPagination);

  // Get All maintenance
  const { data, isSuccess, isLoading, isError, error, isFetching } =
    useGetAllMaintainanceQuery({ ...pagination, ...action });

  // Delete Maintainance
  const [deleteMaintainance, { isLoading: isDeleteLoading }] =
    useDeleteMaintainanceMutation();

  // Effect to update data and pagination
  useEffect(() => {
    if (isSuccess && data?.data) {
      setMaintainance(data?.data?.maintenanceRecords);
      setPagination((prev) => ({
        ...prev,
        total: data.data.pagination.total,
        page: data.data.pagination.page,
        limit: data.data.pagination.limit,
        totalPages: data.data.pagination.pages,
      }));
    }
  }, [data, isSuccess]);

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

  // Model Show Function
  const handleShow2 = (id) => {
    setShow(true);
    setId(id);
  };

  // Pagination Change
  const handlePageChange = (selectedItem) => {
    const selectedPage = selectedItem.selected + 1;
    setPagination((prev) => ({ ...prev, page: selectedPage }));
  };

  // Delete Route Shedule
  const handleDelete = async () => {
    toast.dismiss();
    try {
      const response = await deleteMaintainance(id).unwrap();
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

  // Handle Error
  const renderError = () => {
    if (isError) {
      const errorMessage =
        error?.message || "Something went wrong. Please try again later.";
      return (
        <div className="alert alert-danger" role="alert">
          <BiSolidError /> {errorMessage}
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div>
            {renderError()} {/* Display the error message */}
            <div className="d-flex flex-wrap align-items-center justify-content-between">
              <div className="mb-2 total">
                Total Maintenance: {pagination?.total}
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
            {/* Table */}
            <div className="table m-0">
              <table>
                <thead>
                  <tr>
                    <th>Sr.No.</th>
                    <th>Vehicle</th>
                    <th>Type</th>
                    <th>Date</th>
                    <th>Km/Miles</th>
                    <th>Expected Date</th>
                    <th>Description</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <SkeletonLoading length={8} />
                  ) : maintainance?.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center">
                        No maintenance records found.
                      </td>
                    </tr>
                  ) : (
                    maintainance.map((item, i) => {
                      return (
                        <tr key={item.id}>
                          <td>
                            {(pagination.page - 1) * pagination.limit + i + 1}
                          </td>
                          <td>{item?.vehicle?.vehicle_type}</td>
                          <td>{item.maintenance_type}</td>
                          <td>{formatDateToLocal(item?.date)}</td>
                          <td>{item.km_miles}</td>
                          <td>{formatDateToLocal(item?.expected_date)}</td>
                          <td>{item.description}</td>
                          <td>
                            <div className="actionBtn d-flex">
                              <NavLink
                                to={`/maintenance-and-inspection/edit/${item.id}`}
                                className="me-2"
                              >
                                <Button title="Edit" className="rounded-circle">
                                  <FiEdit />
                                </Button>
                              </NavLink>
                              <Button
                                title="Delete"
                                className="rounded-circle"
                                onClick={() => handleShow2(item.id)}
                              >
                                <RiDeleteBin6Fill />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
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

      {/* Delete Confirmation Modal */}
      <Modal show={show}>
        <Button className="closePopup" onClick={handleClose}>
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
              <Button className="smallBtn cancel me-3" onClick={handleClose}>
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

export default MaintenanceInspection;
