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
      console.log("Bookings Response:", res.data);

      setBookings(res.data || []);
    } catch (err) {
      console.log("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // UPDATE STATUS (ACCEPT / REJECT)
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

  if (loading) return <h2 className="p-6">Loading bookings...</h2>;

  return (
    <div className="max-w-5xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">
        Vendor Bookings
      </h1>

      {bookings.length === 0 ? (
        <p>No bookings found</p>
      ) : (
        <div className="space-y-4">

          {bookings.map((b) => (
            <div key={b._id} className="border p-4 rounded">

              <h2 className="font-semibold">
                {b.serviceId?.title}
              </h2>

              <p>Date: {b.eventDate}</p>

              <p>
                Customer: {b.customerId?.name || "User"}
              </p>

              <p>
                Status:{" "}
                <span className="font-bold">
                  {b.status || "Pending"}
                </span>
              </p>

              <div className="flex gap-2 mt-3">

                <button
                  onClick={() => updateStatus(b._id, "Confirmed")}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Accept
                </button>

                <button
                  onClick={() => updateStatus(b._id, "Rejected")}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Reject
                </button>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}