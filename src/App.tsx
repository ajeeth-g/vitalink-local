import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import UserType from './pages/UserType';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Registered from './pages/Registered';
import Home from './pages/dashboard/Home';
import DashboardLayout from './components/layout/DashboardLayout';
import Appointment from './pages/dashboard/Appointment';
import Document from './pages/dashboard/Document';
import Messages from './pages/dashboard/Message';
import Account from './pages/dashboard/Account';
import Setting from './pages/dashboard/Setting';
import Help from './pages/dashboard/Help';
import Speciality from './pages/dashboard/Appointment/specialitySearch';
import AppointmentLayout from './pages/dashboard/AppointmentLayout';

export default function App() {
  return (
    <div style={{width:'100vw' ,height:'100vh'}}>
      <Routes>
        <Route path="/" element={<UserType />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/registered" element={<Registered />} />
        <Route path="*" element={<NotFound />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path='/dashboard/appointment/*' element={<AppointmentLayout />} />
          <Route path="/dashboard/speciality" element={<Speciality />} />
          <Route path='/dashboard/documents' element={<Document />} />
          <Route path='/dashboard/messages' element={<Messages />} />
          <Route path='/dashboard/account' element={<Account />} />
          <Route path='/dashboard/help' element={<Help />} />
          <Route path='/dashboard/settings' element={<Setting />} />
        </Route>
      </Routes>
    </div>
  );
}
  