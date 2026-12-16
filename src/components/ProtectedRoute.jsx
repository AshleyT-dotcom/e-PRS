import { Navigate, Outlet } from "react-router-dom";
import { ROLE_HOME } from "../data/users";

export default function ProtectedRoute({ role }) {
  const user = JSON.parse(localStorage.getItem("eprs_user") || "null");
  if (!user) return <Navigate to="/" replace />;
  if (user.role !== role) return <Navigate to={ROLE_HOME[user.role]} replace />;
  return <Outlet />;
}