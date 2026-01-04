import React, { useEffect, useState } from "react"
import { getLoggedUser } from "../api/userAPI"

const Profile = () => {

  const [user,setUser] = useState(
    JSON.parse(localStorage.getItem("user")))
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getLoggedUser()

        if (res.data.success) {
          setUser(res.data.user)
        } else {
          setError("Failed to load profile")
        }
      } catch (err) {
        console.error("Fetch user error:", err)
        setError("Something went wrong")
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [])

  if (loading) {
    return <h4 className="text-center mt-5">Loading profile...</h4>
  }

  if (error) {
    return <h4 className="text-center mt-5 text-danger">{error}</h4>
  }

  return (
     
        
          <div className="card shadow m-0" style={{ backgroundColor: "#0d6efd", minHeight: "100vh", padding: "20px" }}>
            <div className="card-header text-center">
              <h4 style={{color:"white"}}>👤 User Profile</h4>
            </div>

            <div className="card-body">
    <div className="container mt-4">
      <div className="card shadow p-4">

        <div className="row mb-3">
          <div className="col-md-4 fw-bold">Name:</div>
          <div className="col-md-8">{user?.name}</div>
        </div>

        <div className="row mb-3">
          <div className="col-md-4 fw-bold">Email:</div>
          <div className="col-md-8">{user?.email}</div>
        </div>

        <div className="row mb-3">
          <div className="col-md-4 fw-bold">Role:</div>
          <div className="col-md-8 text-capitalize">{user?.role}</div>
        </div>

        <div className="row mb-3">
          <div className="col-md-4 fw-bold">User ID:</div>
          <div className="col-md-8">{user?.id}</div>
        </div>
        
        
        <div className="row mb-3">
          <div className="col-md-4 fw-bold">User address:</div>
          <div className="col-md-8">{user?.address}</div>
        </div>
        
         
        <div className="row mb-3">
          <div className="col-md-4 fw-bold">contactNumber:</div>
          <div className="col-md-8">{user?.contactNumber}</div>
        </div>
      </div>
    </div>
    </div>
          </div>
      
   
    
  )
}

export default Profile
