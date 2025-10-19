import { useEffect, useState } from "react";
import Calendar from "react-awesome-calendar";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { AiFillDollarCircle } from "react-icons/ai";
import { FaBus } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import "react-loading-skeleton/dist/skeleton.css";
import ReactPaginate from "react-paginate";
import { useDispatch, useSelector } from "react-redux";
import Graph from "../assets/images/graph.png";
import ReservationInfo from "../component/VendorReservationInfo";
import { getVendorDashboardData } from "../redux/action/vendorAction";
import "./Dashboard.scss";

import SkeletonLoading from "../component/SkeletonLoading";
import {
  convertUTCToLocalDate,
  convertUtcToLocalTo24,
} from "../utils/dateAndTimeConversion";
import { NavLink } from "react-router-dom";
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { BiSolidError } from "react-icons/bi";
import { toast } from "react-toastify";
import { deleteVehicles, vehicleLists } from "../redux/action/vehicleAction";

export const data = [
  ["Year", "Annual Income"],
  ["2019", 30000],
  ["2020", 13170],
  ["2021", 46560],
  ["2022", 82030],
  ["2023", 40030],
  ["2024", 28030],
];

export const options = {
  legend: { position: "none" },
};

const currentYear = new Date().getFullYear();
const currentMonth = new Date().getMonth() + 1;

const initialState = {
  page: 1,
  year: currentYear,
  month: currentMonth,
};

