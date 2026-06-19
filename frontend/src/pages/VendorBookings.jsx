import { useEffect, useState } from "react";
import api from "../services/api";

export default function VendorBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/bookings/vendor", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBookings(res.data || []);
    } catch (err) {
      console.log("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/bookings/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(`Booking ${status} ✅`);
      fetchBookings();
    } catch (err) {
      console.log(err);
      alert("Update failed ❌");
    }
  };

  const getStatusClass = (status) => {
    if (status === "Confirmed") return "bg-green-100 text-green-700";
    if (status === "Rejected") return "bg-red-100 text-red-700";
    return "bg-yellow-100 text-yellow-700";
  };

  if (loading) return <h2 className="p-6">Loading bookings...</h2>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Vendor Bookings</h1>

      {bookings.length === 0 ? (
        <p>No bookings found</p>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b._id} className="border p-4 rounded bg-white shadow-sm">
              <h2 className="font-semibold text-lg">{b.serviceId?.title}</h2>

              <p>Date: {new Date(b.eventDate).toLocaleDateString()}</p>

              <p>Customer: {b.customerId?.name || "User"}</p>

              <p className="mt-2">
                Status:{" "}
                <span
                  className={`px-3 py-1 rounded-full text-sm font-bold ${getStatusClass(
                    b.status
                  )}`}
                >
                  {b.status || "pending"}
                </span>
              </p>

              {!b.status || b.status.toLowerCase() === "pending" ? (
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => updateStatus(b._id, "Confirmed")}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Accept
                  </button>

                  <button
                    onClick={() => updateStatus(b._id, "Rejected")}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                  >
                    Reject
                  </button>
                </div>
              ) : (
                <p className="mt-4 text-sm font-semibold text-gray-600">
                  Action completed ✅
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}