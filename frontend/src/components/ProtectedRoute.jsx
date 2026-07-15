import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({
  children,
  role,
  allowedRoles = [],
}) {
  const token = localStorage.getItem("token");

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch (error) {
    console.error("Invalid user data in localStorage:", error);

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    return <Navigate to="/login" replace />;
  }

  // Token or user information is missing
  if (!token || !user || (!user._id && !user.id)) {
    return <Navigate to="/login" replace />;
  }

  // Supports old format:
  // <ProtectedRoute role="customer">
  if (role && user.role !== role) {
    return <Navigate to="/login" replace />;
  }

  // Supports new format:
  // <ProtectedRoute allowedRoles={["admin", "super_admin"]} />
  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user.role)
  ) {
    console.error("User role is not allowed:", {
      currentRole: user.role,
      allowedRoles,
    });

    return <Navigate to="/login" replace />;
  }

  // Direct child route
  if (children) {
    return children;
  }

  // Nested routes
  return <Outlet />;
}
