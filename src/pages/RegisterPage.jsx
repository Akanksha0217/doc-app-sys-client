import { useState } from "react";
import { registerUser } from "../api/userAPI";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaUser, FaEnvelope, FaLock, FaPhone, FaMapMarkerAlt } from "react-icons/fa";



const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contactNumber: "",
    address: "",
  });

  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Register Data:", formData);
    const res = await registerUser(formData)
    if(res.data.success){
        toast.success(res.data.msg)
        navigate('/')
    }else{
        toast.error(res.data.msg)
    }
  };

  return (
  <div className="register-bg d-flex align-items-center justify-content-center p-4">
      <div className="card register-card shadow-lg">
        {/* Header */}
        <div className="card-header text-center register-header">
          <h4 className="mb-1">Create Account</h4>
          <small className="text-white-50">Doctor Appointment System</small>
        </div>

        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div className="mb-3">
              <label className="form-label">Full Name *</label>
              <div className="input-group input-focus">
                <span className="input-group-text"><FaUser /></span>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label">Email *</label>
              <div className="input-group input-focus">
                <span className="input-group-text"><FaEnvelope /></span>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label">Password *</label>
              <div className="input-group input-focus">
                <span className="input-group-text"><FaLock /></span>
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create password"
                  required
                />
              </div>
            </div>

            {/* Contact */}
            <div className="mb-3">
              <label className="form-label">Contact Number</label>
              <div className="input-group input-focus">
                <span className="input-group-text"><FaPhone /></span>
                <input
                  type="text"
                  className="form-control"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  placeholder="Enter contact number"
                />
              </div>
            </div>

            {/* Address */}
            <div className="mb-3">
              <label className="form-label">Address</label>
              <div className="input-group input-focus">
                <span className="input-group-text"><FaMapMarkerAlt /></span>
                <textarea
                  className="form-control"
                  name="address"
                  rows="2"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter address"
                />
              </div>
            </div>

            {/* Submit */}
            <button type="submit" className="btn btn-primary w-100 btn-lg mt-2">
              Register
            </button>

            <p className="text-center mt-3 mb-0">
              Already have an account?{" "}
              <span
                className="text-primary fw-bold cursor-pointer"
                onClick={() => navigate("/")}
              >
                Login
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;