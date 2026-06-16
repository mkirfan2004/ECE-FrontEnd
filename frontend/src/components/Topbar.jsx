import { useEffect, useRef, useState } from "react";
import api from "../services/api";

export default function Topbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    fetchNotifications();
  }, []);

  // OUTSIDE CLICK CLOSE DROPDOWN
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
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

  // MARK SINGLE AS READ
  const markAsRead = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(`/notifications/${id}`, {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setNotifications((prev) =>
        prev.map((n) =>
          n._id === id ? { ...n, isRead: true } : n
        )
      );

      setOpen(false);
    } catch (err) {
      console.log(err);
    }
  };

  // MARK ALL AS READ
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

      setNotifications((prev) =>
        prev.map((n) => ({ ...n, isRead: true }))
      );
    } catch (err) {
      console.log(err);
    }
  };

  const unreadCount = notifications.filter(
    (n) => !n.isRead
  ).length;

  return (
    <div className="h-16 bg-white shadow px-6 flex items-center justify-between">

      {/* TITLE */}
      <h2 className="text-xl font-semibold">
        Customer Dashboard
      </h2>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-6">

        {/* 🔔 NOTIFICATION */}
        <div className="relative cursor-pointer" ref={dropdownRef}>

          <span
            className="text-2xl"
            onClick={() => setOpen(!open)}
          >
            🔔
          </span>

          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
              {unreadCount}
            </span>
          )}

          {/* DROPDOWN */}
          {open && (
            <div className="absolute right-0 mt-2 w-72 bg-white shadow-lg rounded-lg p-3 z-50">

              <h4 className="font-bold mb-2 flex justify-between items-center">
                Notifications

                <button
                  onClick={markAllAsRead}
                  className="text-xs text-blue-600 hover:underline"
                >
                  Mark all read
                </button>
              </h4>

              {notifications.length === 0 ? (
                <p className="text-sm text-gray-500">
                  No notifications
                </p>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto">

                  {notifications.map((n) => (
                    <div
                      key={n._id}
                      onClick={() => markAsRead(n._id)}
                      className={`p-2 rounded text-sm border cursor-pointer ${
                        n.isRead
                          ? "bg-gray-100 text-gray-500"
                          : "bg-blue-50 font-semibold"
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

        {/* USER INFO */}
        <div>
          <p className="font-medium">{user?.name}</p>
          <p className="text-sm text-gray-500">
            {user?.role}
          </p>
        </div>

      </div>
    </div>
  );
}