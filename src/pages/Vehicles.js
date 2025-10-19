import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";
// import { IoSearchSharp } from "react-icons/io5";
import Modal from "react-bootstrap/Modal";
import { BiSolidError } from "react-icons/bi";
import { IoCloseSharp, IoSearchSharp } from "react-icons/io5";
import "react-loading-skeleton/dist/skeleton.css";
import ReactPaginate from "react-paginate";
import SkeletonLoading from "../component/SkeletonLoading";

import { useDebounce } from "use-debounce";
import {
  useDeleteVehicleMutation,
  useGetAllAdminVehiclesQuery,
} from "../store/api/vendor/vehiclesSlice";
import { getErrorMessage } from "../utils";
import { useGetDataQuery } from "../store/api/configurationSlice";
import AdminPagination from "../component/pagination/AdminPagination";

const initialActions = {
  make_id: "",
  color_id: "",
  vehicle_type_id: "",
  search: "",
};

const initialPagination = {
  limit: 10,
  page: 1,
  total: "",
  totalPages: "",
};

const Vehicles = () => {
  const [show, setShow] = useState(false);
  const [id, setId] = useState("");

  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search.trim(), 300);

  const [vehicles, setVehicles] = useState([]);
  const [action, setAction] = useState(initialActions);
  const [pagination, setPagination] = useState(initialPagination);

  const [vehicleInfo, setVehicleInfo] = useState({
    makes: [],
    colors: [],
    types: [],
  });

  const { data, isSuccess, isLoading, isError, error, isFetching } =
    useGetAllAdminVehiclesQuery({
      ...pagination,
      ...action,
    });

  // delete query
  const [deleteVehicle, { isLoading: isDeleteLoading }] =
    useDeleteVehicleMutation();

  const { data: makesData, isSuccess: isSuccessMakes } = useGetDataQuery({
    endPoint: "vehicle-make",
  });

  const { data: colorData, isSuccess: isSuccessColor } = useGetDataQuery({
    endPoint: "vehicle-color",
  });

  const { data: typeData, isSuccess: isSuccessType } = useGetDataQuery({
    endPoint: "vehicle-type",
  });

  if (isError) {
    toast.dismiss();
    toast.error(getErrorMessage(error));
  }
  useEffect(() => {
    if (isSuccess && data?.data) {
      setVehicles(data?.data?.vehicles);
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
    if (isSuccessMakes && makesData?.data) {
      setVehicleInfo((prev) => ({ ...prev, makes: makesData.data.makes }));
    }

    if (isSuccessColor && colorData?.data) {
      setVehicleInfo((prev) => ({ ...prev, colors: colorData.data.colors }));
    }

    if (isSuccessType && typeData?.data) {
      setVehicleInfo((prev) => ({ ...prev, types: typeData.data.types }));
    }
  }, [
    isSuccessMakes,
    makesData,
    isSuccessColor,
    colorData,
    isSuccessType,
    typeData,
  ]);

  // filters chnages
  const handleChange = (e) => {
    const { name, value } = e.target;
    setAction((prev) => ({ ...prev, [name]: value }));
    setPagination((prev) => ({ limit: 10, page: 1 }));
  };
  // model show function
  const handleShow = (id) => {
    setShow(true);
    setId(id);
  };

  // delete function
  const handleDelte = async () => {
    toast.dismiss();
    try {
      const response = await deleteVehicle(id).unwrap();
      if (response.statusCode === 200) {
        toast.success(response.message);
        setShow(false);
        setId("");
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  // search State & Debounce Setup
  useEffect(() => {
    if (debouncedSearch) {
      setPagination((prev) => ({ limit: 10, page: 1 }));
      setAction((prev) => ({ ...prev, search: search.trim() }));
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

  const handleLimitChange = (limit) => {
    setPagination((prev) => ({
      ...prev,
      limit,
      page: 1,
    }));
  };

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div>
            <div className="d-flex flex-wrap align-items-center justify-content-between">
              <div className="mb-2 total">Total Route: {pagination?.total}</div>
              <div className="mb-2 filterBox">
                <ul className="d-flex flex-wrap align-items-center p-0 vehilcleFilter">
                  <li>
                    <div className="searchBox">
                      <input
                        type="text"
                        className="input"
                        placeholder="Search.."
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
                    <select
                      className="smallSelect"
                      name="make_id"
                      value={action.make_id}
                      onChange={handleChange}
                    >
                      <option value="">Select Make</option>
                      {vehicleInfo.makes?.length > 0
                        ? vehicleInfo.makes?.map((item, i) => (
                            <option value={item.id} key={i}>
                              {item.name}
                            </option>
                          ))
                        : ""}
                    </select>
                  </li>
                  <li>
                    <select
                      className="smallSelect"
                      name="color_id"
                      value={action.color_id}
                      onChange={handleChange}
                    >
                      <option value="">Select Color</option>
                      {vehicleInfo.colors?.length > 0
                        ? vehicleInfo.colors?.map((item, i) => (
                            <option value={item.id} key={i}>
                              {item.name}
                            </option>
                          ))
                        : ""}
                    </select>
                  </li>
                  <li>
                    <select
                      className="smallSelect"
                      name="vehicle_type_id"
                      value={action.vehicle_type_id}
                      onChange={handleChange}
                    >
                      <option value="">Select Vehicle Type</option>
                      {vehicleInfo.types?.length > 0
                        ? vehicleInfo.types?.map((item, i) => (
                            <option value={item.id} key={i}>
                              {item.name}
                            </option>
                          ))
                        : ""}
                    </select>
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
            <div className="table m-0">
              <table>
                <thead>
                  <tr>
                    <th>Sr.No.</th>
                    <th>Vehicle Type</th>
                    <th>Vehicle License Plate</th>
                    <th>Make</th>
                    <th>Model</th>
                    <th>Year</th>
                    <th>Seat</th>
                    <th>Color</th>
                    <th>Duty Status</th>
                    {/* <th>Action</th> */}
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <SkeletonLoading length={10} />
                  ) : vehicles.length > 0 ? (
                    vehicles.map((item, i) => (
                      <tr key={i}>
                        <td>
                          {" "}
                          {(pagination.page - 1) * pagination.limit + i + 1}
                        </td>
                        <td>
                          <NavLink to={`/vehicles/${item.id}`}>
                            {item?.vehicle_type?.name}
                          </NavLink>
                        </td>
                        <td className="text-nowrap">{item.license_number}</td>
                        <td>{item?.make?.name}</td>
                        <td className="text-nowrap">{item?.model?.name}</td>
                        <td>{item?.year?.year}</td>
                        <td>{item?.seat}</td>
                        <td>{item?.color?.name}</td>
                        <td>{item?.vehicle_status}</td>
                        {/* <td>
                          <span
                            className={
                              item?.vehicle_status === "booked"
                                ? "status pickupCom"
                                : item?.vehicle_status === "pending"
                                ? "status offDuty"
                                : "status unavailable"
                            }
                          >
                            {item?.vehicle_status === "booked"
                              ? "Reserved"
                              : item?.vehicle_status.charAt(0).toUpperCase() +
                                item?.vehicle_status.slice(1)}
                          </span>
                        </td>
                        <td>
                          <div className="actionBtn d-flex">
                            <NavLink
                              to={`/vehicles/edit/${item.id}`}
                              className="me-2"
                            >
                              <Button title="Edit" className="rounded-circle">
                                <FiEdit />
                              </Button>
                            </NavLink>
                            <Button
                              title="Delete"
                              className="rounded-circle"
                              onClick={() => handleShow(item.id)}
                            >
                              <RiDeleteBin6Fill />
                            </Button>
                          </div>
                        </td> */}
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

            <li>
              {/* Math.ceil(driverList?.pagination_data?.total / 10) */}
              <div className="vendor-school-footer d-flex justify-content-between align-items-center p-3">
                {/* Left Section */}
                <div className="d-flex align-items-center gap-3">
                  {/* <span className="vendor-schools-count">
                    180 User Management
                  </span>
                  <button className="btn btn-dark btn-showall">Show all</button> */}
                </div>

                {/* Right Section: Pagination */}
                <AdminPagination
                  totalPages={pagination.totalPages} // from API response
                  currentPage={pagination.page}
                  limit={pagination.limit}
                  onPageChange={handlePageChange}
                  onLimitChange={handleLimitChange}
                />
              </div>
            </li>
          </div>
        </div>
      </div>

      <Modal show={show}>
        <Button className="closePopup" onClick={() => setShow(false)}>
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
              <Button
                className="smallBtn cancel me-3"
                onClick={() => setShow(false)}
              >
                Cancel
              </Button>
              <Button
                className="smallBtn auto"
                onClick={handleDelte}
                disabled={isDeleteLoading}
              >
                {isDeleteLoading ? (
                  <div className="spinner-border" role="status">
                    <span className="sr-only p-0"></span>
                  </div>
                ) : (
                  "Delete"
                )}
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};
export default Vehicles;