const Dashboard = () => {
  const [show, setShow] = useState(false);
  const [id, setId] = useState("");
  const [perPage, SetcurrentPage] = useState(10);
  const dispatch = useDispatch();
  const loader = false;
  const vendorDashboardData = null;
  const [paramState, setParamState] = useState(initialState);
  const { page, year, month } = paramState;
  const [bookingIdData, setBookingIdData] = useState();

  const [show3, setShow3] = useState(false);
  const handleClose3 = () => setShow3(false);
  const [reservationInfoId, setReservationInfoId] = useState("");

  useEffect(() => {
    const getVendorDashboardDatas = async () => {
      try {
        await dispatch(getVendorDashboardData(paramState));
      } catch (error) {
        console.error("Error fetching user profile details:", error);
      }
    };

    getVendorDashboardDatas();
  }, [dispatch, getVendorDashboardData]);

  const normalizeDateWithTimeZoneOffset = (date) => {
    let normalizedDate = new Date(date);
    normalizedDate.setHours(0, 0, 0, 0);
    const offsetInMinutes = normalizedDate.getTimezoneOffset();
    normalizedDate.setMinutes(normalizedDate.getMinutes() - offsetInMinutes);

    return normalizedDate;
  };

  function getDateObjectsInRange(startDate, endDate) {
    const localStartDate = convertUTCToLocalDate(startDate);
    const localEndDate = convertUTCToLocalDate(endDate);
    let dates = [];
    let currentDate = normalizeDateWithTimeZoneOffset(new Date(localStartDate));

    // Ensure the endDate is also a Date object
    endDate = normalizeDateWithTimeZoneOffset(new Date(localEndDate));

    const dayNames = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];

    while (currentDate <= endDate) {
      // Get the day of the week
      let dayOfWeek = dayNames[currentDate.getDay()];

      // Create an object with the date and the day of the week
      let dateObject = {
        date: currentDate.toISOString(),
        day: dayOfWeek,
      };

      dates.push(dateObject);
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return dates;
  }

  function filterDatesByDays(dateObjects, days) {
    // Filter the dates to include only those with days in the provided list
    return dateObjects.filter((dateObject) => days.includes(dateObject.day));
  }

  // function getNextDay(day) {
  //     const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  //     const index = daysOfWeek.indexOf(day);
  //     return daysOfWeek[(index + 1) % 7];
  // }

  const calendarEvents = [];
  vendorDashboardData?.booking_data?.map(async (bookingData) => {
    if (bookingData.booking_type === "recurring") {
      const dateObjectWithDays = getDateObjectsInRange(
        bookingData.date,
        bookingData.end_date
      );
      const daysFromApi = bookingData.weeks;
      const startTime = bookingData.start_time;
      const endTime = bookingData.end_time;

      //when booking is for selected days (recurring)
      if (daysFromApi.length !== 0) {
        //const daysToMatchCorrected = daysFromApi.map(day => getNextDay(day))
        const filterDates = filterDatesByDays(dateObjectWithDays, daysFromApi);
        filterDates.forEach((element) => {
          let data = {
            id: `${bookingData.id},${element.date}`,
            color: "#363D4D",
            from: `${element.date.split("T")[0]}T${convertUtcToLocalTo24(
              bookingData.start_time
            )}:00Z`,
            to: `${element.date.split("T")[0]}T${convertUtcToLocalTo24(
              bookingData.end_time
            )}:00Z`,
            title: `Trip Reserved (Recurring-Weekly)`,
          };
          calendarEvents.push(data);
        });
      }
      // else {
      //     // when booking is for everyday (recurring)
      //     dateObjectWithDays.forEach(element => {
      //         data = {
      //             id: data.id,
      //             color: '#363D1A',
      //             from: `${element.date}T${startTime}Z`,
      //             to: `${element.date}T${startTime}Z`,
      //             title: 'Trip Reserved (Recurring-Daily)'
      //         }
      //         calendarEvents.push(data)
      //     });
      // }
    } else {
      // when booking is for one-time
      // let data = {
      //   id: { id: bookingData.id, currentDate: bookingData.date },
      //   color: '#363D4D',
      //   from: `${bookingData.date}`,
      //   to: `${bookingData.date}`,
      //   title: `Trip Reserved (One Time)`
      // }

      let data = {
        id: `${bookingData.id},${bookingData.date}`,
        color: "#363D4D",
        from: `${bookingData.start_time.split("T")[0]}T${convertUtcToLocalTo24(
          bookingData.start_time
        )}:00Z`,
        to: `${bookingData.start_time.split("T")[0]}T${convertUtcToLocalTo24(
          bookingData.end_time
        )}:00Z`,
        title: `Trip Reserved (One Time)`,
      };

      calendarEvents.push(data);
    }
  });

  const events = calendarEvents;

  const handlePageChange = async ({ selected }) => {
    let selectedPage = selected + 1;
    SetcurrentPage(10 * Number(selectedPage));
    let obj = { page: selectedPage, year: year, month: month };
    await dispatch(getVendorDashboardData(obj));
    setParamState({
      page: selectedPage,
      year,
      month,
    });
  };

  const handleCalender = (data) => {
    const { year, month } = data;
    let obj = { page: page, year: year, month: month + 1 };
    setParamState({
      page,
      year: year,
      month: month + 1,
    });
    dispatch(getVendorDashboardData(obj));
  };

  const handleClose = () => setShow(false);
  const editVehicles = (vehicleId) => {
    localStorage.setItem("vehicleId", vehicleId);
  };

  const handleShow = (id) => {
    setShow(true);
    setId(id);
  };

  const handleDelte = async () => {
    try {
      const res = await dispatch(deleteVehicles(id));
      if (res) {
        toast.success("Vehicle Deleted Successfully!", {
          position: toast?.POSITION?.TOP_RIGHT,
        });
        setShow(false);
        dispatch(vehicleLists());
      }
    } catch (err) {
      if (err.response && err.response.status === 400) {
        toast.error(err?.response?.data?.messsage, {
          position: toast?.POSITION?.TOP_RIGHT,
        });
      } else {
        console.log(`error>>>> ${err}`);
        toast.error("Internal server error");
      }
    }
  };

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div>
            <ul className="dbTop p-0 d-flex flex-wrap">
              <li className="col-12 col-sm-4">
                <div className="inner" style={{ background: "#FBF7F3" }}>
                  <div className="hd d-flex align-items-center mb-3">
                    <span>
                      <AiFillDollarCircle className="icon me-2" />
                    </span>{" "}
                    Monthly Payments
                  </div>
                  <div className="d-flex align-items-center">
                    <div className="price col-6">
                      <span className="d-block mb-1">$00.00</span> +45 from last
                      month
                    </div>
                    <div className="graph col-6 text-end">
                      {/* <img src={Graph} alt="" /> */}
                    </div>
                  </div>
                </div>
              </li>
              <li className="col-12 col-sm-4">
                <div className="inner" style={{ background: "#F8F9FB" }}>
                  <div className="hd d-flex align-items-center mb-3">
                    <span>
                      <AiFillDollarCircle className="icon me-2" />
                    </span>{" "}
                    Overdue Payments
                  </div>
                  <div className="d-flex align-items-center">
                    <div className="price col-6">
                      <span className="d-block mb-1">$00.00</span> +72 from last
                      month
                    </div>
                    <div className="graph col-6 text-end">
                      {/* <img src={Graph} alt="" /> */}
                    </div>
                  </div>
                </div>
              </li>
              <li className="col-12 col-sm-4">
                <div className="inner" style={{ background: "#E9FDF0" }}>
                  <div className="hd d-flex align-items-center mb-3">
                    <span>
                      <FaBus className="icon me-2" />
                    </span>{" "}
                    Total Vehicles
                  </div>
                  <div className="d-flex align-items-center">
                    <div className="price">
                      <span className="d-block mb-1">
                        {/* {vendorDashboardData.total_vehicle} */}
                      </span>{" "}
                      In Working Condition
                    </div>
                  </div>
                </div>
              </li>
            </ul>
            <div className="row pt-4">
              <div className="col-lg-12 col-12">
                <div className="d-flex align-items-center justify-content-between">
                  <div className="dbSubHd mb-2">Vehicles On Board</div>
                  {/* <div className="mb-2">
                    <select className="smallSelect">
                      <option>This Week</option>
                      <option>This Month</option>
                      <option>This Year</option>
                    </select>
                  </div> */}
                </div>
                <div className="table m-0">
                  <table>
                    <thead>
                      <tr>
                        <th>Sr.No.</th>
                        <th>Client Name</th>
                        <th>Vehicle Type</th>
                        <th>Registration No.</th>
                        <th>Make</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {false ? (
                        <SkeletonLoading length={7} />
                      ) : false ? (
                        vendorDashboardData.data.map((data, index) => (
                          <tr key={index}>
                            <td>{index + 1 + (perPage - 10)}</td>
                            <td>{`${data.school.full_name}`}</td>
                            <td>{data?.vehicle?.vechile_type?.type}</td>
                            <td>{data?.vehicle?.license_number}</td>
                            <td>{data?.vehicle?.make?.name}</td>
                            <td>
                              <span
                                className={`status ${data?.vehicle?.status}`}
                              >
                                {data?.vehicle?.status}
                              </span>
                            </td>
                            <td>
                              <div className="actionBtn d-flex">
                                <NavLink
                                  to="/vehicles/edit-vehicles"
                                  className="me-2"
                                  onClick={() => editVehicles(data.vehicle.id)}
                                >
                                  <Button
                                    title="Edit"
                                    className="rounded-circle"
                                  >
                                    <FiEdit />
                                  </Button>
                                </NavLink>
                                <Button
                                  title="Delete"
                                  className="rounded-circle"
                                  onClick={() => handleShow(data.id)}
                                >
                                  <RiDeleteBin6Fill />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr className="text-center">
                          <td colSpan="12">
                            <div>
                              <span>No Reservation Found</span>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <ReactPaginate
                  pageCount={Math.ceil(
                    vendorDashboardData?.pagination_data?.total / 10
                  )}
                  onPageChange={handlePageChange}
                  containerClassName={"paging m-0 p-0 pt-3 d-flex"}
                  activeClassName={"active"}
                  previousLabel={"Previous"}
                  nextLabel={"Next"}
                />
              </div>
              <div className="mt-4 outerBox">
                <div className="dbSubHd mb-3">Reservations Calendar</div>
                <div className="calenderBox">
                  {/* <Calendar onChange={handleCalender} events={events} /> */}
                  <Calendar
                    onChange={handleCalender}
                    events={events}
                    onClickEvent={(data) => {
                      setShow3(true);
                      setBookingIdData(data);
                    }}
                  />
                </div>
              </div>
              {/* <div className="col-lg-4 col-12 mt-lg-0 mt-3">
                <div className="aisBox">
                  <div className="dbSubHd mb-3">Annual Income Statistics</div>
                  <div className="IncomeChart">
                    <Chart
                      chartType="Bar"
                      width="100%"
                      height="480px"
                      data={data}
                      options={options}
                    />
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
      <Modal className="addbankDetails" show={show3}>
        <Button className="closePopup" onClick={handleClose3}>
          <IoCloseSharp />
        </Button>
        <ReservationInfo bookingIdData={bookingIdData} onClose={handleClose3} />
      </Modal>

      <Modal show={show}>
        <Button className="closePopup" onClick={handleClose}>
          <IoCloseSharp />
        </Button>
        <div className="popupBox p-3 p-md-5">
          <div>
            <div className="text-center mb-3 errorIcon">
              <BiSolidError />
            </div>
            <div className="text-center mb-4 deleteHd">
              Are you sure you want to delete?
            </div>
            <div className="text-center">
              <Button className="smallBtn cancel me-3" onClick={handleClose}>
                Cancel
              </Button>
              <Button className="smallBtn auto" onClick={handleDelte}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};
export default Dashboard;
