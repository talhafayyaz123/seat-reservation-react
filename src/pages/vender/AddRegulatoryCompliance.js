import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  useCreateRegulatoryComplianceMutation,
  useGetRegulatoryComplianceDetailsQuery,
  useUpdateRegulatoryComplianceMutation,
} from "../../store/api/vendor/regulatoryComplianceSlice";
import { useGetAllVehiclesQuery } from "../../store/api/vendor/vehiclesSlice";
import { capitalizeFirstLetter } from "../../utils/dateAndTimeConversion";
import "./../AddVehicle.scss";
import { RiDeleteBin5Line } from "react-icons/ri";
import DocumentPreview from "../../component/DocumentPreview";
import { multiPartData2 } from "./../../utils";
import { Modal } from "react-bootstrap";
import { IoCloseSharp } from "react-icons/io5";
import CreateModal from "../../component/Model/CreateModel";
import { server } from "../../App";
import { connectSocketWithUserId, sendRegulatoryCompliance, socket } from "../../utils/socket.js";
import { useDispatch, useSelector } from "react-redux"; 
const initialState = {
  vehicle_id: "",
  registration_document: "",
  license_document: "",
  insurance_document: "",
  safety_check_document: "",
};

const previewInitialState = {
  registration_document: "",
  registration_document_name: "",
  license_document: "",
  license_document_name: "",
  insurance_document: "",
  insurance_document_name: "",
  safety_check_document: "",
  safety_check_document_name: "",
};

const isValidFileType = (file) => {
  const allowedTypes = ["application/pdf"];
  return allowedTypes.includes(file.type);
};

