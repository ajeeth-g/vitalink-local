import { Route, Routes } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout';
import { VerifyOTP } from './pages';
import ForgotPassword from './pages/ForgotPassword';
import Login from './pages/Login';
import MedicalFileCreatePage1 from './pages/MedicalFileCreatePage1';
import MedicalFileCreatePage2 from './pages/MedicalFileCreatePage2';
import MedicalFileSettingsPage from './pages/MedicalFileSettingsPage';
import NotFound from './pages/NotFound';
import Register from './pages/Register';
import Registered from './pages/Registered';
import UserType from './pages/UserType';
import Account from './pages/dashboard/Account';
import Appointment from './pages/dashboard/Appointment';
import Document from './pages/dashboard/Document';
import Help from './pages/dashboard/Help';
import Home from './pages/dashboard/Home';
import Messages from './pages/dashboard/Message';
import Setting from './pages/dashboard/Setting';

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
          <Route path="appointments" element={<Appointment />} />
          <Route path="documents" element={<Document />} />
          <Route path="messages" element={<Messages />} />
          <Route path="account" element={<Account />} />
          <Route path="help" element={<Help />} />
          <Route path="settings" element={<Setting />} />
          <Route
            path="medical-file-settings"
            element={<MedicalFileSettingsPage />}
          />
          <Route
            path="medical-file-create-1"
            element={<MedicalFileCreatePage1 />}
          />
          <Route
            path="medical-file-create-2"
            element={<MedicalFileCreatePage2 />}
          />
        </Route>
      </Routes>
    </div>
  );
}
