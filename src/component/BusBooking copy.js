import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import DatePicker from "react-datepicker";

import moment from "moment";
import { FaCalendarAlt } from "react-icons/fa";
import { IoMdCheckboxOutline } from "react-icons/io";
import { RiDeleteBin5Line } from "react-icons/ri";
import { toast } from "react-toastify";
import rideListSampleFile from "../assets/sample_file.xlsx";
import {
  useCreateReservationMutation,
  useUpdateReservationMutation,
} from "../store/api/school/ReservationSlice";
import { multiPartData2 } from "../utils";
import {
  capitalizeFirstLetter,
  convertUtcToLocal,
  formatDateToYMD,
} from "../utils/dateAndTimeConversion";
// import * as XLSX from "xlsx";

const initialState = {
  booking_type: "one_time",
  start_date: new Date(),
  end_date: "",
  start_time: "",
  end_time: "",
  reservation_type: "",
  repeat_interval: "",
  repeat_days: [],
  student_list_file: "",
  destination_address: "",
  pickup_address: "",
  vendor_id: "",
};

const initialRouteState = {
  route_preview: "",
  route_preview_name: "",
};

const BusBooking = ({
  onClose,
  selectedVendor,
  selectedReservation = null,
}) => {
  const [activeDays, setActiveDays] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState({});
  const [routeDetails, setRouteDetails] = useState(initialRouteState);
  const [formData, setFormData] = useState(initialState);

  // Create New Driver query
  const [createReservation, { isLoading }] = useCreateReservationMutation();
  const [updateReservation, { isLoading: isUpdateLoading }] =
    useUpdateReservationMutation();

  const handleChangeRadio = (e) => {
    setFormData((prev) => ({ ...prev, booking_type: e.target.value }));
    // setFormData((prev) => ({ ...prev, repeat_interval: "daily" }));
  };

  const handleModalClose = () => {
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "shift_endtime") {
      if (!formData.start_time) {
        setErrors((prev) => ({
          ...prev,
          end_time: "Please select start time first",
        }));
        return;
      }
      if (formData.start_time < value) {
        setFormData((prev) => ({ ...prev, [name]: value }));
      } else {
        setErrors((prev) => ({
          ...prev,
          end_time: "You can't select the previous time",
        }));
      }
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (e) => {
    const { value } = e.target;
    setSelectedOption(value);
    setFormData((prev) => ({ ...prev, repeat_interval: value }));
  };

  const toggleDay = (day) => {
    if (activeDays.includes(day)) {
      setActiveDays(activeDays.filter((item) => item !== day));
    } else {
      setActiveDays([...activeDays, day]);
    }
  };

  const handleChangeDate = (data, day) => {
    if (day === "start") {
      setFormData((prev) => ({ ...prev, start_date: data || "" }));
    } else if (day === "end") {
      setFormData((prev) => ({ ...prev, end_date: data || "" }));
    }
  };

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

  const validateForm = (data) => {
    const newErrors = {};
    Object.entries(data).forEach(([key, value]) => {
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

  const clearRoute = () => {
    setRouteDetails(initialRouteState);
    setFormData((prev) => ({ ...prev, student_list_file: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const oneTime = {
      booking_type: formData.booking_type,
      start_date: formatDateToYMD(formData.start_date),
      start_time: formData.start_time,
      end_time: formData.end_time,
      reservation_type: formData.reservation_type,
      student_list_file: formData.student_list_file,
      destination_address: formData.destination_address,
      pickup_address: formData.pickup_address,
    };
    const recurring = {
      booking_type: formData.booking_type,
      start_date: formatDateToYMD(formData.start_date),
      end_date: formatDateToYMD(formData.end_date, "end"),
      start_time: formData.start_time,
      end_time: formData.end_time,
      reservation_type: formData.reservation_type,
      repeat_interval: formData.repeat_interval,
      repeat_days: activeDays.join(", "),
      student_list_file: formData.student_list_file,
      destination_address: formData.destination_address,
      pickup_address: formData.pickup_address,
    };

    const payload = formData.booking_type === "one_time" ? oneTime : recurring;
    if (!validateForm(payload)) return;
    toast.dismiss();

    const formdatas = multiPartData2(payload);

    try {
      let response;
      selectedReservation?.id && selectedReservation
        ? (response = await updateReservation({
            data: formdatas,
            id: selectedReservation?.id,
          }).unwrap())
        : (response = await createReservation(formdatas).unwrap());

      if (response.statusCode === 200 || response.statusCode === 201) {
        toast.success(response.message);
        onClose();
        setFormData(initialState);
        setRouteDetails(initialRouteState);
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  useEffect(() => {
    if (formData.repeat_interval === "daily") {
      setActiveDays(["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);
    } else {
      setActiveDays([]);
    }
  }, [formData.repeat_interval]);

  useEffect(() => {
    if (selectedReservation) {
      setFormData({
        id: selectedReservation?.id,
        vendor_id: selectedReservation?.vendor_id,
        booking_type: selectedReservation?.booking_type || "",
        start_date: new Date(selectedReservation?.start_date) || "",
        end_date: new Date(selectedReservation?.end_date) || "",
        start_time: selectedReservation?.start_time || "",
        end_time: selectedReservation?.end_time || "",
        reservation_type: selectedReservation?.reservation_type || "",
        repeat_interval: selectedReservation?.repeat_interval || "",
        repeat_days: selectedReservation?.repeat_interval || [],
        student_list_file: selectedReservation?.student_list_file || "",
        destination_address: selectedReservation?.destination_address || "",
        pickup_address: selectedReservation?.pickup_address || "",
      });

      setRouteDetails({
        route_preview: selectedReservation.student_list_file,
        route_preview_name: selectedReservation.student_list_file,
      });
    }
  }, [selectedReservation]);

  return (
    <>
      <div
        className="popupBox p-3 p-md-5"
        style={{ maxHeight: "90vh", overflowY: "auto", marginTop: "20px" }}
      >
        <div style={{ display: visible ? "none" : "block" }}>
          <h2 className="text-center fpHd mb-3">Reservations</h2>
          <div className="mb-2 p-2">
            <label className="me-4">
              <span className="radioWrapper">
                <input
                  className="radioInpt"
                  type="radio"
                  value="one_time"
                  name="booking_type"
                  id="one_time"
                  checked={formData.booking_type === "one_time"}
                  onChange={handleChangeRadio}
                />
                <i className="bg"></i>
              </span>{" "}
              One Time
            </label>
            <label>
              <span className="radioWrapper">
                <input
                  className="radioInpt"
                  type="radio"
                  value="recurring"
                  name="booking_type"
                  id="recurring"
                  checked={formData.booking_type === "recurring"}
                  onChange={handleChangeRadio}
                />
                <i className="bg"></i>
              </span>{" "}
              Recurring
            </label>
          </div>
          <div
            aria-hidden={formData.booking_type !== "one_time" ? true : false}
          >
            <ul className="form p-0 m-0 d-flex flex-wrap">
              <li className="col-12">
                <label className="filedHd">Date</label>
                <div className="position-relative">
                  <DatePicker
                    className="formInput"
                    selected={formData?.start_date || ""}
                    onChange={(date) => handleChangeDate(date)}
                    minDate={new Date()}
                    // maxDate={end_date}
                  />{" "}
                  <FaCalendarAlt className="calederIcon" />
                </div>
                {errors?.start_date && (
                  <span style={{ color: "red" }}>{errors?.start_date}</span>
                )}
              </li>
              <li className="col-6">
                <label className="filedHd">Start Time</label>
                <div className="position-relative">
                  <input
                    type="time"
                    className="formInput"
                    name="start_time"
                    value={formData?.start_time || ""}
                    onChange={handleChange}
                    // min={start_time}
                    // max={shift_endtime}
                  />
                </div>
                {errors?.start_time && (
                  <span style={{ color: "red" }}>{errors?.start_time}</span>
                )}
              </li>
              <li className="col-6">
                <label className="filedHd">End Time</label>
                <div className="position-relative">
                  <input
                    type="time"
                    className="formInput"
                    name="end_time"
                    value={formData.end_time}
                    onChange={handleChange}
                    // min={shift_startime}
                  />
                </div>
                {errors?.end_time && (
                  <span style={{ color: "red" }}>{errors?.end_time}</span>
                )}
              </li>

              <li className="col-12">
                <label className="filedHd">Reservation Type</label>
                <select
                  className="formSelect"
                  name="reservation_type"
                  value={formData.reservation_type}
                  onChange={handleChange}
                >
                  <option value="outgoing_trip">Outgoing Trip</option>
                  <option value="return_trip">Return Trip</option>
                </select>
                {errors?.reservation_type && (
                  <span style={{ color: "red" }}>
                    {errors?.reservation_type}
                  </span>
                )}
              </li>

              <li className="col-6">
                <label className="filedHd">Students List(.xls .xlsx)</label>
                {formData.student_list_file && (
                  <span className="m-2" onClick={clearRoute}>
                    <RiDeleteBin5Line />
                  </span>
                )}
                {!formData.student_list_file && (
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
                    {errors?.student_list_file && (
                      <span style={{ color: "red" }}>
                        {errors?.student_list_file}
                      </span>
                    )}
                  </>
                )}
                {/* <DocumentPreview preview={route_preview} /> */}
                {routeDetails.route_preview && (
                  <div className="uplaodBox d-flex align-items-center">
                    {routeDetails.route_preview_name}
                  </div>
                )}
              </li>

              <li className="col-6">
                <a
                  className="smallBtn btn btn-primary full cancel p-2 mt-4"
                  href={rideListSampleFile}
                  download="sample_file"
                >
                  Sample file
                </a>
              </li>

              <li className="col-12">
                <label className="filedHd">Pickup address</label>
                <textarea
                  type="text"
                  className="formInput"
                  name="pickup_address"
                  onChange={handleChange}
                  value={formData.pickup_address}
                />
                {errors?.pickup_address && (
                  <span style={{ color: "red" }}>{errors?.pickup_address}</span>
                )}
              </li>
              <li className="col-12">
                <label className="filedHd">Destination address</label>
                <textarea
                  type="text"
                  className="formInput"
                  name="destination_address"
                  onChange={handleChange}
                  value={formData.destination_address}
                />
                {errors?.destination_address && (
                  <span style={{ color: "red" }}>
                    {errors?.destination_address}
                  </span>
                )}
              </li>

              <li className="d-flex col-12">
                <div className="col-6 pe-2 pt-2">
                  <Button
                    className="smallBtn full cancel"
                    onClick={handleModalClose}
                  >
                    Cancel
                  </Button>
                </div>
                <div className="col-6 ps-2 pt-2">
                  <Button className="smallBtn full" onClick={handleSubmit}>
                    {false ? (
                      <div className="spinner-border" role="status">
                        <span className="sr-only p-0"></span>
                      </div>
                    ) : (
                      "Book"
                    )}
                  </Button>
                </div>
              </li>
            </ul>
          </div>
          <div
            aria-hidden={formData.booking_type !== "recurring" ? true : false}
          >
            <ul className="form p-0 m-0 d-flex flex-wrap">
              <li className="col-6">
                <label className="filedHd">Start Date</label>
                <div className="position-relative">
                  <DatePicker
                    className="formInput"
                    selected={formData.start_date}
                    onChange={(date) => handleChangeDate(date, "start")}
                    minDate={new Date()}
                    maxDate={formData.end_date}
                  />{" "}
                  <FaCalendarAlt className="calederIcon" />
                </div>
                {errors?.start_date && (
                  <span style={{ color: "red" }}>{errors?.start_date}</span>
                )}
              </li>
              <li className="col-6">
                <label className="filedHd">End Date</label>
                <div className="position-relative">
                  <DatePicker
                    className="formInput"
                    selected={formData.end_date}
                    onChange={(date) => handleChangeDate(date, "end")}
                    minDate={formData.start_date}
                  />{" "}
                  <FaCalendarAlt className="calederIcon" />
                </div>
                {errors?.end_date && (
                  <span style={{ color: "red" }}>{errors?.end_date}</span>
                )}
              </li>
              <li className="col-6">
                <label className="filedHd">Start Time</label>
                <div className="position-relative">
                  <input
                    type="time"
                    className="formInput"
                    name="start_time"
                    value={formData.start_time}
                    onChange={handleChange}
                  />
                </div>
                {errors?.start_time && (
                  <span style={{ color: "red" }}>{errors?.start_time}</span>
                )}
              </li>
              <li className="col-6">
                <label className="filedHd">End Time</label>
                <div className="position-relative">
                  <input
                    type="time"
                    className="formInput"
                    name="end_time"
                    value={formData.end_time}
                    onChange={handleChange}
                  />
                </div>
                {errors?.end_time && (
                  <span style={{ color: "red" }}>{errors?.end_time}</span>
                )}
              </li>
              <li className="col-6">
                <label className="filedHd">Repeat Interval</label>
                <div className="d-flex">
                  {/* <input
                    type="number"
                    className="formInput"
                    name="shift_startime"
                    value={shift_startime}
                    onChange={handleChange}
                  /> */}
                  <select
                    className="formSelect"
                    name="repeat_interval"
                    value={formData.repeat_interval}
                    onChange={handleSelectChange}
                  >
                    <option value="daily">Daily</option>
                    {/* <option value="Biweekly">Biweekly</option>
                    <option value="Monthly">Monthly</option> */}
                    <option value="weekly">Weekly</option>
                  </select>
                </div>
                {errors?.repeat_interval && (
                  <span style={{ color: "red" }}>
                    {errors?.repeat_interval}
                  </span>
                )}
              </li>
              <li className="col-6">
                <label className="filedHd">Reservation Type</label>
                <select
                  className="formSelect"
                  name="reservation_type"
                  value={formData.reservation_type}
                  onChange={handleChange}
                >
                  <option value="outgoing_trip">Outgoing Trip</option>
                  <option value="return_trip">Return Trip</option>
                </select>
                {errors?.reservation_type && (
                  <span style={{ color: "red" }}>
                    {errors?.reservation_type}
                  </span>
                )}
              </li>

              <li className="col-6">
                <label className="filedHd">Rider List(.xls .xlsx)</label>
                {formData.route_detail && (
                  <span className="m-2" onClick={clearRoute}>
                    <RiDeleteBin5Line />
                  </span>
                )}
                {!formData.route_detail && (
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
                    {errors?.route_detail && (
                      <span style={{ color: "red" }}>
                        {errors?.route_detail}
                      </span>
                    )}
                  </>
                )}
                {/* <DocumentPreview preview={route_preview} /> */}
                {routeDetails.route_preview && (
                  <div className="uplaodBox d-flex align-items-center">
                    {routeDetails.route_preview_name}
                  </div>
                )}
              </li>

              <li className="col-6">
                <a
                  className="smallBtn btn btn-primary full cancel p-2 mt-4"
                  href={rideListSampleFile}
                  download="sample_file"
                >
                  Sample file
                </a>
              </li>

              {selectedOption === "weekly" && (
                <li className="col-12">
                  <ul className="d-flex m-0 p-0 weekList justify-content-between">
                    <li
                      className={activeDays.includes("Sun") ? "active" : ""}
                      onClick={() => toggleDay("Sun")}
                    >
                      Sun
                    </li>
                    <li
                      className={activeDays.includes("Mon") ? "active" : ""}
                      onClick={() => toggleDay("Mon")}
                    >
                      Mon
                    </li>
                    <li
                      className={activeDays.includes("Tue") ? "active" : ""}
                      onClick={() => toggleDay("Tue")}
                    >
                      Tue
                    </li>
                    <li
                      className={activeDays.includes("Wed") ? "active" : ""}
                      onClick={() => toggleDay("Wed")}
                    >
                      Wed
                    </li>
                    <li
                      className={activeDays.includes("Thu") ? "active" : ""}
                      onClick={() => toggleDay("Thu")}
                    >
                      Thu
                    </li>
                    <li
                      className={activeDays.includes("Fri") ? "active" : ""}
                      onClick={() => toggleDay("Fri")}
                    >
                      Fri
                    </li>
                    <li
                      className={activeDays.includes("Sat") ? "active" : ""}
                      onClick={() => toggleDay("Sat")}
                    >
                      Sat
                    </li>
                  </ul>
                </li>
              )}

              <li className="col-12">
                <label className="filedHd">Pickup address</label>
                <textarea
                  type="text"
                  className="formInput"
                  name="pickup_address"
                  onChange={handleChange}
                  value={formData.pickup_address}
                />
                {errors?.pickup_address && (
                  <span style={{ color: "red" }}>{errors?.pickup_address}</span>
                )}
              </li>
              <li className="col-12">
                <label className="filedHd">Destination address</label>
                <textarea
                  type="text"
                  className="formInput"
                  name="destination_address"
                  onChange={handleChange}
                  value={formData.destination_address}
                />
                {errors?.destination_address && (
                  <span style={{ color: "red" }}>
                    {errors?.destination_address}
                  </span>
                )}
              </li>

              <li className="d-flex col-12">
                <div className="col-6 pe-2 pt-2">
                  <Button
                    className="smallBtn full cancel"
                    onClick={handleModalClose}
                  >
                    Cancel
                  </Button>
                </div>
                <div className="col-6 ps-2 pt-2">
                  <Button
                    className="smallBtn full"
                    onClick={handleSubmit}
                    disabled={isLoading || isUpdateLoading}
                  >
                    {isLoading || isUpdateLoading ? (
                      <div className="spinner-border" role="status">
                        <span className="sr-only p-0"></span>
                      </div>
                    ) : (
                      "Book"
                    )}
                  </Button>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div style={{ display: visible ? "block" : "none" }}>
          <div className="text-center mb-3 checkIcon">
            <IoMdCheckboxOutline />
          </div>
          <div className="text-center mb-3 deleteHd">
            Reservation Completed Successfully!
          </div>
          <div className="bookingDetBox p-3 p-md-4 mb-4">
            <span className="hd pb-2">Reservation Details</span>
            <ul className="detInfo p-0 m-0">
              <li>
                <span>Company Name:</span>{" "}
                {`${selectedVendor && selectedVendor?.user_Id?.company_name}`}
              </li>
              <li>
                <span>Vehicle Type:</span>{" "}
                {`${selectedVendor && selectedVendor?.vechile_type?.name}`}
              </li>
              {/* <li>
                <span>Vehicle License Plate:</span>
                {selectedVendor && selectedVendor?.vehicle?.license_number}
              </li> */}
              <li>
                <span>Seats:</span> {selectedVendor && selectedVendor?.seat}
              </li>
              <li>
                <span>Fare Rate:</span> ${formData?.total_rate}
              </li>
              {/* <li>
                <span>From:</span> {`${selectedVendor && selectedVendor?.vehicle?.user?.address}`}
              </li> */}
              {/* <li>
                <span>Destination:</span> {selectedVendor && selectedVendor?.destination_address ? selectedVendor && selectedVendor?.destination_address : selectedVendor && selectedVendor?.school?.address}
              </li> */}
              <li>
                <span>
                  Date:
                  {moment(formData?.start_date).format("MMMM-DD-YYYY")}
                </span>
              </li>
              <li>
                <span>Time:</span> {convertUtcToLocal(formData?.shift_startime)}{" "}
                - {convertUtcToLocal(formData?.shift_endtime)}
              </li>
            </ul>
          </div>
          <div className="text-center">
            <Button className="smallBtn cancel me-3" onClick={handleModalClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};
export default BusBooking;
