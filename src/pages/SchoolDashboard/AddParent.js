import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { IoCloseSharp } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import VehicleAdded from "../../component/VehicleAdded";
import "../AddVehicle.scss";

import {
  useGetCountryStatesQuery,
  useGetDataQuery,
} from "../../store/api/configurationSlice";
import { useCreateRecordMutation } from "../../store/api/school/PraentSlice";
import { capitalizeFirstLetter } from "../../utils/dateAndTimeConversion";
import { useGetBusFeeMutation } from "../../store/api/school/VendorSlice";
import CreateModal from "../../component/Model/CreateModel";

const initialState = {
  full_name: "",
  email: "",
  phone: "",
  street: "",
  country_id: "",
  state_id: "",
  city: "",
  zip_code: "",
  students: [
    {
      full_name: "",
      student_address: "",
      country_id: "",
      child_type: "",
      service_type: "",
      bus_fee_id: "",
      fee: "",
    },
  ],
};

const AddParent = () => {
  const navigate = useNavigate();

  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [formData, setFormData] = useState(initialState);
  const [getId, setGetId] = useState("");

  // Create New Parent query
  const [createRecord, { isLoading }] = useCreateRecordMutation();
  const [getBusFee, { isLoading: isLoadingGetBusFee }] = useGetBusFeeMutation();

  const { data: countryData, isSuccess: isSuccessCountry } = useGetDataQuery({
    endPoint: "country",
  });

  const { data: stateData, isSuccess: isSuccessState } =
    useGetCountryStatesQuery(formData.country_id, {
      skip: !formData.country_id,
    });

  useEffect(() => {
    if (isSuccessCountry && countryData?.data) {
      setCountries(countryData?.data?.countries);
    }
    if (isSuccessState && stateData?.data) {
      setStates(stateData?.data?.states);
    }
  }, [countryData, isSuccessCountry, stateData, isSuccessState]);

  const handleClose = () => {
    setShow(false);
    navigate("/parents");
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

  const validateForm = () => {
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (key === "students") return;
      if (
        value === null ||
        value === undefined ||
        (typeof value === "string" && value.trim() === "")
      ) {
        newErrors[key] = `${capitalizeFirstLetter(
          key.replace("_", " ")
        )} is required`;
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
      let response = await createRecord({
        data: formData,
        endPoint: "",
      }).unwrap();

      if (response.statusCode === 200 || response.statusCode === 201) {
        toast.success(response.message);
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

  // Handle checkbox for "same as parent address"
  const handleCheckSameAddress = (e, i) => {
    const isChecked = e.target.checked;
    const country = countries.find(
      (item) => item.id === Number(formData.country_id)
    );

    const state = states.find((item) => item.id === Number(formData.state_id));

    if (isChecked) {
      setFormData((prevData) => {
        const updatedStudents = [...prevData.students];
        updatedStudents[i] = {
          ...updatedStudents[i],
          student_address: `${prevData?.street}, ${prevData?.city}, ${
            state?.name || ""
          }, ${prevData?.zip_code}, ${country?.name || ""}`,
        };
        return { ...prevData, students: updatedStudents };
      });
    } else {
      setFormData((prevData) => {
        const updatedStudents = [...prevData.students];
        updatedStudents[i] = { ...updatedStudents[i], student_address: "" };
        return { ...prevData, students: updatedStudents };
      });
    }
  };

  // Handle changes for the student's individual fields (e.g., name, address)
  const handleChangeStudents = (e, i) => {
    const { name, value } = e.target;
    setFormData((prevData) => {
      const updatedStudents = [...prevData.students];
      updatedStudents[i] = { ...updatedStudents[i], [name]: value };
      return { ...prevData, students: updatedStudents };
    });
  };

  const handleAddStudent = () => {
    setFormData((prev) => ({
      ...prev,
      students: [...prev.students, { full_name: "" }],
    }));
  };

  const handleRemoveStudentField = (index) => {
    setFormData((prev) => {
      const updated = [...prev.students];
      updated.splice(index, 1);
      return {
        ...prev,
        students: updated,
      };
    });
  };

  const handleFetchFee = async (i) => {
    setGetId(i);
    const data = formData.students[i];

    if (!data.country_id || !data.child_type || !data.service_type) {
      toast.error(
        "Please select all required fields: Country, Child Type, and Service Type."
      );
    } else {
      try {
        let response = await getBusFee({
          country_id: data.country_id,
          child_type: data.child_type,
          service_type: data.service_type,
        }).unwrap();

        if (response.statusCode === 200 || response.statusCode === 201) {
          setFormData((prevData) => {
            const updatedStudents = [...prevData.students];
            updatedStudents[i] = {
              ...updatedStudents[i],
              fee: response.data.fee,
              bus_fee_id: response.data.id,
            };
            return { ...prevData, students: updatedStudents };
          });
          // toast.success(response.message);
          // setShow(true);
        }
      } catch (err) {
        setFormData((prevData) => {
          const updatedStudents = [...prevData.students];
          updatedStudents[i] = {
            ...updatedStudents[i],
            fee: "",
            bus_fee_id: "",
          };
          return { ...prevData, students: updatedStudents };
        });
        const mesg = err.data?.message || "Something went wrong";
        toast.error(mesg);
      }
    }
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
            <div className="dbSubHd mb-3">Add Parent Details</div>

            <ul className="form d-flex flex-wrap p-0 pt-2">
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Full Name</label>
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
                  type="number"
                  className="formInput"
                  name="zip_code"
                  value={formData.zip_code}
                  onChange={handleChange}
                />
                {errors?.zip_code && (
                  <span style={{ color: "red" }}>{errors?.zip_code}</span>
                )}
              </li>
            </ul>

            <div className="dbSubHd my-4">Add Student</div>

            <Button className="smallBtn cancel me-3" onClick={handleAddStudent}>
              Add student
            </Button>

            <ul className="form d-flex flex-wrap p-0 pt-2">
              {formData?.students.map((elem, i) => {
                return (
                  <>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        width: "100%",
                        margin: "10px 0",
                      }}
                    >
                      <li className="col-12 col-md-3 col-lg-3">
                        <label className="filedHd">Student Name</label>
                        <input
                          type="text"
                          className="formInput"
                          name="full_name"
                          value={elem.full_name}
                          onChange={(e) => handleChangeStudents(e, i)}
                        />
                      </li>

                      <li className="col-12 col-md-5 col-lg-4">
                        <div>
                          <label className="filedHd">Address</label>
                          <input
                            style={{ margin: "0 0.5rem" }}
                            type="checkbox"
                            onChange={(e) => handleCheckSameAddress(e, i)}
                          />
                          <span>same as parent address</span>
                        </div>
                        <input
                          type="text"
                          className="formInput"
                          name="student_address"
                          value={elem.student_address}
                          onChange={(e) => handleChangeStudents(e, i)}
                        />
                      </li>

                      <li className="col-12 col-md-4 col-lg-5">
                        <div className="d-flex gap-1 align-items-baseline">
                          <label className="filedHd">Add Fee</label>
                          <select
                            className="formSelect2"
                            name="country_id"
                            value={elem.country_id}
                            onChange={(e) => handleChangeStudents(e, i)}
                          >
                            <option value="">Select country</option>
                            {countries?.length > 0
                              ? countries?.map((item, i) => (
                                  <option value={item.id} key={i}>
                                    {item.name}
                                  </option>
                                ))
                              : ""}
                          </select>
                          <select
                            className="formSelect2"
                            name="child_type"
                            value={elem.child_type}
                            onChange={(e) => handleChangeStudents(e, i)}
                          >
                            <option value="">Select child type</option>
                            <option value="first">First Child</option>
                            <option value="others">Other Child</option>
                          </select>
                          <select
                            className="formSelect2"
                            name="service_type"
                            value={elem.service_type}
                            onChange={(e) => handleChangeStudents(e, i)}
                          >
                            <option value="">Select service type</option>
                            <option value="morning">Morning</option>
                            <option value="afternoon">Afternoon</option>
                            <option value="morning_afternoon">
                              Morning & Afternoon
                            </option>
                          </select>
                          <Button
                            className="p-0 pe-2 ps-2"
                            disabled={isLoadingGetBusFee && i === getId}
                            onClick={() => handleFetchFee(i)}
                          >
                            Submit
                          </Button>
                        </div>
                        <input
                          type="text"
                          className="formInput"
                          name="fee"
                          value={
                            elem.fee ? `$${Number(elem.fee).toFixed(2)}` : ""
                          }
                          readOnly
                        />
                      </li>

                      <li
                        className="col-12 col-md-4 col-lg-3"
                        style={{ marginLeft: "auto" }}
                      >
                        <Button
                          className="smallBtn cancel me-3"
                          disabled={formData?.students?.length === 1}
                          onClick={() => handleRemoveStudentField(i)}
                        >
                          Delete
                        </Button>
                      </li>
                    </div>
                  </>
                );
              })}
            </ul>

            <div className="pt-4">
              <Button className="smallBtn cancel me-3" onClick={handleReset}>
                Reset
              </Button>
              <Button
                className="smallBtn auto"
                onClick={handleSubmit}
                disabled={isLoading}
              >
                {isLoading ? (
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
          onClose={handleClose}
          title="Parent Added Successfully!"
          text="Parent have been added."
        />
      </Modal>
    </>
  );
};
export default AddParent;
