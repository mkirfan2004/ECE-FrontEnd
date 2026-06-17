// src/components/VendorSidebar.jsx

import { NavLink } from "react-router-dom";

export default function VendorSidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen flex flex-col">

      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold">
          Event ECE
        </h1>
        <p className="text-sm text-slate-400">
          Vendor Panel
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">

        <NavLink
          to="/vendor/dashboard"
          className="block px-4 py-3 rounded-lg hover:bg-slate-800"
        >
          🏠 Dashboard
        </NavLink>

        <NavLink
          to="/vendor/my-services"
          className="block px-4 py-3 rounded-lg hover:bg-slate-800"
        >
          🛠️ Services
        </NavLink>

        <NavLink
          to="/vendor/bookings"
          className="block px-4 py-3 rounded-lg hover:bg-slate-800"
        >
          📅 Bookings
        </NavLink>

        <NavLink
          to="/vendor/reviews"
          className="block px-4 py-3 rounded-lg hover:bg-slate-800"
        >
          ⭐ Reviews
        </NavLink>

        <NavLink
          to="/vendor/profile"
          className="block px-4 py-3 rounded-lg hover:bg-slate-800"
        >
          👤 Profile
        </NavLink>

        <NavLink
          to="/vendor/settings"
          className="block px-4 py-3 rounded-lg hover:bg-slate-800"
        >
          ⚙️ Settings
        </NavLink>

      </nav>

      <div className="p-4 border-t border-slate-700">
        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
          className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg"
        >
          🚪 Logout
          
        </button>
        
      </div>
      

    </aside>
  );
}