const AddRegulatoryCompliance = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [formData, setFormData] = useState(initialState);
  const [preview, setPreview] = useState(previewInitialState);
  const [vehicles, setVehicles] = useState([]);

  const [errors, setErrors] = useState({});

  const { data, isSuccess } = useGetAllVehiclesQuery({});

  // Create New Driver query
  const [createRegulatoryCompliance, { isLoading }] =
    useCreateRegulatoryComplianceMutation();
  // Update New Driver query
  const [updateRegulatoryCompliance, { isLoading: isUpdateLoading }] =
    useUpdateRegulatoryComplianceMutation();

  const { data: complianceData, isSuccess: isSuccessCompliance } =
    useGetRegulatoryComplianceDetailsQuery(id, { skip: !id });

  useEffect(() => {
    if (isSuccess && data?.data) {
      setVehicles(data.data.vehicles);
    }
  }, [data, isSuccess]);

  useEffect(() => {
    if (isSuccessCompliance && complianceData?.data) {
      setFormData({
        vehicle_id: complianceData?.data?.vehicle_id,
        registration_document: complianceData?.data?.registration_document,
        license_document: complianceData?.data?.license_document,
        insurance_document: complianceData?.data?.insurance_document,
        safety_check_document: complianceData?.data?.safety_check_document,
      });

      setPreview({
        registration_document:
          server + complianceData?.data?.registration_document,
        license_document: server + complianceData?.data?.license_document,
        insurance_document: server + complianceData?.data?.insurance_document,
        safety_check_document:
          server + complianceData?.data?.safety_check_document,
      });
    }
  }, [complianceData, isSuccessCompliance]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    setErrors((prev) => ({
      ...prev,
      [name]: value
        ? ""
        : `${capitalizeFirstLetter(
            name === "vehicle_id" ? "Vehicle" : name.replace(/_/g, " ")
          )} is required`,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    Object.entries(formData).forEach(([key, value]) => {
      if (typeof value === "object" && value !== null) {
        // Handle nested address object
        Object.entries(value).forEach(([subKey, subValue]) => {
          if (!subValue || subValue?.trim() === "") {
            newErrors[subKey] = `${capitalizeFirstLetter(
              subKey === "vehicle_id" ? "Vehicle" : subKey.replace(/_/g, " ")
            )} is required`;
          }
        });
      } else {
        if (
          value === null ||
          value === undefined ||
          (typeof value === "string" && value.trim() === "")
        ) {
          newErrors[key] = `${capitalizeFirstLetter(
            key === "vehicle_id" ? "Vehicle" : key.replace(/_/g, " ")
          )} is required`;
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const { user } = useSelector((state) => state.UserReducer);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (user && (user.id || user._id)) {
          connectSocketWithUserId(user.id || user._id);
    }
     toast.dismiss();
    const data = multiPartData2(formData);
    try {
      let response;
      id
        ? (response = await updateRegulatoryCompliance({
            data,
            id,
          }).unwrap())
        : (response = await createRegulatoryCompliance(data).unwrap());

      if (response.statusCode === 200 || response.statusCode === 201) {
        if (user && (user.id || user._id)) {
          sendRegulatoryCompliance({ createdBy:user?.createdBy , complianceStatus: 'true' });
        }
        setShow(true);
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  const handleReset = () => {
    setFormData(initialState);
  };

  const handleClose = () => {
    setShow(false);
    navigate("/regulatory-compliance");
  };

  // General file handler to handle file uploads for any field
  const handleFileUpload = (field, e) => {
    const file = e.target.files[0];
    const maxSize = 2 * 1024 * 1024; // 5 MB in bytes
    if (file && isValidFileType(file)) {
      const previewUrl = URL.createObjectURL(file);

      if (file.size > maxSize) {
        toast.error("File size should not exceed 5 MB", {
          position: toast?.POSITION?.TOP_RIGHT,
        });
        return;
      }

      setFormData((prev) => ({
        ...prev,
        [field]: file,
      }));
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
      setPreview((prev) => ({
        ...prev,
        [`${field}`]: previewUrl,
        [`${field}_name`]: file.name,
      }));
    } else {
      toast.error("Only PDF files are allowed", {
        position: toast?.POSITION?.TOP_RIGHT,
      });
    }
  };

  // General clear handler to clear the document and reset errors and previews
  const clearFile = (field) => {
    if (preview[field]) {
      URL.revokeObjectURL(preview[field]); // Revoke the preview URL to prevent memory leaks
    }

    setFormData((prev) => ({
      ...prev,
      [field]: "",
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: `${capitalizeFirstLetter(field.replace(/_/g, " "))} is required`,
    }));

    setPreview((prev) => ({
      ...prev,
      [field]: "",
      [`${field}_name`]: "",
    }));
  };

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div className="outerBox">
            {/* <div className="dbSubHd mb-3">Seat Availability Info</div> */}
            <ul className="form d-flex flex-wrap p-0 pb-5">
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Select Vehicle</label>
                <select
                  name="vehicle_id"
                  className="formSelect"
                  value={formData.vehicle_id}
                  onChange={handleChange}
                >
                  <option value="">----------------</option>
                  {vehicles.map((item, i) => (
                    <option value={item.id} key={i}>
                      {item.vehicle_type.name} ({item.license_number})
                    </option>
                  ))}
                </select>
                {errors?.vehicle_id && (
                  <span style={{ color: "red" }}>{errors?.vehicle_id}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Registration Document</label>
                {formData.registration_document && (
                  <span
                    className="m-2"
                    onClick={() => clearFile("registration_document")}
                  >
                    <RiDeleteBin5Line />
                  </span>
                )}
                {!formData.registration_document && (
                  <div className="uplaodBox d-flex align-items-center">
                    <Button className="btn">
                      Upload
                      <input
                        type="file"
                        className="file"
                        onChange={(e) =>
                          handleFileUpload("registration_document", e)
                        }
                        onClick={(e) => (e.target.value = null)}
                        accept=".pdf"
                      />
                    </Button>
                  </div>
                )}
                <DocumentPreview preview={preview.registration_document} />
                {errors?.registration_document && (
                  <span style={{ color: "red" }}>
                    {errors.registration_document}
                  </span>
                )}
              </li>

              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">License Document</label>
                {formData.license_document && (
                  <span
                    className="m-2"
                    onClick={() => clearFile("license_document")}
                  >
                    <RiDeleteBin5Line />
                  </span>
                )}
                {!formData.license_document && (
                  <div className="uplaodBox d-flex align-items-center">
                    <Button className="btn">
                      Upload
                      <input
                        type="file"
                        className="file"
                        onChange={(e) =>
                          handleFileUpload("license_document", e)
                        }
                        onClick={(e) => (e.target.value = null)}
                        accept=".pdf"
                      />
                    </Button>
                  </div>
                )}
                <DocumentPreview preview={preview.license_document} />
                {errors?.license_document && (
                  <span style={{ color: "red" }}>
                    {errors.license_document}
                  </span>
                )}
              </li>

              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Insurance Document</label>
                {formData.insurance_document && (
                  <span
                    className="m-2"
                    onClick={() => clearFile("insurance_document")}
                  >
                    <RiDeleteBin5Line />
                  </span>
                )}
                {!formData.insurance_document && (
                  <div className="uplaodBox d-flex align-items-center">
                    <Button className="btn">
                      Upload
                      <input
                        type="file"
                        className="file"
                        onChange={(e) =>
                          handleFileUpload("insurance_document", e)
                        }
                        onClick={(e) => (e.target.value = null)}
                        accept=".pdf"
                      />
                    </Button>
                  </div>
                )}
                <DocumentPreview preview={preview.insurance_document} />
                {errors?.insurance_document && (
                  <span style={{ color: "red" }}>
                    {errors.insurance_document}
                  </span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Safety Check Document</label>
                {formData.safety_check_document && (
                  <span
                    className="m-2"
                    onClick={() => clearFile("safety_check_document")}
                  >
                    <RiDeleteBin5Line />
                  </span>
                )}
                {!formData.safety_check_document && (
                  <div className="uplaodBox d-flex align-items-center">
                    <Button className="btn">
                      Upload
                      <input
                        type="file"
                        className="file"
                        onChange={(e) =>
                          handleFileUpload("safety_check_document", e)
                        }
                        onClick={(e) => (e.target.value = null)}
                        accept=".pdf"
                      />
                    </Button>
                  </div>
                )}
                <DocumentPreview preview={preview.safety_check_document} />
                {errors?.safety_check_document && (
                  <span style={{ color: "red" }}>
                    {errors.safety_check_document}
                  </span>
                )}
              </li>
            </ul>

            <div className="pt-4">
              <Button className="smallBtn cancel me-3" onClick={handleReset}>
                Reset
              </Button>
              <Button
                className="smallBtn auto"
                onClick={handleSubmit}
                disabled={isLoading || isUpdateLoading}
              >
                {isLoading || isUpdateLoading ? (
                  <div className="spinner-border" role="status">
                    <span className="sr-only p-0"></span>
                  </div>
                ) : (
                  "Submit"
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Modal show={show}>
        <Button className="closePopup" onClick={handleClose}>
          <IoCloseSharp />
        </Button>
        <CreateModal
          title={`Regulatory Compliance ${
            id ? "Updated" : "Added"
          } Successfully!`}
          text={`${
            id
              ? "Regulatory Compliance have been updated."
              : "Regulatory Compliance have been added."
          }`}
          onClose={handleClose}
        />
      </Modal>
    </>
  );
};

export default AddRegulatoryCompliance;
