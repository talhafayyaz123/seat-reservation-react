import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { BiSolidError } from "react-icons/bi";
import { FiEdit } from "react-icons/fi";
import { IoCloseSharp, IoSearchSharp } from "react-icons/io5";
import { RiDeleteBin6Fill } from "react-icons/ri";
import "react-loading-skeleton/dist/skeleton.css";
import ReactPaginate from "react-paginate";
import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";
import { useDebounce } from "use-debounce";
import * as XLSX from "xlsx";
import AddStudent from "../../component/AddStudent";
import SkeletonLoading from "../../component/SkeletonLoading";
import {
  useDeleteRecordMutation,
  useGetAllParentsQuery,
} from "../../store/api/school/PraentSlice";

const initialActions = {
  search: "",
};

const initialPagination = {
  limit: 10,
  page: 1,
  total: "",
  totalPages: "",
};

const Parents = () => {
  const [show, setShow] = useState(false);
  const [id, setId] = useState("");

  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 300);

  const [selectedParent, setSelectedParent] = useState([]);
  const [studentData, setStudentData] = useState([]);

  const [parents, setParents] = useState([]);
  const [action, setAction] = useState(initialActions);
  const [pagination, setPagination] = useState(initialPagination);

  const { data, isSuccess, isLoading, isFetching } = useGetAllParentsQuery({
    ...pagination,
    ...action,
  });

  // delete query
  const [deleteRecord, { isLoading: isDeleteLoading }] =
    useDeleteRecordMutation();

  useEffect(() => {
    if (isSuccess && data?.data) {
      setParents(data.data.parents);
      setPagination((prev) => ({
        ...prev,
        total: data.data.pagination.total,
        page: data.data.pagination.page,
        limit: data.data.pagination.limit,
        totalPages: data.data.pagination.pages,
      }));
    }
  }, [data, isSuccess]);

  // model show function
  const handleShow = (id) => {
    setShow(true);
    setId(id);
  };

  // delete function
  const handleDelte = async () => {
    toast.dismiss();
    try {
      const response = await deleteRecord(`${id}`).unwrap();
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
    setSelectedParent([]);
  };

  const handleResetFilters = () => {
    setAction(initialActions);
    setPagination(initialPagination);
  };

  const handleClose = () => setShow(false);

  const handleCheckParents = (id) => {
    setSelectedParent((prevData) => {
      if (prevData.includes(id)) {
        return prevData.filter((data) => data !== id);
      } else {
        return [...prevData, id];
      }
    });
  };

  const handleCheckAllParent = () => {
    const checkParent = parents.map((item) => item.id);
    if (selectedParent.length === checkParent.length) {
      setSelectedParent([]);
    } else {
      setSelectedParent(checkParent);
    }
  };

  const handleDownload = () => {
    if (!selectedParent?.length) {
      toast.error(
        "Please select at least one parent to export student details."
      );
      return;
    }

    const students = parents
      .filter((parent) => selectedParent.includes(parent.id))
      .flatMap((parent) => parent.students || []);

    if (students.length === 0) {
      toast.error("Selected parent(s) have no child data to export.");
      return;
    }
    let rows = students.map((elem) => ({
      Student_id: elem?.student_id,
      Student_Name: elem?.full_name,
      School_id: elem?.school_id,
      Roll_Number: elem?.roll_number,
      Address: elem?.student_address,
    }));

    // create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(rows, {
      header: ["Student_id", "Student_Name", "School_id", "Roll_Number"],
    });

    // Add the worksheet to the workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, "Student_Details");

    // Write the file
    XLSX.writeFile(workbook, "Student_Details_Test.xlsx", {
      compression: true,
    });
  };

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div>
            <div
              className="d-flex flex-wrap align-items-center justify-content-between"
              style={{ height: "3rem" }}
            >
              <div className="total">
                Total:
                {pagination?.total}
              </div>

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
                        onChange={(e) => setSearch(e.target.value.trim())}
                      />{" "}
                      <Button className="searchBtn">
                        <IoSearchSharp />
                      </Button>
                    </div>
                  </li>
                  <li>
                    <a
                      className="addDriver me-2 d-flex align-items-center justify-content-center"
                      onClick={handleDownload}
                    >
                      Export
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="table m-0">
              <table>
                <thead>
                  <tr>
                    <th>
                      <input
                        type="checkbox"
                        onChange={handleCheckAllParent}
                        checked={
                          selectedParent.length === parents.length &&
                          parents.length > 0
                        }
                      />
                    </th>
                    <th>Parent Name</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Mobile No.</th>
                    <th>Add Student</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <SkeletonLoading MainLength={10} length={7} />
                  ) : parents?.length > 0 ? (
                    parents?.map((item, i) => {
                      return (
                        <tr key={i}>
                          <td>
                            <input
                              type="checkbox"
                              onChange={() => handleCheckParents(item.id)}
                              checked={selectedParent.includes(item.id)}
                            />
                          </td>
                          <td className="text-nowrap">{item?.full_name}</td>
                          <td className="text-nowrap">{item?.email}</td>
                          <td className="text-nowrap">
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
                                }${
                                  item?.zip_code ? item?.zip_code + ", " : ""
                                }${item?.country?.name || ""}`.replace(
                                  /,\s*$/,
                                  ""
                                )
                              : ""}
                          </td>
                          <td className="text-nowrap">{item?.phone}</td>
                          <td>
                            <AddStudent parentId={item?.id} />
                          </td>
                          <td>
                            <div className="actionBtn d-flex">
                              <NavLink
                                to={`/parents/edit-parent/${item.id}`}
                                className="me-2"
                              >
                                <Button title="Edit" className="rounded-circle">
                                  <FiEdit />
                                </Button>
                              </NavLink>
                              <Button
                                title="Delete"
                                className="rounded-circle"
                                onClick={() => handleShow(item?.id)}
                              >
                                <RiDeleteBin6Fill />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr className="text-center">
                      <td colSpan="12">
                        <div>
                          <span>No Details found</span>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <ul className="paging m-0 p-0 pt-3 d-flex">
              <li>
                <ReactPaginate
                  pageCount={pagination.totalPages}
                  onPageChange={handlePageChange}
                  containerClassName={"paging m-0 p-0 pt-3 d-flex"}
                  // marginPagesDisplayed={2}
                  // pageRangeDisplayed={5}
                  activeClassName={"active"}
                  previousLabel={"Previous"}
                  nextLabel={"Next"}
                  selectedPage={pagination.page}
                />
              </li>
            </ul>
          </div>
        </div>
      </div>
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
export default Parents;
