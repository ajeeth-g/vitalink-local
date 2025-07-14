import { Routes, Route } from "react-router-dom";
import {
  Login,
  UserType,
  Register,
  ForgotPassword,
  VerifyOTP,
  Registered,
  NotFound,
  Home,
  Appointment,
  Document,
  Messages,
  Account,
  Setting,
  Help,
  UpdatePassword,
  MedicalFileSettingsPage,
  MedicalFileCreatePage1,
  MedicalFileCreatePage2,
  AppointmentLayout,
  Speciality,
} from "@/pages";
import { DashboardLayout } from "@/components/layout";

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
        <Route path="*" element={<NotFound />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path="appointments" element={<MedicalFileCreatePage1 />} />
          <Route path="documents" element={<Document />} />
          <Route path="messages" element={<Messages />} />
          <Route path="account" element={<MedicalFileSettingsPage />} />
          <Route path="help" element={<Help />} />
          <Route path="settings" element={<Setting />} />
          <Route
            path="medical-file-create-2"
            element={<MedicalFileCreatePage2 />}
          />
          <Route path="/dashboard/appointment/*" element={<AppointmentLayout />} />
          <Route path="/dashboard/speciality" element={<Speciality />} />
          <Route path="/dashboard/documents" element={<Document />} />
          <Route path="/dashboard/messages" element={<Messages />} />
          <Route path="/dashboard/account" element={<Account />} />
          <Route path="/dashboard/help" element={<Help />} />
          <Route path="/dashboard/settings" element={<Setting />} />
        </Route>
      </Routes>
    </div>
  );
}
