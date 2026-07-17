import { useEffect, useRef, useState } from "react";
import {
  FaBell,
  FaUserCircle,
  FaChevronDown,
  FaTrash,
  FaEye,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Topbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [notifications, setNotifications] = useState([]);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    fetchNotifications();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setNotificationOpen(false);
      }

      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getDashboardTitle = () => {
    if (user?.role === "admin") return "Super Admin Dashboard";
    if (user?.role === "vendor") return "Vendor Dashboard";
    return "Customer Dashboard";
  };

  const getNotificationPage = () => {
    if (user?.role === "admin") return "/admin/notifications";
    if (user?.role === "vendor") return "/vendor/notifications";
    return "/customer/notifications";
  };

  const fetchNotifications = async () => {
    try {
      const res = await api.get("/notifications");
      setNotifications(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.put("/notifications/mark-all-read");
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      console.log(err);
    }
  };

  const clearAllNotifications = async () => {
    try {
      await api.put("/notifications/clear-all");
      setNotifications([]);
      setNotificationOpen(false);
    } catch (err) {
      console.log(err);
    }
  };

  const viewAllNotifications = () => {
    setNotificationOpen(false);
    navigate(getNotificationPage());
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <header className="h-16 bg-white/90 backdrop-blur shadow-sm border-b border-gray-200 px-6 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold text-slate-800">
          {getDashboardTitle()}
        </h2>
        <p className="text-sm text-gray-500">
          Welcome back, {user?.name || "User"}
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setNotificationOpen(!notificationOpen)}
            className="relative w-10 h-10 rounded-full bg-gray-100 hover:bg-sky-50 text-slate-700 hover:text-sky-600 flex items-center justify-center transition"
          >
            <FaBell />

            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs min-w-5 h-5 px-1 rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {notificationOpen && (
            <div className="absolute right-0 mt-3 w-80 bg-white shadow-xl border border-gray-100 rounded-xl p-4 z-50">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-bold text-slate-800">Notifications</h4>

                {notifications.length > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-xs text-sky-600 hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              {notifications.length === 0 ? (
                <p className="text-sm text-gray-500 py-4 text-center">
                  No notifications
                </p>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n._id}
                      className={`p-3 rounded-lg text-sm border transition ${
                        n.isRead
                          ? "bg-gray-50 text-gray-500 border-gray-100"
                          : "bg-sky-50 text-slate-800 border-sky-100 font-semibold"
                      }`}
                    >
                      {n.message}
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t border-gray-100 mt-3 pt-3 space-y-2">
                {notifications.length > 0 && (
                  <button
                    onClick={clearAllNotifications}
                    className="w-full flex items-center justify-center gap-2 text-sm py-2 rounded-lg text-red-600 hover:bg-red-50"
                  >
                    <FaTrash /> Clear notifications
                  </button>
                )}

                <button
                  onClick={viewAllNotifications}
                  className="w-full flex items-center justify-center gap-2 text-sm py-2 rounded-lg text-sky-600 hover:bg-sky-50"
                >
                  <FaEye /> View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-3 bg-gray-100 hover:bg-gray-200 rounded-full pl-2 pr-3 py-1.5 transition"
          >
            <FaUserCircle className="text-3xl text-sky-500" />

            <div className="text-left hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {user?.name || "User"}
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {user?.role || "customer"}
              </p>
            </div>

            <FaChevronDown className="text-xs text-gray-500" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl border border-gray-100 p-3 z-50">
              <div className="px-3 py-2 border-b border-gray-100">
                <p className="font-semibold text-slate-800">
                  {user?.name || "User"}
                </p>
                <p className="text-sm text-gray-500 truncate">
                  {user?.email}
                </p>
              </div>

              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  localStorage.removeItem("user");
                  window.location.href = "/";
                }}
                className="w-full text-left px-3 py-2 mt-2 rounded-lg text-red-600 hover:bg-red-50"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}