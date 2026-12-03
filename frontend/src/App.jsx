
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SubmitComplaint from "./pages/SubmitComplaint";
import MyComplaints from "./pages/MyComplaints";
import AdminDashboard from "./pages/AdminDashboard";
import UserDetails from "./pages/UserDetails";

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/submit-complaint" element={<SubmitComplaint />} />

        <Route path="/my-complaints" element={<MyComplaints />} />

        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        <Route path="/userdetails" element={<UserDetails />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
