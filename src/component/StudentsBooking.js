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
  booking_type: "recurring",
  repeat_interval: "daily",
  start_date: "",
  end_date: "",
  reservation_type: "morning",
  student_list_file: "",
};

const initialRouteState = {
  route_preview: "",
  route_preview_name: "",
};

const StudentsBooking = ({
  onClose,
  selectedVendor = null,
  selectedReservation = null,
}) => {
  const [errors, setErrors] = useState({});
  const [routeDetails, setRouteDetails] = useState(initialRouteState);
  const [formData, setFormData] = useState(initialState);

  // Create New Driver query
  const [createReservation, { isLoading }] = useCreateReservationMutation();
  const [updateReservation, { isLoading: isUpdateLoading }] =
    useUpdateReservationMutation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // setErrors((prev) => ({
    //   ...prev,
    //   [name]: "",
    // }));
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

  console.log(selectedVendor);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm(formData)) return;
    toast.dismiss();

    const formdatas = multiPartData2({
      ...formData,
      vendor_id: selectedVendor.id,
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
    if (selectedReservation) {
      // setFormData({
      //   id: selectedReservation?.id,
      //   vendor_id: selectedReservation?.vendor_id,
      //   booking_type: selectedReservation?.booking_type || "",
      //   start_date: selectedReservation?.start_date
      //     ? formatDate(selectedReservation?.start_date)
      //     : null,
      //   end_date: selectedReservation?.end_date
      //     ? formatDate(selectedReservation?.end_date)
      //     : null,
      //   start_time: selectedReservation?.start_time || "",
      //   end_time: selectedReservation?.end_time || "",
      //   reservation_type: selectedReservation?.reservation_type || "",
      //   repeat_interval: selectedReservation?.repeat_interval || "",
      //   repeat_days: selectedReservation?.repeat_interval || [],
      //   student_list_file: selectedReservation?.student_list_file || "",
      //   destination_address: selectedReservation?.destination_address || "",
      //   pickup_address: selectedReservation?.pickup_address || "",
      //   fare_rate: Number(selectedReservation?.fare_rate) || "",
      //   vehicle_id: selectedReservation?.vehicle_id,
      //   reserved_seats: selectedReservation?.reserved_seats || "",
      // });
      // setRouteDetails({
      //   route_preview: selectedReservation.student_list_file,
      //   route_preview_name: selectedReservation.student_list_file,
      // });
    }
  }, [selectedReservation]);

  const handleModalClose = () => {
    onClose();
  };

  return (
    <>
      <div
        className="popupBox p-3 p-md-5"
        style={{ maxHeight: "90vh", overflowY: "auto", marginTop: "20px" }}
      >
        <div>
          <h2 className="text-center fpHd mb-3">Reservations</h2>

          <div>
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

              <li className="col-12">
                <label className="filedHd">Reservation Type</label>
                <select
                  className="formSelect"
                  name="reservation_type"
                  value={formData.reservation_type}
                  onChange={handleChange}
                >
                  <option value="morning">Morning</option>
                  <option value="afternoon">Afternoon</option>
                  <option value="morning_afternoon">Morning & Afternoon</option>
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

              <li className="col-12">
                <label className="filedHd">Reserved Seats</label>
                <input
                  type="text"
                  className="formInput"
                  value={formData?.reserved_seats || ""}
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
      </div>
    </>
  );
};
export default StudentsBooking;
