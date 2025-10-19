import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import DatePicker from "react-datepicker";
import { FaCalendarAlt } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import CreateModal from "../../component/Model/CreateModel";
import {
  useAddMaintainanceMutation,
  useGetMaintainanceDetailsQuery,
  useUpdateMaintainanceMutation,
} from "../../store/api/vendor/MaintainanceSlice";
import { useGetAllVehiclesQuery } from "../../store/api/vendor/vehiclesSlice";
import {
  capitalizeFirstLetter,
  formatDate,
  formatDateToYMD,
} from "../../utils/dateAndTimeConversion";
import "./../AddVehicle.scss";

const initialState = {
  vehicle_id: "",
  date: "",
  expected_date: "",
  km_miles: "",
  maintenance_type: "",
  description: "",
};

const AddMaintenanceInspection = () => {
  const [formData, setFormData] = useState(initialState);
  const [vehicles, setVehicles] = useState([]);
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const { id } = useParams();

  // Fetch all vehicles
  const { data, isSuccess, isLoading, isError, error, isFetching } =
    useGetAllVehiclesQuery({});

  // Add Maintainance
  const [createMaintainance, { isLoading: isCreateLoading }] =
    useAddMaintainanceMutation();

  // Update Maintainance
  const [updateMaintainance, { isLoading: isUpdateLoading }] =
    useUpdateMaintainanceMutation();

  useEffect(() => {
    if (isSuccess && data?.data) {
      setVehicles(data?.data?.vehicles);
    }
  }, [isSuccess, data]);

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

  const handleChangeDate = (date, fieldName) => {
    const formattedDate = date ? formatDateToYMD(date) : null;

    setFormData((prev) => ({ ...prev, [fieldName]: formattedDate }));

    setErrors((prev) => ({
      ...prev,
      [fieldName]: formattedDate
        ? ""
        : `${capitalizeFirstLetter(fieldName.replace("_", " "))} is required`,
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    toast.dismiss();
    try {
      let response;

      if (id) {
        response = await updateMaintainance({ data: formData, id }).unwrap();
      } else {
        response = await createMaintainance(formData).unwrap();
      }

      if (response.statusCode === 200 || response.statusCode === 201) {
        setShow(true);
      }
    } catch (err) {
      const message =
        err?.data?.message || err.message || "Something went wrong!";
      toast.error(message);
    }
  };

  // Get route schedule details for update
  const {
    data: MaintainanceDetailData,
    isSuccess: isSuccessMaintainanceDetail,
  } = useGetMaintainanceDetailsQuery(id, {
    skip: !id,
  });

  useEffect(() => {
    if (isSuccessMaintainanceDetail && MaintainanceDetailData?.data) {
      const formattedDate = MaintainanceDetailData?.data?.date
        ? formatDate(MaintainanceDetailData.data.date)
        : "";
      const formattedExpectedDate = MaintainanceDetailData?.data?.expected_date
        ? formatDate(MaintainanceDetailData.data.expected_date)
        : "";

      setFormData({
        vehicle_id: MaintainanceDetailData?.data?.vehicle_id || "",
        date: formattedDate || "",
        expected_date: formattedExpectedDate || "",
        km_miles: MaintainanceDetailData?.data?.km_miles || "",
        maintenance_type: MaintainanceDetailData?.data?.maintenance_type || "",
        description: MaintainanceDetailData?.data?.description || "",
      });
    }
  }, [MaintainanceDetailData, isSuccessMaintainanceDetail]);

  const handleReset = () => {
    setFormData(initialState);
  };

  const handleClose = () => {
    setShow(false);
    navigate("/maintenance-and-inspection");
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
                  className="formSelect"
                  value={formData.vehicle_id}
                  onChange={handleChange}
                  name="vehicle_id"
                >
                  <option value="">----------------</option>
                  {vehicles.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.vehicle_type.name} ({item.license_number})
                    </option>
                  ))}
                </select>
                <span style={{ color: "red" }}>
                  {errors && errors?.vehicle_id}
                </span>
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Select Type</label>
                <select
                  className="formSelect"
                  value={formData.maintenance_type}
                  onChange={handleChange}
                  name="maintenance_type"
                >
                  <option value="">----------------</option>
                  <option value="inspection">Inspection</option>
                  <option value="maintenance">Maintenance</option>
                </select>
                <span style={{ color: "red" }}>
                  {errors && errors?.maintenance_type}
                </span>
              </li>
              {/* Date Field */}
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Date</label>
                <div className="position-relative">
                  <DatePicker
                    key="date"
                    name="date"
                    className="formInput"
                    selected={formData.date ? new Date(formData.date) : null}
                    onChange={(e) => handleChangeDate(e, "date")}
                    dateFormat="yyyy-MM-dd"
                    minDate={
                      new Date(new Date().setDate(new Date().getDate() + 1))
                    }
                  />
                  <FaCalendarAlt className="calederIcon" />
                </div>
                <span style={{ color: "red" }}>{errors && errors?.date}</span>
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd"> KM/miles</label>
                <input
                  type="number"
                  className="formInput"
                  name="km_miles"
                  placeholder="KM/miles"
                  value={formData.km_miles}
                  onChange={handleChange}
                />
                <span style={{ color: "red" }}>
                  {errors && errors?.km_miles}
                </span>
              </li>

              {/* Expected Date Field */}
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Expected Date</label>
                <div className="position-relative">
                  <DatePicker
                    name="expected_date"
                    className="formInput"
                    selected={
                      formData.expected_date
                        ? new Date(formData.expected_date)
                        : null
                    }
                    onChange={(e) => handleChangeDate(e, "expected_date")}
                    dateFormat="yyyy-MM-dd"
                    minDate={
                      new Date(new Date().setDate(new Date().getDate() + 1))
                    }
                  />
                  <FaCalendarAlt className="calederIcon" />
                </div>
                <span style={{ color: "red" }}>
                  {errors && errors?.expected_date}
                </span>
              </li>

              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Description</label>
                <textarea
                  className="formInput"
                  placeholder="Description"
                  value={formData.description}
                  name="description"
                  onChange={handleChange}
                />
                <span style={{ color: "red" }}>
                  {errors && errors?.description}
                </span>
              </li>
            </ul>

            <div className="pt-4">
              <Button className="smallBtn cancel me-3" onClick={handleReset}>
                Reset
              </Button>
              <Button
                className="smallBtn auto"
                onClick={handleSubmit}
                disabled={isCreateLoading || isUpdateLoading}
              >
                {isCreateLoading || isUpdateLoading ? (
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
          title={`Maintenance and inspection ${
            id ? "Updated" : "Added"
          } Successfully!`}
          text={`${
            id
              ? "Maintenance and inspection have been updated."
              : "Maintenance and inspection have been added."
          }`}
          onClose={handleClose}
        />
      </Modal>
    </>
  );
};

export default AddMaintenanceInspection;
