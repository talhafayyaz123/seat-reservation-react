import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import DatePicker from "react-datepicker";
import { toast } from "react-toastify";
import { addDrivers } from "../../redux/action/driverAction";
import "./../AddVehicle.scss";
import { FaCalendarAlt } from "react-icons/fa";

const initialState = {
  name: "",
  email_address: "",
  street_address: "",
  country: "",
  state: "",
  city: "",
  phone: "",
  zip: "",
  vehicle_id: "",
  shift_type: "",
  shift_startime: "",
  shift_endtime: "",
  // rate: "",
  errors: "",
};

const SendUserCommunication = () => {
  const [route, setRoute] = useState({
    name: "",
    start: "",
    end: "",
    stops: [],
  });
  const [schedule, setSchedule] = useState({
    departure: new Date(),
    repeat: "Daily",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    // updateState({
    //   ...iState,
    //   [name]: value,
    // });
  };

  //   let handleValidation = () => {
  //     let nameEmpty = "";
  //     let email_addressEmpty = "";
  //     let street_addressEmpty = "";
  //     let countryEmpty = "";
  //     let stateEmpty = "";
  //     let cityEmpty = "";
  //     let phoneEmpty = "";
  //     let zipEmpty = "";
  //     let vehicle_idEmpty = "";
  //     let shift_startimeEmpty = "";
  //     let shift_endtimeEmpty = "";
  //     let shift_typeEmpty = "";
  //     // let rateEmpty = "";
  //     let formIsValid = true;

  //     if (!name.trim()) {
  //       nameEmpty = "Please enter name.";
  //       formIsValid = false;
  //     }

  //     if (!email_address.trim()) {
  //       email_addressEmpty = "Please enter email address.";
  //       formIsValid = false;
  //     } else if (!/^.+?@.+?\..+$/.test(email_address)) {
  //       email_addressEmpty = "Email format is not valid.";
  //       formIsValid = false;
  //     }
  //     if (!street_address.trim()) {
  //       street_addressEmpty = "Please enter address.";
  //       formIsValid = false;
  //     }
  //     if (!country.trim()) {
  //       countryEmpty = "Please select country.";
  //       formIsValid = false;
  //     }

  //     if (!state.trim()) {
  //       stateEmpty = "Please select state.";
  //       formIsValid = false;
  //     }
  //     if (!city.trim()) {
  //       cityEmpty = "Please enter city.";
  //       formIsValid = false;
  //     }
  //     if (!phone.trim()) {
  //       phoneEmpty = "Please enter phone number.";
  //       formIsValid = false;
  //     }
  //     if (!zip.trim()) {
  //       zipEmpty = "Please enter zip code.";
  //       formIsValid = false;
  //     }

  //     // if (!vehicle_id.trim()) {
  //     //   vehicle_idEmpty = "Please select name.";
  //     //   formIsValid = false;
  //     // }
  //     if (!shift_type.trim()) {
  //       shift_typeEmpty = "Please select sift type.";
  //       formIsValid = false;
  //     }
  //     if (!shift_startime.trim()) {
  //       shift_startimeEmpty = "Please select sift start time.";
  //       formIsValid = false;
  //     }
  //     if (!shift_endtime.trim()) {
  //       shift_endtimeEmpty = "Please select sift end time.";
  //       formIsValid = false;
  //     }

  //     // if (!rate) {
  //     //   rateEmpty = "Please enter rate.";
  //     //   formIsValid = false;
  //     // }

  //     updateState({
  //       ...iState,
  //       errors: {
  //         nameEmpty,
  //         email_addressEmpty,
  //         street_addressEmpty,
  //         countryEmpty,
  //         stateEmpty,
  //         cityEmpty,
  //         phoneEmpty,
  //         zipEmpty,
  //         vehicle_idEmpty,
  //         shift_startimeEmpty,
  //         shift_endtimeEmpty,
  //         shift_typeEmpty,
  //         // rateEmpty,
  //       },
  //     });
  //     return formIsValid;
  //   };

  const handleSubmit = async (e) => {
    e.preventDefault();
    return;
    // let formIsValid = handleValidation();
    // if (formIsValid) {
    //   setIsSubmitLoading(true);
    //   try {
    //     const res = await dispatch(addDrivers(data));
    //     if (res) {
    //       setIsSubmitLoading(false);
    //       handleShow();
    //     }
    //   } catch (err) {
    //     setIsSubmitLoading(false);
    //     if (err.response && err.response.status === 400) {
    //       toast.error(err?.response?.data?.messsage, {
    //         position: toast?.POSITION?.TOP_RIGHT,
    //       });
    //     } else {
    //       console.log(`error>>>> ${err}`);
    //       toast.error("Internal server error");
    //     }
    //   }
    // }
  };

  const handleReset = () => {
    // updateState({
    //   name: "",
    //   email_address: "",
    //   street_address: "",
    //   country: "",
    //   state: "",
    //   city: "",
    //   phone: "",
    //   zip: "",
    //   vehicle_id: "",
    //   shift_type: "",
    //   shift_startime: "",
    //   shift_endtime: "",
    //   // rate: "",
    // });
  };

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div className="outerBox">
            <div className="dbSubHd mb-3">Send New Message</div>
            <ul className="form p-0 pb-5">
              <li className="col-12 col-md-4 col-lg-4 m-auto">
                <label className="filedHd">Select Recipient</label>
                <select
                  className="formSelect"
                  //   value={schedule.repeat}
                  //   onChange={(e) =>
                  //     setSchedule({ ...schedule, repeat: e.target.value })
                  //   }
                >
                  <option value="Daily">All Parents</option>
                  <option value="Daily">All Students</option>
                </select>
                <span style={{ color: "red" }}>
                  {errors && errors?.phoneEmpty}
                </span>
              </li>
              <li className="col-12 col-md-4 col-lg-4 m-auto">
                <label className="filedHd">Subject</label>
                <input
                  type="text"
                  className="formInput"
                  name="name"
                  placeholder="Subject"
                  //   value={route.name}
                  //   onChange={handleChange}
                />
                <span style={{ color: "red" }}>
                  {errors && errors?.phoneEmpty}
                </span>
              </li>

              <li className="col-12 col-md-4 col-lg-4 m-auto">
                <label className="filedHd">Message</label>
                <textarea
                  className="formInput"
                  placeholder="Message body"
                  rows="4"
                  //   value={body}
                  //   onChange={(e) => setBody(e.target.value)}
                ></textarea>
                <span style={{ color: "red" }}>
                  {errors && errors?.phoneEmpty}
                </span>
              </li>
              <li className="col-12 col-md-4 col-lg-4 m-auto">
                <div className="pt-4">
                  <Button
                    className="smallBtn cancel me-3"
                    onClick={handleReset}
                  >
                    Reset
                  </Button>
                  <Button className="smallBtn auto" onClick={handleSubmit}>
                    {false ? (
                      <div className="spinner-border" role="status">
                        <span className="sr-only p-0"></span>
                      </div>
                    ) : (
                      "Submit"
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

export default SendUserCommunication;
