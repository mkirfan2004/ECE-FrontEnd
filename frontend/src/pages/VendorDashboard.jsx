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

  if (loading) {
    return (
      <div className="p-10 text-center text-gray-600">
        Loading Vendor Dashboard...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">

        <h1 className="text-3xl font-bold text-gray-800">
          Vendor Dashboard
        </h1>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/add-service")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
          >
            + Add Service
          </button>

          <button
            onClick={() => navigate("/vendor-bookings")}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow"
          >
            Bookings
          </button>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">

        <div className="bg-white shadow-md rounded-xl p-6 border">
          <p className="text-gray-500">Total Services</p>
          <h2 className="text-3xl font-bold text-blue-600">
            {services.length}
          </h2>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6 border">
          <p className="text-gray-500">Total Bookings</p>
          <h2 className="text-3xl font-bold text-green-600">
            {bookings.length}
          </h2>
        </div>

      </div>

      {/* SERVICES */}
      <h2 className="text-xl font-bold mb-4 text-gray-800">
        My Services
      </h2>

      {services.length === 0 ? (
        <div className="text-center text-gray-500 p-6 border rounded-lg">
          No services yet. Create your first service.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5 mb-10">

          {services.map((s) => (
            <div
              key={s._id}
              className="bg-white border rounded-xl shadow hover:shadow-lg transition p-5"
            >
              <h3 className="text-lg font-semibold text-gray-800">
                {s.title}
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                {s.description?.slice(0, 90)}...
              </p>

              <div className="flex justify-between items-center mt-4">
                <p className="font-bold text-blue-600">
                  ₹{s.price}
                </p>

                <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                  {s.category}
                </span>
              </div>
            </div>
          ))}

        </div>
      )}

      {/* BOOKINGS PREVIEW */}
      <h2 className="text-xl font-bold mb-4 text-gray-800">
        Recent Bookings
      </h2>

      {bookings.length === 0 ? (
        <div className="text-center text-gray-500 p-6 border rounded-lg">
          No bookings yet.
        </div>
      ) : (
        <div className="space-y-4">

          {bookings.slice(0, 5).map((b) => (
            <div
              key={b._id}
              className="bg-white border rounded-xl shadow p-5"
            >
              <div className="flex justify-between items-center">

                <div>
                  <h3 className="font-semibold text-gray-800">
                    {b.serviceId?.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    Date: {b.eventDate}
                  </p>
                </div>

                <span
                  className={`text-sm px-3 py-1 rounded-full font-semibold ${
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
            </div>
          ))}

        </div>
      )}

    </div>
  );
}