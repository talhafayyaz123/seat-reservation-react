import React, { useState } from "react";
import "./Login.scss";
import { FaLock, FaUser } from "react-icons/fa";
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { capitalizeFirstLetter } from "../../../utils/dateAndTimeConversion";
import { useAuthUserMutation } from "../../../store/api/authSlice";
import { toast } from "react-toastify";
import { getToken, setToken } from "../../../utils/localStorageMethods";
import { logInUser } from "../../../store/reducer/UserReducer";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const token = getToken();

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
        endPoint: "admin/login",
      }).unwrap();
      if (response.statusCode === 200) {
        toast.success(response.message);
        dispatch(logInUser(response.data));
        setToken(response.data.token);
        navigate("/admin/dashboard");
      }
    } catch (err) {
      const mesg = err.data?.message || "Something went wrong";
      toast.error(mesg);
    }
  };

  if (token) {
    return <Navigate to="/admin/dashboard" />;
  }
  return (
    <div className="login-wrapper">
      <div className="logo">
        <img src="/./adminlogo.png" alt="Bus Icon" />
      </div>
      <form onSubmit={handleSubmit}>
        <div className="login-container">
          <p>Welcome</p>
          <div className="mb-3">
            <div className="input-group">
              <input
                type="email"
                placeholder="Email"
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              <div className="input-group-append">
                <div className="input-group-text">
                  <FaUser />
                </div>
              </div>
            </div>
            {errors.email && (
              <span style={{ color: "red" }}>{errors.email}</span>
            )}
          </div>
          <div className="mb-3">
            <div className="input-group">
              <input
                type="password"
                placeholder="Password"
                className="form-control"
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
              <div className="input-group-append">
                <div className="input-group-text">
                  <FaLock />
                </div>
              </div>
            </div>
            {errors.password && (
              <span style={{ color: "red" }}>{errors.password}</span>
            )}
          </div>
          <button className="login-btn" disabled={isLoading} type="submit">
            {isLoading ? (
              <div className="spinner-border" role="status">
                <span className="sr-only p-0"></span>
              </div>
            ) : (
              "Log in"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
