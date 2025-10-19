import { FaLocationDot, FaPhoneVolume } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const DriverInfo = ({ driverDetails }) => {
  console.log(driverDetails);

  return (
    <>
      <div className="popupBox p-3 p-md-5">
        <h2 className="text-center fpHd mb-4">Driver Info</h2>
        <div className="pb-4">
          <div className="dbSubHd mb-3">
            {driverDetails && driverDetails?.country?.name}
          </div>
          <div className="mb-3 d-flex align-items-center">
            <FaLocationDot className="me-3 infoIcon" />{" "}
            {`${driverDetails && driverDetails?.street}  ${
              driverDetails && driverDetails?.state?.name
            }`}
          </div>
          <div className="mb-3 d-flex align-items-center">
            <MdEmail className="me-3 infoIcon" />{" "}
            {driverDetails && driverDetails?.email}
          </div>
          <div className="d-flex align-items-center">
            <FaPhoneVolume className="me-3 infoIcon" />+
            {driverDetails && driverDetails?.phone}
          </div>
        </div>
        <div className="driverInfoBot pt-4">
          <ul className="d-flex flex-wrap p-0">
            <li className="col-6 col-sm-4">
              <span className="d-block mb-2">Registration No.</span>
              {driverDetails?.license_number}
            </li>
            <li className="col-6 col-sm-4">
              <span className="d-block mb-2">Shift Time</span>
              {driverDetails?.shift_start_time}-{driverDetails?.shift_end_time}
            </li>
            <li className="col-6 col-sm-4">
              <span className="d-block mb-2">Shift Type</span>
              {driverDetails?.shift_type?.charAt(0).toUpperCase() +
                driverDetails?.shift_type?.slice(1)}
            </li>
            {/* <li className="col-6 col-sm-4">
              <span className="d-block mb-2">Drive Time</span>
              {driverDetails &&
                driverDetails.driver_assigned &&
                driverDetails.driver_assigned[0] &&
                driverDetails.driver_assigned[0]?.drive_time}
            </li> */}
            <li className="col-6 col-sm-4">
              <span className="d-block mb-2">Status</span>
              {driverDetails?.duty_status?.charAt(0).toUpperCase() +
                driverDetails?.duty_status?.slice(1)}
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};
export default DriverInfo;
