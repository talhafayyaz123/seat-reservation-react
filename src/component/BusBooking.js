import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import DatePicker from "react-datepicker";

import moment from "moment";
import { FaCalendarAlt } from "react-icons/fa";
import { IoMdCheckboxOutline } from "react-icons/io";
import { RiDeleteBin5Line } from "react-icons/ri";
import { toast } from "react-toastify";
import rideListSampleFile from "../assets/sample_file.xlsx";
import { getWedThursDates, multiPartData2 } from "../utils";
import {
  useCreateReservationMutation,
  useUpdateReservationMutation,
} from "../store/api/school/ReservationSlice";
import {
  capitalizeFirstLetter,
  formatDate,
  formatDateToYMD,
} from "../utils/dateAndTimeConversion";
import * as XLSX from "xlsx";

const initialState = {
  booking_type: "one_time",
  start_date: "",
  end_date: "",
  start_time: "",
  end_time: "",
  reservation_type: "outgoing_trip",
  repeat_interval: "daily",
  repeat_days: [],
  student_list_file: "",
  destination_address: "",
  pickup_address: "",
  vendor_id: "",
  fare_rate: "",
  vehicle_id: "",
  reserved_seats: "",
};

const initialRouteState = {
  route_preview: "",
  route_preview_name: "",
};

