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
import "./myvenders.scss";
import {
  useDeleteMultiUserMutation,
  useGetAllUsersQuery,
} from "../../../store/api/userSlice";
import { getErrorMessage } from "../../../utils";
import { toast } from "react-toastify";
import AdminPagination from "../../../component/pagination/AdminPagination";

const VendorPage = () => {
  const [show, setShow] = useState(false);
  const [action, setAction] = useState("");

  const [users, setusers] = useState([]);
  const [search, setSearch] = useState("");
  // state for single and multi user store id
  const [selectedUser, setSelectedUser] = useState([]);
  const [pagination, setPagination] = useState({
    limit: 10,
    page: 1,
    role: "vendor",
    email: "",
  });

  const handleClose = () => setShow(false);

  const { data, isSuccess, isLoading, isError, error, isFetching } =
    useGetAllUsersQuery(pagination);

  const [deleteMultiUser, { isLoading: isMultiDeleteLoading }] =
    useDeleteMultiUserMutation();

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

  // for check user
  const handleCheckUser = (id) => {
    setSelectedUser(
      (prev) =>
        prev.includes(id)
          ? prev.filter((userId) => userId !== id) // Remove if already selected
          : [...prev, id] // Add if not selected
    );
  };

  // handle check all user
  const handleCheckAll = () => {
    const allIds = users.map((curElem) => curElem.id);
    setSelectedUser((prev) => (prev.length === users.length ? [] : allIds));
  };

  const handleUserAction = async () => {
    toast.dismiss();

    if (!action) return;

    try {
      let response = await deleteMultiUser({
        userIds: selectedUser,
      }).unwrap();

      if (response.statusCode === 201 || response.statusCode === 200) {
        toast.success(response.message);
        setShow(false);
        setSelectedUser([]);
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  const handleSearch = () => {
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
              <div className="mb-2 total"></div>
              <div className="mb-2 filterBox justify-content-start align-items-start">
                <li>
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
                </li>
                <li>
                  <div className="d-flex align-items-center pt-4">
                    <select
                      className="formSelect custom-field-two me-2"
                      value={action}
                      onChange={(e) => setAction(e.target.value)}
                    >
                      <option value="">Select Bulk Actions</option>
                      <option value="deleteMulti">Delete selected Users</option>
                    </select>
                    <button
                      className="btn btn-primary me-2"
                      onClick={() => setShow(true)}
                    >
                      Go
                    </button>
                    <span className="selected-info">
                      {selectedUser.length} of {users.length} selected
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
                    <th>Full name</th>
                    <th>Email</th>
                    <th>Contact number</th>
                    <th>Address</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <SkeletonLoading length={5} />
                  ) : users.length > 0 ? (
                    users.map((curElem) => (
                      <tr key={curElem.id}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedUser.includes(curElem.id)}
                            onChange={() => handleCheckUser(curElem.id)}
                          />
                        </td>
                        <td>{curElem.full_name ? curElem.full_name : "N/A"}</td>
                        <td>{curElem.email ? curElem.email : "N/A"}</td>
                        <td className="text-nowrap">
                          {curElem.phone ? curElem.phone : "N/A"}
                        </td>
                        <td>
                          {curElem.address &&
                          (curElem.address.street ||
                            curElem.address.city ||
                            curElem.address.state ||
                            curElem.address.zipCode ||
                            curElem.address.country)
                            ? `${
                                curElem.address.street
                                  ? curElem.address.street + ", "
                                  : ""
                              }${
                                curElem.address.city
                                  ? curElem.address.city + ", "
                                  : ""
                              }${
                                curElem.address.state
                                  ? curElem.address.state + ", "
                                  : ""
                              }${
                                curElem.address.zipCode
                                  ? curElem.address.zipCode + ", "
                                  : ""
                              }${curElem.address.country || ""}`.replace(
                                /,\s*$/,
                                ""
                              )
                            : "N/A"}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" align="center">
                        No vendor found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <li>
              <div className="vendor-footer d-flex justify-content-between align-items-center p-3">
                {/* Left Section */}
                <div className="d-flex align-items-center gap-3">
                  {/* <span className="vendor-count">22 vendors</span>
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
                disabled={isMultiDeleteLoading}
              >
                {isMultiDeleteLoading ? (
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

export default VendorPage;
