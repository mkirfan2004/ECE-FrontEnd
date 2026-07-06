import { useState } from "react";
import Topbar from "../components/Topbar";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  FaChartPie,
  FaPlusCircle,
  FaBriefcase,
  FaCalendarAlt,
  FaStar,
  FaUserTie,
  FaSignOutAlt,
  FaBars,FaHome,FaBell ,FaCog,
} from "react-icons/fa";

export default function VendorLayout() {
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
        } bg-slate-900 text-white shadow-xl z-50 transition-all duration-300 overflow-hidden`}
      >
        <div className="px-4 py-6 border-b border-slate-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="min-w-11 h-11 bg-sky-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                E
              </div>

              {isOpen && (
                <div className="whitespace-nowrap">
                  <h1 className="text-xl font-bold text-white">Event ECE</h1>
                  <p className="text-sm text-slate-400">Vendor Panel</p>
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

    <nav className="px-4 py-5 space-y-1">
    <NavLink to="/vendor/dashboard" className={linkClass}>
    <FaChartPie className="text-lg min-w-6" />
    {isOpen && <span className="ml-3">Dashboard</span>}
  </NavLink>

  <NavLink to="/vendor/add-service" className={linkClass}>
    <FaPlusCircle className="text-lg min-w-6" />
    {isOpen && <span className="ml-3">Add Service</span>}
  </NavLink>

  <NavLink to="/vendor/my-services" className={linkClass}>
    <FaBriefcase className="text-lg min-w-6" />
    {isOpen && <span className="ml-3">My Services</span>}
  </NavLink>

  <NavLink to="/vendor/bookings" className={linkClass}>
    <FaCalendarAlt className="text-lg min-w-6" />
    {isOpen && <span className="ml-3">My Bookings</span>}
  </NavLink>

  <NavLink to="/vendor/notifications" className={linkClass}>
    <FaBell className="text-lg min-w-6" />
    {isOpen && <span className="ml-3">Notifications</span>}
  </NavLink>

  <NavLink to="/vendor/reviews" className={linkClass}>
    <FaStar className="text-lg min-w-6" />
    {isOpen && <span className="ml-3">Reviews</span>}
  </NavLink>

  <NavLink to="/vendor/profile" className={linkClass}>
    <FaUserTie className="text-lg min-w-6" />
    {isOpen && <span className="ml-3">Profile</span>}
  </NavLink>

  <NavLink to="/vendor/settings" className={linkClass}>
    <FaCog className="text-lg min-w-6" />
    {isOpen && <span className="ml-3">Settings</span>}
  </NavLink>

  <NavLink to="/" end className={linkClass}>
    <FaHome className="text-lg min-w-6" />
    {isOpen && <span className="ml-3">Home</span>}
  </NavLink>
</nav>

        

        <div className="absolute bottom-3 left-0 w-full px-4 bg-slate-900">
          <button
            onClick={logout}
            className="w-full flex items-center px-3 py-2.5rounded-xl text-red-300 hover:bg-red-500 hover:text-white transition-all"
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
  <div
    className={`fixed top-0 right-0 z-40 transition-all duration-300 ${
      isOpen ? "left-64" : "left-20"
    }`}
  >
    <Topbar />
  </div>

  <main className="pt-24 p-6">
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
