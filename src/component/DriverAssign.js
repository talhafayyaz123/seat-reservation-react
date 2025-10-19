import React, { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import { IoMdCheckboxOutline } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { driverLists, deleteDrivers } from "../redux/action/driverAction";
import { toast } from "react-toastify";
import { RiDeleteBin5Line } from "react-icons/ri";
import axios from "axios";
import config from "../config/config";
import Modal from "react-bootstrap/Modal";
import { IoCloseSharp } from "react-icons/io5";
import DocumentPreview from "./DocumentPreview";
import { useGetDriversQuery } from "../store/api/vendor/driversSlice";
import { useGetAllVehiclesQuery } from "../store/api/vendor/vehiclesSlice";
import { multiPartData2 } from "../utils";
import { capitalizeFirstLetter } from "../utils/dateAndTimeConversion";
import { useAssignReservationMutation } from "../store/api/school/ReservationSlice";
import { connectSocketWithUserId, socket } from "../utils/socket.js";

const initialState = {
  student_list_file: "",
  driver: "", // driver_id
};

const initialRouteState = {
  route_preview: "",
  route_preview_name: "",
};

const DriverAdded = ({ onClose, bookingId }) => {
  const [show, setShow] = useState(false);

  const [errors, setErrors] = useState({});
  const [routeDetails, setRouteDetails] = useState(initialRouteState);
  const [formData, setFormData] = useState(initialState);
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const { user: authUser } = useSelector((state) => state.UserReducer);
  const { data, isSuccess } = useGetDriversQuery({});

  const { data: VehiclesData, isSuccess: isSuccessVehicles } =
    useGetAllVehiclesQuery({});

  // Create New Driver query
  const [assignReservation, { isLoading }] = useAssignReservationMutation();

  const routeFileHandler = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (
        file.type === "application/vnd.ms-excel" ||
        file.type ===
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      ) {
        const preview = URL.createObjectURL(file);
        setFormData((prev) => ({ ...prev, student_list_file: file }));
        setRouteDetails({
          route_preview: preview,
          route_preview_name: file.name,
        });
      } else {
        toast.error("Only formats are allowed: xls, xlsx files", {
          position: toast?.POSITION?.TOP_RIGHT,
        });
      }
    }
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

  useEffect(() => {
    if (isSuccess && data?.data) {
      setDrivers(data.data.drivers);
    }
  }, [data, isSuccess]);

  useEffect(() => {
    if (isSuccessVehicles && VehiclesData?.data) {
      setVehicles(VehiclesData.data.vehicles);
    }
  }, [VehiclesData, isSuccessVehicles]);

  const clearRoute = () => {
    setRouteDetails(initialRouteState);
    setFormData((prev) => ({ ...prev, student_list_file: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (!value)
        newErrors[key] = `${capitalizeFirstLetter(
          key.replace("_", " ")
        )} is required`;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


    useEffect(() => {
      if (authUser && (authUser.id || authUser._id)) {
        connectSocketWithUserId(authUser.id || authUser._id);
        const onConnect = () => {
          console.log("Socket ID:", socket.id, "Connected:", socket.connected);
        };
    
        socket.on("connect", onConnect);
    
        // If already connected (hot reload), call handler immediately
        if (socket.connected) {
          onConnect();
        }
        // Cleanup: remove connect listener and any others
        return () => {
          socket.off("connect", onConnect);
        };
      }
    }, [socket, authUser]); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    toast.dismiss();
    const payload = {
      student_list_file: formData.student_list_file,
      driver_id: formData.driver,
    };
    const data = multiPartData2(payload);
    try {
      let response = await assignReservation({ data, id: bookingId }).unwrap();
    
      if (response.statusCode === 200 || response.statusCode === 201) {
        toast.success(response.message);
        setShow(false);
       
        if (socket.connected) {
          socket.emit("vehicle-driver_notification", {
            driver_name: response?.data?.driver_name,
            license_number: response?.data?.license_number,
            school_id: response?.data?.school_id,
          });
        }
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  return (
    <>
      <Button onClick={() => setShow(true)}>Assign</Button>
      <Modal show={show}>
        <Button className="closePopup" onClick={() => setShow(false)}>
          <IoCloseSharp />
        </Button>
        <div className="popupBox p-3 p-md-5">
          <div>
            <ul className="form d-flex flex-wrap p-0 pt-2">
              {/* <li className="col-12">
                <label className="filedHd">Vehicle</label>
                <select
                  className="formSelect"
                  name="vehicle"
                  value={formData.vehicle}
                  onChange={handleChange}
                >
                  <option value="">Select Vehicle</option>
                  {vehicles?.length > 0
                    ? vehicles?.map((item, i) => (
                        <option value={item?.id} key={i}>
                          {item?.vehicle_type?.name}
                        </option>
                      ))
                    : ""}
                </select>
                {errors?.vehicle && (
                  <span style={{ color: "red" }}>{errors.vehicle}</span>
                )}
              </li> */}
              <li className="col-12">
                <label className="filedHd">Driver</label>
                <select
                  className="formSelect"
                  name="driver"
                  value={formData.driver}
                  onChange={handleChange}
                >
                  <option value="">Select Driver</option>
                  {drivers?.length > 0
                    ? drivers?.map((item, i) => (
                        <option value={item?.user_id} key={i}>
                          {item?.full_name}
                        </option>
                      ))
                    : ""}
                </select>
                {errors?.driver && (
                  <span style={{ color: "red" }}>{errors.driver}</span>
                )}
              </li>

              <li className="col-12">
                <label className="filedHd">
                  Student details (File format xlsx, xls)
                </label>
                {formData?.student_list_file && (
                  <span className="m-2" onClick={clearRoute}>
                    <RiDeleteBin5Line />
                  </span>
                )}
                {!formData?.student_list_file && (
                  <>
                    <div className="uplaodBox d-flex align-items-center">
                      <Button className="btn">
                        Upload
                        <input
                          type="file"
                          className="file"
                          onChange={routeFileHandler}
                          onClick={(e) => (e.target.value = null)}
                          accept=".xls, .xlsx"
                        />
                      </Button>
                    </div>
                  </>
                )}

                <span>
                  Download the student details file from the preview button
                </span>

                {/* <DocumentPreview preview={route_preview} /> */}
                {routeDetails?.route_preview && (
                  <div className="uplaodBox d-flex align-items-center">
                    {routeDetails?.route_preview_name}
                  </div>
                )}
              </li>
              {errors?.student_list_file && (
                <span style={{ color: "red" }}>{errors.student_list_file}</span>
              )}
            </ul>
            <div className="text-center mt-5">
              <Button
                disabled={isLoading}
                className="smallBtn cancel me-3"
                onClick={handleSubmit}
              >
                {isLoading ? (
                  <div className="spinner-border" role="status">
                    <span className="sr-only p-0"></span>
                  </div>
                ) : (
                  "Assign"
                )}
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};
export default DriverAdded;
