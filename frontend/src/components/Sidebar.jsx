import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="fixed left-0 top-0 w-64 h-screen bg-slate-900 text-white flex flex-col">

      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-3xl font-bold text-sky-400">
          Event ECE
        </h1>
      </div>

      {/* MENU */}
      <div className="flex-1 p-4">

        {/* DASHBOARD (ROLE BASED FIX) */}
        {user.role === "vendor" ? (
          <NavLink
            to="/vendor-dashboard"
            className={({ isActive }) =>
              `block px-5 py-3 rounded-lg mb-3 transition ${
                isActive
                  ? "bg-sky-500 text-white"
                  : "hover:bg-slate-800"
              }`
            }
          >
            📊 Vendor Dashboard
          </NavLink>
        ) : (
          <NavLink
            to="/customer-dashboard"
            className={({ isActive }) =>
              `block px-5 py-3 rounded-lg mb-3 transition ${
                isActive
                  ? "bg-sky-500 text-white"
                  : "hover:bg-slate-800"
              }`
            }
          >
            📊 Customer Dashboard
          </NavLink>
        )}

        {/* SERVICES */}
        <NavLink
          to="/services"
          className={({ isActive }) =>
            `block px-5 py-3 rounded-lg mb-3 transition ${
              isActive
                ? "bg-sky-500 text-white"
                : "hover:bg-slate-800"
            }`
          }
        >
          🛠 Services
        </NavLink>

        {/* BOOKINGS */}
        <NavLink
          to="/my-bookings"
          className={({ isActive }) =>
            `block px-5 py-3 rounded-lg mb-3 transition ${
              isActive
                ? "bg-sky-500 text-white"
                : "hover:bg-slate-800"
            }`
          }
        >
          📋 My Bookings
        </NavLink>

        {/* HOME */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `block px-5 py-3 rounded-lg mb-3 transition ${
              isActive
                ? "bg-sky-500 text-white"
                : "hover:bg-slate-800"
            }`
          }
        >
          🏠 Home
        </NavLink>

      </div>

      {/* LOGOUT */}
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold"
        >
          🚪 Logout
        </button>
      </div>

    </div>
  );
}