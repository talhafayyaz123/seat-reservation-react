import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { IoAddCircleOutline, IoCloseSharp } from "react-icons/io5";
import { RiDeleteBin5Line } from "react-icons/ri";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Spacer from "../assets/images/spacer.png";
import VehicleAdded from "../component/VehicleAdded";
import "./AddVehicle.scss";

import DocumentPreview from "../component/DocumentPreview";
import {
  useGetDataQuery,
  useGetModelsQuery,
} from "../store/api/configurationSlice";
import {
  useAddVehiclesMutation,
  useGetVehicleDetailsQuery,
  useUpdateVehiclesMutation,
} from "../store/api/vendor/vehiclesSlice";
import { multiPartData2 } from "../utils";
import { capitalizeFirstLetter } from "../utils/dateAndTimeConversion";
import { server } from "./../App copy";

const initialState = {
  make: "",
  model: "",
  color: "",
  year: "",
  vehicle_type: "",
  license_number: "",
  vehicle_images: [],
  seat: "",
  vin: "",
  insurance_documents: "",
  permit_documents: "",
  current_mileage: "",
  fare_rate: "",
  description: "",
  vehicle_condition: "",
  tyre_condition: "",
};

const previewInitialState = {
  imagesReview: [],
  insurance_preview: "",
  insurance_preview_name: "",
  permit_preview: "",
  permit_preview_name: "",
};

