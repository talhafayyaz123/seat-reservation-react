import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { FaCamera } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";
import { IoMdCheckboxOutline } from "react-icons/io";
import {
  IoCloseSharp,
  IoLocationOutline,
  IoMailOutline,
} from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { server } from "../App";
import {
  useGetCountryStatesQuery,
  useGetDataQuery,
} from "../store/api/configurationSlice";
import { useUpdateProfileMutation } from "../store/api/userSlice";
import { logInUser } from "../store/reducer/UserReducer";
import { multiPartData } from "../utils";
import { capitalizeFirstLetter } from "../utils/dateAndTimeConversion";
import "./Profile.scss";
import { use } from "react";

const initialState = {
  full_name: "",
  company_name: "",
  bio: "",
  profile_image: "",
  country_id: "",
  state_id: "",
  city: "",
  street: "",
  zip_code: "",
  phone: "",
  email: "",
};

const Profile = () => {
  const { user } = useSelector((state) => state.UserReducer);
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);
  const [show3, setShow3] = useState(false);
  const [visible, setVisible] = useState(false);
  const [visiblebio, setVisiblebio] = useState(false);
  const [formData, setFormData] = useState(initialState);
  const [profileImage, setProfileImage] = useState("");
  const [errors, setErrors] = useState({});

  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);

  // update profile query
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();
  // Fetch all countries data
  const { data: countryData, isSuccess: isSuccessCountry } = useGetDataQuery({
    endPoint: "country",
  });
  // Get States by country
  const { data: stateData, isSuccess: isSuccesssState } =
    useGetCountryStatesQuery(formData.country_id, {
      skip: !formData.country_id,
    });

  const handleShow2 = () => setShow2(true);
  const handleShow = () => {
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setVisible(false);
  };

  const handleClose2 = () => {
    setShow2(false);
    setVisiblebio(false);
  };

  const handleClose3 = () => {
    setShow3(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: value
        ? ""
        : `${capitalizeFirstLetter(name.replace("_", " "))} is required`,
    }));
  };

  const fileHandler = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (
        file.type === "image/jpeg" ||
        file.type === "image/jpg" ||
        file.type === "image/png"
      ) {
        previewsFile(file);
      } else {
        toast.error("Only formats are allowed: jpeg, jpg, png files", {
          position: toast.POSITION.TOP_RIGHT,
        });
      }
    }
  };

  const previewsFile = (file) => {
    const reader = new FileReader();
    reader.addEventListener(
      "load",
      () => {
        // setFormData((prev) => ({
        //   ...prev,
        //   profile_image: file,
        // }));
        // setProfileImage(reader.result);
        handleSubmit("image", file);
      },
      false
    );
    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (
        key === "profile_image" ||
        key === "bio" ||
        key === "country_id" ||
        key === "state_id"
      )
        return; // Skip optional fields

      if (typeof value === "object" && value !== null) {
        // Handle nested address object
        Object.entries(value).forEach(([subKey, subValue]) => {
          if (!subValue || subValue?.trim() === "") {
            newErrors[subKey] = `${capitalizeFirstLetter(
              subKey.replace("_", " ")
            )} is required`;
          }
        });
      } else {
        if (!value || value.trim() === "") {
          newErrors[key] = `${capitalizeFirstLetter(
            key.replace("_", " ")
          )} is required`;
        }
      }
    });
    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (key, file = null) => {
    if (!validateForm()) return;
    if (key === "bio" && !formData.bio.trim()) {
      setErrors((prev) => ({ ...prev, bio: "Bio is required" }));
      return;
    }
    toast.dismiss();

    const data = file
      ? multiPartData({ ...formData, profile_image: file })
      : multiPartData(formData);
    try {
      const response = await updateProfile({
        data,
        token: user.token,
        id: user.id,
      }).unwrap();
      if (response.statusCode === 200) {
        dispatch(
          logInUser({ ...response.data, token: user.token, id: user.id })
        );
        if (key === "image") {
          setShow3(true);
        }
        if (key === "profile") {
          setVisible(true);
        }
        if (key === "bio") {
          setVisiblebio(true);
        }
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  useEffect(() => {
    if (user) {
      setFormData({
        full_name: user.full_name,
        company_name: user.company_name,
        profile_image: user.profile_image,
        bio: user.bio,
        city: user.city,
        country_id: user.country?.id || "",
        state_id: user.state?.id || "",
        street: user.street,
        zip_code: user.zip_code,
        phone: user.phone,
        email: user.email,
      });
      setProfileImage(`${server}${user.profile_image}`);
    }
  }, [user]);

  useEffect(() => {
    if (isSuccessCountry && countryData?.data) {
      setCountries(countryData.data.countries);
    }
  }, [countryData, isSuccessCountry]);
  useEffect(() => {
    if (isSuccesssState && stateData?.data) {
      setStates(stateData.data.states);
    }
  }, [stateData, isSuccesssState]);

  return (
    <>
      <div className="dbCon">
        <div className="dbRight">
          <div className="d-flex flex-wrap align-items-start justify-content-between">
            <div className="whtBox p-3 profileLeft">
              <div className="profileImg schoolImg">
                <img src={profileImage} alt="" />{" "}
                <span className="uploadPhoto">
                  <FaCamera />
                  <input
                    type="file"
                    className="file"
                    onChange={fileHandler}
                    onClick={(e) => e.target.value == null}
                    accept=".png, .jpg, .jpeg"
                  />
                </span>
              </div>
              <div className="dbSubHd pt-3 pb-3">{`${user?.full_name}`}</div>
              <ul className="m-0 p-0 userInfo">
                <li className="mb-2 d-flex align-items-center">
                  <IoLocationOutline className="icon me-3" />
                  {user &&
                  (user?.street ||
                    user?.city ||
                    user?.state?.name ||
                    user?.zip_code ||
                    user?.country?.name)
                    ? `${user?.street ? user?.street + ", " : ""}${
                        user?.city ? user?.city + ", " : ""
                      }${user?.state?.name ? user?.state?.name + ", " : ""}${
                        user?.zip_code ? user?.zip_code + ", " : ""
                      }${user?.country?.name || ""}`.replace(/,\s*$/, "")
                    : ""}
                </li>
                <li className="mb-2 d-flex align-items-center">
                  <FiPhoneCall className="icon me-3" /> {user?.phone}
                </li>
                <li className="mb-2 d-flex align-items-center">
                  <IoMailOutline className="icon me-3" /> {user?.email}
                </li>
              </ul>
              <div className="pt-3">
                <Button className="smallBtn small" onClick={handleShow}>
                  Edit Profile
                </Button>
              </div>
            </div>
            <div className="whtBox p-3 profileRight">
              <div className="d-flex flex-wrap align-items-center justify-content-between">
                <div className="dbSubHd pb-3">Bio</div>
                <div className="pb-3">
                  <Button className="smallBtn small" onClick={handleShow2}>
                    Edit Bio
                  </Button>
                </div>
              </div>
              <div className="contentBox">
                <p>{user.bio}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal show={show}>
        <Button className="closePopup scrollable-modal" onClick={handleClose}>
          <IoCloseSharp />
        </Button>
        <div className="popupBox p-3 p-md-5 scrollable-modal-content">
          <div style={{ display: visible === true ? "none" : "block" }}>
            <h2 className="text-center fpHd mb-3">Edit Profile</h2>
            <ul className="form p-0 m-0">
              <li>
                <label className="filedHd">Full Name</label>
                <input
                  type="text"
                  className="formInput"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                />
                {errors.full_name && (
                  <span style={{ color: "red" }}>{errors.full_name}</span>
                )}
              </li>
              <li>
                <label className="filedHd">Company Name</label>
                <input
                  type="text"
                  className="formInput"
                  name="company_name"
                  value={formData.company_name}
                  onChange={handleChange}
                />
                {errors.company_name && (
                  <span style={{ color: "red" }}>{errors.company_name}</span>
                )}
              </li>
              <li>
                <label className="filedHd">Country</label>
                <select
                  className="formSelect"
                  name="country_id"
                  value={formData.country_id}
                  onChange={handleChange}
                >
                  <option value="">Select Country</option>
                  {countries?.length > 0
                    ? countries?.map((item, i) => (
                        <option value={item.id} key={i}>
                          {item.name}
                        </option>
                      ))
                    : ""}
                </select>
                {errors.country_id && (
                  <span style={{ color: "red" }}>{errors.country_id}</span>
                )}
              </li>
              <li>
                <label className="filedHd">State/Province</label>
                <select
                  className="formSelect"
                  name="state_id"
                  value={formData.state_id}
                  onChange={handleChange}
                >
                  <option value="">Select State</option>
                  {states?.length > 0
                    ? states?.map((item, i) => (
                        <option value={item.id} key={i}>
                          {item.name}
                        </option>
                      ))
                    : ""}
                </select>
                {errors.state_id && (
                  <span style={{ color: "red" }}>{errors.state_id}</span>
                )}
              </li>
              <li>
                <label className="filedHd">City</label>
                <input
                  type="text"
                  className="formInput"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                />
                {errors.city && (
                  <span style={{ color: "red" }}>{errors.city}</span>
                )}
              </li>
              <li>
                <label className="filedHd">Street</label>
                <input
                  type="text"
                  className="formInput"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                />
                {errors.street && (
                  <span style={{ color: "red" }}>{errors.street}</span>
                )}
              </li>
              <li>
                <label className="filedHd">Zip/Postal Code</label>
                <input
                  type="text"
                  className="formInput"
                  name="zip_code"
                  value={formData.zip_code}
                  onChange={handleChange}
                />
                {errors.zip_code && (
                  <span style={{ color: "red" }}>{errors.zip_code}</span>
                )}
              </li>
              <li>
                <label className="filedHd">Phone Number</label>
                <input
                  type="text"
                  className="formInput"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors.phone && (
                  <span style={{ color: "red" }}>{errors.phone}</span>
                )}
              </li>
              <li>
                <label className="filedHd">Email</label>
                <input
                  type="text"
                  className="formInput"
                  name="email"
                  value={formData.email}
                  readOnly
                />
              </li>
              <li className="d-flex col-12">
                <div className="col-6 pe-2 pt-2">
                  <Button
                    className="smallBtn full cancel"
                    onClick={handleClose}
                  >
                    Cancel
                  </Button>
                </div>
                <div className="col-6 ps-2 pt-2">
                  <Button
                    className="smallBtn full"
                    disabled={isLoading}
                    onClick={() => handleSubmit("profile")}
                  >
                    {isLoading ? (
                      <div className="spinner-border" role="status">
                        <span className="sr-only p-0"></span>
                      </div>
                    ) : (
                      "Update"
                    )}
                  </Button>
                </div>
              </li>
            </ul>
          </div>
          <div style={{ display: visible === true ? "block" : "none" }}>
            <div className="text-center mb-3 checkIcon">
              <IoMdCheckboxOutline />
            </div>
            <div className="text-center mb-3 deleteHd">
              Profile has been updated successfully!
            </div>
            <div className="text-center">
              <Button className="smallBtn cancel me-3" onClick={handleClose}>
                Close
              </Button>
            </div>
          </div>
        </div>
      </Modal>

      <Modal show={show2}>
        <Button className="closePopup" onClick={handleClose2}>
          <IoCloseSharp />
        </Button>
        <div className="popupBox p-3 p-md-5">
          <div style={{ display: visiblebio ? "none" : "block" }}>
            <h2 className="text-center fpHd mb-3">EditBio</h2>
            <ul className="form p-0 m-0">
              <li>
                <textarea
                  rows="8"
                  cols="8"
                  className="formInput"
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                ></textarea>
                {errors.bio && (
                  <span style={{ color: "red" }}>{errors.bio}</span>
                )}
              </li>
              <li className="d-flex col-12">
                <div className="col-6 pe-2 pt-2">
                  <Button
                    className="smallBtn full cancel"
                    onClick={handleClose2}
                  >
                    Cancel
                  </Button>
                </div>
                <div className="col-6 ps-2 pt-2">
                  <Button
                    className="smallBtn full"
                    disabled={isLoading}
                    onClick={() => handleSubmit("bio")}
                  >
                    {isLoading ? (
                      <div className="spinner-border" role="status">
                        <span className="sr-only p-0"></span>
                      </div>
                    ) : (
                      "Update"
                    )}
                  </Button>
                </div>
              </li>
            </ul>
          </div>
          <div style={{ display: visiblebio ? "block" : "none" }}>
            <div className="text-center mb-3 checkIcon">
              <IoMdCheckboxOutline />
            </div>
            <div className="text-center mb-3 deleteHd">
              Bio has been updated successfully!
            </div>
            <div className="text-center">
              <Button className="smallBtn cancel me-3" onClick={handleClose2}>
                Close
              </Button>
            </div>
          </div>
        </div>
      </Modal>

      <Modal show={show3}>
        <Button className="closePopup" onClick={handleClose3}>
          <IoCloseSharp />
        </Button>
        <div className="popupBox p-3 p-md-5">
          <div>
            <div className="text-center mb-3 checkIcon">
              <IoMdCheckboxOutline />
            </div>
            <div className="text-center mb-3 deleteHd">
              Profile image has been updated successfully!
            </div>
            <div className="text-center">
              <Button className="smallBtn cancel me-3" onClick={handleClose3}>
                Close
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};
export default Profile;
