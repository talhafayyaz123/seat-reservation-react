import React, { useState } from "react";
import "./VendorMenu.scss";
import { NavLink } from "react-router-dom";
import Button from "react-bootstrap/Button";
import { IoSearchSharp } from "react-icons/io5";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaCalendarAlt } from "react-icons/fa";

const LatestTransactions = () => {
  const [startDate, setStartDate] = useState(new Date());

  return (
    <>
      <div>
        <div className="d-flex flex-wrap align-items-center justify-content-between">
          <div className="mb-2 total">Transactions: 106</div>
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
                  <option>Driver</option>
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
              <th>Vehicle Onboard</th>
              <th>Vehicle License Plate</th>
              <th>Driver Name</th>
              <th>Payment Date</th>
              <th>Payment Type</th>
              <th>Amount</th>
            </tr>
            <tr>
              <td>1</td>
              <td>123AB456XYZ</td>
              <td>Crestwood Academy</td>
              <td>BUS1234</td>
              <td>Aryana Riddle</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>Online</td>
              <td>$120.50</td>
            </tr>
            <tr>
              <td>2</td>
              <td>123AB456XYZ</td>
              <td>Harmony High School</td>
              <td>KIDS456</td>
              <td>Kianna Collier</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>Online</td>
              <td>$120.50</td>
            </tr>
            <tr>
              <td>3</td>
              <td>123AB456XYZ</td>
              <td>Summit Prep School</td>
              <td>RIDE789</td>
              <td>Angelina Donovan</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>Online</td>
              <td>$120.50</td>
            </tr>
            <tr>
              <td>4</td>
              <td>123AB456XYZ</td>
              <td>Brookside Collegiate</td>
              <td>SCHL101</td>
              <td>Drake Krause</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>Online</td>
              <td>$120.50</td>
            </tr>
            <tr>
              <td>5</td>
              <td>123AB456XYZ</td>
              <td>Ivy League Academy</td>
              <td>YLWBUS2</td>
              <td>Kareem Ritter</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>Online</td>
              <td>$120.50</td>
            </tr>
            <tr>
              <td>6</td>
              <td>123AB456XYZ</td>
              <td>Horizon Middle School</td>
              <td>ZOOM321</td>
              <td>Dario Mcpherson</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>Online</td>
              <td>$120.50</td>
            </tr>
            <tr>
              <td>7</td>
              <td>123AB456XYZ</td>
              <td>Evergreen Elementary</td>
              <td>JRNY567</td>
              <td>Atticus Villegas</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>Online</td>
              <td>$120.50</td>
            </tr>
            <tr>
              <td>8</td>
              <td>123AB456XYZ</td>
              <td>Maplewood Junior High</td>
              <td>SMILES8</td>
              <td>Cash Odonnell</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>Online</td>
              <td>$120.50</td>
            </tr>
            <tr>
              <td>9</td>
              <td>123AB456XYZ</td>
              <td>Sapphire Academy</td>
              <td>WHEELS9</td>
              <td>Amaris Morton</td>
              <td className="text-nowrap">01/01/2025 l 10:30AM</td>
              <td>Online</td>
              <td>$120.50</td>
            </tr>
          </table>
        </div>
        <ul className="paging m-0 p-0 pt-3 d-flex">
          <li>
            <a>Pre</a>
          </li>
          <li className="active">
            <a>1</a>
          </li>
          <li>
            <a>2</a>
          </li>
          <li>
            <a>3</a>
          </li>
          <li>
            <a>Next</a>
          </li>
        </ul>
      </div>
    </>
  );
};
export default LatestTransactions;
