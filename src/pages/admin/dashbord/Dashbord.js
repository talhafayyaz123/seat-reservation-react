import React from "react";
import { AiFillDollarCircle } from "react-icons/ai";
import { FaBus } from "react-icons/fa";

const Dashbord = () => {
  return (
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
                    <span className="d-block mb-1">34</span> In Working
                    Condition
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
                    {/* {loader ? (
                          <SkeletonLoading length={7} />
                        ) : vendorDashboardData?.data?.length > 0 ? (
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
                        )} */}
                  </tbody>
                </table>
              </div>
              {/* <ReactPaginate
                    pageCount={Math.ceil(
                      vendorDashboardData?.pagination_data?.total / 10
                    )}
                    onPageChange={handlePageChange}
                    containerClassName={"paging m-0 p-0 pt-3 d-flex"}
                    activeClassName={"active"}
                    previousLabel={"Previous"}
                    nextLabel={"Next"}
                  /> */}
            </div>
            <div className="mt-4 outerBox">
              <div className="dbSubHd mb-3">Reservations Calendar</div>
              <div className="calenderBox">
                {/* <Calendar onChange={handleCalender} events={events} /> */}
                {/* <Calendar
                      onChange={handleCalender}
                      events={events}
                      onClickEvent={(data) => {
                        setShow3(true);
                        setBookingIdData(data);
                      }}
                    /> */}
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
  );
};

export default Dashbord;
