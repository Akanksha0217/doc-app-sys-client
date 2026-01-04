import React, { useEffect, useState } from "react"
import { getDoctorList } from "../api/userAPI"

import "../styles/DoctorList.css";

const DoctorsList = () => {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await getDoctorList() 
        if (res.data.success) {
          setDoctors(res.data.doctors) // assuming backend sends doctors array
        } else {
          setError("Failed to load doctors")
        }
      } catch (err) {
        console.error("Fetch doctors error:", err)
        setError("Something went wrong")
      } finally {
        setLoading(false)
      }
    }

    fetchDoctors()
  }, [])

  if (loading) {
    return <h4 className="text-center mt-5">Loading doctors...</h4>
  }

  if (error) {
    return <h4 className="text-center mt-5 text-danger">{error}</h4>
  }

  return (
     <div className="doctors-page">
    <div className="container mt-4">
      <h3 className="mb-4 text-center doctors-title">
        👩‍⚕️ Doctors List
      </h3>

      <div className="row">
        {doctors.map((doctor) => (
          <div className="col-md-4 col-sm-6 mb-4" key={doctor.id}>
            <div className="card doctor-card shadow-sm p-3 h-100">

              <h5 className="doctor-name">{doctor.name}</h5>

              <span className="speciality-badge">
                {doctor.specialization || "N/A"}
              </span>

              <p className="doctor-info">
                📧 {doctor.email || "N/A"}
              </p>

            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
  )
}

export default DoctorsList
