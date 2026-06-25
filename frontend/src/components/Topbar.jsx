import { useEffect, useRef, useState } from "react";
import { FaBell, FaUserCircle, FaChevronDown } from "react-icons/fa";
import api from "../services/api";

export default function Topbar() {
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

      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/notifications", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setNotifications(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const markAsRead = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/notifications/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );

      setNotificationOpen(false);
    } catch (err) {
      console.log(err);
    }
  };

  const markAllAsRead = async () => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        "/notifications/mark-all-read",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      console.log(err);
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <header className="h-16 bg-white/90 backdrop-blur shadow-sm border-b border-gray-200 px-6 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold text-slate-800">
          {user?.role === "vendor" ? "Vendor Dashboard" : "Customer Dashboard"}
        </h2>
        <p className="text-sm text-gray-500">
    Welcome back, {user?.name || "User"}
        </p>
      </div>

      <div className="flex items-center gap-5">
        {/* Notification */}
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
                      onClick={() => markAsRead(n._id)}
                      className={`p-3 rounded-lg text-sm border cursor-pointer transition ${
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
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-3 bg-gray-100 hover:bg-gray-200 rounded-full pl-2 pr-3 py-1.5 transition"
          >
            <FaUserCircle className="text-3xl text-sky-500" />

            <div className="text-left hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {user?.name || "Customer"}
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
                  {user?.name || "Customer"}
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