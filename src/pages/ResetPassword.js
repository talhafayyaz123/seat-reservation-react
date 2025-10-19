import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import "./Login.scss";
import Logo from "../assets/images/logo.png";
import { useResetPasswordMutation } from "../store/api/authSlice";
import { toast } from "react-toastify";

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ password: "", cpassword: "" });
  const [errors, setErrors] = useState({ password: "", cpassword: "" });
  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const token = new URLSearchParams(location.search).get("token") ?? "";

  const handleChange = (e) => {
    const { name, value } = e.target;

    // update field value
    setForm((prev) => ({ ...prev, [name]: value }));

    // clear that field’s error as user types
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = { password: "", cpassword: "" };
    let isValid = true;

    if (!form.password) {
      newErrors.password = "Please enter password.";
      isValid = false;
    }

    if (!form.cpassword) {
      newErrors.cpassword = "Please enter confirm password.";
      isValid = false;
    } else if (form.password !== form.cpassword) {
      newErrors.cpassword = "Password and confirm password do not match.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const response = await resetPassword({
        newPassword: form.password,
        token,
      }).unwrap();
      console.log(response?.message);
      toast.success("Successfully Reset Password");
      navigate("/");
    } catch (error) {
      toast.error("Error In Reset Password");
    }
  };

  return (
    <div className="d-flex flex-wrap">
      <div className="loginLeft">
        <div className="loginTop d-flex align-items-center justify-content-center">
          <div className="logininner">
            <div className="loginLogo mb-4">
              <img src={Logo} alt="Logo" />
            </div>

            <h1 className="loginHd mb-2">Reset Password</h1>
            <p className="loginText mb-4">
              Please enter your new password here
            </p>

            <form onSubmit={handleSubmit}>
              <ul className="loginForm p-0 m-0" style={{ listStyle: "none" }}>
                <li className="mb-3">
                  <input
                    type="password"
                    placeholder="Password*"
                    className="formInput"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                  />
                  {errors.password && (
                    <span style={{ color: "red" }}>{errors.password}</span>
                  )}
                </li>

                <li className="mb-3">
                  <input
                    type="password"
                    placeholder="Confirm Password*"
                    className="formInput"
                    name="cpassword"
                    value={form.cpassword}
                    onChange={handleChange}
                  />
                  {errors.cpassword && (
                    <span style={{ color: "red" }}>{errors.cpassword}</span>
                  )}
                </li>

                <li>
                  <Button
                    className="loginBtn"
                    type="submit"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span
                        className="spinner-border spinner-border-sm"
                        role="status"
                      />
                    ) : (
                      "Submit"
                    )}
                  </Button>
                </li>
              </ul>
            </form>
          </div>
        </div>

        <footer className="loginFooter text-center d-block d-sm-flex flex-wrap align-items-center justify-content-center">
          2024 Aeonian Technology Corporation. All rights reserved.
          <a href="#/" className="ms-2">
            Privacy Policy
          </a>
        </footer>
      </div>

      <div className="loginBg" />
    </div>
  );
};

export default ResetPassword;
