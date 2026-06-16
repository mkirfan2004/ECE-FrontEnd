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

      const serviceRes = await api.get("/services/my-services", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const bookingRes = await api.get("/bookings/vendor", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setServices(serviceRes.data || []);
      setBookings(bookingRes.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const total = bookings.length;
  const pending = bookings.filter(b => b.status === "pending").length;
  const confirmed = bookings.filter(b => b.status === "Confirmed").length;
  const rejected = bookings.filter(b => b.status === "Rejected").length;

  if (loading) {
    return <div className="p-10 text-center">Loading Dashboard...</div>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Vendor Dashboard
        </h1>

        <button
          onClick={() => navigate("/vendor/add-service")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
        >
          + Add Service
        </button>
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Total Services</p>
          <h2 className="text-2xl font-bold text-blue-600">
            {services.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Total Bookings</p>
          <h2 className="text-2xl font-bold text-purple-600">
            {total}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Pending</p>
          <h2 className="text-2xl font-bold text-yellow-500">
            {pending}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Confirmed</p>
          <h2 className="text-2xl font-bold text-green-600">
            {confirmed}
          </h2>
        </div>

      </div>

      {/* RECENT BOOKINGS */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">
          Recent Bookings
        </h2>

        {bookings.length === 0 ? (
          <p className="text-gray-500">No bookings found</p>
        ) : (
          <div className="space-y-3">
            {bookings.slice(0, 5).map((b) => (
              <div
                key={b._id}
                className="flex justify-between items-center border p-3 rounded-lg"
              >
                <div>
                  <p className="font-semibold">
                    {b.serviceId?.title}
                  </p>
                  <p className="text-sm text-gray-500">
                    {b.customerId?.name}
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