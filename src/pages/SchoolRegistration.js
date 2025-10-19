import { useState } from "react";
import Button from "react-bootstrap/Button";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Logo from "../assets/images/logo.png";
import { useAuthUserMutation } from "../store/api/authSlice";
import { capitalizeFirstLetter } from "../utils/dateAndTimeConversion";
import "./Login.scss";
import { getToken } from "../utils/localStorageMethods";

const initialState = {
  full_name: "",
  email: "",
  school_code: "",
  password: "",
};

const SchoolRegistration = () => {
  const navigate = useNavigate();
  const isTokenExist = getToken();

  const [formData, setFormData] = useState(initialState);

  const [errors, setErrors] = useState({});
  const [authUser, { isLoading }] = useAuthUserMutation();

  const validateForm = () => {
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (!value)
        newErrors[key] = `${capitalizeFirstLetter(
          key.replace("_", " ")
        )} is required`;
    });
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email format";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    setErrors((prev) => ({
      ...prev,
      [name]: value
        ? ""
        : `${capitalizeFirstLetter(name.replace("_", " "))} is required`,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    toast.dismiss();

    try {
      const response = await authUser({
        user: formData,
        endPoint: "register-school",
      }).unwrap();
      if (response.statusCode === 201) {
        toast.success(response.message);
        navigate("/");
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  if (isTokenExist) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <>
      <div className="d-flex flex-wrap">
        <div className="loginLeft">
          <div className="loginTop d-flex align-items-center justify-content-center">
            <div className="logininner">
              <div className="loginLogo mb-4">
                <img src={Logo} alt="" />
              </div>
              <h1 className="loginHd mb-2">Sign Up</h1>
              <div className="loginText mb-4">
                Please fill in the form below to register your school with us.
              </div>
              <ul className="loginForm p-0 m-0">
                <li className="mb-3">
                  <input
                    type="text"
                    placeholder="Full Name*"
                    className="formInput"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                  />
                  {errors.full_name && (
                    <span style={{ color: "red" }}>{errors.full_name}</span>
                  )}
                </li>

                <li className="mb-3">
                  <input
                    type="text"
                    placeholder="Email Address*"
                    className="formInput"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />

                  {errors.email && (
                    <span style={{ color: "red" }}>{errors.email}</span>
                  )}
                </li>

                <li className="mb-3">
                  <input
                    type="number"
                    placeholder="School Code*"
                    className="formInput"
                    name="school_code"
                    value={formData.school_code}
                    onChange={handleChange}
                  />

                  {errors.school_code && (
                    <span style={{ color: "red" }}>{errors.school_code}</span>
                  )}
                </li>

                <li className="mb-3">
                  <input
                    type="password"
                    placeholder="Password*"
                    className="formInput"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  {/* <span
                    onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                  >
                    {isPasswordVisible ? <FaEye /> : <FaEyeSlash />}
                  </span> */}
                  {errors.password && (
                    <span style={{ color: "red" }}>{errors.password}</span>
                  )}
                </li>

                {/* <li className="mb-4">
                  <ReCAPTCHA
                    sitekey="6Lf0VfEpAAAAAPrm1kfCqgSm3dHg78MZA56iTEqw"
                    onChange={handleOnChange}
                  />
                  <span style={{ color: "red" }}>
                    {errors && errors.isVerifiedError}
                  </span>
                </li> */}
                {/* <img src={Captcha} alt="" /> */}
                <li>
                  <Button
                    className="loginBtn text-center "
                    onClick={handleSubmit}
                  >
                    {isLoading ? (
                      <div className="spinner-border" role="status">
                        <span className="sr-only p-0"></span>
                      </div>
                    ) : (
                      "Sign Up"
                    )}
                  </Button>
                </li>
                <li>
                  <div className="mt-3 text-center d-block d-sm-flex flex-wrap align-items-center justify-content-center gap-2">
                    <span>Already have an account?</span>{" "}
                    <Link to="/">Sign In</Link>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="loginFooter text-center d-block d-sm-flex flex-wrap align-items-center justify-content-center">
            2024 Aeonian Technology Corporation. All rights reserved.{" "}
            <a href="#" className="ms-2">
              Privacy Policy
            </a>
          </div>
        </div>
        <div className="loginBg"></div>
      </div>
    </>
  );
};
export default SchoolRegistration;
