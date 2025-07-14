import { Routes, Route, Navigate } from "react-router-dom";
import Breadcrumb from "./breacrumb";
import AppointmentHome from "./Appointment/AppointmentHome";
import Speciality from "./Appointment/specialitySearch";
import SpecialityProfile from "./appointments/SpecialistProfile";
import MakingAppointment from "./Appointment/makingAppointment";
import Category from "./Appointment/category";
import DateAppointment from "./Appointment/dateAppointment";
import ConfirmAppointment from "./Appointment/confirmAppointment";

export default function AppointmentLayout() {
  const breadcrumbItems = [
    { name: "Home", to: "/dashboard" },
    { name: "Appointment" }
  ];

  return (
    <div className="pr-[8px] pl-[8px]">
      <Breadcrumb items={breadcrumbItems} />
      <Routes>
        <Route index element={<Navigate to="appointmentlist" />} />
        <Route path="appointmentlist" element={<AppointmentHome />} />
        <Route path="speciality" element={<Speciality />} />
        <Route path="specialityProfile" element={<SpecialityProfile />} />
        <Route path="makingappointment" element={<MakingAppointment />} />
        <Route path="category" element={<Category />} />
        <Route path="dateappointment" element={<DateAppointment />} />
        <Route path="confirm" element={<ConfirmAppointment />} />
      </Routes>
    </div>
  );
}
