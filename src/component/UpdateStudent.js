import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import { useUpdateRecordMutation } from "../store/api/school/PraentSlice";
import { capitalizeFirstLetter } from "../utils/dateAndTimeConversion";
import {
  useGetCountryStatesQuery,
  useGetDataQuery,
} from "../store/api/configurationSlice";
import { useGetBusFeeMutation } from "../store/api/school/VendorSlice";

const initialState = {
  full_name: "",
  student_address: "",
  country_id: "",
  child_type: "",
  service_type: "",
  bus_fee_id: "",
  fee: "",
  id: "",
};

const UpdateStudent = ({ close, show, editStudent = null }) => {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState(initialState);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [getId, setGetId] = useState(null);

  // Create New Parent query
  const [updateRecord, { isLoading }] = useUpdateRecordMutation();

  // Get Country Data
  const { data: countryData, isSuccess: isSuccessCountry } = useGetDataQuery({
    endPoint: "country",
  });

  //  Get Bus Fee
  const [getBusFee, { isLoading: isLoadingGetBusFee }] = useGetBusFeeMutation();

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

  const handleChangeStudents = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

    setErrors((prev) => ({
      ...prev,
      [name]: value.trim()
        ? ""
        : `${capitalizeFirstLetter(name.replace("_", " "))} is required`,
    }));
  };

  const handleFetchFee = async () => {
    setGetId();
    if (
      !formData.country_id ||
      !formData.child_type ||
      !formData.service_type
    ) {
      toast.error(
        "Please select all required fields: Country, Child Type, and Service Type."
      );
    } else {
      try {
        let response = await getBusFee({
          country_id: formData.country_id,
          child_type: formData.child_type,
          service_type: formData.service_type,
        }).unwrap();

        if (response.statusCode === 200 || response.statusCode === 201) {
          setFormData((prev) => ({
            ...prev,
            fee: response.data.fee,
            bus_fee_id: response.data.id,
          }));
          // toast.success(response.message);
          // setShow(true);
        }
      } catch (err) {
        setFormData((prevData) => {
          const updatedStudents = [...prevData.formData];
          updatedStudents = {
            ...updatedStudents,
            fee: "",
            bus_fee_id: "",
          };
          return { ...prevData, formData: updatedStudents };
        });
        const mesg = err.data?.message || "Something went wrong";
        toast.error(mesg);
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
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
      let response = await updateRecord({
        data: formData,
        endPoint: `student/${formData.id}`,
      }).unwrap();

      if (response.statusCode === 200 || response.statusCode === 201) {
        toast.success(response.message);
        close();
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  useEffect(() => {
    if (editStudent) {
      setFormData({
        full_name: editStudent.full_name,
        country_id: editStudent.country_id,
        student_address: editStudent.student_address,
        child_type: editStudent.child_type,
        service_type: editStudent.service_type,
        bus_fee_id: editStudent.bus_fee_id,
        fee: editStudent.fee,
        id: editStudent.student_id,
      });
    }
  }, [editStudent]);

  return (
    <>
      <Modal show={show}>
        <div className="popupBox p-3 p-md-5">
          <div>
            <ul className="form d-flex flex-wrap p-0 pt-2">
              <div style={{ width: "100%", margin: "10px 0" }}>
                <li
                  className="mt-3"
                  style={{
                    borderRadius: "10px",
                    border: "1px solid #dee2e6",
                    backgroundColor: "azure",
                  }}
                >
                  <label className="filedHd">Student Name</label>

                  <input
                    type="text"
                    className="formInput"
                    name="full_name"
                    placeholder="Type student name"
                    value={formData.full_name}
                    onChange={handleChangeStudents}
                  />

                  {errors?.full_name && (
                    <span style={{ color: "red" }}>{errors.full_name}</span>
                  )}

                  <div className="pt-3">
                    <div>
                      <label className="filedHd">Address</label>
                    </div>

                    <div className="d-flex gap-3">
                      {" "}
                      <input
                        type="text"
                        className="formInput"
                        name="student_address"
                        placeholder="Student Address"
                        value={formData.student_address}
                        onChange={handleChangeStudents}
                      />
                    </div>
                    {/* {errors?.[`address_${i}`] && (
                      <span style={{ color: "red" }}>
                        {errors[`address_${i}`]}
                      </span>
                    )} */}

                    <div className="pt-3">
                      <div className="d-flex gap-1 align-items-baseline">
                        <label className="filedHd">Add Fee</label>
                        <select
                          className="formSelect2"
                          name="country_id"
                          value={formData.country_id}
                          onChange={handleChangeStudents}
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
                          value={formData.child_type}
                          onChange={handleChangeStudents}
                        >
                          <option value="">Select child type</option>
                          <option value="first">First Child</option>
                          <option value="others">Other Child</option>
                        </select>
                        <select
                          className="formSelect2"
                          name="service_type"
                          value={formData.service_type}
                          onChange={handleChangeStudents}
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
                          disabled={isLoadingGetBusFee === getId}
                          onClick={() => handleFetchFee()}
                        >
                          Submit
                        </Button>
                      </div>
                      <div className="d-flex gap-3 pb-4">
                        <input
                          type="text"
                          className="formInput"
                          name="fee"
                          value={
                            formData.fee
                              ? `$${Number(formData.fee).toFixed(2)}`
                              : ""
                          }
                          readOnly
                        />
                      </div>
                    </div>
                  </div>
                </li>
              </div>
            </ul>
            <div className="text-center mt-5">
              <Button className="smallBtn cancel me-3" onClick={close}>
                Cancel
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
                  "Update"
                )}
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};
export default UpdateStudent;
