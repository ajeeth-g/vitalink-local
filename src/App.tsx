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
          <Route path="/dashboard/appointments" element={<Appointment />} />
          <Route path="/dashboard/documents" element={<Document />} />
          <Route path="/dashboard/messages" element={<Messages />} />
          <Route path="/dashboard/account" element={<Account />} />
          <Route path="/dashboard/help" element={<Help />} />
          <Route path="/dashboard/settings" element={<Setting />} />
          <Route
            path="/dashboard/medical-file-settings"
            element={<MedicalFileSettingsPage />}
          />
        </Route>
      </Routes>
    </div>
  );
}
