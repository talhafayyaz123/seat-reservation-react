import React, { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import { toast } from "react-toastify";
import axios from "axios";
import config from "../config/config";
import Modal from "react-bootstrap/Modal";
import { IoCloseSharp } from "react-icons/io5";
import { FiEdit } from "react-icons/fi";

const EditStudent = (props) => {
  const {
    setReload,
    reload,
    parentId,
    parentStreet,
    parentCity,
    parentState,
    parentZip,
    parentCountry,
    countryList,
    stateList,
    studentName,
    studentAddress,
    studentId,
    id,
  } = props;

  const parentCountryFetchedByList = countryList?.filter(
    (list) => list.id === parentCountry
  );
  const parentStateFetchedByList = stateList?.filter(
    (list) => list.id === parentState
  );

  const parentAddress = `${parentStreet}, ${parentCity}, ${parentStateFetchedByList[0]?.name}, ${parentZip}, ${parentCountryFetchedByList[0]?.name}`;

  const initialState = {
    name: studentName,
    address: studentAddress,
    student_id: studentId,
    id: id,
    errors: {},
  };

  const [iState, updateState] = useState(initialState);
  const [show, setShow] = useState(false);
  const [loader, setLoader] = useState(false);
  const { address, name, errors, student_id } = iState;

  const handleChange = (e) => {
    const { name, value } = e.target;
    updateState({
      ...iState,
      [name]: value,
    });
  };

  let handleValidation = () => {
    let nameEmpty = "";
    let addressEmpty = "";
    let formIsValid = true;

    if (!name?.trim()) {
      nameEmpty = "Please student enter name.";
      formIsValid = false;
    }

    if (!address?.trim()) {
      addressEmpty = "Please enter student address.";
      formIsValid = false;
    }

    updateState({
      ...iState,
      errors: {
        nameEmpty,
        addressEmpty,
      },
    });
    return formIsValid;
  };

  const handleSubmitBtn = () => {
    const isValid = handleValidation();
    if (!isValid) {
      return;
    }
    setLoader(true);
    const payload = {
      students: [
        {
          student_id,
          name,
          address,
          id,
        },
      ],
    };
    axios
      .patch(`${config.Url}school/parent/students/${parentId}/`, payload, {
        headers: {
          Authorization: `Token ${localStorage.getItem("token")}`,
        },
      })
      .then((response) => {
        const data = response.data;
        if (response.status && response.status == 200) {
          toast.success(data.message);
          setShow(false);
          setLoader(false);
          setReload(!reload);
          updateState(initialState);
        } else {
          toast.error(data.message);
          setLoader(false);
        }
      })
      .catch((err) => {
        toast.error(err.response.data?.messsage);
        setLoader(false);
      });
  };

  const handleCheckSameAddress = (e) => {
    if (e.target.checked) {
      updateState({
        ...iState,
        address: parentAddress,
      });
    } else {
      updateState({
        ...iState,
        address: studentAddress,
      });
    }
  };

  return (
    <>
      <Button
        title="Edit"
        className="rounded-circle"
        onClick={() => setShow(true)}
      >
        <FiEdit />
      </Button>
      <Modal show={show}>
        <Button className="closePopup" onClick={() => setShow(false)}>
          <IoCloseSharp />
        </Button>
        <div className="popupBox p-3 p-md-5">
          <div>
            <ul className="form d-flex flex-wrap p-0 pt-2">
              <div style={{ width: "100%", margin: "10px 0" }}>
                <li>
                  <label className="filedHd">Student Name</label>
                  <input
                    type="text"
                    className="formInput"
                    name="name"
                    placeholder="Type student name"
                    value={name}
                    onChange={handleChange}
                  />
                  <span style={{ color: "red" }}>
                    {errors && errors?.nameEmpty}
                  </span>
                </li>

                <li>
                  <label className="filedHd">Address</label>
                  <div style={{ margin: ".5rem 0" }}>
                    <input
                      style={{ marginRight: "0.5rem" }}
                      type="checkbox"
                      onChange={handleCheckSameAddress}
                    />
                    <span>same as parent address</span>
                  </div>
                  <input
                    type="text"
                    className="formInput"
                    name="address"
                    placeholder="Type student address"
                    value={address}
                    onChange={handleChange}
                  />
                  <span style={{ color: "red" }}>
                    {errors && errors?.addressEmpty}
                  </span>
                </li>
              </div>
            </ul>
            <div className="text-center mt-5">
              <Button
                disabled={loader}
                className="smallBtn cancel me-3"
                onClick={handleSubmitBtn}
              >
                {loader ? (
                  <div className="spinner-border" role="status">
                    <span className="sr-only p-0"></span>
                  </div>
                ) : (
                  "Update Student"
                )}
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};
export default EditStudent;
