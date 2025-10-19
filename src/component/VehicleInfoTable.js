// VehicleTable.jsx
import { useState } from "react";
import Button from "react-bootstrap/Button";
import "./VendorMenu.scss";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { FiEdit } from "react-icons/fi";

const VehicleTable = ({ title }) => {
  const [search, setSearch] = useState("");

  return (
    <div className="table-block mb-4 vehicleInfo-table-form">
      <div className="mb-2 filterBox justify-content-start align-items-start">
        <div className="d-flex">
          <input
            type="text"
            className="vehicleInfo-form custom-field-one me-2"
            placeholder="Search by Name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-primary me-2">Search</button>
        </div>
      </div>

      {/* data table */}
      <div className="table mt-3">
        <table>
          <thead>
            <tr>
              <th>
                <span className="d-flex">Sr No</span>
              </th>
              <th>Full name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>N/A</td>
              <td className="d-flex gap-2">
                <div className="actionBtn d-flex">
                  {/* <NavLink to={`/vehicles/edit/${item._id}`} className="me-2"> */}
                  <Button title="Edit" className="rounded-circle">
                    <FiEdit />
                  </Button>
                  {/* </NavLink> */}
                  <Button
                    title="Delete"
                    className="rounded-circle"
                    // onClick={() => handleShow(item._id)}
                  >
                    <RiDeleteBin6Fill />
                  </Button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* footer (keep empty or add pagination later) */}
      <div className="vendor-footer d-flex justify-content-between p-3" />
    </div>
  );
};

export default VehicleTable;
