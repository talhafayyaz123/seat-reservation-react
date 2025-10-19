import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { BiSolidError } from "react-icons/bi";
import { FiEdit } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
import { RiDeleteBin6Fill } from "react-icons/ri";
import "react-loading-skeleton/dist/skeleton.css";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import AddStudent from "../../component/AddStudent";
import SkeletonLoading from "../../component/SkeletonLoading";
import {
  useGetCountryStatesQuery,
  useGetDataQuery,
} from "../../store/api/configurationSlice";
import {
  useDeleteRecordMutation,
  useGetRecordDetailsQuery,
  useUpdateRecordMutation,
} from "../../store/api/school/PraentSlice";
import { capitalizeFirstLetter } from "../../utils/dateAndTimeConversion";
import "../AddVehicle.scss";
import UpdateStudent from "../../component/UpdateStudent";

const initialState = {
  full_name: "",
  email: "",
  phone: "",
  street: "",
  country_id: "",
  state_id: "",
  city: "",
  zip_code: "",
};
const EditParent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [addModelshow, setAddModelShow] = useState(false);
  const [updateModelshow, setUpdateModelShow] = useState(false);
  const [ids, setIds] = useState("");

  const [errors, setErrors] = useState({});

  const [editStudent, setEditStudent] = useState(null);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState(initialState);

  // update Parent
  const [updateRecord, { isLoading }] = useUpdateRecordMutation();

  // delete query
  const [deleteRecord, { isLoading: isDeleteLoading }] =
    useDeleteRecordMutation();

  // get parent details query
  const {
    data: parentData,
    isSuccess: isSuccessParent,
    isLoading: isGetLoading,
  } = useGetRecordDetailsQuery(`${id}`);

  const { data: countryData, isSuccess: isSuccessCountry } = useGetDataQuery({
    endPoint: "country",
  });
  const { data: stateData, isSuccess: isSuccessState } =
    useGetCountryStatesQuery(formData.country_id, {
      skip: !formData.country_id,
    });

  const handleSetState = () => {
    setFormData({
      full_name: parentData.data?.full_name || "",
      email: parentData.data?.email || "",
      phone: parentData.data?.phone || "",
      street: parentData.data?.street || "",
      country_id: parentData.data?.country_id || "",
      state_id: parentData.data?.state_id || "",
      city: parentData.data?.city || "",
      zip_code: parentData.data?.zip_code || "",
    });
  };
  useEffect(() => {
    if (isSuccessParent && parentData?.data) {
      handleSetState();
      setStudents(parentData.data.students);
    }
  }, [parentData, isSuccessParent]);

  useEffect(() => {
    if (isSuccessCountry && countryData?.data) {
      setCountries(countryData?.data?.countries);
    }
    if (isSuccessState && stateData?.data) {
      setStates(stateData?.data?.states);
    }
  }, [countryData, isSuccessCountry, stateData, isSuccessState]);

  const handleClose = () => {
    setShow(false);
    navigate("/parents");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    setErrors((prev) => ({
      ...prev,
      [name]: value
        ? ""
        : `${capitalizeFirstLetter(name.replace("_", " "))} is required`,
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (key === "students") return;
      if (
        value === null ||
        value === undefined ||
        (typeof value === "string" && value.trim() === "")
      ) {
        newErrors[key] = `${capitalizeFirstLetter(
          key.replace("_", " ")
        )} is required`;
      }
    });
    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    toast.dismiss();
    try {
      let response = await updateRecord({
        data: formData,
        endPoint: id,
      }).unwrap();

      if (response.statusCode === 200 || response.statusCode === 201) {
        toast.success(response.message);
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  // delete function
  const handleDelete = async () => {
    toast.dismiss();
    try {
      const response = await deleteRecord(`student/${ids}`).unwrap();
      if (response.statusCode === 200) {
        toast.success(response.message);
        setShow(false);
        setIds("");
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  const handleReset = () => {
    handleSetState();
  };

  // model show function
  const handleShow = (id) => {
    setShow(true);
    setIds(id);
  };

  const handleUpdateCloseModel = () => {
    setEditStudent(null);
    setUpdateModelShow(false);
  };

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div className="outerBox">
            <div className="dbSubHd mb-3">Edit Parent Details</div>
            <ul className="form d-flex flex-wrap p-0 pt-2">
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Full Name</label>
                <input
                  type="text"
                  className="formInput"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                />
                {errors?.full_name && (
                  <span style={{ color: "red" }}>{errors?.full_name}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Email Address</label>
                <input
                  type="text"
                  className="formInput"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors?.email && (
                  <span style={{ color: "red" }}>{errors?.email}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Phone</label>
                <input
                  type="text"
                  className="formInput"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors?.phone && (
                  <span style={{ color: "red" }}>{errors?.phone}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Street Address</label>
                <input
                  type="text"
                  className="formInput"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                />
                {errors?.street && (
                  <span style={{ color: "red" }}>{errors?.street}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">Country</label>
                <select
                  className="formSelect"
                  name="country_id"
                  value={formData.country_id}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  {countries?.length > 0
                    ? countries?.map((item, i) => (
                        <option value={item.id} key={i}>
                          {item.name}
                        </option>
                      ))
                    : ""}
                </select>
                {errors?.country_id && (
                  <span style={{ color: "red" }}>{errors?.country_id}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">State/Province</label>
                <select
                  className="formSelect"
                  name="state_id"
                  value={formData.state_id}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  {states?.length > 0
                    ? states?.map((item, i) => (
                        <option value={item.id} key={i}>
                          {item.name}
                        </option>
                      ))
                    : ""}
                </select>
                {errors?.state_id && (
                  <span style={{ color: "red" }}>{errors?.state_id}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">City</label>
                <input
                  type="text"
                  className="formInput"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                />
                {errors?.city && (
                  <span style={{ color: "red" }}>{errors?.city}</span>
                )}
              </li>
              <li className="col-12 col-md-4 col-lg-3">
                <label className="filedHd">ZIP/Postal Code</label>
                <input
                  type="text"
                  className="formInput"
                  name="zip_code"
                  value={formData.zip_code}
                  onChange={handleChange}
                />
                {errors?.zip_code && (
                  <span style={{ color: "red" }}>{errors?.zip_code}</span>
                )}
              </li>
            </ul>

            <div className="pt-4">
              <Button className="smallBtn cancel me-3" onClick={handleReset}>
                Reset
              </Button>
              <Button
                className="smallBtn auto"
                onClick={handleSubmit}
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="spinner-border" role="status">
                    <span className="sr-only p-0"></span>
                  </div>
                ) : (
                  "Submit"
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="dbCon" style={{ paddingTop: "0" }}>
        <div className="dbRight">
          <div className="outerBox">
            <div className="dbSubHd my-4">Student</div>
            <div
              className="d-flex flex-wrap align-items-center justify-content-between"
              style={{ height: "3rem" }}
            >
              <div className="total">Total: {students?.length}</div>
              <Button onClick={() => setAddModelShow(true)}>Add</Button>
            </div>
            <div className="table m-0">
              <table>
                <tr>
                  <th>Sr.No.</th>
                  <th>Student Name</th>
                  <th>Roll Number</th>
                  <th>Address</th>
                  <th>Action</th>
                </tr>
                {isGetLoading ? (
                  <SkeletonLoading MainLength={5} length={5} />
                ) : students?.length > 0 ? (
                  students?.map((item, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td className="text-nowrap">{item?.full_name}</td>
                      <td className="text-nowrap">{item?.roll_number}</td>
                      <td width="400px">{item?.student_address}</td>
                      <td>
                        <div className="actionBtn d-flex">
                          <Button
                            title="Edit"
                            className="rounded-circle"
                            style={{ marginRight: "10px" }}
                            onClick={() => {
                              setUpdateModelShow(true);
                              setEditStudent(item);
                            }}
                          >
                            <FiEdit />
                          </Button>
                          <Button
                            title="Delete"
                            className="rounded-circle"
                            onClick={() => handleShow(item?.student_id)}
                          >
                            <RiDeleteBin6Fill />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr className="text-center">
                    <td colSpan="12">
                      <div>
                        <span>No Child found</span>
                      </div>
                    </td>
                  </tr>
                )}
              </table>
            </div>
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
              <Button
                disabled={isDeleteLoading}
                className="smallBtn auto"
                onClick={handleDelete}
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

      {/* add and edit model */}
      {addModelshow && (
        <AddStudent
          parentId={id}
          show={addModelshow}
          parent={formData}
          close={() => setAddModelShow(false)}
        />
      )}
      {updateModelshow && (
        <UpdateStudent
          editStudent={editStudent}
          show={updateModelshow}
          close={handleUpdateCloseModel}
        />
      )}
    </>
  );
};
export default EditParent;
