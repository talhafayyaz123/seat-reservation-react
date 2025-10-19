import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import { FiEdit } from "react-icons/fi";
import { IoIosAddCircle } from "react-icons/io";
import Model from "../../../component/Model/Model";
import {
  useCreateMutation,
  // useDeleteRecordMutation,
  useGetDataQuery,
  useUpdateMutation,
} from "../../../store/api/configurationSlice";

import { IoCloseSharp } from "react-icons/io5";
import { Modal } from "react-bootstrap";
import SkeletonLoading from "../../../component/SkeletonLoading";
import CreateModal from "../../../component/Model/CreateModel";
import AdminPagination from "../../../component/pagination/AdminPagination";

const initialState = {
  name: "",
  country_id: "",
};

const State = () => {
  // const [search, setSearch] = useState("");
  const [showModel, setShowModel] = useState(false);
  // const [show, setShow] = useState(false);
  // const [id, setId] = useState("");
  const [editData, setEditData] = useState(null);
  const [state, setState] = useState([]);
  const [country, setCountry] = useState([]);
  const [show2, setShow2] = useState(false);

  const [search, setSearch] = useState("");
  const [pagination, setPagination] = useState({
    limit: 10,
    page: 1,
    search: "",
  });

  // Get States
  const { data, isLoading, isSuccess, isFetching } = useGetDataQuery({
    endPoint: "state",
    ...pagination,
  });

  // Get Country
  const { data: makesData, isSuccess: isMakeSuccess } = useGetDataQuery({
    endPoint: "country",
  });

  // Create State
  const [create, { isLoading: isAddLoading }] = useCreateMutation();

  // Update State
  const [update, { isLoading: isUpdateLoading }] = useUpdateMutation();

  // Delete State
  // const [deleteState, { isLoading: isDeletingModal }] =
  //   useDeleteRecordMutation();

  useEffect(() => {
    if (isSuccess && data?.data) {
      setState(data?.data?.states);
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
    if (isMakeSuccess && makesData?.data) {
      setCountry(makesData?.data?.countries);
    }
  }, [makesData, isMakeSuccess]);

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

  // Show Model
  // const handleShow = (id) => {
  //   setShow(true);
  //   setId(id);
  // };

  // show edit state
  const handleEdit = ({ name, id, country_id }) => {
    setEditData({ name, id, country_id });
    setShowModel(true);
  };

  // Delete State
  // const handleDelete = async () => {
  //   try {
  //     const response = await deleteState({
  //       id,
  //       endPoint: "state",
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
                  placeholder="Search by State"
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
              title={editData ? "Update State" : "Add State"}
              submit={editData ? update : create}
              EndPoint="state"
              loading={isAddLoading || isUpdateLoading}
              countries={country}
              onSuccess={() => setShow2(true)}
            />

            <div className="table m-0">
              <table>
                <thead>
                  <tr>
                    <th>Sr.No.</th>
                    <th>Country</th>
                    <th>States</th>
                    <th width="70px">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <SkeletonLoading length={4} />
                  ) : state.length > 0 ? (
                    state.map((item, i) => (
                      <tr key={i}>
                        <td>
                          {(pagination.page - 1) * pagination.limit + i + 1}
                        </td>
                        <td>{item?.country_name}</td>
                        <td>{item?.name}</td>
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
                          <span>No state found</span>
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
                  disabled={isDeletingModal}
                >
                  {isDeletingModal ? (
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
          title={`State ${editData ? "Updated" : "Added"} Successfully!`}
          text={`${
            editData ? "State have been updated." : "State have been added."
          }`}
          onClose={handleClose}
        />
      </Modal>
    </>
  );
};

export default State;
