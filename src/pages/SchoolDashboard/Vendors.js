import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import Button from "react-bootstrap/Button";
import VendorLogo1 from "../../assets/images/vendor-logo1.png";
import { FiPhoneCall } from "react-icons/fi";
import { IoLocationOutline, IoMailOutline } from "react-icons/io5";
import Modal from "react-bootstrap/Modal";
import DeletePopup from "../../component/DeletePopup";
import EditVendor from "../../component/EditVendor";
import { IoCloseSharp } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { schoolvenodrLists } from "../../redux/action/schoolAction";
import { IoSearchSharp } from "react-icons/io5";
import { useDebounce } from "use-debounce";
import ReactPaginate from "react-paginate";
import { useGetAllVendorsQuery } from "../../store/api/school/VendorSlice";
import { server } from "../../App";
import BusBooking from "../../component/BusBooking copy";
import { BiSolidError } from "react-icons/bi";
import { FaBusAlt } from "react-icons/fa";
import StudentsBooking from "../../component/StudentsBooking";

const initialActions = { search: "" };

const initialPagination = {
  limit: 10,
  page: 1,
  total: "",
  totalPages: "",
};

const Vendors = () => {
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);

  const [selectedVendor, setSelectedVendor] = useState({});
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 300);

  const [vendors, setVendors] = useState([]);
  const [action, setAction] = useState(initialActions);
  const [pagination, setPagination] = useState(initialPagination);

  const { data, isSuccess, isLoading, isFetching } = useGetAllVendorsQuery({
    ...pagination,
    ...action,
  });

  useEffect(() => {
    if (isSuccess && data?.data) {
      setVendors(data.data.vendors);
      setPagination((prev) => ({
        ...prev,
        total: data.data.pagination.total,
        page: data.data.pagination.page,
        limit: data.data.pagination.limit,
        totalPages: data.data.pagination.pages,
      }));
    }
  }, [data, isSuccess]);

  useEffect(() => {
    if (debouncedSearch) {
      setPagination((prev) => ({ limit: 10, page: 1 }));
      setAction((prev) => ({ ...prev, search }));
    }
  }, [debouncedSearch]);

  useEffect(() => {
    if (!search.trim()) {
      setPagination((prev) => ({ limit: 10, page: 1 }));
      setAction((prev) => ({ ...prev, search: "" }));
    }
  }, [search]);

  const handlePageChange = (selectedItem) => {
    const selectedPage = selectedItem.selected + 1;
    setPagination((prev) => ({ ...prev, page: selectedPage }));
  };

  const handleResetFilters = () => {
    setAction(initialActions);
    setPagination(initialPagination);
  };

  const handleShow = (item) => {
    setSelectedVendor(item);
    setShow2(true);
  };

  const handleClose = () => setShow(false);
  const handleClose2 = () => setShow2(false);
  const handleStudentReservationModel = () => {
    setShow(true);
    handleClose2();
  };

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div className="d-flex flex-wrap align-items-center justify-content-between">
            <div className="mb-2 total">Total Vendors: {pagination?.total}</div>
            <div className="mb-2 filterBox">
              <ul className="d-flex flex-wrap align-items-center p-0 vehilcleFilter">
                <li>
                  <div className="searchBox">
                    <input
                      type="text"
                      className="input"
                      placeholder="Search by Name, Company Name or City"
                      name="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />{" "}
                    <Button className="searchBtn">
                      <IoSearchSharp />
                    </Button>
                  </div>
                </li>
                <li>
                  <a
                    className="addDriver me-2 d-flex align-items-center justify-content-center"
                    onClick={handleResetFilters}
                  >
                    Reset
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <ul className="d-flex flex-wrap p-0 vendorsList">
              {isLoading || isFetching ? (
                <div
                  style={{
                    width: "90vw",
                    height: "65vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  className="text-center"
                >
                  {/* <td colSpan="6"> */}
                  <div className="spinner-border" role="status">
                    <span className="sr-only p-0"></span>
                  </div>
                  {/* </td> */}
                </div>
              ) : vendors.length > 0 ? (
                vendors.map((item, i) => (
                  <li key={i}>
                    <div className="inner ps-4 pe-4">
                      <div className="logo d-flex align-items-center justify-content-between">
                        <img
                          src={
                            item.profile_image
                              ? `${server}/${item.profile_image}`
                              : VendorLogo1
                          }
                          alt=""
                        />
                      </div>
                      <div className="det pt-3 pb-3">
                        <div className="name">{`${item?.full_name}`}</div>
                        <div
                          className="name pt-2"
                          style={{ fontSize: "18px" }}
                        >{`${item?.company_name}`}</div>

                        <div className="mt-3 d-flex align-items-center info">
                          <IoLocationOutline className="icon me-3" />
                          {item &&
                          (item?.street ||
                            item?.city ||
                            item?.state?.name ||
                            item?.zip_code ||
                            item?.country?.name)
                            ? `${item?.street ? item?.street + ", " : ""}${
                                item?.city ? item?.city + ", " : ""
                              }${
                                item?.state?.name
                                  ? item?.state?.name + ", "
                                  : ""
                              }${item?.zip_code ? item?.zip_code + ", " : ""}${
                                item?.country?.name || ""
                              }`.replace(/,\s*$/, "")
                            : ""}
                        </div>
                        <div className="mt-3 d-flex align-items-center info">
                          <FiPhoneCall className="icon me-3" />
                          {item?.phone}
                        </div>
                        <div className="mt-3 d-flex align-items-center info">
                          <IoMailOutline className="icon me-3" /> {item?.email}
                        </div>
                        <div className="mt-3">
                          <Button
                            className="text-nowrap"
                            onClick={() => handleShow(item)}
                          >
                            Book Now
                          </Button>
                          {/* <NavLink
                            className="bookBtn"
                            to={`/vendors/book-vendor/${item.id}`}
                          >
                            Book Now
                          </NavLink> */}
                        </div>
                      </div>
                    </div>
                  </li>
                ))
              ) : (
                ""
              )}
            </ul>

            {isLoading ? (
              ""
            ) : (
              <ReactPaginate
                pageCount={pagination.totalPages}
                onPageChange={handlePageChange}
                containerClassName={"paging m-0 p-0 pt-3 d-flex"}
                activeClassName={"active"}
                previousLabel={"Previous"}
                nextLabel={"Next"}
              />
            )}
          </div>
        </div>
      </div>

      <Modal show={show}>
        <Button className="closePopup" onClick={handleClose}>
          <IoCloseSharp />
        </Button>
        <StudentsBooking
          selectedVendor={selectedVendor}
          onClose={handleClose}
        />
      </Modal>

      {/* select reservation type model */}
      <Modal show={show2}>
        <Button className="closePopup" onClick={handleClose2}>
          <IoCloseSharp />
        </Button>
        <div className="popupBox p-3 p-md-5">
          <div>
            <div
              className="text-center mb-3"
              style={{ fontSize: "50px", color: "#f0b342" }}
            >
              <FaBusAlt />
            </div>
            <div className="text-center mb-4 deleteHd">
              Select Reservation Type
            </div>
            <div className="text-center d-flex">
              <NavLink
                className="bookBtn me-2"
                to={`/vendors/book-vendor/${selectedVendor.id}`}
              >
                Bus Charter Reservations{" "}
              </NavLink>

              <NavLink
                className="bookBtn"
                to=""
                onClick={handleStudentReservationModel}
              >
                Students Reservation
              </NavLink>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};
export default Vendors;
