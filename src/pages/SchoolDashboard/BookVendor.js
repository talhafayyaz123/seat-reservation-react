/* eslint-disable */

import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { IoMdArrowRoundBack } from "react-icons/io";
import { IoCloseSharp } from "react-icons/io5";
import ReactPaginate from "react-paginate";
import { NavLink, useParams } from "react-router-dom";
import BusBooking from "../../component/BusBooking";
import SkeletonLoading from "../../component/SkeletonLoading";
import { useGetVendorDetailsQuery } from "../../store/api/school/VendorSlice";
import { server } from "./../../App";

const initialPagination = {
  limit: 10,
  page: 1,
};

const BookVendor = () => {
  const { id } = useParams();

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const [selectedVehicle, setSelectedVehicle] = useState({});

  const [pagination, setPagination] = useState(initialPagination);
  const [vehicles, setVehicles] = useState([]);
  const { data, isSuccess, isLoading } = useGetVendorDetailsQuery(id, {
    skip: !id,
  });

  useEffect(() => {
    if (isSuccess && data?.data) {
      setVehicles(data.data.vehicles);
      setPagination((prev) => ({
        ...prev,
        total: data.data.pagination.total,
        page: data.data.pagination.page,
        limit: data.data.pagination.limit,
        totalPages: data.data.pagination.pages,
      }));
    }
  }, [isSuccess, data]);

  const handleShow = (data) => {
    setSelectedVehicle(data);
    setShow(true);
  };

  const handlePageChange = (selectedItem) => {
    const selectedPage = selectedItem.selected + 1;
    setPagination((prev) => ({ ...prev, page: selectedPage }));
  };

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <header className="dbHeader d-flex align-items-center justify-content-between">
            <div className="dbHd">
              <NavLink to="/vendors" className="me-1">
                <IoMdArrowRoundBack />
              </NavLink>{" "}
              Vendors
            </div>
            {/* <SchoolTopRight /> */}
          </header>
          <div>
            <div className="dbSubHd mb-4">
              {/* {schoolVendorDetail?.data?.length > 0
                ? schoolVendorDetail?.data[0]?.user?.full_name
                : ""} */}
            </div>
            <div className="d-flex flex-wrap align-items-center justify-content-between">
              <div className="mb-2 total">
                Total Vehicles: {pagination?.total}
              </div>
              <div className="mb-2 vandorInfo">
                {/* <ul className="d-flex m-0 p-0">
                  <li>
                    <FiPhoneCall className="icon" /> 1800-213-222
                  </li>
                  <li>
                    <HiOutlineMail className="icon" /> contact@greybound.com
                  </li>
                </ul> */}
              </div>
            </div>

            <div className="table m-0">
              <table>
                <thead>
                  <tr>
                    <th>Sr.No.</th>
                    <th>Image</th>
                    <th>Vehicle Type</th>
                    <th>Vehicle License Plate</th>
                    <th>Seats</th>
                    <th>Availability</th>
                    <th>Fare Rate</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <SkeletonLoading length={8} />
                  ) : vehicles.length > 0 ? (
                    vehicles.map((item, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>
                          {/* <img
                            src={`${server}${item?.vehicle_images[0]?.vehicle_image}`}
                            alt=""
                            className="vehicleImg"
                          /> */}
                        </td>
                        <td>{item?.vehicle_type_name}</td>
                        <td className="text-nowrap">{item?.license_number}</td>
                        <td>{item?.seat}</td>
                        <td className="text-nowrap">
                          {/* {`${item?.driver_vehicle[0]?.shift_startime} -
                            ${item?.driver_vehicle[0]?.shift_endtime}`} */}
                          Mon - Fri l 10:00AM - 5:00PM
                        </td>
                        <td>
                          ${item?.fare_rate}
                          /hr
                        </td>
                        <td>
                          <Button
                            className="text-nowrap"
                            onClick={() => handleShow(item)}
                          >
                            Book Now
                          </Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr className="text-center">
                      <td colSpan="12">
                        <div>
                          <span>No vehicle found</span>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* <tr className="text-center">
                    <td colSpan="12">
                      <div className="spinner-border" role="status">
                        <span className="sr-only p-0"></span>
                      </div>
                    </td>
                  </tr> */}

            <ReactPaginate
              pageCount={pagination.totalPages}
              onPageChange={handlePageChange}
              containerClassName={"paging m-0 p-0 pt-3 d-flex"}
              activeClassName={"active"}
              previousLabel={"Previous"}
              nextLabel={"Next"}
            />
          </div>
        </div>
      </div>

      <Modal show={show}>
        <Button className="closePopup" onClick={handleClose}>
          <IoCloseSharp />
        </Button>
        <BusBooking selectedVehicle={selectedVehicle} onClose={handleClose} />
      </Modal>
    </>
  );
};
export default BookVendor;
