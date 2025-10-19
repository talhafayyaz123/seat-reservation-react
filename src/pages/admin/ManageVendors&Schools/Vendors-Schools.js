import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { BiSolidError } from "react-icons/bi";
// import { FiEdit } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
// import { RiDeleteBin6Fill } from "react-icons/ri";
import "react-loading-skeleton/dist/skeleton.css";
// import ReactPaginate from "react-paginate";
import { toast } from "react-toastify";
import CancelIcon from "../../../assets/images/cancel-icon.svg";
import YesIcon from "../../../assets/images/Yes-Icon.svg";
import AdminPagination from "../../../component/pagination/AdminPagination";
import SkeletonLoading from "../../../component/SkeletonLoading";
import {
  useActivateMultiUserMutation,
  useDeleteMultiUserMutation,
  useDeleteSingleUserMutation,
  useGetAllUsersQuery,
} from "../../../store/api/userSlice";
import "./vendors-schools.scss";
import { getErrorMessage } from "../../../utils";

const VendorSchoolsPage = () => {
  const [show, setShow] = useState(false);
  const [action, setAction] = useState("");

  const [users, setusers] = useState([]);
  const [search, setSearch] = useState("");
  // state for single and multi user store id
  const [selectedUser, setSelectedUser] = useState({
    id: "",
    ids: [],
  });
  const [pagination, setPagination] = useState({
    limit: 10,
    page: 1,
    role: "",
    email: "",
    active: "",
  });

  const { data, isSuccess, isLoading, isError, error, isFetching } =
    useGetAllUsersQuery(pagination);

  // delete single user
  const [deleteSingleUser, { isLoading: isDeleteLoading }] =
    useDeleteSingleUserMutation();
  const [deleteMultiUser, { isLoading: isMultiDeleteLoading }] =
    useDeleteMultiUserMutation();

  const [activateMultiUser, { isLoading: isMultiActivateLoading }] =
    useActivateMultiUserMutation();

  if (isError) {
    toast.dismiss();
    toast.error(getErrorMessage(error));
  }

  const handlePageChange = (page) => {
    setPagination((prev) => ({ ...prev, page }));
  };

  const handleLimitChange = (limit) => {
    setPagination((prev) => ({
      ...prev,
      limit,
      page: 1,
    }));
  };

  useEffect(() => {
    if (isSuccess && data?.data) {
      setusers(data.data.users);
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
    if (!search.trim()) {
      setPagination((prev) => ({
        ...prev,
        email: "",
      }));
    }
  }, [search]);

  const handleClose = () => setShow(false);
  const handleModel = () => {
    if (action === "deleteMulti") {
      setShow(true);
    } else {
      handleUserAction();
    }
  };

  // for check user
  const handleCheckUser = (id) => {
    setSelectedUser((prev) => ({
      ...prev,
      ids: prev.ids.includes(id)
        ? prev.ids.filter((userId) => userId !== id) // remove
        : [...prev.ids, id], // add
    }));
  };

  // handle check all user
  const handleCheckAll = () => {
    const allIds = users.map((curElem) => curElem.id);
    setSelectedUser((prev) => ({
      ...prev,
      ids: prev.ids.length === users.length ? [] : allIds,
    }));
  };

  const handleUserAction = async () => {
    toast.dismiss();
    if (!action) return;

    try {
      let response;
      action === "singleDelete"
        ? (response = await deleteSingleUser(selectedUser.id).unwrap())
        : action === "deleteMulti"
        ? (response = await deleteMultiUser({
            userIds: selectedUser.ids,
          }).unwrap())
        : (response = await activateMultiUser({
            userIds: selectedUser.ids,
            active: action === "activeMlti",
          }).unwrap());

      if (response.statusCode === 201 || response.statusCode === 200) {
        toast.success(response.message);
        setShow(false);
        setSelectedUser({ id: "", ids: [] });
        setAction("");
      }
    } catch (err) {
      console.log(err);

      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  const handleSearch = () => {
    toast.dismiss();
    const trimmedEmail = search.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (isValidEmail) {
      setPagination((prev) => ({
        ...prev,
        email: trimmedEmail,
      }));
    } else {
      toast.error("Please enter a valid email address.");
    }
  };

  return (
    <>
      <div className="dbCon adminVendorSchools">
        <div className="dbRight">
          <div>
            <div className="d-flex flex-wrap align-items-center">
              <div className="mb-2 total">
                {/* Total Drivers: 1 */}
                {/* {driverList?.pagination_data?.total} */}{" "}
              </div>
              <div className="mb-2 filterBox justify-content-start align-items-start">
                <li>
                  <div className="d-flex gap-4">
                    <div>
                      <select
                        className="formSelect custom-select me-2"
                        value={pagination.role}
                        onChange={(e) =>
                          setPagination((prev) => ({
                            ...prev,
                            role: e.target.value,
                          }))
                        }
                      >
                        <option value="">Select User Role</option>
                        <option value="school">School</option>
                        <option value="vendor">Vendor</option>
                        <option value="driver">Driver</option>
                        <option value="parent">Parent</option>
                      </select>
                    </div>
                    <div>
                      <select
                        className="formSelect custom-select me-2"
                        value={pagination.active}
                        onChange={(e) =>
                          setPagination((prev) => ({
                            ...prev,
                            active: e.target.value,
                          }))
                        }
                      >
                        <option value="">Select User Status</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                    <div className="d-flex">
                      <input
                        type="email"
                        className="form-control custom-field-one me-2"
                        placeholder="Search by Email"
                        value={search}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleSearch();
                          }
                        }}
                        onChange={(e) => setSearch(e.target.value)}
                      />

                      <button
                        className="btn btn-primary me-2"
                        onClick={handleSearch}
                      >
                        Search
                      </button>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="d-flex align-items-center pt-4">
                    <select
                      className="formSelect custom-field-two me-2"
                      value={action}
                      onChange={(e) => setAction(e.target.value)}
                    >
                      <option value="">Select Bulk Actions</option>
                      <option value="activeMlti">
                        Activate selected Users
                      </option>
                      <option value="inactiveMlti">
                        Inactivate selected Users
                      </option>
                      <option value="deleteMulti">Delete selected Users</option>
                    </select>
                    <button
                      className="btn btn-primary me-2"
                      onClick={handleModel}
                      disabled={isMultiActivateLoading}
                    >
                      {isMultiActivateLoading ? (
                        <div
                          className="spinner-border loaderStyle2"
                          role="status"
                        >
                          <span className="sr-only p-0"></span>
                        </div>
                      ) : (
                        "Go"
                      )}
                    </button>
                    <span className="selected-info">
                      {selectedUser.ids.length} of {users.length} selected
                    </span>
                  </div>
                </li>
              </div>
            </div>

            <div className="table m-0">
              <table>
                <thead>
                  <tr>
                    <th>
                      <input type="checkbox" onChange={handleCheckAll} />
                    </th>
                    <th>Email Address</th>
                    <th>User Type</th>
                    <th>Active</th>
                    <th>Contact Number</th>
                    <th>Name</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <SkeletonLoading length={6} />
                  ) : users.length > 0 ? (
                    users.map((curElem, i) => (
                      <tr key={i}>
                        <td>
                          <input
                            type="checkbox"
                            onChange={() => handleCheckUser(curElem.id)}
                            checked={selectedUser.ids.includes(curElem.id)}
                          />
                        </td>
                        <td>
                          {/* <Link
                            to={`/admin/user-management/edit/${curElem.id}`}
                            className="ps-4 fw-bold"
                            style={{ color: "#007bff" }}
                          > */}
                          {curElem.email ? curElem.email : "N/A"}
                          {/* </Link> */}
                        </td>
                        <td className="text-nowrap">
                          {curElem.role ? curElem.role : "N/A"}
                        </td>
                        <td>
                          <img
                            src={
                              curElem?.status === "active"
                                ? YesIcon
                                : CancelIcon
                            }
                            alt={
                              curElem?.status === "active" ? "True" : "false"
                            }
                            className="status-icon"
                          />
                        </td>
                        <td>{curElem.phone ? curElem.phone : "N/A"}</td>
                        <td>{curElem.full_name ? curElem.full_name : "N/A"}</td>
                        <td>
                          <Button
                            className="btn-danger"
                            onClick={() => {
                              setShow(true);
                              setAction("singleDelete");
                              setSelectedUser((prev) => ({
                                ...prev,
                                id: curElem.id,
                              }));
                            }}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr className="text-center">
                      <td colSpan="12">
                        <div>
                          <span>No user found</span>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <li>
              {/* Math.ceil(driverList?.pagination_data?.total / 10) */}
              <div className="vendor-school-footer d-flex justify-content-between align-items-center p-3">
                {/* Left Section */}
                <div className="d-flex align-items-center gap-3">
                  {/* <span className="vendor-schools-count">
                    180 User Management
                  </span>
                  <button className="btn btn-dark btn-showall">Show all</button> */}
                </div>

                {/* Right Section: Pagination */}
                <AdminPagination
                  totalPages={pagination.totalPages} // from API response
                  currentPage={pagination.page}
                  limit={pagination.limit}
                  onPageChange={handlePageChange}
                  onLimitChange={handleLimitChange}
                />
              </div>
            </li>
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
              <Button
                className="smallBtn auto"
                onClick={handleUserAction}
                disabled={isMultiDeleteLoading || isDeleteLoading}
              >
                {isMultiDeleteLoading || isDeleteLoading ? (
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

export default VendorSchoolsPage;
