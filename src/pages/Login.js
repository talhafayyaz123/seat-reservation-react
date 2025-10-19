import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import { IoCloseSharp } from "react-icons/io5";
import { useDispatch } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Logo from "../assets/images/logo.png";
import ForgotPassword from "../component/ForgotPassword";
import { useAuthUserMutation } from "../store/api/authSlice";
import "./Login.scss";
import { capitalizeFirstLetter } from "../utils/dateAndTimeConversion";
import { getToken, setToken } from "../utils/localStorageMethods";
import { logInUser } from "../store/reducer/UserReducer";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const token = getToken();

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [rememberMe, setRememberMe] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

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
        endPoint: "login",
      }).unwrap();
      if (response.statusCode === 200) {
        toast.success(response.message);
        dispatch(logInUser(response.data));
        setToken(response.data.token);

        response.data.role === "vendor"
          ? navigate("/dashboard")
          : navigate("/school-dashboard");
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  const handleRememberMeChange = (e) => {
    const { name, checked } = e.target;
    setRememberMe(checked);
  };

  useEffect(() => {
    if (Cookies.get("rememberMe") == "checked") {
      const storedUsername = Cookies.get("email");
      const storedPassword = Cookies.get("password");
      setFormData((prev) => ({
        email: storedUsername || "",
        password: storedPassword || "",
      }));
      setRememberMe(true);
    }
  }, [Cookies.get("rememberMe") == "checked"]);

  return (
    <>
      <div className="d-flex flex-wrap">
        <div className="loginLeft">
          <form onSubmit={handleSubmit}>
            <div className="loginTop d-flex align-items-center justify-content-center">
              <div className="logininner">
                <div className="loginLogo mb-4">
                  <img src={Logo} alt="" />
                </div>
                <h1 className="loginHd mb-2">Sign In</h1>
                <div className="loginText mb-4">
                  Enter Your Sign In Details Below
                </div>
                <ul className="loginForm p-0 m-0">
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
                      type={isPasswordVisible ? "text" : "password"}
                      placeholder="Password*"
                      className="formInput"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                    />
                    {/* <span onClick={() => setIsPasswordVisible(!isPasswordVisible)}>
                    {isPasswordVisible ? <FaEye /> : <FaEyeSlash />}
                  </span> */}
                    {errors.password && (
                      <span style={{ color: "red" }}>{errors.password}</span>
                    )}
                  </li>

                  <li className="mb-4 d-flex align-items-center justify-content-between">
                    <div className="rem">
                      <label className="d-flex align-items-center">
                        <Form.Check
                          className="checkbox me-2"
                          checked={rememberMe}
                          onChange={handleRememberMeChange}
                        />{" "}
                        Remember me..
                      </label>
                    </div>
                    <div>
                      <a className="fpLink" onClick={handleShow}>
                        Forgot Password?
                      </a>
                    </div>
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
                    {/* <NavLink to="/dashboard"> */}
                    <Button
                      className="loginBtn text-center"
                      disabled={isLoading}
                      type="submit"
                    >
                      {isLoading ? (
                        <div className="spinner-border" role="status">
                          <span className="sr-only p-0"></span>
                        </div>
                      ) : (
                        "Sign In"
                      )}
                    </Button>
                    {/* </NavLink> */}
                  </li>
                  <li>
                    <div className="mt-3 text-center d-block d-sm-flex flex-wrap align-items-center justify-content-center gap-2">
                      <Link to="/register-school">Register Your School</Link>
                      {/* <div>|</div> */}
                      {/* <a href="#">Vendor</a> */}
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </form>
          <div className="loginFooter text-center d-block d-sm-flex flex-wrap align-items-center justify-content-center">
            2024 Aeonian Technology Corporation. All rights reserved.{" "}
            <a href="#" className="ms-2">
              Privacy Policy
            </a>
          </div>
        </div>
        <div className="loginBg"></div>
      </div>
      <Modal show={show}>
        <Button className="closePopup" onClick={handleClose}>
          <IoCloseSharp />
        </Button>
        <ForgotPassword />
      </Modal>
    </>
  );
};
export default Login;
