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
  useAddRoutesSchedulesMutation,
  useGetRoutesSchedulesDetailsQuery,
  useUpdateRoutesSchedulesMutation,
} from "../../store/api/vendor/routesSchedulesSlice";
import {
  capitalizeFirstLetter,
  formatDate,
  formatDateToYMD,
} from "../../utils/dateAndTimeConversion";

const initialState = {
  route_name: "",
  start_point: "",
  end_point: "",
  // price: "",
  // departure: "",
  // repeat_day: "",
};

const AddRouteSchedule = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  // Add Routes Schedule
  const [createRouteSchedule, { isLoading }] = useAddRoutesSchedulesMutation();

  // Update Route Schedule
  const [updateRouteSchedule, { isLoading: isUpdateLoading }] =
    useUpdateRoutesSchedulesMutation();

  // Handle Change Input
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

  // // Handle Date Change
  // const handleChangeDate = (date, fieldName) => {
  //   const formattedDate = date ? formatDateToYMD(date) : null;

  //   setFormData((prev) => ({ ...prev, [fieldName]: formattedDate }));
  //   setErrors((prev) => ({
  //     ...prev,
  //     [fieldName]: formattedDate
  //       ? ""
  //       : `${capitalizeFirstLetter(fieldName.replace("_", " "))} is required`,
  //   }));
  // };

  // Validate form fields
  const validateForm = () => {
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (!value || (typeof value === "string" && value.trim() === "")) {
        newErrors[key] = `${capitalizeFirstLetter(
          key.replace("_", " ")
        )} is required`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    toast.dismiss();
    try {
      let response;

      if (id) {
        response = await updateRouteSchedule({ data: formData, id }).unwrap();
      } else {
        response = await createRouteSchedule(formData).unwrap();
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

  // Reset form
  const handleReset = () => {
    setFormData(initialState);
    setErrors({});
  };

  // Get route schedule details for update
  const { data: RouteDetailData, isSuccess: isSuccessRouteDetail } =
    useGetRoutesSchedulesDetailsQuery(id, {
      skip: !id,
    });

  useEffect(() => {
    if (isSuccessRouteDetail && RouteDetailData?.data) {
      // const formattedDeparture = RouteDetailData?.data?.departure
      //   ? formatDate(RouteDetailData.data.departure)
      //   : "";

      setFormData({
        route_name: RouteDetailData?.data?.route_name || "",
        start_point: RouteDetailData?.data?.start_point || "",
        end_point: RouteDetailData?.data?.end_point || "",
        // price: RouteDetailData?.data?.price || "",
        // departure: formattedDeparture || "",
        // repeat_day: RouteDetailData?.data?.repeat_day || "",
      });
    }
  }, [RouteDetailData, isSuccessRouteDetail]);

  const handleClose = () => {
    setShow(false);
    navigate("/route-and-schedule");
  };

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div className="outerBox">
            <div className="dbSubHd mb-3">Route and Schedule Info</div>
            <ul className="form d-flex flex-wrap p-0 pb-5">
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Route Name</label>
                <input
                  type="text"
                  className="formInput"
                  name="route_name"
                  placeholder="Route Name"
                  value={formData.route_name}
                  onChange={handleChange}
                />
                <span style={{ color: "red" }}>{errors?.route_name}</span>
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Start Point</label>
                <input
                  type="text"
                  className="formInput"
                  name="start_point"
                  placeholder="Start Point"
                  value={formData.start_point}
                  onChange={handleChange}
                />
                <span style={{ color: "red" }}>{errors?.start_point}</span>
              </li>
              {/* <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Price</label>
                <input
                  type="number"
                  className="formInput"
                  name="price"
                  placeholder="Price"
                  value={formData.price}
                  onChange={handleChange}
                />
                <span style={{ color: "red" }}>{errors?.price}</span>
              </li> */}
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">End Point</label>
                <input
                  type="text"
                  className="formInput"
                  name="end_point"
                  placeholder="End Point"
                  value={formData.end_point}
                  onChange={handleChange}
                />
                <span style={{ color: "red" }}>{errors?.end_point}</span>
              </li>

              {/* <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Departure</label>
                <div className="position-relative">
                  <DatePicker
                    className="formInput"
                    selected={
                      formData.departure ? new Date(formData.departure) : null
                    }
                    onChange={(e) => handleChangeDate(e, "departure")}
                    dateFormat="yyyy-MM-dd"
                    minDate={
                      new Date(new Date().setDate(new Date().getDate() + 1))
                    }
                  />
                  <FaCalendarAlt className="calederIcon" />
                </div>
                <span style={{ color: "red" }}>{errors?.departure}</span>
              </li> */}

              {/* <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Repeat Day</label>
                <select
                  className="formSelect"
                  value={formData.repeat_day}
                  onChange={handleChange}
                  name="repeat_day"
                >
                  <option value="">----------------</option>
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                </select>
                <span style={{ color: "red" }}>{errors?.repeat_day}</span>
              </li> */}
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
          title={`Route and Schedule ${id ? "Updated" : "Added"} Successfully!`}
          text={`${
            id
              ? "Route and Schedule have been updated."
              : "Route and Schedule have been added."
          }`}
          onClose={handleClose}
        />
      </Modal>
    </>
  );
};

export default AddRouteSchedule;
