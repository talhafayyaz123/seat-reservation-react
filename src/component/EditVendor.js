import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import { IoMdCheckboxOutline } from "react-icons/io";
import { FaCamera } from "react-icons/fa";
import VendorLogo from "../assets/images/vendor-logo1.png";

const EditVendor = ({ onClose }) => {
  const handleModalClose = () => {
    onClose();
  };
  const [visible, setVisible] = React.useState(false);
  
  return (
    <>
      <div className="popupBox p-3 p-md-5">
        <div style={{ display: visible ? "none" : "block" }}>
          <h2 className="text-center fpHd mb-3">Edit Vendor</h2>
          <ul className="form p-0 m-0">
            <li>
              <div className="uploadVedorLogo d-flex align-items-center justify-content-center">
                <div>
                  <img src={VendorLogo} alt="" />
                </div>
                <div className="upload">
                  <span className="icon">
                    <FaCamera />
                  </span>
                  <input type="file" className="file" />
                </div>
              </div>
            </li>
            <li>
              <label className="filedHd">Name</label>
              <input type="text" className="formInput" value="Greyhound Bus" />
            </li>
            <li>
              <label className="filedHd">Email Address</label>
              <input
                type="text"
                className="formInput"
                value="contact@greybound.com"
              />
            </li>
            <li>
              <label className="filedHd">Phone Number</label>
              <input type="text" className="formInput" value="1800-213-222" />
            </li>
            <li className="d-flex">
              <div className="col-6 pe-2 pt-2">
                <Button
                  className="smallBtn full cancel"
                  onClick={handleModalClose}
                >
                  Cancel
                </Button>
              </div>
              <div className="col-6 ps-2 pt-2">
                <Button
                  className="smallBtn full"
                  onClick={() => setVisible(!visible)}
                >
                  Update
                </Button>
              </div>
            </li>
          </ul>
        </div>
        <div style={{ display: visible ? "block" : "none" }}>
          <div className="text-center mb-3 checkIcon">
            <IoMdCheckboxOutline />
          </div>
          <div className="text-center mb-3 deleteHd">
            Vendor Details Updated!
          </div>
          <div className="text-center mb-4">
            Vendor details have been updated successfully!
          </div>
          <div className="text-center">
            <Button className="smallBtn cancel me-3" onClick={handleModalClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};
export default EditVendor;
