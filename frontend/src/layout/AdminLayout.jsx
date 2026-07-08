import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaChartPie,
  FaCalendarAlt,
  FaUsers,
  FaUserTie,
  FaBriefcase,
  FaMoneyBillWave,
  FaStar,
  FaChartLine,
  FaCog,
  FaSignOutAlt,
  FaBell,
  FaHome,
} from "react-icons/fa";

import AdminTopbar from "../components/AdminTopbar";

export default function AdminLayout() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <aside
        className={`fixed top-0 left-0 h-screen ${
          isOpen ? "w-64" : "w-20"
        } bg-slate-900 text-white shadow-xl z-50 transition-all duration-300 overflow-hidden flex flex-col`}
      >
        <div className="px-4 py-6 border-b border-slate-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="min-w-11 h-11 bg-sky-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                A
              </div>

              {isOpen && (
                <div className="whitespace-nowrap">
                  <h1 className="text-xl font-bold text-white">Event ECE</h1>
                  <p className="text-sm text-slate-400">Super Admin</p>
                </div>
              )}
            </div>

            {isOpen && (
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-white"
              >
                <FaBars />
              </button>
            )}
          </div>
        </div>

        {!isOpen && (
          <div className="px-4 pt-4">
            <button
              onClick={() => setIsOpen(true)}
              className="w-full flex justify-center p-3 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <FaBars className="text-lg" />
            </button>
          </div>
        )}

        <nav
          className="flex-1 px-4 py-5 space-y-2 overflow-y-auto admin-sidebar-scroll"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "#38bdf8 #0f172a",
          }}
        >
          <NavLink to="/admin/dashboard" className={linkClass}>
            <FaChartPie className="text-lg min-w-6" />
            {isOpen && <span className="ml-3">Dashboard</span>}
          </NavLink>

          <NavLink to="/admin/bookings" className={linkClass}>
            <FaCalendarAlt className="text-lg min-w-6" />
            {isOpen && <span className="ml-3">Bookings</span>}
          </NavLink>

          <NavLink to="/admin/vendors" className={linkClass}>
            <FaUserTie className="text-lg min-w-6" />
            {isOpen && <span className="ml-3">Vendors</span>}
          </NavLink>

          <NavLink to="/admin/customers" className={linkClass}>
            <FaUsers className="text-lg min-w-6" />
            {isOpen && <span className="ml-3">Customers</span>}
          </NavLink>

          <NavLink to="/admin/services" className={linkClass}>
            <FaBriefcase className="text-lg min-w-6" />
            {isOpen && <span className="ml-3">Services</span>}
          </NavLink>

          <NavLink to="/admin/payments" className={linkClass}>
            <FaMoneyBillWave className="text-lg min-w-6" />
            {isOpen && <span className="ml-3">Payments</span>}
          </NavLink>

          <NavLink to="/admin/reviews" className={linkClass}>
            <FaStar className="text-lg min-w-6" />
            {isOpen && <span className="ml-3">Reviews</span>}
          </NavLink>

          <NavLink to="/admin/reports" className={linkClass}>
            <FaChartLine className="text-lg min-w-6" />
            {isOpen && <span className="ml-3">Reports</span>}
          </NavLink>

          <NavLink to="/admin/notifications" className={linkClass}>
            <FaBell className="text-lg min-w-6" />
            {isOpen && <span className="ml-3">Notifications</span>}
          </NavLink>

          <NavLink to="/admin/settings" className={linkClass}>
            <FaCog className="text-lg min-w-6" />
            {isOpen && <span className="ml-3">Settings</span>}
          </NavLink>
        </nav>

        <div className="px-4 py-4 border-t border-slate-700 bg-slate-900">
          <NavLink to="/" end className={linkClass}>
            <FaHome className="text-lg min-w-6" />
            {isOpen && <span className="ml-3">Home</span>}
          </NavLink>

          <button
            onClick={logout}
            className="w-full flex items-center px-3 py-3 rounded-xl text-red-300 hover:bg-red-500 hover:text-white transition-all"
          >
            <FaSignOutAlt className="text-lg min-w-6" />
            {isOpen && <span className="ml-3">Logout</span>}
          </button>
        </div>
      </aside>

      <div
        className={`transition-all duration-300 ${
          isOpen ? "ml-64" : "ml-20"
        }`}
      >
        <AdminTopbar isSidebarOpen={isOpen} />

        <main className="pt-24 px-6 pb-6 min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

const linkClass = ({ isActive }) =>
  `flex items-center px-3 py-3 rounded-xl transition-all duration-200 ${
    isActive
      ? "bg-sky-500 text-white shadow-lg"
      : "text-slate-300 hover:bg-slate-800 hover:text-white"
  }`;