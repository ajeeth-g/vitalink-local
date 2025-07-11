import { Route, Routes } from "react-router-dom";
import DashboardLayout from "./components/layout/DashboardLayout";
import ForgotPassword from "./pages/ForgotPassword";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";
import Registered from "./pages/Registered";
import UserType from "./pages/UserType";
import Account from "./pages/dashboard/Account";
import Document from "./pages/dashboard/Document";
import Help from "./pages/dashboard/Help";
import Home from "./pages/dashboard/Home";
import Messages from "./pages/dashboard/Message";
import Setting from "./pages/dashboard/Setting";
import { Appointment, VerifyOTP } from "./pages";
import MedicalFileSettingsPage from "./pages/MedicalFileSettingsPage";

export default function App() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Routes>
        <Route path="/" element={<UserType />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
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
