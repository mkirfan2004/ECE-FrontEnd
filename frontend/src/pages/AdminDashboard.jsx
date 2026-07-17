import { useEffect, useState } from "react";
import {
  FaUsers,
  FaUserTie,
  FaClipboardList,
  FaMoneyBillWave,
  FaCheckCircle,
  FaStar,
} from "react-icons/fa";
import api from "../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/admin/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const cards = [
    {
      title: "Customers",
      value: stats.totalCustomers || 0,
      icon: <FaUsers size={28} />,
      color: "bg-blue-500",
    },
    {
      title: "Vendors",
      value: stats.totalVendors || 0,
      icon: <FaUserTie size={28} />,
      color: "bg-green-500",
    },
    {
      title: "Bookings",
      value: stats.totalBookings || 0,
      icon: <FaClipboardList size={28} />,
      color: "bg-orange-500",
    },
    {
      title: "Revenue",
      value: `₹${stats.totalRevenue || 0}`,
      icon: <FaMoneyBillWave size={28} />,
      color: "bg-purple-500",
    },
    {
      title: "Confirmed",
      value: stats.confirmedBookings || 0,
      icon: <FaCheckCircle size={28} />,
      color: "bg-emerald-500",
    },
    {
      title: "Reviews",
      value: stats.totalReviews || 0,
      icon: <FaStar size={28} />,
      color: "bg-pink-500",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-gradient-to-r from-slate-900 to-sky-600 rounded-2xl p-8 text-white mb-8 shadow-lg">
        <h1 className="text-3xl font-bold">
          Super Admin Dashboard
        </h1>

        <p className="text-sky-100 mt-2">
          Welcome to the Event ECE Administration Panel.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">{card.title}</p>

                <h2 className="text-3xl font-bold mt-2">
                  {card.value}
                </h2>
              </div>

              <div
                className={`${card.color} w-14 h-14 rounded-xl flex items-center justify-center text-white`}
              >
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-5">
          Recent Bookings
        </h2>

        {stats.recentBookings?.length > 0 ? (
          <div className="space-y-4">
            {stats.recentBookings.map((booking) => (
              <div
                key={booking._id}
                className="border rounded-xl p-4"
              >
                <h3 className="font-bold">
                  {booking.serviceId?.title}
                </h3>

                <p>
                  Customer: {booking.customerId?.name}
                </p>

                <p>
                  Vendor: {booking.serviceId?.vendorId?.name}
                </p>

                <p>
                  Status:
                  <span className="font-semibold text-sky-600 ml-2">
                    {booking.status}
                  </span>
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p>No recent bookings.</p>
        )}
      </div>
    </div>
  );
}