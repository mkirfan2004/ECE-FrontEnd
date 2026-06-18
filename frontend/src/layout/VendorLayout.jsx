import { NavLink, Outlet, useNavigate } from "react-router-dom";


export default function VendorLayout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Static Vendor Sidebar */}
      <aside className="fixed top-0 left-0 h-screen w-64 bg-slate-900 text-white shadow-lg z-50">
        <div className="px-6 py-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold text-sky-400">Event ECE</h1>
          <p className="text-sm text-slate-300">Vendor Panel</p>
        </div>

        <nav className="px-4 py-6 space-y-2">
          <NavLink to="/vendor/dashboard" className={linkClass}>
            🏠 Dashboard
          </NavLink>

          <NavLink to="/vendor/add-service" className={linkClass}>
            ➕ Add Service
          </NavLink>

          <NavLink to="/vendor/my-services" className={linkClass}>
            🛠 My Services
          </NavLink>

          <NavLink to="/vendor/bookings" className={linkClass}>
            📅 Bookings
          </NavLink>

          <NavLink to="/vendor/reviews" className={linkClass}>
            ⭐ Reviews
          </NavLink>

          <NavLink to="/vendor/profile" className={linkClass}>
            👤 Profile
          </NavLink>

          <NavLink to="/vendor/settings" className={linkClass}>
            ⚙️ Settings
          </NavLink>
        </nav>

        <div className="absolute bottom-6 left-0 w-full px-4">
          <button
            onClick={logout}
            className="w-full text-left px-4 py-3 rounded-lg text-red-300 hover:bg-red-500 hover:text-white"
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Page content */}
      <main className="ml-64 min-h-screen p-6">
        <Outlet />
      </main>
    </div>
  );
}

const linkClass = ({ isActive }) =>
  `block px-4 py-3 rounded-lg transition ${
    isActive
      ? "bg-sky-500 text-white"
      : "text-slate-200 hover:bg-slate-800 hover:text-white"
  }`;