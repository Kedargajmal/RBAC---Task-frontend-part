import { Navigate, Outlet } from "react-router-dom";
import Cookies from "js-cookie";

interface Props { role?: string; }

const ProtectedRoute = ({ role }: Props) => {
  // const token = localStorage.getItem("token");
  //const userRole = localStorage.getItem("role");

  const token = Cookies.get("token");
  const userRole = Cookies.get("role");

  if (!token) 
  {
    console.log("No token found");
    return <Navigate to="/" />;
  }

  if (role && userRole !== role) 
  {
    console.log("Role does not match");
    return <Navigate to="/products" />;
  }

  console.log("Token found");
  return <Outlet />;
};

export default ProtectedRoute;
