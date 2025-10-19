import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { RiDeleteBinLine } from "react-icons/ri";
import { toast } from "react-toastify";
import { useCreateRecordMutation } from "../store/api/school/PraentSlice";
import { capitalizeFirstLetter } from "../utils/dateAndTimeConversion";
// import { add } from "lodash";
import {
  useGetCountryStatesQuery,
  useGetDataQuery,
} from "../store/api/configurationSlice";
import { useGetBusFeeMutation } from "../store/api/school/VendorSlice";

const initialState = {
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

const AddStudent = ({ parentId, close, show, setStudents }) => {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState(initialState);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [getId, setGetId] = useState("");

  // Create New Parent query
  const [createRecord, { isLoading }] = useCreateRecordMutation();

  //  Get Bus Fee
  const [getBusFee, { isLoading: isLoadingGetBusFee }] = useGetBusFeeMutation();

  // Get Country Data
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

  const handleChangeStudents = (e, index) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updatedStudents = [...prev.students];

      updatedStudents[index] = {
        ...updatedStudents[index],
        [name]: value,
      };

      return {
        ...prev,
        students: updatedStudents,
      };
    });

    setErrors((prev) => ({
      ...prev,
      [`${name}_${index}`]: value.trim()
        ? ""
        : `${capitalizeFirstLetter(name.replace("_", " "))} is required`,
    }));
  };

  const handleAddStudentField = () => {
    setFormData((prev) => ({
      ...prev,
      students: [...prev.students, { full_name: "" }],
    }));
  };

  const handleRemoveStudentField = (index) => {
    setFormData((prev) => {
      const updatedStudents = [...prev.students];
      updatedStudents.splice(index, 1);
      return { ...prev, students: updatedStudents };
    });

    setErrors((prev) => {
      const updatedErrors = { ...prev };
      delete updatedErrors[`full_name_${index}`];
      return updatedErrors;
    });
  };

  const validateForm = () => {
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      // Validate students array
      formData.students.forEach((student, index) => {
        if (!student.full_name || student.full_name.trim() === "") {
          newErrors[`full_name_${index}`] = "Full name is required";
        }
        if (!student.address || student.address.trim() === "") {
          newErrors[`address_${index}`] = "Address is required";
        }
      });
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
        endPoint: `${parentId}/add-students`,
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

  // Handle checkbox for "same as student address"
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

  return (
    <>
      <Modal show={show}>
        <div className="popupBox p-3 p-md-5">
          <div>
            <ul className="form d-flex flex-wrap p-0 pt-2">
              <div style={{ width: "100%", margin: "10px 0" }}>
                <Button
                  className="smallBtn cancel me-3"
                  onClick={handleAddStudentField}
                >
                  Add student
                </Button>
                {formData?.students?.map((elem, i) => (
                  <li
                    className="mt-3"
                    key={i}
                    style={{
                      borderRadius: "10px",
                      border: "1px solid #dee2e6",
                      backgroundColor: "azure",
                    }}
                  >
                    <div className="d-flex justify-content-between">
                      <label className="filedHd pt-3">Student Name</label>
                      {formData?.students?.length > 1 && (
                        <Button
                          className="cancel me-3 mt-1 ps-2 pe-2 pt-1"
                          onClick={() => handleRemoveStudentField(i)}
                          style={{ height: "34px" }}
                        >
                          <RiDeleteBinLine />
                        </Button>
                      )}
                    </div>
                    <div className="d-flex gap-3">
                      <input
                        type="text"
                        className="formInput"
                        name="full_name"
                        placeholder="Type student name"
                        value={elem.full_name}
                        onChange={(e) => handleChangeStudents(e, i)}
                      />
                    </div>

                    {errors?.[`full_name_${i}`] && (
                      <span style={{ color: "red" }}>
                        {errors[`full_name_${i}`]}
                      </span>
                    )}

                    <div className="pt-3">
                      <div>
                        <label className="filedHd">Address</label>
                        <input
                          style={{ margin: "0 0.5rem" }}
                          type="checkbox"
                          onChange={(e) => handleCheckSameAddress(e, i)}
                        />
                        <span>same as student address</span>
                      </div>

                      <div className="d-flex gap-3">
                        {" "}
                        <input
                          type="text"
                          className="formInput"
                          name="address"
                          placeholder="Address"
                          value={elem.student_address}
                          onChange={(e) => handleChangeStudents(e, i)}
                        />
                      </div>
                    </div>

                    {errors?.[`address_${i}`] && (
                      <span style={{ color: "red" }}>
                        {errors[`address_${i}`]}
                      </span>
                    )}

                    <div className="pt-3">
                      <div className="d-flex gap-1 align-items-baseline">
                        <label className="filedHd">Add Fee</label>
                        <select
                          className="formSelect2"
                          name="address_id"
                          value={elem.address_id}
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
                      <div className="d-flex gap-3 pb-4">
                        <input
                          type="text"
                          className="formInput"
                          name="fee"
                          value={
                            elem.fee ? `$${Number(elem.fee).toFixed(2)}` : ""
                          }
                          readOnly
                        />
                      </div>
                    </div>
                  </li>
                ))}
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
                  "Submit"
                )}
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};
export default AddStudent;
