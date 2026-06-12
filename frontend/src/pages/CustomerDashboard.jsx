import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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

      // Profile
      const profileRes = await getProfile();
      setUser(profileRes.data);

      // Bookings
      const bookingRes = await getMyBookings();
      const bookings = bookingRes.data || [];

      setMyBookings(bookings);

      // Normalize status (VERY IMPORTANT FIX)
      const pending = bookings.filter(
        (b) =>
          (b.status || "").toLowerCase() === "pending"
      ).length;

      const completed = bookings.filter(
        (b) =>
          (b.status || "").toLowerCase() === "completed"
      ).length;

      setPendingCount(pending);
      setCompletedCount(completed);

    } catch (error) {
      console.log("Customer Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6 text-gray-500">
          Loading dashboard...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      {/* WELCOME */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold">
          Welcome {user?.name || "User"} 👋
        </h2>

        <p className="text-gray-600 mt-2">
          Role: {user?.role || "customer"}
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold">
            📋 My Bookings
          </h3>
          <p className="text-4xl font-bold text-sky-500 mt-4">
            {myBookings.length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold">
            ⏳ Pending Events
          </h3>
          <p className="text-4xl font-bold text-yellow-500 mt-4">
            {pendingCount}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold">
            ✅ Completed Events
          </h3>
          <p className="text-4xl font-bold text-green-500 mt-4">
            {completedCount}
          </p>
        </div>

      </div>

      {/* QUICK ACTIONS */}
      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h3 className="text-xl font-semibold mb-4">
          Quick Actions
        </h3>

        <div className="flex gap-4 flex-wrap">

          <button
            onClick={() => navigate("/services")}
            className="bg-sky-500 text-white px-5 py-3 rounded-lg"
          >
            Browse Services
          </button>

          <button
            onClick={() => navigate("/my-bookings")}
            className="bg-green-500 text-white px-5 py-3 rounded-lg"
          >
            My Bookings
          </button>

        </div>
      </div>

      {/* RECENT BOOKINGS */}
      <div className="bg-white p-6 rounded-xl shadow">

        <h3 className="text-xl font-semibold mb-4">
          Recent Activity
        </h3>

        {myBookings.length === 0 ? (
          <p className="text-gray-500">
            No recent bookings available.
          </p>
        ) : (
          <div className="space-y-3">

            {myBookings.slice(0, 5).map((b) => (
              <div key={b._id} className="border p-3 rounded">

                <p className="font-semibold">
                  {b.serviceId?.title || "Service"}
                </p>

                <p className="text-sm text-gray-500">
                  {b.eventDate}
                </p>

                <p className="text-xs mt-1 text-gray-600">
                  Status:{" "}
                  <span className="font-semibold">
                    {b.status || "Pending"}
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