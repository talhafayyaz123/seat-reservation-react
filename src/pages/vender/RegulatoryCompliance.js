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
import { useDebounce } from "use-debounce";
import {
  useDeleteRegulatoryComplianceMutation,
  useGetRegulatoryComplianceQuery,
} from "../../store/api/vendor/regulatoryComplianceSlice";
import { toast } from "react-toastify";
import DocumentPreview from "../../component/DocumentPreview";
import { server } from "./../../App";

const initialActions = {
  search: "",
};

const initialPagination = {
  limit: 10,
  page: 1,
  total: "",
  totalPages: "",
};
const RegulatoryCompliance = () => {
  const [show, setShow] = useState(false);
  const [id, setId] = useState("");

  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search.trim(), 300);

  const [regulatoryCompliance, setRegulatoryCompliance] = useState([]);
  const [action, setAction] = useState(initialActions);
  const [pagination, setPagination] = useState(initialPagination);

  const { data, isSuccess, isLoading, isError, error, isFetching } =
    useGetRegulatoryComplianceQuery({ ...pagination, ...action });

  // delete query
  const [deleteRegulatoryCompliance, { isLoading: isDeleteLoading }] =
    useDeleteRegulatoryComplianceMutation();

  useEffect(() => {
    if (isSuccess && data?.data) {
      setRegulatoryCompliance(data.data.complianceRecords);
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
      const response = await deleteRegulatoryCompliance(id).unwrap();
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

  const handleClose = () => setShow(false);

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div>
            <div className="d-flex flex-wrap align-items-center justify-content-between">
              <div className="mb-2 total">
                Total Seat Availability: {pagination?.total}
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
                </ul>
              </div>
            </div>
            <div className="table m-0">
              <table>
                <thead>
                  <tr>
                    <th>Sr.No.</th>
                    <th>Vehicle License Number</th>
                    <th>Registration Document</th>
                    <th>License Document</th>
                    <th>Insurance Document</th>
                    <th>Safety Check Document</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <SkeletonLoading length={8} />
                  ) : regulatoryCompliance.length > 0 ? (
                    regulatoryCompliance.map((item, i) => (
                      <tr>
                        <td>
                          {" "}
                          {(pagination.page - 1) * pagination.limit + i + 1}
                        </td>
                        <td className="text-nowrap">
                          {item?.license_number || ""}
                        </td>
                        <td>
                          {item?.registration_document && (
                            <DocumentPreview
                              size="small"
                              preview={`${server}${item?.registration_document}`}
                            />
                          )}
                        </td>
                        <td>
                          {item?.license_document && (
                            <DocumentPreview
                              size="small"
                              preview={`${server}${item?.license_document}`}
                            />
                          )}
                        </td>
                        <td>
                          {item?.insurance_document && (
                            <DocumentPreview
                              size="small"
                              preview={`${server}${item?.insurance_document}`}
                            />
                          )}
                        </td>
                        <td>
                          {item?.safety_check_document && (
                            <DocumentPreview
                              size="small"
                              preview={`${server}${item?.safety_check_document}`}
                            />
                          )}
                        </td>
                        <td>{item?.compliance_status || ""}</td>

                        <td>
                          <div className="actionBtn d-flex">
                            <NavLink
                              to={`/regulatory-compliance/edit/${item.id}`}
                              className="me-2"
                            >
                              <Button title="Edit" className="rounded-circle">
                                <FiEdit />
                              </Button>
                            </NavLink>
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
                      <td colSpan="12">
                        <div>
                          <span>No record found</span>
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
                  selectedPage={pagination.page}
                />
              </li>
            </ul>
          </div>
        </div>
      </div>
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

export default RegulatoryCompliance;
