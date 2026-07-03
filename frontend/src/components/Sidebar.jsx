import { NavLink, useNavigate } from "react-router-dom";
import {
  FaChartPie,
  FaTools,
  FaClipboardList,
  FaHome,
  FaSignOutAlt,
  FaBars,
} from "react-icons/fa";

export default function Sidebar({ isOpen, setIsOpen }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
   <aside
  className={`fixed top-0 left-0 h-screen ${
    isOpen ? "w-64" : "w-20"
  } bg-slate-900 text-white shadow-xl z-50 transition-all duration-300 overflow-hidden flex flex-col`}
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
                <p className="text-sm text-slate-400">Customer Panel</p>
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

    <nav className="flex-1 px-4 py-6 space-y-2">
        <NavLink to="/customer-dashboard" className={linkClass}>
          <FaChartPie className="text-lg min-w-6" />
          {isOpen && <span className="ml-3">Dashboard</span>}
        </NavLink>

        <NavLink to="/customer/services" className={linkClass}>
          <FaTools className="text-lg min-w-6" />
          {isOpen && <span className="ml-3">Services</span>}
        </NavLink>

        <NavLink to="/customer/my-bookings" className={linkClass}>
          <FaClipboardList className="text-lg min-w-6" />
          {isOpen && <span className="ml-3">My-Bookings</span>}
        </NavLink>

        <NavLink to="/" end className={linkClass}>
          <FaHome className="text-lg min-w-6" />
          {isOpen && <span className="ml-3">Home</span>}
        </NavLink>
      </nav>

      <NavLink to="/customer/notifications" className={linkClass}>
  <FaBell />
  {isOpen && <span>Notifications</span>}
</NavLink>

      <div className="mt-auto px-4 py-6 border-t border-slate-700">
        <button
          onClick={handleLogout}
          className="w-full flex items-center px-3 py-3 rounded-xl text-red-300 hover:bg-red-500 hover:text-white transition-all"
        >
          <FaSignOutAlt className="text-lg min-w-6" />
          {isOpen && <span className="ml-3">Logout</span>}
        </button>
      </div>
    </aside>
  );
}

const linkClass = ({ isActive }) =>
  `flex items-center px-3 py-3 rounded-xl transition-all duration-200 ${
    isActive
      ? "bg-sky-500 text-white shadow-lg"
      : "text-slate-300 hover:bg-slate-800 hover:text-white"
  }`;