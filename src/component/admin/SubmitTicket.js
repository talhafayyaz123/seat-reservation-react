import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { logInUser } from "../../store/reducer/UserReducer";
import { setToken } from "../../utils/localStorageMethods";
import { useNavigate } from "react-router-dom";
import { useSendMessageMutation } from "../../store/api/configurationSlice";

const SubmitTicket = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.UserReducer);
  const [formData, setFormData] = useState({ email: "", description: "" });

  const [sendMessage, { isLoading }] = useSendMessageMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    toast.dismiss();

    if (isLoading) return;

    try {
      const response = await sendMessage(formData).unwrap();

      if (response.statusCode === 201) {
        toast.success(response.message);
      }
      setFormData({ email: "", description: "" });
    } catch (err) {
      const errorMessage = err.data?.message || "Something went wrong";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({ ...prev, email: user.email }));
    }
  }, [user]);

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="text"
            value={formData.email}
            className="formInput"
            readOnly
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="formInput"
            rows={4}
            placeholder="Describe the issue..."
            value={formData.description}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, description: e.target.value }))
            }
          />
        </div>

        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Submitting..." : "Submit"}
        </Button>
      </form>
    </div>
  );
};

export default SubmitTicket;
