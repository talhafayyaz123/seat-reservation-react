import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Button from "react-bootstrap/Button";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneVolume } from "react-icons/fa6";
import { useSelector } from "react-redux";
import axios from "axios";
import config from "../config/config";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { convertUtcToLocal } from "../utils/dateAndTimeConversion";
import moment from "moment-timezone";

const DriverInfo = ({ bookingIdData, onClose }) => {
  const bookingData = bookingIdData?.split(",");
  const bookingId = bookingData[0];
  const bookingDate = bookingData[1];
  const listsData = useSelector((state) => state.driver);
  const { driverdDetailData } = listsData;
  const [rideInfo, setRideInfo] = useState();
  const [rideCancelLoading, setRideCancelLoading] = useState(false);
  const [rideGetLoading, setRideGetLoading] = useState(true);
  // useEffect(() => {
  //   const getCountryData = async () => {
  //     try {
  //       await dispatch(driverDetails(id));
  //     } catch (error) {
  //       console.error("Error fetching user profile details:", error);
  //     }
  //   };

  //   getCountryData();
  // }, [dispatch, driverDetails]);

  const handleRideCancel = (ride_id) => {
    const payload = {
      ride_id,
    };
    setRideCancelLoading(true);
    axios
      .post(`${config.Url}school/cancel/ride/`, payload, {
        headers: { Authorization: `Token ${localStorage.getItem("token")}` },
      })
      .then((response) => {
        setRideCancelLoading(false);
        toast.success("Ride has been canceled");
        onClose();
      })
      .catch((err) => {
        setRideCancelLoading(false);
        toast.error("Ride not canceled");
        return err;
      });
  };
  useEffect(() => {
    axios
      .get(
        `${config.Url}school/bookings/${bookingId}/rides/?datetime=${moment(
          bookingDate
        ).format("YYYY-MM-DDTHH:mm:ss.SSS[Z]")}`,
        {
          headers: { Authorization: `Token ${localStorage.getItem("token")}` },
        }
      )
      .then((response) => {
        const data = response?.data;
        setRideInfo(data);
        setRideGetLoading(false);
      })
      .catch((err) => {
        setRideGetLoading(false);
        console.log(err);
      });
  }, [bookingDate]);

  return (
    <>
      <div className="popupBox p-3 p-md-5">
        <h2 className="text-center fpHd mb-4">Reservation Info</h2>
        <div
          className="d-flex justify-content-end"
          style={{ height: "2.5rem" }}
        >
          {rideGetLoading ? (
            <Skeleton height={20} />
          ) : rideInfo?.rides.length === 0 ? (
            ""
          ) : (
            <Button
              disabled={
                rideInfo?.rides[0]?.status === "canceled" ||
                rideInfo?.rides[0]?.status === "Completed"
              }
              onClick={() => handleRideCancel(rideInfo?.rides[0]?.id)}
            >
              {rideCancelLoading ? (
                <div className="spinner-border" role="status">
                  <span className="sr-only p-0"></span>
                </div>
              ) : (
                "Cancel"
              )}
            </Button>
          )}
        </div>
        {/* <div className="pb-4">
          <div className="dbSubHd mb-3">
            {driverdDetailData && driverdDetailData?.country?.name}
          </div>
          <div className="mb-3 d-flex align-items-center">
            <FaLocationDot className="me-3 infoIcon" />{" "}
            {rideInfo?.rides[0]?.status}
          </div>
          <div className="d-flex align-items-center">
            <FaPhoneVolume className="me-3 infoIcon" />+
            {driverdDetailData && driverdDetailData?.phone}
          </div>
        </div> */}
        <div className="driverInfoBot pt-4">
          <ul className="d-flex flex-wrap p-0">
            <li className="col-6 col-sm-4">
              <span className="d-block mb-2">Start Time</span>
              {rideGetLoading ? (
                <Skeleton height={20} />
              ) : (
                convertUtcToLocal(rideInfo?.start_time)
              )}
            </li>
            <li className="col-6 col-sm-4">
              <span className="d-block mb-2">End Time</span>
              {rideGetLoading ? (
                <Skeleton height={20} />
              ) : (
                convertUtcToLocal(rideInfo?.end_time)
              )}
            </li>
            <li className="col-6 col-sm-4">
              <span className="d-block mb-2">Status</span>
              {rideGetLoading ? (
                <Skeleton height={20} />
              ) : rideInfo?.rides.length === 0 ? (
                "Not Scheduled"
              ) : (
                rideInfo?.rides[0]?.status
              )}
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};
export default DriverInfo;
