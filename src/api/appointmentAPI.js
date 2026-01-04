

// 🔹 Register User
// export const saveAppointment = (data) => {
//   return axiosInstance.post("/appointment/createAppoint", data);
// };

import axiosInstance from "./axiosInstance";

export const createAppointment = (data) =>
  axiosInstance.post("appointment/createAppointment", data);

export const getAppointmentsByUser = () =>
  axiosInstance.get("/appointment/getAppointmentsByUser");

export const showAppointmentsOfDoctor=()=>{
  axiosInstance.get("/appointment/showAppointmentsOfDoctor");
}

export const getAllAppointment=()=>{
  axiosInstance.get("/appointment/getAllAppointment");
}





