import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBriefcase,
  FaClipboardList,
  FaClock,
  FaCheckCircle,
  FaPlusCircle,
  FaBell,
  FaCalendarAlt,
    
} from "react-icons/fa";
import api from "../services/api";

export default function VendorDashboard() {
  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");
      const user = JSON.parse(localStorage.getItem("user") || "{}");

      const serviceRes = await api.get(`/services/my-services/${user._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const bookingRes = await api.get("/bookings/vendor", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setServices(serviceRes.data || []);
      setBookings(bookingRes.data || []);
    } catch (err) {
      console.log("Dashboard Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const sortedBookings = [...bookings].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const newRequests = sortedBookings.filter(
    (b) => (b.status || "").toLowerCase() === "pending"
  );

  const total = bookings.length;
  const pending = newRequests.length;
  const confirmed = bookings.filter(
    (b) => (b.status || "").toLowerCase() === "confirmed"
  ).length;

  const getStatusClass = (status) => {
    const value = (status || "").toLowerCase();

    if (value === "confirmed") return "bg-green-100 text-green-700";
    if (value === "rejected") return "bg-red-100 text-red-700";
    if (value === "completed") return "bg-blue-100 text-blue-700";

    return "bg-yellow-100 text-yellow-700";
  };

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm text-gray-500">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-sky-600 rounded-2xl p-8 text-white shadow-lg mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h1 className="text-3xl font-bold">Vendor Dashboard</h1>
            <p className="text-sky-100 mt-2">
              Manage your services, bookings and customer requests.
            </p>
          </div>

          <button
            onClick={() => navigate("/vendor/add-service")}
            className="flex items-center justify-center gap-2 bg-white text-slate-900 px-5 py-3 rounded-xl font-semibold hover:bg-sky-50 transition"
          >
            <FaPlusCircle />
            Add Service
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <DashboardCard
          title="Total Services"
          value={services.length}
          icon={<FaBriefcase />}
          iconClass="bg-sky-100 text-sky-600"
        />

        <DashboardCard
          title="Total Bookings"
          value={total}
          icon={<FaClipboardList />}
          iconClass="bg-purple-100 text-purple-600"
        />

        <DashboardCard
          title="Pending Requests"
          value={pending}
          icon={<FaClock />}
          iconClass="bg-yellow-100 text-yellow-600"
        />

        <DashboardCard
          title="Confirmed"
          value={confirmed}
          icon={<FaCheckCircle />}
          iconClass="bg-green-100 text-green-600"
        />
      </div>

      {/* New Requests */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
              <FaBell />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-800">
                New Booking Requests
              </h2>
              <p className="text-sm text-gray-500">
                Latest pending requests from customers
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/vendor/bookings")}
            className="text-sky-600 font-semibold hover:underline"
          >
            View All
          </button>
        </div>

        {newRequests.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No new booking requests.
          </div>
        ) : (
          <div className="space-y-3">
            {newRequests.slice(0, 5).map((b) => (
              <div
                key={b._id}
                className="flex items-center justify-between gap-4 border border-yellow-100 bg-yellow-50 p-4 rounded-xl hover:shadow-sm transition"
              >
                <div>
                  <p className="font-semibold text-slate-800">
                    {b.serviceId?.title || "Service"}
                  </p>

                  <p className="text-sm text-gray-600 mt-1">
                    Customer: {b.customerId?.name || "User"}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    Event Date: {new Date(b.eventDate).toLocaleDateString()}
                  </p>
                </div>

                <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold">
                  New Request
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Bookings */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
              <FaCalendarAlt />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Recent Bookings
              </h2>
              <p className="text-sm text-gray-500">
                Latest customer booking activity
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/vendor/bookings")}
            className="text-sky-600 font-semibold hover:underline"
          >
            View All
          </button>
        </div>

        {sortedBookings.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No bookings found.
          </div>
        ) : (
          <div className="space-y-3">
            {sortedBookings.slice(0, 5).map((b) => (
              <div
                key={b._id}
                className="flex items-center justify-between gap-4 border border-gray-100 p-4 rounded-xl hover:bg-gray-50 transition"
              >
                <div>
                  <p className="font-semibold text-slate-800">
                    {b.serviceId?.title || "Service"}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    Customer: {b.customerId?.name || "User"}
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
  );
}

function DashboardCard({ title, value, icon, iconClass }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <h3 className="text-4xl font-bold text-slate-800 mt-3">{value}</h3>
        </div>

        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${iconClass}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}