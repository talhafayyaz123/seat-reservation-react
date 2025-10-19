import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import CreateModal from "../../component/Model/CreateModel";
import { useGetAllRoutesSchedulesQuery } from "../../store/api/vendor/routesSchedulesSlice";
import {
  useCreateSeatAvailabilityMutation,
  useGetSeatAvailabilityDetailsQuery,
  useUpdateSeatAvailabilityMutation,
} from "../../store/api/vendor/seatAvailabilitySlice";
import { useGetAllVehiclesQuery } from "../../store/api/vendor/vehiclesSlice";
import { capitalizeFirstLetter } from "./../../utils/dateAndTimeConversion";
import "./../AddVehicle.scss";
import { Modal } from "react-bootstrap";
import { IoCloseSharp } from "react-icons/io5";

const initialState = {
  vehicle_id: "",
  route_id: "",
  schedule: "",
  available_seats: "",
  total_seats: "",
};

const AddSeatAvailability = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [formData, setFormData] = useState(initialState);
  const [vehicles, setVehicles] = useState([]);
  const [Routes, setRoutes] = useState([]);

  const [errors, setErrors] = useState({});

  const { data, isSuccess } = useGetAllVehiclesQuery({});
  const { data: routeData, isSuccess: isSuccessRoute } =
    useGetAllRoutesSchedulesQuery({});

  // Create New Driver query
  const [createSeatAvailability, { isLoading }] =
    useCreateSeatAvailabilityMutation();
  // Update New Driver query
  const [updateSeatAvailability, { isLoading: isUpdateLoading }] =
    useUpdateSeatAvailabilityMutation();

  const { data: seatData, isSuccess: isSuccessSeat } =
    useGetSeatAvailabilityDetailsQuery(id, { skip: !id });

  useEffect(() => {
    if (isSuccess && data?.data) {
      setVehicles(data.data.vehicles);
    }
  }, [data, isSuccess]);

  useEffect(() => {
    if (isSuccessRoute && routeData?.data) {
      setRoutes(routeData.data.routes);
    }
  }, [routeData, isSuccessRoute]);

  useEffect(() => {
    if (isSuccessSeat && seatData?.data) {
      setFormData({
        vehicle_id: seatData?.data?.vehicle_id,
        route_id: seatData?.data?.route_id,
        schedule: seatData?.data?.schedule,
        available_seats: seatData?.data?.available_seats,
        total_seats: seatData?.data?.total_seats,
      });
    }
  }, [seatData, isSuccessSeat]);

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
        ? (response = await updateSeatAvailability({
            data: formData,
            id,
          }).unwrap())
        : (response = await createSeatAvailability(formData).unwrap());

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
    navigate("/seat-availability");
  };

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div className="outerBox">
            <div className="dbSubHd mb-3">Seat Availability Info</div>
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
                <label className="filedHd">Select Route</label>
                <select
                  name="route_id"
                  className="formSelect"
                  value={formData.route_id}
                  onChange={handleChange}
                >
                  <option value="">----------------</option>
                  {Routes.map((item, i) => (
                    <option value={item.id} key={i}>
                      {item.route_name}
                    </option>
                  ))}
                </select>
                {errors?.route_id && (
                  <span style={{ color: "red" }}>{errors?.route_id}</span>
                )}
              </li>

              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Select Schedule</label>
                <select
                  name="schedule"
                  className="formSelect"
                  value={formData.schedule}
                  onChange={handleChange}
                >
                  <option value="">----------------</option>
                  <option value="7AM - 9AM">7AM - 9AM</option>
                  <option value="9AM - 11AM">9AM - 11AM</option>
                  <option value="11AM - 1PM">11AM - 1PM</option>
                  <option value="1PM - 2PM">1PM - 2PM</option>
                  <option value="2PM - 4PM">2PM - 4PM</option>
                </select>
                {errors?.schedule && (
                  <span style={{ color: "red" }}>{errors?.schedule}</span>
                )}
              </li>

              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Available Seats</label>
                <input
                  type="number"
                  className="formInput"
                  name="available_seats"
                  placeholder="Enter Seats"
                  value={formData.available_seats}
                  onChange={handleChange}
                />
                {errors?.available_seats && (
                  <span style={{ color: "red" }}>
                    {errors?.available_seats}
                  </span>
                )}
              </li>

              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Total Seats</label>
                <input
                  type="number"
                  className="formInput"
                  name="total_seats"
                  placeholder="Enter Seats"
                  value={formData.total_seats}
                  onChange={handleChange}
                />
                {errors?.total_seats && (
                  <span style={{ color: "red" }}>{errors?.total_seats}</span>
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
          title={`Seat Availability ${id ? "Updated" : "Added"} Successfully!`}
          text={`${
            id
              ? "Seat Availability have been updated."
              : "Seat Availability have been added."
          }`}
          onClose={handleClose}
        />
      </Modal>
    </>
  );
};

export default AddSeatAvailability;
