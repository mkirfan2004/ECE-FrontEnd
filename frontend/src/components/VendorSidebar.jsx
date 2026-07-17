import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaClipboardList,
  FaClock,
  FaCheckCircle,
  FaSearch,
  FaCalendarAlt,
} from "react-icons/fa";

import DashboardLayout from "../layout/DashboardLayout";
import { getProfile } from "../services/userService";
import { getMyBookings } from "../services/bookingService";

export default function CustomerDashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [myBookings, setMyBookings] = useState([]);
  const [pendingCount, setPendingCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const profileRes = await getProfile();
      setUser(profileRes.data);

      const bookingRes = await getMyBookings();
      const bookings = bookingRes.data || [];

      setMyBookings(bookings);

      setPendingCount(
        bookings.filter((b) => (b.status || "").toLowerCase() === "pending")
          .length
      );

      setCompletedCount(
        bookings.filter((b) => (b.status || "").toLowerCase() === "completed")
          .length
      );
    } catch (error) {
      console.log("Customer Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    const value = (status || "").toLowerCase();

    if (value === "confirmed") return "bg-green-100 text-green-700";
    if (value === "completed") return "bg-blue-100 text-blue-700";
    if (value === "rejected") return "bg-red-100 text-red-700";

    return "bg-yellow-100 text-yellow-700";
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="bg-white p-6 rounded-xl shadow-sm text-gray-500">
          Loading dashboard...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-slate-900 to-sky-600 rounded-2xl p-8 text-white shadow-lg mb-8">
          <h2 className="text-3xl font-bold">
            Welcome back, {user?.name || "Customer"} 👋
          </h2>

          <p className="text-sky-100 mt-2">
            Manage your event bookings and explore trusted event services.
          </p>

          <div className="mt-6 flex gap-4 flex-wrap">
            <button
              onClick={() => navigate("/services")}
              className="bg-white text-slate-900 px-5 py-3 rounded-xl font-semibold hover:bg-sky-50 transition"
            >
              Browse Services
            </button>

            <button
              onClick={() => navigate("/my-bookings")}
              className="bg-sky-500 text-white px-5 py-3 rounded-xl font-semibold hover:bg-sky-400 transition"
            >
              View My Bookings
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">
                  Total Bookings
                </p>
                <h3 className="text-4xl font-bold text-slate-800 mt-3">
                  {myBookings.length}
                </h3>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center">
                <FaClipboardList className="text-2xl" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">
                  Pending Events
                </p>
                <h3 className="text-4xl font-bold text-slate-800 mt-3">
                  {pendingCount}
                </h3>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-yellow-100 text-yellow-600 flex items-center justify-center">
                <FaClock className="text-2xl" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">
                  Completed Events
                </p>
                <h3 className="text-4xl font-bold text-slate-800 mt-3">
                  {completedCount}
                </h3>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center">
                <FaCheckCircle className="text-2xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions + Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-slate-800 mb-4">
              Quick Actions
            </h3>

            <div className="space-y-3">
              <button
                onClick={() => navigate("/services")}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-sky-50 text-sky-700 hover:bg-sky-100 transition font-semibold"
              >
                <FaSearch />
                Browse Services
              </button>

              <button
                onClick={() => navigate("/my-bookings")}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-green-50 text-green-700 hover:bg-green-100 transition font-semibold"
              >
                <FaCalendarAlt />
                My Bookings
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-slate-800">
                Recent Activity
              </h3>

              <button
                onClick={() => navigate("/my-bookings")}
                className="text-sm text-sky-600 font-semibold hover:underline"
              >
                View all
              </button>
            </div>

            {myBookings.length === 0 ? (
              <div className="text-center py-10 text-gray-500">
                No recent bookings available.
              </div>
            ) : (
              <div className="space-y-3">
                {myBookings.slice(0, 5).map((b) => (
                  <div
                    key={b._id}
                    className="flex items-center justify-between gap-4 border border-gray-100 p-4 rounded-xl hover:bg-gray-50 transition"
                  >
                    <div>
                      <p className="font-semibold text-slate-800">
                        {b.serviceId?.title || "Service"}
                      </p>

                      <p className="text-sm text-gray-500 mt-1">
                        {new Date(b.eventDate).toLocaleDateString()}
                      </p>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusClass(
                        b.status
                      )}`}
                    >
                      {b.status || "Pending"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}