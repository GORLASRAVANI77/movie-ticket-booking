import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const role = localStorage.getItem("userRole") || "";
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

  const isAdmin = role.toLowerCase() === "admin" || String(currentUser?.role || "").toUpperCase() === "ADMIN";

  if (!isAdmin) {
    return <Navigate to="/login" replace state={{ error: "Admin access only" }} />;
  }

  return children;
}