const BusBooking = ({
  onClose,
  selectedVehicle = null,
  selectedReservation = null,
}) => {
  const [activeDays, setActiveDays] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState({});
  const [routeDetails, setRouteDetails] = useState(initialRouteState);
  const [formData, setFormData] = useState(initialState);
  const [fareRate, setFareRate] = useState("");
  const [totalSeats, setTotalSeats] = useState("");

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

    if (name === "end_time") {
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
    // setErrors((prev) => ({
    //   ...prev,
    //   [name]: "",
    // }));
  };

  useEffect(() => {
    if (formData.booking_type === "one_time") {
      const startTimeParts = formData.start_time.split(":");
      const endTimeParts = formData.end_time.split(":");
      const startTimeInMinutes =
        parseInt(startTimeParts[0]) * 60 + parseInt(startTimeParts[1]);
      const endTimeInMinutes =
        parseInt(endTimeParts[0]) * 60 + parseInt(endTimeParts[1]);
      let totalMin = endTimeInMinutes - startTimeInMinutes;
      let rate = fareRate / 60;
      let ratePerMin = rate;
      const totalRes = totalMin * ratePerMin;

      if (formData.reservation_type === "round_trip") {
        setFormData((prev) => ({ ...prev, fare_rate: totalRes * 2 }));
      } else {
        setFormData((prev) => ({ ...prev, fare_rate: totalRes }));
      }
    } else {
      let totalDays = 0;
      const startDateObj = new Date(formData.start_date);
      const endDateObj = new Date(formData.end_date);
      const startTimeParts = formData.start_time.split(":");
      const endTimeParts = formData.end_time.split(":");
      if (formData.repeat_interval === "daily") {
        const dateWithMinusOneMin = startDateObj.setHours(0, 0, -1, 0);
        totalDays = Math.ceil(
          (endDateObj - dateWithMinusOneMin) / (1000 * 60 * 60 * 24)
        );
      } else {
        totalDays = getWedThursDates(
          moment(startDateObj).format("YYYY-MM-DD"),
          moment(endDateObj).format("YYYY-MM-DD"),
          activeDays
        );
      }

      const startTimeInMinutes =
        parseInt(startTimeParts[0]) * 60 + parseInt(startTimeParts[1]);
      const endTimeInMinutes =
        parseInt(endTimeParts[0]) * 60 + parseInt(endTimeParts[1]);
      let totalMin = endTimeInMinutes - startTimeInMinutes;
      let rate = fareRate / 60;

      let ratePerMin = rate;
      let ratePerDay = totalMin * ratePerMin;
      const totalRes = ratePerDay * totalDays;

      if (formData.reservation_type === "round_trip") {
        setFormData((prev) => ({ ...prev, fare_rate: totalRes * 2 }));
      } else {
        setFormData((prev) => ({ ...prev, fare_rate: totalRes }));
      }
    }
  }, [
    formData.start_time,
    formData.end_time,
    formData.start_date,
    formData.end_date,
    formData.reservation_type,
    selectedOption,
    activeDays,
  ]);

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

  const handleChangeDate = (data, name) => {
    const date = formatDateToYMD(data);
    setFormData((prev) => ({ ...prev, [name]: date || null }));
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

        // Read the file as binary string
        const reader = new FileReader();
        reader.onload = (event) => {
          const data = new Uint8Array(event.target.result);
          const workbook = XLSX.read(data, { type: "array" });

          // Get the first worksheet
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];

          // Convert sheet to JSON
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: "" });

          if (jsonData.length > totalSeats) {
            setErrors((prev) => ({
              ...prev,
              seatError:
                "Reserved seats cannot exceed the total available seats.",
            }));
          }

          setFormData((prev) => ({ ...prev, reserved_seats: jsonData.length }));
          // Optionally store row count somewhere
          setRouteDetails((prev) => ({
            ...prev,
            route_preview: preview,
            route_preview_name: file.name,
          }));
        };

        reader.readAsArrayBuffer(file); // Required for .xlsx/.xls parsing

        setFormData((prev) => ({ ...prev, student_list_file: file }));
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
    setFormData((prev) => ({
      ...prev,
      student_list_file: "",
      reserved_seats: "",
    }));
    setErrors((prev) => ({
      ...prev,
      seatError: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const oneTime = {
      booking_type: formData.booking_type,
      start_date: formData.start_date,
      start_time: formData.start_time,
      end_time: formData.end_time,
      reservation_type: formData.reservation_type,
      student_list_file: formData.student_list_file,
      destination_address: formData.destination_address,
      pickup_address: formData.pickup_address,
      vendor_id: formData.vendor_id,
    };
    const recurring = {
      booking_type: formData.booking_type,
      start_date: formData.start_date,
      end_date: formData.end_date,
      start_time: formData.start_time,
      end_time: formData.end_time,
      reservation_type: formData.reservation_type,
      repeat_interval: formData.repeat_interval,
      repeat_days: activeDays.join(", "),
      student_list_file: formData.student_list_file,
      destination_address: formData.destination_address,
      vendor_id: formData.vendor_id,
      vehicle_id: formData.vehicle_id,
      pickup_address: formData.pickup_address,
    };

    const payload = formData.booking_type === "one_time" ? oneTime : recurring;
    if (!validateForm(payload)) return;
    toast.dismiss();

    const formdatas = multiPartData2({
      ...payload,
      vendor_id: formData.vendor_id,
      vehicle_id: formData.vehicle_id,
      fare_rate: formData.fare_rate,
      reserved_seats: formData.reserved_seats,
    });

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
        start_date: selectedReservation?.start_date
          ? formatDate(selectedReservation?.start_date)
          : null,
        end_date: selectedReservation?.end_date
          ? formatDate(selectedReservation?.end_date)
          : null,
        start_time: selectedReservation?.start_time || "",
        end_time: selectedReservation?.end_time || "",
        reservation_type: selectedReservation?.reservation_type || "",
        repeat_interval: selectedReservation?.repeat_interval || "",
        repeat_days: selectedReservation?.repeat_interval || [],
        student_list_file: selectedReservation?.student_list_file || "",
        destination_address: selectedReservation?.destination_address || "",
        pickup_address: selectedReservation?.pickup_address || "",
        fare_rate: Number(selectedReservation?.fare_rate) || "",
        vehicle_id: selectedReservation?.vehicle_id,
        reserved_seats: selectedReservation?.reserved_seats || "",
      });
      setTotalSeats(Number(selectedReservation?.vehicle?.seats));

      setRouteDetails({
        route_preview: selectedReservation.student_list_file,
        route_preview_name: selectedReservation.student_list_file,
      });

      setFareRate(selectedReservation?.vehicle?.fare_rate);
    }
  }, [selectedReservation]);

  useEffect(() => {
    if (selectedVehicle) {
      setFareRate(selectedVehicle?.fare_rate);
      setFormData((prev) => ({
        ...prev,
        vendor_id: selectedVehicle?.user_id,
        vehicle_id: selectedVehicle?.id,
      }));
      setTotalSeats(selectedVehicle.seat);
    }
  }, [selectedVehicle]);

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
                    selected={
                      formData.start_date ? new Date(formData.start_date) : null
                    }
                    onChange={(date) => handleChangeDate(date, "start_date")}
                    dateFormat="yyyy-MM-dd"
                    minDate={new Date()}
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
                    // max={end_time}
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
                    // min={start_time}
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
                  <option value="round_trip">Round Trip</option>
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
              <li className="col-12">
                <label className="filedHd">Reserved Seats</label>
                <input
                  type="text"
                  className="formInput"
                  value={formData?.reserved_seats || ""}
                  readOnly
                />
                {errors?.seatError && (
                  <span style={{ color: "red" }}>{errors?.seatError}</span>
                )}
              </li>
              <li className="col-12">
                <label className="filedHd">Fare Rate</label>
                <input
                  type="text"
                  className="formInput"
                  value={`$ ${
                    formData?.fare_rate
                      ? formData.fare_rate.toFixed(2)
                      : "00.00"
                  }`}
                  readOnly
                />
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
          <div
            aria-hidden={formData.booking_type !== "recurring" ? true : false}
          >
            <ul className="form p-0 m-0 d-flex flex-wrap">
              <li className="col-6">
                <label className="filedHd">Start Date</label>
                <div className="position-relative">
                  <DatePicker
                    className="formInput"
                    selected={
                      formData.start_date ? new Date(formData.start_date) : null
                    }
                    onChange={(date) => handleChangeDate(date, "start_date")}
                    dateFormat="yyyy-MM-dd"
                    minDate={new Date()}
                    maxDate={
                      formData.end_date ? new Date(formData.end_date) : null
                    }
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
                    selected={
                      formData.end_date ? new Date(formData.end_date) : null
                    }
                    onChange={(date) => handleChangeDate(date, "end_date")}
                    dateFormat="yyyy-MM-dd"
                    minDate={new Date()}
                    // minDate={formData.start_date}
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
                    name="start_time"
                    value={start_time}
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
                  <option value="round_trip">Round Trip</option>
                </select>
                {errors?.reservation_type && (
                  <span style={{ color: "red" }}>
                    {errors?.reservation_type}
                  </span>
                )}
              </li>

              <li className="col-6">
                <label className="filedHd">Rider List(.xls .xlsx)</label>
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
              <li className="col-12">
                <label className="filedHd">Reserved Seats</label>
                <input
                  type="text"
                  className="formInput"
                  value={formData?.reserved_seats || ""}
                  readOnly
                />
                {errors?.seatError && (
                  <span style={{ color: "red" }}>{errors?.seatError}</span>
                )}
              </li>
              <li className="col-12">
                <label className="filedHd">Fare Rate</label>
                <input
                  type="text"
                  className="formInput"
                  value={`$ ${
                    formData?.fare_rate
                      ? formData.fare_rate !== ""
                        ? formData.fare_rate.toFixed(2)
                        : formData.fare_rate
                      : "00.00"
                  }`}
                  readOnly
                />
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
                {/* {`${selectedVendor && selectedVendor?.user_Id?.company_name}`} */}
              </li>
              <li>
                <span>Vehicle Type:</span>{" "}
                {/* {`${selectedVendor && selectedVendor?.vechile_type?.name}`} */}
              </li>
              {/* <li>
                <span>Vehicle License Plate:</span>
                {bookingDetailDatas &&
                  bookingDetailDatas?.vehicle?.license_number}
              </li> */}
              <li>
                <span>Seats:</span>{" "}
                {/* {bookingDetailDatas && bookingDetailDatas?.vehicle?.seat} */}
              </li>
              <li>
                <span>Fare Rate:</span> $
                {/* {bookingDetailDatas && bookingDetailDatas?.total_rate} */}
              </li>
              {/* <li>
                <span>From:</span> {`${bookingDetailDatas && bookingDetailDatas?.vehicle?.user?.address}`}
              </li> */}
              {/* <li>
                <span>Destination:</span> {bookingDetailDatas && bookingDetailDatas?.destination_address ? bookingDetailDatas && bookingDetailDatas?.destination_address : bookingDetailDatas && bookingDetailDatas?.school?.address}
              </li> */}
              <li>
                {/* <span>
                  Date:
                  {moment(
                    bookingDetailDatas && bookingDetailDatas?.start_date
                  ).format("MMMM-DD-YYYY")}
                </span> */}
              </li>
              <li>
                <span>Time:</span>{" "}
                {/* {bookingDetailDatas &&
                  convertUtcToLocal(bookingDetailDatas?.start_time)}{" "}
                -{" "}
                {bookingDetailDatas &&
                  convertUtcToLocal(bookingDetailDatas?.end_time)} */}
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
