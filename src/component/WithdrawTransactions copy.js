import React, { useState, useEffect } from "react";
import "./VendorMenu.scss";
import { NavLink } from "react-router-dom";
import Button from "react-bootstrap/Button";
import { IoSearchSharp } from "react-icons/io5";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaCalendarAlt } from "react-icons/fa";
import { FaFileInvoiceDollar } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { getVendorPaymentHistoryData } from "../redux/action/vendorAction"
import ReactPaginate from "react-paginate";

const initialState = {
  page: 1,
};

const WithdrawTransactions = () => {
  const [startDate, setStartDate] = useState(new Date());
  const [iState, updateState] = useState(initialState);
  const [perPage, SetcurrentPage] = useState(10);
  const { page } = iState;
  const dispatch = useDispatch()
  const detailData = useSelector((state) => state.vendor);
  const { vendorPaymentHistoryData } = detailData;


  useEffect(() => {
    const fetchData = async () => {
      try {
        let obj = { page: page };
        await dispatch(getVendorPaymentHistoryData(obj));
      } catch (error) {
        console.error("Error fetching vehicle lists:", error);
      }
    };
    fetchData();
    SetcurrentPage(10 * Number(page));
  }, [dispatch]);

  const handlePageChange = async ({ selected }) => {
    let selectedPage = selected + 1;
    SetcurrentPage(10 * Number(selectedPage));
    let obj = { page: selectedPage };
    await dispatch(getVendorPaymentHistoryData(obj));
    updateState({
      page: selectedPage,
    });
  };


  return (
    <>
      <div>
        <div className="d-flex flex-wrap align-items-center justify-content-between">
          <div className="mb-2 total">Transactions: 62</div>
          <div className="mb-2 filterBox">
            <ul className="d-flex flex-wrap align-items-center p-0 transactionsFilter">
              <li>
                <div className="searchBox">
                  <input type="text" className="input" placeholder="Search.." />{" "}
                  <Button className="searchBtn">
                    <IoSearchSharp />
                  </Button>
                </div>
              </li>
              <li>
                <div className="smallDatepicker position-relative">
                  <DatePicker
                    selected={startDate}
                    onChange={(date) => setStartDate(date)}
                  />{" "}
                  <FaCalendarAlt className="icon" />
                </div>
              </li>
              <li>
                <select className="smallSelect">
                  <option>Bank</option>
                </select>
              </li>
            </ul>
          </div>
        </div>
        <div className="table m-0">
          <table>
            <tr>
              <th>Sr.No.</th>
              <th>Transaction ID</th>
              <th>Bank Name</th>
              <th>Transaction Date</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
            <tr>
              <td>1</td>
              <td>123AB456XYZ</td>
              <td>National Bank of Canada</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>$120.50</td>
              <td>
                <div className="actionBtn d-flex">
                  <Button title="Edit" className="rounded-circle">
                    <FaFileInvoiceDollar />
                  </Button>
                </div>
              </td>
            </tr>
            <tr>
              <td>2</td>
              <td>123AB456XYZ</td>
              <td>National Bank of Canada</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>$120.50</td>
              <td>
                <div className="actionBtn d-flex">
                  <Button title="Edit" className="rounded-circle">
                    <FaFileInvoiceDollar />
                  </Button>
                </div>
              </td>
            </tr>
            <tr>
              <td>3</td>
              <td>123AB456XYZ</td>
              <td>National Bank of Canada</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>$120.50</td>
              <td>
                <div className="actionBtn d-flex">
                  <Button title="Edit" className="rounded-circle">
                    <FaFileInvoiceDollar />
                  </Button>
                </div>
              </td>
            </tr>
            <tr>
              <td>4</td>
              <td>123AB456XYZ</td>
              <td>National Bank of Canada</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>$120.50</td>
              <td>
                <div className="actionBtn d-flex">
                  <Button title="Edit" className="rounded-circle">
                    <FaFileInvoiceDollar />
                  </Button>
                </div>
              </td>
            </tr>
            <tr>
              <td>5</td>
              <td>123AB456XYZ</td>
              <td>National Bank of Canada</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>$120.50</td>
              <td>
                <div className="actionBtn d-flex">
                  <Button title="Edit" className="rounded-circle">
                    <FaFileInvoiceDollar />
                  </Button>
                </div>
              </td>
            </tr>
            <tr>
              <td>6</td>
              <td>123AB456XYZ</td>
              <td>National Bank of Canada</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>$120.50</td>
              <td>
                <div className="actionBtn d-flex">
                  <Button title="Edit" className="rounded-circle">
                    <FaFileInvoiceDollar />
                  </Button>
                </div>
              </td>
            </tr>
            <tr>
              <td>7</td>
              <td>123AB456XYZ</td>
              <td>National Bank of Canada</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>$120.50</td>
              <td>
                <div className="actionBtn d-flex">
                  <Button title="Edit" className="rounded-circle">
                    <FaFileInvoiceDollar />
                  </Button>
                </div>
              </td>
            </tr>
            <tr>
              <td>8</td>
              <td>123AB456XYZ</td>
              <td>National Bank of Canada</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>$120.50</td>
              <td>
                <div className="actionBtn d-flex">
                  <Button title="Edit" className="rounded-circle">
                    <FaFileInvoiceDollar />
                  </Button>
                </div>
              </td>
            </tr>
            <tr>
              <td>9</td>
              <td>123AB456XYZ</td>
              <td>National Bank of Canada</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>$120.50</td>
              <td>
                <div className="actionBtn d-flex">
                  <Button title="Edit" className="rounded-circle">
                    <FaFileInvoiceDollar />
                  </Button>
                </div>
              </td>
            </tr>
          </table>
        </div>
        <ReactPaginate
          pageCount={Math.ceil(
            vendorPaymentHistoryData?.pagination_data?.total / 10
          )}
          onPageChange={handlePageChange}
          containerClassName={"paging m-0 p-0 pt-3 d-flex"}
          activeClassName={"active"}
          previousLabel={"Previous"}
          nextLabel={"Next"}
        />
      </div>
    </>
  );
};
export default WithdrawTransactions;
