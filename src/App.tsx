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
  NotFound,
  Register,
  Registered,
  Setting,
  UpdatePassword,
  UserType,
  VerifyOTP
} from "@/pages";
import { Route, Routes } from "react-router-dom";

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
        </Route>
      </Routes>
    </div>
  );
}
