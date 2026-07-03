import { useEffect, useRef, useState } from "react";
import { FaBell, FaUserShield } from "react-icons/fa";
import api from "../services/api";

export default function AdminTopbar({ isSidebarOpen }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const dropdownRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const fetchNotifications = async () => {
    try {
      const res = await api.get("/notifications", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setNotifications(res.data || []);
    } catch (error) {
      console.log("Admin Notification Error:", error);
    }
  };

  const clearAllNotifications = async () => {
    try {
      await api.put(
        "/notifications/clear-all",
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setNotifications([]);
      setOpen(false);
    } catch (error) {
      console.log("Clear Notification Error:", error);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  useEffect(() => {
    const closeDropdown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", closeDropdown);
    return () => document.removeEventListener("mousedown", closeDropdown);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 ${
        isSidebarOpen ? "left-64" : "left-20"
      } h-16 bg-white shadow-md border-b border-slate-200 flex items-center justify-between px-6 z-40 transition-all duration-300`}
    >
      <div className="overflow-hidden">
        <h1 className="text-xl font-bold text-slate-800 leading-tight truncate">
          Super Admin Panel
        </h1>
        <p className="text-sm text-slate-500 truncate">
          Manage bookings, users, vendors and payments
        </p>
      </div>

      <div className="flex items-center gap-6 flex-shrink-0">
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="relative text-slate-600 hover:text-sky-500 transition"
          >
            <FaBell className="text-xl" />

            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                {unreadCount}
              </span>
            )}
          </button>

          {open && (
            <div className="absolute right-0 mt-4 w-80 bg-white rounded-xl shadow-xl border border-slate-200 z-50 overflow-hidden">
              <div className="px-4 py-3 border-b flex items-center justify-between">
                <h3 className="font-semibold text-slate-800">Notifications</h3>

                {notifications.length > 0 && (
                  <button
                    onClick={clearAllNotifications}
                    className="text-xs text-red-500 hover:text-red-700 font-semibold"
                  >
                    Clear All
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="p-4 text-sm text-slate-500">
                    No notifications found
                  </p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n._id}
                      className={`px-4 py-3 border-b hover:bg-slate-50 ${
                        !n.isRead ? "bg-sky-50" : "bg-white"
                      }`}
                    >
                      <p className="text-sm text-slate-700">{n.message}</p>
                      <p className="text-xs text-slate-400 mt-1">
                        {new Date(n.createdAt).toLocaleString()}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center text-white">
            <FaUserShield className="text-lg" />
          </div>

          <div>
            <h3 className="font-semibold text-slate-800 leading-tight">
              {user?.name || "Super Admin"}
            </h3>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}