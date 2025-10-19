import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { IoCloseSharp } from "react-icons/io5";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import DriverAdded from "../component/DriverAdded";
import {
  useGetCountryStatesQuery,
  useGetDataQuery,
} from "../store/api/configurationSlice";
import {
  useCreateDriverMutation,
  useGetDriverDetailsQuery,
  useUpdateDriverMutation,
} from "../store/api/vendor/driversSlice";
import { capitalizeFirstLetter } from "../utils/dateAndTimeConversion";
import "./AddVehicle.scss";

const initialState = {
  email: "",
  full_name: "",
  phone: "",
  street: "",
  city: "",
  zip_code: "",
  country_id: "",
  state_id: "",
  shift_type: "",
  shift_start_time: "",
  shift_end_time: "",
};

const AddDriver = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [formData, setFormData] = useState(initialState);

  // Create New Driver query
  const [createDriver, { isLoading }] = useCreateDriverMutation();
  // Update New Driver query
  const [updateDriver, { isLoading: isUpdateLoading }] =
    useUpdateDriverMutation();

  const { data: countryData, isSuccess: isSuccessCountry } = useGetDataQuery({
    endPoint: "country",
  });

  const { data: stateData, isSuccess: isSuccessState } =
    useGetCountryStatesQuery(formData.country_id, {
      skip: !formData.country_id,
    });

  const { data: driverDetailData, isSuccess: isSuccessDriverDetail } =
    useGetDriverDetailsQuery(id, { skip: !id });

  useEffect(() => {
    if (isSuccessCountry && countryData?.data) {
      setCountries(countryData?.data?.countries);
    }
    if (isSuccessState && stateData?.data) {
      setStates(stateData?.data?.states);
    }
  }, [countryData, isSuccessCountry, stateData, isSuccessState]);

  useEffect(() => {
    if (isSuccessDriverDetail && driverDetailData?.data) {
      setFormData({
        email: driverDetailData?.data?.email || "",
        full_name: driverDetailData?.data?.full_name || "",
        phone: driverDetailData?.data?.phone || "",
        street: driverDetailData?.data?.street || "",
        city: driverDetailData?.data?.city || "",
        country_id: driverDetailData?.data?.country_id?.id || "",
        state_id: driverDetailData?.data?.state_id?.id || "",
        zip_code: driverDetailData?.data?.zip_code || "",
        shift_type: driverDetailData?.data?.shift_type || "",
        shift_start_time: driverDetailData?.data?.shift_start_time || "",
        shift_end_time: driverDetailData?.data?.shift_end_time || "",
      });
    }
  }, [driverDetailData, isSuccessDriverDetail]);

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

  const validateForm = () => {
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (typeof value === "object" && value !== null) {
        // Handle nested address object
        Object.entries(value).forEach(([subKey, subValue]) => {
          if (!subValue || subValue?.trim() === "") {
            newErrors[subKey] = `${capitalizeFirstLetter(
              subKey.replace("_", " ")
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
            key.replace("_", " ")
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
      id
        ? (response = await updateDriver({ data: formData, id }).unwrap())
        : (response = await createDriver(formData).unwrap());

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
  };

  const handleClose = () => {
    setShow(false);
    navigate("/drivers");
  };

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div className="outerBox">
            <div className="dbSubHd mb-3">Driver Info</div>
            <ul className="form d-flex flex-wrap p-0 pb-5">
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Name</label>
                <input
                  type="text"
                  className="formInput"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                />
                {errors?.full_name && (
                  <span style={{ color: "red" }}>{errors?.full_name}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Email Address</label>
                <input
                  type="text"
                  className="formInput"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors?.email && (
                  <span style={{ color: "red" }}>{errors?.email}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Phone</label>
                <input
                  type="text"
                  className="formInput"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors?.phone && (
                  <span style={{ color: "red" }}>{errors?.phone}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Street Address</label>
                <input
                  type="text"
                  className="formInput"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                />
                {errors?.street && (
                  <span style={{ color: "red" }}>{errors?.street}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Country</label>
                <select
                  className="formSelect"
                  name="country_id"
                  value={formData.country_id}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  {countries?.length > 0
                    ? countries?.map((item, i) => (
                        <option value={item.id} key={i}>
                          {item.name}
                        </option>
                      ))
                    : ""}
                </select>
                {errors?.country_id && (
                  <span style={{ color: "red" }}>{errors?.country_id}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">State/Province</label>
                <select
                  className="formSelect"
                  name="state_id"
                  value={formData.state_id}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  {states?.length > 0
                    ? states?.map((item, i) => (
                        <option value={item.id} key={i}>
                          {item.name}
                        </option>
                      ))
                    : ""}
                </select>
                {errors?.state_id && (
                  <span style={{ color: "red" }}>{errors?.state_id}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">City</label>
                <input
                  type="text"
                  className="formInput"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                />
                {errors?.city && (
                  <span style={{ color: "red" }}>{errors?.city}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">ZIP/Postal Code</label>
                <input
                  type="text"
                  className="formInput"
                  name="zip_code"
                  value={formData.zip_code}
                  onChange={handleChange}
                />
                {errors?.zip_code && (
                  <span style={{ color: "red" }}>{errors?.zip_code}</span>
                )}
              </li>

              {/* <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Fare Rate</label>
                <input
                  type="number"
                  className="formInput"
                  name="rate"
                  value={rate}
                  onChange={handleChange}
                />
                <span style={{ color: "red" }}>
                  {errors && errors?.rateEmpty}
                </span>
              </li> */}
            </ul>
            <div className="dbSubHd mb-3">Duty Schedule Info</div>
            <ul className="form d-flex flex-wrap p-0 pb-2">
              {/* <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">{"Vehicle (Licence number)"}</label>
                <select
                  className="formSelect"
                  name="vehicle_id"
                  value={vehicle_id}
                  onChange={handleInformtion}
                >
                  <option value="">{vehicleDropdownList?.length === 0 ? "no vehicle avaliable" : "Select"}</option>
                  {vehicleDropdownList?.length > 0
                    ? vehicleDropdownList?.map((item, i) => {

                      return (
                        <option value={item.id}>{item.license_number}</option>
                      )
                    }
                    )
                    : ""}
                </select>
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Vehicle Type</label>
                {!vehicleDetails &&
                  <input
                    type="text"
                    className="formInput"
                    value="select vehicle first"
                    readOnly
                  />
                }
                {vehicleDropdownList?.length > 0
                  ? vehicleDropdownList?.filter((item) => item.id == vehicleDetails)
                    .map((item, i) => {
                      return (
                        <input
                          type="text"
                          className="formInput"
                          value={item.vehicle_type}
                          readOnly
                          defaultValue="please"
                        // onChange={handleChange}
                        />
                      )
                    }
                    )
                  : (
                    ""
                  )}
              </li> */}
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Shift Type</label>
                <select
                  className="formSelect"
                  name="shift_type"
                  value={formData.shift_type}
                  onChange={handleChange}
                >
                  <option>Select</option>
                  <option value="monthly">Monthly</option>
                  <option value="biweekly">Biweekly</option>
                  <option value="weekly">Weekly</option>
                  <option value="daily">Daily</option>
                </select>
                {errors?.shift_type && (
                  <span style={{ color: "red" }}>{errors?.shift_type}</span>
                )}
              </li>
              <li className="col-12 col-md-5 col-lg-4 d-flex">
                <div className="col-6 pe-1">
                  <label className="filedHd">Shift Time (From)</label>
                  <div className="position-relative">
                    <input
                      type="time"
                      className="formInput"
                      name="shift_start_time"
                      value={formData.shift_start_time}
                      onChange={handleChange}
                    />
                    {errors?.shift_start_time && (
                      <span style={{ color: "red" }}>
                        {errors?.shift_start_time}
                      </span>
                    )}
                  </div>
                </div>
                <div className="col-6 ps-1">
                  <label className="filedHd">Shift Time (To)</label>
                  <div className="position-relative">
                    <input
                      type="time"
                      className="formInput"
                      name="shift_end_time"
                      value={formData.shift_end_time}
                      onChange={handleChange}
                    />{" "}
                    {errors?.shift_end_time && (
                      <span style={{ color: "red" }}>
                        {errors?.shift_end_time}
                      </span>
                    )}
                  </div>
                </div>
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
        <DriverAdded onClose={handleClose} id={id} />
      </Modal>
    </>
  );
};
export default AddDriver;
