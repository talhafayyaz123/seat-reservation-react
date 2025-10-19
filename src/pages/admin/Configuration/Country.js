import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import { FiEdit } from "react-icons/fi";
import { IoIosAddCircle } from "react-icons/io";
import Model from "../../../component/Model/Model";
import {
  useGetDataQuery,
  // useDeleteRecordMutation,
  useCreateMutation,
  useUpdateMutation,
} from "../../../store/api/configurationSlice";
import { Modal } from "react-bootstrap";
import { IoCloseSharp } from "react-icons/io5";
import SkeletonLoading from "../../../component/SkeletonLoading";
import CreateModal from "../../../component/Model/CreateModel";
import AdminPagination from "../../../component/pagination/AdminPagination";

const initialState = {
  name: "",
  code: "",
};

const Country = () => {
  const [showModel, setShowModel] = useState(false);
  // const [show, setShow] = useState(false);
  // const [id, setId] = useState("");
  const [editData, setEditData] = useState(null);
  const [country, setCountry] = useState([]);
  const [show2, setShow2] = useState(false);

  const [search, setSearch] = useState("");
  const [pagination, setPagination] = useState({
    limit: 10,
    page: 1,
    search: "",
  });

  // Fetch data
  const { data, isLoading, isFetching, isSuccess } = useGetDataQuery({
    endPoint: "country",
    ...pagination,
  });

  // Delete Data
  // const [deleteCountry, { isLoading: isDeleting }] =
  //   useDeleteRecordMutation("country");

  // Create Name
  const [create, { isLoading: isAddLoading }] = useCreateMutation();

  // Update Name
  const [update, { isLoading: isUpdateLoading }] = useUpdateMutation();

  // When data is fetched, update the filtered data
  useEffect(() => {
    if (isSuccess && data?.data) {
      setCountry(data?.data?.countries);
      setPagination((prev) => ({
        ...prev,
        total: data.data.pagination.total,
        page: data.data.pagination.page,
        limit: data.data.pagination.limit,
        totalPages: data.data.pagination.pages,
      }));
    }
  }, [data, isSuccess]);

  //  useEffect(() => {
  //   if (!search.trim()) {
  //     setPagination((prev) => ({
  //       ...prev,
  //       email: "",
  //     }));
  //   }
  // }, [search]);

  // const handleShow = (id) => {
  //   setShow(true);
  //   setId(id);
  // };

  // show edit model
  const handleEdit = ({ name, id, code }) => {
    setEditData({ name, id, code });
    setShowModel(true);
  };

  // Delete Country
  // const handleDelete = async () => {
  //   try {
  //     const response = await deleteCountry({
  //       id,
  //       endPoint: "country",
  //     }).unwrap();
  //     if (response.statusCode === 200) {
  //       toast.success(response.message);
  //       setShow(false);
  //       setId("");
  //     }
  //   } catch (err) {
  //     const mesg = err.data?.message || "Something went wrong";
  //     toast.error(mesg);
  //   }
  // };

  const handleClose = () => {
    setShow2(false);
    setEditData(null);
  };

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

  const handleSearch = () => {
    setPagination((prev) => ({
      ...prev,
      search: search.trim(),
    }));
  };

  useEffect(() => {
    if (!search.trim()) {
      setPagination((prev) => ({
        ...prev,
        search: "",
      }));
    }
  }, [search]);
  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div>
            <div className="d-flex justify-content-between align-items-center flex-wrap w-100">
              <div className="d-flex mb-2">
                <input
                  type="text"
                  className="form-control custom-field-one me-2"
                  placeholder="Search by Name"
                  value={search}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch();
                    }
                  }}
                  onChange={(e) => setSearch(e.target.value)}
                />

                <button className="btn btn-primary me-2" onClick={handleSearch}>
                  Search
                </button>
              </div>
              <Button
                className="d-flex align-items-center gap-1 mb-2"
                onClick={() => setShowModel(true)}
              >
                <IoIosAddCircle size={15} fill="white" />
                Add
              </Button>
            </div>

            <Model
              show={showModel}
              onHide={() => setShowModel(false)}
              initialState={initialState}
              editData={editData}
              title={editData ? "Update Country" : "Add Country"}
              submit={editData ? update : create}
              EndPoint="country"
              loading={isAddLoading || isUpdateLoading}
              onSuccess={() => setShow2(true)}
            />

            <div className="table m-0">
              <table>
                <thead>
                  <tr>
                    <th>Sr.No.</th>
                    <th>Country</th>
                    <th>Code</th>
                    <th width="70px">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <SkeletonLoading length={3} />
                  ) : country.length > 0 ? (
                    country.map((item, i) => (
                      <tr key={i}>
                        <td>
                          {(pagination.page - 1) * pagination.limit + i + 1}
                        </td>
                        <td>{item?.name}</td>
                        <td>{item?.code}</td>
                        <td>
                          <div className="actionBtn d-flex">
                            <Button
                              title="Edit"
                              className="rounded-circle me-2"
                              onClick={() => handleEdit(item)}
                            >
                              <FiEdit />
                            </Button>
                            {/* <Button
                              title="Delete"
                              className="rounded-circle"
                              onClick={() => handleShow(item.id)}
                            >
                              <RiDeleteBin6Fill />
                            </Button> */}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr className="text-center">
                      <td colSpan="12">
                        <div>
                          <span>No country found</span>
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
        {/* Delete Confirmation Modal */}
        {/* <Modal show={show}>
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
                  disabled={isDeleting}
                >
                  {isDeleting ? (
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
        </Modal> */}
      </div>
      <Modal show={show2}>
        <Button className="closePopup" onClick={handleClose}>
          <IoCloseSharp />
        </Button>
        <CreateModal
          title={`Country ${editData ? "Updated" : "Added"} Successfully!`}
          text={`${
            editData ? "Country have been updated." : "Country have been added."
          }`}
          onClose={handleClose}
        />
      </Modal>
    </>
  );
};

export default Country;
