
import React, { useEffect, useState } from "react"
import { getAllUser } from "../api/userAPI"
import "../styles/DoctorList.css";

const UsersList = () => {
   const [users, setUser] = useState([])
     const [loading, setLoading] = useState(true)
     const [error, setError] = useState("")

     useEffect(() => {
         const fetchusers = async () => {
           try {
             const res = await getAllUser() 
             if (res.data.success) {
               setUser(res.data.users) // assuming backend sends users array
             } else {
               setError("Failed to load Users")
             }
           } catch (err) {
             console.error("Fetch Users error:", err)
             setError("Something went wrong")
           } finally {
             setLoading(false)
           }
         }
     
         fetchusers()
       }, [])
     
       if (loading) {
         return <h4 className="text-center mt-5">Loading users...</h4>
       }
     
       if (error) {
         return <h4 className="text-center mt-5 text-danger">{error}</h4>
       }
     

   return (
     <div className="doctors-page">
    <div className="container mt-4">
      <h3 className="mb-4 text-center users-title">
        🧍‍♀️User List🧍‍♂️ 
      </h3>

      <div className="row">
        {users.map((User) => (
          <div className="col-md-4 col-sm-6 mb-4" key={User.id}>
            <div className="card user-card shadow-sm p-3 h-100">

              <h5 className="Users-name">{User.name}</h5>

              <span className="speciality-badge">
                {User.role|| "N/A"}
              </span>

              <p className="Usersinfo">
                📧 {User.email || "N/A"}
              </p>

               <p className="user-info">
                 {User.address|| "N/A"}
              </p>
              <p className="user-info">
               {User.contactNumber|| "N/A"}
              </p>

            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
  )
}

export default UsersList