const AddVehicle = ({ redirect }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [show, setShow] = useState(false);
  const [vehicleInfo, setVehicleInfo] = useState({
    years: [],
    makes: [],
    models: [],
    colors: [],
    types: [],
  });
  const [formData, setFormData] = useState(initialState);
  const [preview, setPreview] = useState(previewInitialState);

  const [errors, setErrors] = useState({});
  // addVehicles query
  const [addVehicles, { isLoading }] = useAddVehiclesMutation();
  // UPDATE Vehicles query
  const [updateVehicles, { isLoading: isUpdateLoading }] =
    useUpdateVehiclesMutation();

  // get queries
  const { data: yearsData, isSuccess: isSuccessYears } = useGetDataQuery({
    endPoint: "vehicle-year",
  });

  const { data: makesData, isSuccess: isSuccessMakes } = useGetDataQuery({
    endPoint: "vehicle-make",
  });

  const { data: modelData, isSuccess: isSuccessModel } = useGetModelsQuery(
    formData.make,
    { skip: !formData.make }
  );

  const { data: colorData, isSuccess: isSuccessColor } = useGetDataQuery({
    endPoint: "vehicle-color",
  });

  const { data: typeData, isSuccess: isSuccessType } = useGetDataQuery({
    endPoint: "vehicle-type",
  });

  const { data: vehicleDetailData, isSuccess: isSuccessVehicleDetail } =
    useGetVehicleDetailsQuery(id, { skip: !id });

  useEffect(() => {
    if (isSuccessYears && yearsData?.data) {
      setVehicleInfo((prev) => ({ ...prev, years: yearsData.data.years }));
    }
    if (isSuccessMakes && makesData?.data) {
      setVehicleInfo((prev) => ({ ...prev, makes: makesData.data.makes }));
    }
    if (isSuccessModel && modelData?.data) {
      setVehicleInfo((prev) => ({ ...prev, models: modelData.data.models }));
    }
    if (isSuccessColor && colorData?.data) {
      setVehicleInfo((prev) => ({ ...prev, colors: colorData.data.colors }));
    }
    if (isSuccessType && typeData?.data) {
      setVehicleInfo((prev) => ({ ...prev, types: typeData.data.types }));
    }
  }, [
    isSuccessYears,
    yearsData,
    isSuccessMakes,
    makesData,
    isSuccessModel,
    modelData,
    isSuccessColor,
    colorData,
    isSuccessType,
    typeData,
  ]);

  useEffect(() => {
    if (isSuccessVehicleDetail && vehicleDetailData?.data) {
      setFormData({
        make: vehicleDetailData.data?.make?.id || "",
        model: vehicleDetailData.data?.model?.id || "",
        color: vehicleDetailData.data?.color?.id || "",
        year: vehicleDetailData.data?.year?.id || "",
        vehicle_type: vehicleDetailData.data?.vehicle_type?.id || "",
        license_number: vehicleDetailData.data.license_number || "",
        vehicle_images:
          vehicleDetailData?.data?.images?.map((img) => img.url) || [],
        seat: vehicleDetailData.data.seat || "",
        vin: vehicleDetailData.data.vin || "",
        insurance_documents: vehicleDetailData.data.insurance_documents || "",
        permit_documents: vehicleDetailData.data.permit_documents || "",
        current_mileage: vehicleDetailData.data.current_mileage || "",
        fare_rate: vehicleDetailData.data.fare_rate || "",
        description: vehicleDetailData.data.description || "",
        vehicle_condition: vehicleDetailData.data.vehicle_condition || "",
        tyre_condition: vehicleDetailData.data.tyre_condition || "",
      });

      setPreview((prev) => ({
        ...prev,
        imagesReview: vehicleDetailData?.data?.images?.map(
          (img) => `${server}/${img.url}`
        ),
      }));
    }
  }, [vehicleDetailData, isSuccessVehicleDetail]);

  const handleClose = () => {
    setShow(false);
    navigate(redirect);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    setErrors((prev) => ({
      ...prev,
      [name]: value
        ? ""
        : `${capitalizeFirstLetter(name.replace("_", " "))} is required`,
    }));
  };

  // const fileHandler = (e) => {
  //   const file = e.target.files;
  //   const test = e.target.files[0];
  //   if (test) {
  //     if (
  //       test.type === "image/jpeg" ||
  //       test.type === "image/jpg" ||
  //       test.type === "image/png"
  //     ) {
  //       for (let i = 0; i < file.length; i++) {
  //         preview.imagesReview.push(URL.createObjectURL(file[i]));
  //         formData.images.push(file[i]);
  //       }
  //       setPreview((prev) => ({ ...prev, imagesReview }));
  //       setFormData((prev) => ({ ...prev, images }));
  //     } else {
  //       toast.error(
  //         "Only formats are allowed: jpeg, jpg, png, pdf, doc, docx files",
  //         {
  //           position: toast.POSITION.TOP_RIGHT,
  //         }
  //       );
  //     }
  //   }
  // };

  const fileHandler = (e) => {
    const files = Array.from(e.target.files);
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];

    const validFiles = [];
    const previewURLs = [];

    files.forEach((file) => {
      if (allowedTypes.includes(file.type)) {
        validFiles.push(file);
        if (file.type.startsWith("image/")) {
          previewURLs.push(URL.createObjectURL(file));
        }
      }
    });

    if (validFiles.length > 0) {
      setFormData((prev) => ({
        ...prev,
        vehicle_images: [...prev.vehicle_images, ...validFiles],
      }));

      setErrors((prev) => ({
        ...prev,
        vehicle_images: "",
      }));

      setPreview((prev) => ({
        ...prev,
        imagesReview: [...prev.imagesReview, ...previewURLs],
      }));
    } else {
      toast.error("Only these file formats are allowed: jpeg, jpg, png", {
        position: toast.POSITION.TOP_RIGHT,
      });
    }
  };

  const deleteImage = (i) => {
    setFormData((prev) => {
      const updatedImages = prev.vehicle_images.filter(
        (_, index) => index !== i
      );

      // Set error only if all images are deleted
      if (updatedImages.length === 0) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          vehicle_images: "At least one image is required.",
        }));
      } else {
        setErrors((prevErrors) => ({
          ...prevErrors,
          vehicle_images: "", // Clear the error
        }));
      }

      return {
        ...prev,
        vehicle_images: updatedImages,
      };
    });

    // Revoke object URL to prevent memory leaks
    URL.revokeObjectURL(preview.imagesReview[i]);

    setPreview((prev) => ({
      ...prev,
      imagesReview: prev.imagesReview.filter((_, index) => index !== i),
    }));
  };

  const insuranceFileHandler = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (
        file.type === "image/jpeg" ||
        file.type === "image/jpg" ||
        file.type === "image/png" ||
        file.type === "application/pdf" ||
        file.type === "application/msword" ||
        file.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ) {
        const preview = URL.createObjectURL(file);
        setFormData((prev) => ({
          ...prev,
          insurance_documents: file,
        }));

        setErrors((prev) => ({
          ...prev,
          insurance_documents: "",
        }));

        setPreview((prev) => ({
          ...prev,
          insurance_preview: preview,
          insurance_preview_name: file.name,
        }));
      } else {
        toast.error(
          "Only formats are allowed: jpeg, jpg, png, pdf, doc, docx files",
          {
            position: toast?.POSITION?.TOP_RIGHT,
          }
        );
      }
    }
  };

  const clearInsurance = () => {
    // Revoke object URL if it exists to prevent memory leaks
    if (preview.insurance_preview) {
      URL.revokeObjectURL(preview.insurance_preview);
    }

    setFormData((prev) => ({
      ...prev,
      insurance_documents: "",
    }));

    setErrors((prev) => ({
      ...prev,
      insurance_documents: "Insurance documents is required",
    }));

    setPreview((prev) => ({
      ...prev,
      insurance_preview: "",
      insurance_preview_name: "",
    }));
  };

  const permitFileHandler = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (
        file.type === "image/jpeg" ||
        file.type === "image/jpg" ||
        file.type === "image/png" ||
        file.type === "application/pdf" ||
        file.type === "application/msword" ||
        file.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ) {
        const preview = URL.createObjectURL(file);
        setFormData((prev) => ({
          ...prev,
          permit_documents: file,
        }));

        setErrors((prev) => ({
          ...prev,
          permit_documents: "",
        }));

        setPreview((prev) => ({
          ...prev,
          permit_preview: preview,
          permit_preview_name: file.name,
        }));
      } else {
        toast.error(
          "Only formats are allowed: jpeg, jpg, png, pdf, doc, docx files",
          {
            position: toast?.POSITION?.TOP_RIGHT,
          }
        );
      }
    }
  };

  const clearPermit = () => {
    // Revoke object URL if it exists to prevent memory leaks
    if (preview.insurance_preview) {
      URL.revokeObjectURL(preview.insurance_preview);
    }

    setFormData((prev) => ({
      ...prev,
      permit_documents: "",
    }));

    setErrors((prev) => ({
      ...prev,
      permit_documents: "Permit documents is required",
    }));

    setPreview((prev) => ({
      ...prev,
      permit_preview: "",
      permit_preview_name: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (key === "vehicle_images") {
        if (!value || value.length === 0) {
          newErrors.vehicle_images = "At least one image is required.";
        } else if (value.length > 10) {
          newErrors.vehicle_images = "You can upload a maximum of 10 images.";
        }
      }

      if (!value)
        newErrors[key] = `${capitalizeFirstLetter(
          key.replace("_", " ")
        )} is required`;
    });
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email format";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    toast.dismiss();
    const data = multiPartData2(formData);
    try {
      let response;
      id
        ? (response = await updateVehicles({ data, id }).unwrap())
        : (response = await addVehicles(data).unwrap());

      if (response.statusCode === 200 || response.statusCode === 201) {
        // toast.success(response.message);
        setShow(true);
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  const handleReset = () => {
    setFormData(initialState);
    setPreview(previewInitialState);
  };

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          {/* <header className="dbHeader d-flex align-items-center justify-content-between">
            <div className="dbHd">Add Vehicle</div>
            <DashboardTopRight />
          </header> */}
          <div className="outerBox">
            <div className="dbSubHd mb-3">Add Vehicle Details</div>
            <ul className="addImg d-flex flex-wrap p-0">
              {preview.imagesReview && preview.imagesReview.length !== 0 ? (
                <>
                  {preview.imagesReview.map((image, index) => (
                    <li key={index} className="col-12 col-sm-4">
                      <div className="upload d-flex align-items-center justify-content-center flex-column">
                        <span>
                          <img src={image} alt="" />
                          <Button
                            className="editBtn"
                            onClick={() => deleteImage(index)}
                          >
                            <RiDeleteBin5Line />
                          </Button>
                        </span>
                      </div>
                    </li>
                  ))}
                </>
              ) : (
                ""
              )}
              <li className="col-12 col-sm-4">
                <div className="upload d-flex align-items-center justify-content-center flex-column">
                  <img src={Spacer} alt="" />
                  <div className="addBtn text-center">
                    <IoAddCircleOutline className="addicon mb-2" />
                    Add Vehicle Image
                  </div>
                  <input
                    type="file"
                    className="file"
                    onChange={fileHandler}
                    onClick={(e) => (e.target.value = null)}
                    accept=".png, .jpg, .jpeg"
                    multiple
                  />
                </div>
              </li>
            </ul>
            <div className="mb-2">
              {errors?.vehicle_images && (
                <span style={{ color: "red" }}>{errors.vehicle_images}</span>
              )}
            </div>
            <ul className="form d-flex flex-wrap p-0 pt-2">
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">License Plate</label>
                <input
                  type="text"
                  className="formInput"
                  name="license_number"
                  value={formData.license_number}
                  onChange={handleChange}
                />
                {errors?.license_number && (
                  <span style={{ color: "red" }}>{errors.license_number}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Year</label>
                <select
                  className="formSelect"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  {vehicleInfo.years?.length > 0
                    ? vehicleInfo.years?.map((item, i) => (
                        <option value={item.id} key={i}>
                          {item.name}
                        </option>
                      ))
                    : ""}
                </select>
                {errors?.year && (
                  <span style={{ color: "red" }}>{errors.year}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Make</label>
                <select
                  className="formSelect"
                  name="make"
                  value={formData.make}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  {vehicleInfo.makes?.length > 0
                    ? vehicleInfo.makes?.map((item, i) => (
                        <option value={item.id} key={i}>
                          {item.name}
                        </option>
                      ))
                    : ""}
                </select>
                {errors?.make && (
                  <span style={{ color: "red" }}>{errors.make}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Model</label>
                <select
                  className="formSelect"
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                >
                  <option>Select</option>
                  {vehicleInfo.models?.length > 0
                    ? vehicleInfo.models?.map((item, i) => (
                        <option value={item.id} key={i}>
                          {item.name}
                        </option>
                      ))
                    : ""}
                </select>
                {errors?.model && (
                  <span style={{ color: "red" }}>{errors.model}</span>
                )}
              </li>
              {/* <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Trim</label>
                <select className="formSelect">
                  <option>Select</option>
                </select>
              </li> */}
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Color</label>
                <select
                  className="formSelect"
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  {vehicleInfo.colors?.length > 0
                    ? vehicleInfo.colors?.map((item, i) => (
                        <option value={item.id} key={i}>
                          {item.name}
                        </option>
                      ))
                    : ""}
                </select>
                {errors?.color && (
                  <span style={{ color: "red" }}>{errors.color}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Seat</label>
                <input
                  type="number"
                  className="formInput"
                  name="seat"
                  value={formData.seat}
                  onChange={handleChange}
                />
                {errors?.seat && (
                  <span style={{ color: "red" }}>{errors.seat}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Current Mileage</label>
                <input
                  type="text"
                  className="formInput"
                  name="current_mileage"
                  value={formData.current_mileage}
                  onChange={handleChange}
                />
                {errors?.current_mileage && (
                  <span style={{ color: "red" }}>{errors.current_mileage}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">VIN</label>
                <input
                  type="text"
                  className="formInput"
                  name="vin"
                  value={formData.vin}
                  onChange={handleChange}
                />
                {errors?.vin && (
                  <span style={{ color: "red" }}>{errors?.vin}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Vehicle Type</label>
                <select
                  className="formSelect"
                  name="vehicle_type"
                  value={formData.vehicle_type}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  {vehicleInfo.types?.length > 0
                    ? vehicleInfo.types?.map((item, i) => (
                        <option value={item.id} key={i}>
                          {item.name}
                        </option>
                      ))
                    : ""}
                </select>
                {errors?.vehicle_type && (
                  <span style={{ color: "red" }}>{errors?.vehicle_type}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Condition</label>
                <input
                  type="text"
                  className="formInput"
                  name="vehicle_condition"
                  value={formData.vehicle_condition}
                  onChange={handleChange}
                />
                {errors?.vehicle_condition && (
                  <span style={{ color: "red" }}>
                    {errors?.vehicle_condition}
                  </span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Tyre Condition</label>
                <input
                  type="text"
                  className="formInput"
                  name="tyre_condition"
                  value={formData.tyre_condition}
                  onChange={handleChange}
                />
                {errors?.tyre_condition && (
                  <span style={{ color: "red" }}>{errors?.tyre_condition}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Vehicle Rate</label>
                <input
                  type="number"
                  className="formInput"
                  name="fare_rate"
                  value={formData.fare_rate}
                  onChange={handleChange}
                />
                {errors?.fare_rate && (
                  <span style={{ color: "red" }}>{errors?.fare_rate}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Insurance Document</label>
                {formData.insurance_documents && (
                  <span className="m-2" onClick={clearInsurance}>
                    <RiDeleteBin5Line />
                  </span>
                )}
                {!formData.insurance_documents && (
                  <div className="uplaodBox d-flex align-items-center">
                    <Button className="btn">
                      Upload
                      <input
                        type="file"
                        className="file"
                        onChange={insuranceFileHandler}
                        onClick={(e) => (e.target.value = null)}
                        accept=".png, .jpg, .jpeg .doc .docx"
                      />
                    </Button>
                    {/* {InsuranceDocument !== "" && (
                      <div className="ms-2"> {InsuranceDocument}.</div>
                    )} */}
                  </div>
                )}
                <DocumentPreview preview={preview.insurance_preview} />
                {errors?.insurance_documents && (
                  <span style={{ color: "red" }}>
                    {errors.insurance_documents}
                  </span>
                )}
              </li>

              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">DOT #/Permit</label>
                {formData.permit_documents && (
                  <span className="m-2" onClick={clearPermit}>
                    <RiDeleteBin5Line />
                  </span>
                )}
                {!formData.permit_documents && (
                  <div className="uplaodBox d-flex align-items-center">
                    <Button className="btn">
                      Upload
                      <input
                        type="file"
                        className="file"
                        onChange={permitFileHandler}
                        onClick={(e) => (e.target.value = null)}
                        accept=".png, .jpg, .jpeg .doc .docx"
                      />
                    </Button>
                    {/* {Permit !== "" && <div className="ms-2"> {Permit}.</div>} */}
                  </div>
                )}
                <DocumentPreview preview={preview.permit_preview} />
                {errors?.permit_documents && (
                  <span style={{ color: "red" }}>
                    {errors.permit_documents}
                  </span>
                )}
              </li>
              <li className="col-12">
                <label className="filedHd">Other Conditions</label>
                <textarea
                  rows="5"
                  cols="5"
                  className="formInput"
                  placeholder="Enter Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                ></textarea>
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
        <VehicleAdded onClose={handleClose} id={id} />
      </Modal>
    </>
  );
};
export default AddVehicle;
