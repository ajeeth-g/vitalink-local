import { DashboardLayout } from "@/components/layout";
import {
  Document,
  ForgotPassword,
  Help,
  Home,
  Login,
  MedicalFile,
  MedicalFileCreatePage1,
  MedicalFileCreatePage2,
  MedicalFileSettingsPage,
  Messages,
  NewAppointment,
  NotFound,
  Register,
  Registered,
  Setting,
  UpdatePassword,
  UserType,
  VerifyOTP
} from "@/pages";
import { Route, Routes } from "react-router-dom";
import SpecialistProfile from "./pages/dashboard/appointments/SpecialistProfile";
import MakingAppointment from "./pages/dashboard/Appointment/makingAppointment";
import Category from "./pages/dashboard/Appointment/category";
import DateAppointment from "./pages/dashboard/Appointment/dateAppointment";
import ConfirmAppointment from "./pages/dashboard/Appointment/confirmAppointment";
import AppointmentHome from "./pages/dashboard/appointments/AppointmentHome";

export default function App() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Routes>
        <Route path="/" element={<UserType />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/update-password" element={<UpdatePassword />} />
        <Route path="/registered" element={<Registered />} />
        <Route path="/medical-file" element={<MedicalFile />} />
        <Route path="*" element={<NotFound />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Home />} />
          {/* <Route path="appointments" element={<MedicalFileCreatePage1 />} /> */}
          <Route path="documents" element={<Document />} />
          <Route path="messages" element={<Messages />} />
          <Route path="account" element={<MedicalFileSettingsPage />} />
          <Route path="help" element={<Help />} />
          <Route path="settings" element={<Setting />} />
          <Route
            path="medical-file-create-2"
            element={<MedicalFileCreatePage2 />}
          />
                    <Route
            path="medical-file-create-1/:id"
            element={<MedicalFileCreatePage1 />}
          />
          <Route path="appointments" element={<AppointmentHome />} />
          <Route path="appointments/new" element={<NewAppointment />} />
          <Route path="specialists/:id" element={<SpecialistProfile />} />
          <Route path="making-appointments/:id" element={<MakingAppointment />} />
          <Route path="category/:id" element={<Category />} />
          <Route path="date-appointment/:id" element={<DateAppointment />} />
          <Route path="confirm-appointment/:id" element={<ConfirmAppointment />} />
          <Route path="/dashboard/documents" element={<Document />} />
          <Route path="/dashboard/messages" element={<Messages />} />
          <Route path="/dashboard/account" element={<MedicalFileSettingsPage />} />
        </Route>
      </Routes>
    </div>
  );
}
