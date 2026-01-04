import axiosInstance from "./axiosInstance";
import axios from "axios";

// 🔹 Register User
export const registerUser = (data) => {
  return axiosInstance.post("/user/register", data);
};

// Login user 
export const loginUser = (data) =>{
    return axiosInstance.post("/user/login",data)
}


// export const getLoggedUser = () => {
  
//   return axiosInstance.get("/user/getUserInfo")
// }

export const getLoggedUser = () => {
  const token = localStorage.getItem("token");

  return axios.get("http://localhost:7000/api/user/getUserInfo", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};



export const getAllUser = () =>{
    return axiosInstance.get("/user/getAllUser")
}

export const createAppointment=()=>{
  return  axiosInstance.post("/appointment/createAppointment")
}


export const getDoctorList = () =>{
    return axiosInstance.get("/doctor/DoctorList")
}


export const createDoctor  =()=>{
  return  axiosInstance.post("/doctor/createDoctor")
}