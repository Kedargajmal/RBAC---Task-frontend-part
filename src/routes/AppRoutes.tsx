import { Routes, Route } from "react-router-dom";
import Login from "../authentication/LoginPage";
import Register from "../authentication/SignUp";
import Employees from "../dashboard/EmployeeList";
import AdminDashboard from "../dashboard/AdminPanel";
import ProtectedRoute from "../components/ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/employees" element={<Employees />} />
      </Route>

      <Route element={<ProtectedRoute role="ADMIN" />}>
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;