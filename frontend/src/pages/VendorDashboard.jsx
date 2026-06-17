import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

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

  const newRequests = sortedBookings.filter((b) => b.status === "pending");

  const total = bookings.length;
  const pending = newRequests.length;
  const confirmed = bookings.filter((b) => b.status === "Confirmed").length;

  if (loading) {
    return <div className="p-10 text-center">Loading Dashboard...</div>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Vendor Dashboard</h1>

        <button
          onClick={() => navigate("/vendor/add-service")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
        >
          + Add Service
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Total Services</p>
          <h2 className="text-2xl font-bold text-blue-600">{services.length}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Total Bookings</p>
          <h2 className="text-2xl font-bold text-purple-600">{total}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Pending</p>
          <h2 className="text-2xl font-bold text-yellow-500">{pending}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Confirmed</p>
          <h2 className="text-2xl font-bold text-green-600">{confirmed}</h2>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-red-600">
            🔔 New Booking Requests
          </h2>

          <button
            onClick={() => navigate("/vendor/bookings")}
            className="text-sky-600 font-semibold"
          >
            View All
          </button>
        </div>

        {newRequests.length === 0 ? (
          <p className="text-gray-500">No new requests</p>
        ) : (
          <div className="space-y-3">
            {newRequests.slice(0, 5).map((b) => (
              <div
                key={b._id}
                className="border rounded-lg p-4 flex justify-between items-center bg-yellow-50"
              >
                <div>
                  <p className="font-semibold">{b.serviceId?.title}</p>

                  <p className="text-sm text-gray-600">
                    Customer: {b.customerId?.name || "User"}
                  </p>

                  <p className="text-sm text-gray-500">
                    Event Date: {new Date(b.eventDate).toLocaleDateString()}
                  </p>
                </div>

                <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                  New Request
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Recent Bookings</h2>

          <button
            onClick={() => navigate("/vendor/bookings")}
            className="text-sky-600 font-semibold"
          >
            View All
          </button>
        </div>

        {sortedBookings.length === 0 ? (
          <p className="text-gray-500">No bookings found</p>
        ) : (
          <div className="space-y-3">
            {sortedBookings.slice(0, 5).map((b) => (
              <div
                key={b._id}
                className="flex justify-between items-center border p-3 rounded-lg"
              >
                <div>
                  <p className="font-semibold">{b.serviceId?.title}</p>

                  <p className="text-sm text-gray-500">
                    Customer: {b.customerId?.name || "User"}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    b.status === "Confirmed"
                      ? "bg-green-100 text-green-700"
                      : b.status === "Rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {b.status || "pending"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}