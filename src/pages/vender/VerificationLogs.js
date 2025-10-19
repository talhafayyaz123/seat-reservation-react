import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { BiSolidError } from "react-icons/bi";
import { FiEdit } from "react-icons/fi";
import { IoCloseSharp, IoSearchSharp } from "react-icons/io5";
import { RiDeleteBin6Fill } from "react-icons/ri";
import "react-loading-skeleton/dist/skeleton.css";
import ReactPaginate from "react-paginate";
import { NavLink } from "react-router-dom";
import SkeletonLoading from "../../component/SkeletonLoading";
import { useDebounce } from "use-debounce";
import {
  useDeleteRegulatoryComplianceMutation,
  useGetRegulatoryComplianceQuery,
} from "../../store/api/vendor/regulatoryComplianceSlice";
import { toast } from "react-toastify";
import DocumentPreview from "../../component/DocumentPreview";
import { server } from "./../../App";

const initialActions = {
  search: "",
};

const initialPagination = {
  limit: 10,
  page: 1,
  total: "",
  totalPages: "",
};
const VerificationLogs = () => {
 
  const [show, setShow] = useState(false);
  const [id, setId] = useState("");

  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 300);

  const [regulatoryCompliance, setRegulatoryCompliance] = useState([]);
  const [action, setAction] = useState(initialActions);
  const [pagination, setPagination] = useState(initialPagination);

  const { data, isSuccess, isLoading, isError, error, isFetching } =
    useGetRegulatoryComplianceQuery({ ...pagination, ...action });

  useEffect(() => {
    if (isSuccess && data?.data) {
      setRegulatoryCompliance(data.data.complianceRecords);
      setPagination((prev) => ({
        ...prev,
        total: data.data.pagination.total,
        page: data.data.pagination.page,
        limit: data.data.pagination.limit,
        totalPages: data.data.pagination.pages,
      }));
    }
  }, [data, isSuccess]);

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
  };

  const handleClose = () => setShow(false);

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div>
            <div className="d-flex flex-wrap align-items-center justify-content-between">
            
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
                </ul>
              </div>
            </div>
            <div className="table m-0">
              <table>
                <thead>
                  <tr>
                    <th>Sr.No.</th>
                     <th>Vehicle License Number</th>
                    <th>Verified By</th>
                    <th>Status</th>
                    <th>Comment</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <SkeletonLoading length={6} />
                  ) : regulatoryCompliance.length > 0 ? (
                    regulatoryCompliance.map((item, i) => (
                      <tr>
                        <td>
                          {" "}
                          {(pagination.page - 1) * pagination.limit + i + 1}
                        </td>
                        <td className="text-nowrap">
                          {item?.license_number || ""}
                        </td>
                        <td>
                          Admin
                        </td>
                        <td>
                          {item?.compliance_status || ""}
                        </td>
                        <td>
                        {item?.description
                          ? item.description.length > 50
                            ? `${item.description.slice(0, 50)}...`
                            : item.description
                          : ""}
                      </td>

                        <td>
                       {item?.updated_at ? new Date(item.updated_at).toLocaleDateString() : ""}

                        </td>
                     
                      </tr>
                    ))
                  ) : (
                    <tr className="text-center">
                      <td colSpan="12">
                        <div>
                          <span>No record found</span>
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
   
    </>
  );
};

export default VerificationLogs;
