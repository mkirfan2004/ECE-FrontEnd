import { useEffect, useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";
import { getMyBookings } from "../services/bookingService";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await getMyBookings();
        setBookings(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchBookings();
  }, []);

  return (
    <DashboardLayout>
      <div>

        <h1 className="text-3xl font-bold mb-6">
          My Bookings
        </h1>

        {bookings.length === 0 ? (
          <div className="bg-white p-6 rounded-xl shadow">
            No bookings found.
          </div>
        ) : (
          <div className="space-y-4">

            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white p-5 rounded-xl shadow"
              >
                <h2 className="text-xl font-bold">
                  {booking.serviceId?.title}
                </h2>

                <p className="mt-2">
                  Event Date:
                  {" "}
                  {new Date(
                    booking.eventDate
                  ).toLocaleDateString()}
                </p>

                <p className="mt-2">
                  Status:
                  {" "}
                  <span className="font-semibold text-yellow-600">
                    {booking.status}
                  </span>
                </p>
              </div>
            ))}

          </div>
        )}

      </div>
    </DashboardLayout>
  );
}