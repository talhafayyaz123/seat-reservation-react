import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import { IoMdCheckboxOutline } from "react-icons/io";

const EditProfile = ({ onClose }) => {
  const handleModalClose = () => {
    onClose();
  };
  const [visible, setVisible] = React.useState(false);

  return (
    <>
      <div className="popupBox p-3 p-md-5">
        <div style={{ display: visible ? "none" : "block" }}>
          <h2 className="text-center fpHd mb-3">Edit Profile</h2>
          <ul className="form p-0 m-0">
            <li>
              <label className="filedHd">Name</label>
              <input type="text" className="formInput" value="Brooke Lane" />
            </li>
            <li>
              <label className="filedHd">Address</label>
              <input
                type="text"
                className="formInput"
                value="California, United States"
              />
            </li>
            <li>
              <label className="filedHd">Phone Number</label>
              <input type="text" className="formInput" value="+1 987 654 321" />
            </li>
            <li>
              <label className="filedHd">Email Address</label>
              <input
                type="text"
                className="formInput"
                value="brooke_lane123@mail.com"
              />
            </li>
            <li className="d-flex col-12">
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
            Profile has been updated successfully!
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
export default EditProfile;
