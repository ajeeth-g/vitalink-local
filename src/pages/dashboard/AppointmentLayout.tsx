import { Routes, Route, Navigate } from "react-router-dom";
import Breadcrumb from "./breacrumb";
import AppointmentHome from "./appointments/AppointmentHome";
import Speciality from "./specialitySearch";
import SpecialityProfile from "./specialistProfile";
import MakingAppointment from "./makingAppointment";
import Category from "./category";

export default function AppointmentLayout() {
  const breadcrumbItems = [
    { name: "Home", to: "/dashboard" },
    { name: "Appointment" }
  ];

  return (
    <div className="p-4">
      <Breadcrumb items={breadcrumbItems} />
      <Routes>
        <Route index element={<Navigate to="appointmentlist" />} />
        {/* <Route path="appointmentlist" element={<AppointmentHome />} /> */}
        <Route path="speciality" element={<Speciality />} />
        <Route path="specialityProfile" element={<SpecialityProfile />} />
        <Route path="makingappointment" element={<MakingAppointment />} />
        <Route path="category" element={<Category />} />

      </Routes>
    </div>
  );
}
