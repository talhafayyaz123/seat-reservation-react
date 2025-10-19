import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import { useUpdateRecordMutation } from "../store/api/school/PraentSlice";
import { capitalizeFirstLetter } from "../utils/dateAndTimeConversion";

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

const UpdateStudent = ({ close, show, editStudent = null }) => {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState(initialState);

  // Create New Parent query
  const [updateRecord, { isLoading }] = useUpdateRecordMutation();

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
                <li>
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
