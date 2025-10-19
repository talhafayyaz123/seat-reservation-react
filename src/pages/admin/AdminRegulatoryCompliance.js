import { useEffect, useState } from "react";
import { Modal,Form  } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { BiSolidError } from "react-icons/bi";
import { FiEdit } from "react-icons/fi";
import { IoCloseSharp, IoSearchSharp } from "react-icons/io5";
import { RiDeleteBin6Fill,RiCheckboxCircleFill  } from "react-icons/ri";
import "react-loading-skeleton/dist/skeleton.css";
import ReactPaginate from "react-paginate";
import { NavLink } from "react-router-dom";
import SkeletonLoading from "../../component/SkeletonLoading";
import { useDebounce } from "use-debounce";
import {
  useGetRegulatoryComplianceQuery,
  useChangeRegulatoryComplianceStatusMutation
} from "../../store/api/admin/regulatoryComplianceSlice";

import { toast } from "react-toastify";
import DocumentPreview from "../../component/DocumentPreview";

import { sendNotificationToUser } from "../../utils/socket";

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
  const [comment, setComment] = useState("");

  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 300);

  const [regulatoryCompliance, setRegulatoryCompliance] = useState([]);
  const [action, setAction] = useState(initialActions);
  const [pagination, setPagination] = useState(initialPagination);

   const { data, isSuccess, isLoading, isError, error, isFetching } =
    useGetRegulatoryComplianceQuery({
      ...pagination,
      ...action,
      endPoint: "all-compliances",
      method: "Post",
    });

  const [changeRegulatoryComplianceStatus, { isLoading: isApproveLoading }] = useChangeRegulatoryComplianceStatusMutation();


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

 const handleApproveRequest = async () => {
  toast.dismiss();
  try {
    const response = await changeRegulatoryComplianceStatus({
      id,
      data: { description: comment },
    });
   
    if (response?.data?.success) {
     
      let receiverId=response?.data?.data?.vendor_id;
      sendNotificationToUser({
        to: receiverId,
        type: "compliance_status_update", 
      });

      toast.success(response.data.message || "Compliance approved successfully");
      setComment('');
      handleClose();
    } else {
      toast.error(response?.data?.message || "Failed to approve compliance");
    }
  } catch (err) {
    console.error("Failed to approve compliance:", err);
    toast.error("Failed to approve compliance");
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
                        onChange={(e) => setSearch(e.target.value.trim())}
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
                    <SkeletonLoading length={6} />
                  ) : regulatoryCompliance.length > 0 ? (
                    regulatoryCompliance
                  .filter(item => item.compliance_status !== 'verified')
                  .map((item, i) => (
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
                            </NavLink>
                          <Button
                            title="Verify"
                            className="rounded-circle"
                            onClick={() => handleShow(item.id)}
                          >
                            <RiCheckboxCircleFill style={{ color: "#28a745" }} /> {/* green check */}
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
            
            <div className="text-center mb-4 deleteHd">
                Are you sure you want to approve this request?
            </div>
             {/* Comment Textarea */}
            <Form.Group className="mb-4">
              <Form.Label>Comment</Form.Label>
              
              <Form.Control
                as="textarea"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Enter your remarks here..."
              />
            </Form.Group>
            <div className="text-center">
              <Button className="smallBtn cancel me-3" onClick={handleClose}>
                Cancel
              </Button>
              <Button
                className="smallBtn auto"
                onClick={handleApproveRequest}
                disabled={isApproveLoading }
              >
                {isApproveLoading  ? (
                  <div className="spinner-border" role="status">
                    <span className="sr-only p-0"></span>
                  </div>
                ) : (
                  "Aprove"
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
