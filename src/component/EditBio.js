import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import { IoMdCheckboxOutline } from "react-icons/io";

const EditBio = ({ onClose }) => {
  const handleModalClose = () => {
    onClose();
  };
  const [visible, setVisible] = React.useState(false);

  return (
    <>
      <div className="popupBox p-3 p-md-5">
        <div style={{ display: visible ? "none" : "block" }}>
          <h2 className="text-center fpHd mb-3">EditBio</h2>
          <ul className="form p-0 m-0">
            <li>
              <textarea rows="8" cols="8" className="formInput">
                Lorem ipsum, or lipsum as it is sometimes known, is dummy text
                used in laying out print, graphic or web designs. The passage is
                attributed to an unknown typesetter in the 15th century who is
                thought to have scrambled parts of Cicero's De Finibus Bonorum
                et Malorum for use in a type specimen book. Lorem ipsum dolor
                sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua.
              </textarea>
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
            Bio has been updated successfully!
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
export default EditBio;
