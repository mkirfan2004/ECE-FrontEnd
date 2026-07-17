import { useEffect, useState } from "react";
import { FaBell, FaTrash } from "react-icons/fa";
import api from "../services/api";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchAllNotifications();
  }, []);

  const fetchAllNotifications = async () => {
    try {
      const res = await api.get("/notifications/all");
      setNotifications(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteNotification = async (id) => {
    try {
      await api.delete(`/notifications/${id}`);
      setNotifications((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-6 pt-24">
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex items-center gap-3 mb-6">
          <FaBell className="text-sky-500 text-2xl" />
          <h1 className="text-2xl font-bold text-slate-800">
            All Notifications
          </h1>
        </div>

        {notifications.length === 0 ? (
          <p className="text-gray-500 text-center py-10">
            No notifications found
          </p>
        ) : (
          <div className="space-y-3">
            {notifications.map((n) => (
              <div
                key={n._id}
                className={`flex justify-between items-start gap-4 p-4 rounded-xl border ${
                  n.isRead
                    ? "bg-gray-50 border-gray-200"
                    : "bg-sky-50 border-sky-200"
                }`}
              >
                <div>
                  <p className="text-slate-800 font-medium">{n.message}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(n.createdAt).toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={() => deleteNotification(n._id)}
                  className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}