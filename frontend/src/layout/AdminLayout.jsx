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
} from "react-icons/fa";

export default function AdminLayout() {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-4 px-4 py-3 rounded-xl transition ${
      isActive
        ? "bg-sky-500 text-white shadow-lg"
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-slate-100">
      <aside
        className={`fixed top-0 left-0 h-screen bg-slate-900 text-white shadow-xl z-50 transition-all duration-300 overflow-hidden flex flex-col ${
          isOpen ? "w-64" : "w-20"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center font-bold">
              A
            </div>

            {isOpen && (
              <div>
                <h2 className="font-bold text-lg">Event ECE</h2>
                <p className="text-xs text-slate-400">Super Admin</p>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-300 hover:text-white"
          >
            <FaBars />
          </button>
        </div>

        <nav className="flex-1 px-3 mt-4 space-y-2 overflow-y-auto">
          <NavLink to="/admin/dashboard" className={linkClass}>
            <FaChartPie />
            {isOpen && <span>Dashboard</span>}
          </NavLink>

          <NavLink to="/admin/bookings" className={linkClass}>
            <FaCalendarAlt />
            {isOpen && <span>Bookings</span>}
          </NavLink>

          <NavLink to="/admin/vendors" className={linkClass}>
            <FaUserTie />
            {isOpen && <span>Vendors</span>}
          </NavLink>

          <NavLink to="/admin/customers" className={linkClass}>
            <FaUsers />
            {isOpen && <span>Customers</span>}
          </NavLink>

          <NavLink to="/admin/services" className={linkClass}>
            <FaBriefcase />
            {isOpen && <span>Services</span>}
          </NavLink>

          <NavLink to="/admin/payments" className={linkClass}>
            <FaMoneyBillWave />
            {isOpen && <span>Payments</span>}
          </NavLink>

          <NavLink to="/admin/reviews" className={linkClass}>
            <FaStar />
            {isOpen && <span>Reviews</span>}
          </NavLink>

          <NavLink to="/admin/reports" className={linkClass}>
            <FaChartLine />
            {isOpen && <span>Reports</span>}
          </NavLink>

          <NavLink to="/admin/settings" className={linkClass}>
            <FaCog />
            {isOpen && <span>Settings</span>}
          </NavLink>
        </nav>

        <div className="px-3 py-4 border-t border-slate-700">
          <button
            onClick={logout}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-300 hover:bg-red-500 hover:text-white transition"
          >
            <FaSignOutAlt />
            {isOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <main
        className={`transition-all duration-300 p-6 ${
          isOpen ? "ml-64" : "ml-20"
        }`}
      >
        <Outlet />
      </main>
    </div>
  );
}