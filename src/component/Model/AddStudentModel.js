import React, { useState, useEffect } from "react";
import { Modal, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { capitalizeFirstLetter } from "../../utils/dateAndTimeConversion";

function AddStudentModel({
  show,
  onHide,
  initialState,
  editData,
  title,
  submit,
  EndPoint,
  loading,
  countries = null,
  onSuccess,
}) {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    setErrors((prev) => ({
      ...prev,
      [name]: value
        ? ""
        : `${capitalizeFirstLetter(
            name === "country_id" ? "country" : name.replace(/_/g, " ")
          )} is required`,
    }));
  };

  // Validate the form data before submitting
  const validateForm = () => {
    const newErrors = {};

    Object.entries(formData).forEach(([key, value]) => {
      if (
        value === null ||
        value === undefined ||
        (typeof value === "string" && value.trim() === "")
      ) {
        newErrors[key] = `${capitalizeFirstLetter(
          key === "country_id" ? "country" : key.replace(/_/g, " ")
        )} is required`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle submit for both create and update
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    toast.dismiss();

    try {
      const response = await submit({
        data: formData,
        endPoint: EndPoint,
      }).unwrap();

      if (response.statusCode === 200 || response.statusCode === 201) {
        handleClose();
        onSuccess();
      }
    } catch (err) {
      toast.error(err?.data?.message || "Something went wrong");
    }
  };

  // Initialize form data when editData or initialState is updated
  useEffect(() => {
    if (editData) {
      setFormData(editData);
    } else {
      setFormData(initialState);
    }
  }, [initialState, editData]);

  const handleClose = () => {
    onHide();
    setFormData(initialState);
    setErrors({});
  };

  return (
    <>
      <Modal show={show} onHide={handleClose} centered className="VehicleModal">
        <Modal.Header closeButton>
          <Modal.Title>{title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={handleSubmit}>
            <ul className="form d-flex flex-wrap p-0 pt-2">
              {countries && (
                <li className="col-12">
                  <label htmlFor="" className="form-label ms-2 fw-bolder">
                    Country
                  </label>
                  <select
                    className="formSelect"
                    name="country_id"
                    value={formData.country_id || ""}
                    onChange={handleChange}
                  >
                    <option value="">Select Country</option>
                    {countries?.length > 0
                      ? countries?.map((item, i) => (
                          <option value={item.id} key={i}>
                            {item.name}
                          </option>
                        ))
                      : ""}
                  </select>
                  {errors?.country_id && (
                    <span style={{ color: "red" }}>{errors.country_id}</span>
                  )}
                </li>
              )}

              <li className="col-12">
                <label htmlFor="" className="form-label ms-2 fw-bolder">
                  Child Type
                </label>
                <select
                  className="formSelect"
                  name="child_type"
                  value={formData.child_type}
                  onChange={handleChange}
                >
                  <option value="">Select child type</option>
                  <option value="first">First Child</option>
                  <option value="others">Other Child</option>
                </select>
                {errors?.child_type && (
                  <span style={{ color: "red" }}>{errors.child_type}</span>
                )}
              </li>

              <li className="col-12">
                <label htmlFor="" className="form-label ms-2 fw-bolder">
                  Service Type
                </label>
                <select
                  className="formSelect"
                  name="service_type"
                  value={formData.service_type}
                  onChange={handleChange}
                >
                  <option value="">Select service type</option>
                  <option value="morning">Morning</option>
                  <option value="afternoon">Afternoon</option>
                  <option value="morning_afternoon">Morning & Afternoon</option>
                </select>
                {errors?.service_type && (
                  <span style={{ color: "red" }}>{errors.service_type}</span>
                )}
              </li>

              <li className="col-12">
                <label htmlFor="" className="form-label ms-2 fw-bolder">
                  Fee
                </label>
                <input
                  type="text"
                  className="formInput custom-field-one me-2"
                  placeholder="Enter fee"
                  name="fee"
                  value={formData.fee || ""}
                  onChange={handleChange}
                />
                {errors.fee && (
                  <div className="text-danger mb-2">{errors.fee}</div>
                )}
              </li>

              <li className="col-12 text-end">
                <Button disabled={loading} type="submit">
                  {loading ? (
                    <div className="spinner-border loaderStyle2" role="status">
                      <span className="sr-only p-0"></span>
                    </div>
                  ) : (
                    "Submit"
                  )}
                </Button>
              </li>
            </ul>
          </form>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default AddStudentModel;
