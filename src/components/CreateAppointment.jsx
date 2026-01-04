import React, { useEffect, useState } from "react";
import { Form, Button } from "react-bootstrap";
import axios from "axios";


const CreateAppointment = () => {
  const [user, setUser] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [dateTime, setDateTime] = useState("");

  // const token = localStorage.getItem("token");
  const token = localStorage.getItem("token");

  // 🔹 Fetch logged-in user
  const fetchUser = async () => {
    try {
      const res = await axios.get(
        "http://localhost:7000/api/user/getUserInfo",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setUser(res.data.user);
    } catch (error) {
      console.error("User fetch error", error);
    }
  };

  // 🔹 Fetch doctors
  const fetchDoctors = async () => {
    try {
      const res = await axios.get(
        "http://localhost:7000/api/doctor/DoctorList",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setDoctors(res.data.doctors);
    } catch (error) {
      console.error("Doctor fetch error", error);
    }
  };

  // 🔹 Create appointment
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!doctorId || !dateTime) {
      return alert("Please fill all fields");
    }

    try {
      const res = await axios.post(
        "http://localhost:7000/api/appointment/createAppointment",
        { doctorId, dateTime },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(res.data.msg);
      setDoctorId("");
      setDateTime("");
    } catch (error) {
      alert("Failed to create appointment");
    }
  };

  useEffect(() => {
    fetchUser();
    fetchDoctors();
  }, []);

  return (
    <div className="container mt-4">
      <div className="card shadow p-4">
        <h4 className="text-center mb-3">Create Appointment</h4>

        <Form onSubmit={handleSubmit}>

          {/* USER NAME (AUTO) */}
          <Form.Group className="mb-3">
            <Form.Label>Patient Name</Form.Label>
            <Form.Control
              value={user?.name || ""}
              readOnly
            />
          </Form.Group>

          {/* DATE & TIME */}
          <Form.Group className="mb-3">
            <Form.Label>Appointment Date & Time</Form.Label>
            <Form.Control
              type="datetime-local"
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              required
            />
          </Form.Group>

          {/* DOCTOR LIST */}
          <Form.Group className="mb-3">
            <Form.Label>Select Doctor</Form.Label>
            <Form.Select
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              required
            >
              <option value="">-- Select Doctor --</option>
              {Array.isArray(doctors) &&
                doctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name} ({doc.specialization})
                  </option>
                ))}
            </Form.Select>
          </Form.Group>

          <Button type="submit" className="w-100">
            Book Appointment
          </Button>
        </Form>
      </div>
    </div>
  );
};

export default CreateAppointment;
