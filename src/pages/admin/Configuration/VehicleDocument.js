import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import { FiEdit } from "react-icons/fi";
import { IoIosAddCircle, IoMdCheckboxOutline } from "react-icons/io";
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
import CreateModal from "./../../../component/Model/CreateModel";
import AdminPagination from "../../../component/pagination/AdminPagination";
import {
  useGetRegulatoryComplianceQuery,
  useUpdateRegulatoryComplianceMutation,
} from "../../../store/api/vendor/regulatoryComplianceSlice";
import { useDebounce } from "use-debounce";
import DocumentPreview from "../../../component/DocumentPreview";
import { server } from "../../../App";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { toast } from "react-toastify";
import { sendNotificationToUser } from "../../../utils/socket";

const initialActions = {
  search: "",
};

const initialPagination = {
  limit: 10,
  page: 1,
  total: "",
  totalPages: "",
};

const initialState = { id: "", compliance_status: "", description: "" };

const VehicleDocument = () => {
  const [show, setShow] = useState(false);
  const [visible, setVisible] = useState(false);
  const [search, setSearch] = useState("");
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState(initialState);

  const [regulatoryCompliance, setRegulatoryCompliance] = useState([]);
  const [action, setAction] = useState(initialActions);
  const [pagination, setPagination] = useState(initialPagination);

  const [updateRegulatoryCompliance, { isLoading: isUpdateLoading }] =
    useUpdateRegulatoryComplianceMutation();

  const { data, isSuccess, isLoading, isError, error, isFetching } =
    useGetRegulatoryComplianceQuery({
      ...pagination,
      ...action,
      endPoint: "all-compliances",
      method: "Post",
    });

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

  const handleSearch = () => {
    setAction((prev) => ({
      ...prev,
      search: search.trim(),
    }));
  };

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

  const handleLimitChange = (limit) => {
    setPagination((prev) => ({
      ...prev,
      limit,
      page: 1,
    }));
  };

  const handleEdit = (data) => {
    setShow(true);
    setFormData({ id: data.id, compliance_status: data.compliance_status, vendor_id: data.vendor_id });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    toast.dismiss();

    if (!formData.compliance_status) {
      setErrors((prev) => ({
        ...prev,
        compliance_status: "Compliance status is required",
      }));
      return;
    }
    const { id, ...rest } = formData;
    try {
      let response = await updateRegulatoryCompliance({
        data: {
         ...rest,
         is_admin: 1, 
        },
        id,
      }).unwrap();

      if (response.statusCode === 200 || response.statusCode === 201) {
      
          sendNotificationToUser({
        to: rest.vendor_id,
        type: "compliance_status_update", 
      });
        setVisible(true);
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  const handleClose = () => {
    setShow(false);
    setVisible(false);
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
                            <Button
                              title="Edit"
                              className="rounded-circle me-2"
                              onClick={() => handleEdit(item)}
                            >
                              <FiEdit />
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
            <li>
              {/* Math.ceil(driverList?.pagination_data?.total / 10) */}
              <div className="vendor-school-footer d-flex justify-content-between align-items-center p-3">
                {/* Left Section */}
                <div className="d-flex align-items-center gap-3"></div>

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
        <Button className="closePopup" onClick={handleClose}>
          <IoCloseSharp />
        </Button>
        <div className="popupBox p-3 p-md-5">
          <div style={{ display: visible ? "none" : "block" }}>
            <h2 className="text-center fpHd mb-3">Verification</h2>
            <ul className="form p-0 m-0">
              <li>
                <label className="filedHd">Select Status</label>
                <select
                  value={formData.compliance_status}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      compliance_status: e.target.value,
                    }))
                  }
                  className="formSelect"
                >
                  <option value="">Select</option>
                  <option value="pending">Pending</option>
                  <option value="verified">Verified</option>
                  <option value="rejected">Rejected</option>
                </select>

                {errors?.compliance_status && (
                  <span style={{ color: "red" }}>
                    {errors?.compliance_status}
                  </span>
                )}
              </li>
              <li>
                <label className="filedHd">Comment</label>
                <textarea
                  className="formInput"
                  placeholder="Description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                />
              </li>

              <li className="d-flex">
                <div className="col-6 pe-2 pt-2">
                  <Button
                    className="smallBtn full cancel"
                    onClick={handleClose}
                  >
                    Cancel
                  </Button>
                </div>
                <div className="col-6 ps-2 pt-2">
                  <Button
                    className="smallBtn full"
                    onClick={handleSubmit}
                    disabled={isUpdateLoading}
                  >
                    {isUpdateLoading ? (
                      <div className="spinner-border" role="status">
                        <span className="sr-only p-0"></span>
                      </div>
                    ) : (
                      "Submit"
                    )}
                  </Button>
                </div>
              </li>
            </ul>
          </div>
          <div style={{ display: visible ? "block" : "none" }}>
            <div className="text-center mb-3 checkIcon">
              <IoMdCheckboxOutline />
            </div>
            <div className="text-center mb-3 deleteHd">
              Document Verification has been successfully added!
            </div>
            <div className="text-center mb-4">
              The details of your Document Verification have been successfully
              saved.
            </div>
            <div className="text-center">
              <Button className="smallBtn cancel me-3" onClick={handleClose}>
                Close
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default VehicleDocument;
