import React, { useEffect, useState } from "react";
import {
  getAppointmentsByUser,
  showAppointmentsOfDoctor,
  getAllAppointment,
} from "../api/appointmentAPI";
import Button from "react-bootstrap/Button";

const Appointments = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?.role) return;

    const fetchAppointments = async () => {
      try {
        let res;

        if (user.role === "Admin") {
          res = await getAllAppointment();
        } else if (user.role === "Doctor") {
          res = await showAppointmentsOfDoctor();
        } else {
          res = await getAppointmentsByUser();
        }

        setAppointments(res.data.appointments || []);
      } catch (err) {
        if (err.response?.status === 400) {
          setError("No appointments yet");
        } else {
          setError("Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [user?.role]);

  if (loading) {
    return <h4 className="text-center mt-5">Loading appointments...</h4>;
  }

  if (error) {
    return <h4 className="text-center mt-5 text-danger">{error}</h4>;
  }

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4">📅 Appointments</h3>

      <div className="row">
        {appointments.map((appt) => (
          <div className="col-md-4 mb-3" key={appt.id}>
            <div className="card shadow p-3">

              {/* USER VIEW */}
              {user.role === "User" && (
                <h5>Doctor: {appt.doctor?.name || "Not assigned"}</h5>
              )}

              {/* DOCTOR VIEW */}
              {user.role === "Doctor" && (
                <h5>Patient: {appt.patient?.name || "Unknown"}</h5>
              )}

              {/* ADMIN VIEW */}
              {user.role === "Admin" && (
                <>
                  <h6>Doctor: {appt.doctor?.name || "N/A"}</h6>
                  <h6>Patient: {appt.patient?.name || "N/A"}</h6>
                </>
              )}

              <p>
                <strong>Date:</strong>{" "}
                {new Date(appt.dateTime).toLocaleDateString()}
              </p>

              <p>
                <strong>Time:</strong>{" "}
                {new Date(appt.dateTime).toLocaleTimeString()}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span className="badge bg-warning text-dark">
                  {appt.status}
                </span>
              </p>
              <Button  variant="danger" className="mb-3">Delete</Button>
              {/* ACTIONS */}
              {user.role == "User" && (
                <Button variant="primary" className="me-2">
                  Update
                </Button>
                
              )}

              {user.role === "Admin" && (
                <Button variant="danger">Delete</Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Appointments;
