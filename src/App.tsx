import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import UserType from './pages/UserType';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Registered from './pages/Registered';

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
      </Routes>
    </div>
  );
}
  