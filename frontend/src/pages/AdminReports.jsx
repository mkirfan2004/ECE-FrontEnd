import { useEffect, useState } from "react";
import api from "../services/api";
import {
  FaChartBar,
  FaUsers,
  FaUserTie,
  FaTools,
  FaClipboardList,
  FaMoneyBillWave,
  FaStar,
} from "react-icons/fa";

export default function AdminReports() {
  const [report, setReport] = useState({
    totalCustomers: 0,
    totalVendors: 0,
    totalServices: 0,
    totalBookings: 0,
    totalRevenue: 0,
    totalReviews: 0,
  });

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/admin/reports", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReport(res.data);
    } catch (err) {
      console.log("Admin reports error:", err);
    }
  };

  const cards = [
    { title: "Customers", value: report.totalCustomers, icon: <FaUsers /> },
    { title: "Vendors", value: report.totalVendors, icon: <FaUserTie /> },
    { title: "Services", value: report.totalServices, icon: <FaTools /> },
    { title: "Bookings", value: report.totalBookings, icon: <FaClipboardList /> },
{
  title: "Revenue",
  value: `₹${Number(report.totalRevenue || 0).toLocaleString("en-IN")}`,
  icon: <FaMoneyBillWave />,
},
     { title: "Reviews", value: report.totalReviews, icon: <FaStar /> },
  ];

  return (
    <div className="p-8">
      <div className="bg-white rounded-2xl shadow p-6 mb-6 flex items-center gap-4">
        <div className="bg-sky-100 text-sky-500 p-4 rounded-xl text-2xl">
          <FaChartBar />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-800">Reports</h1>
          <p className="text-slate-500">
            Overall system summary and platform statistics.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow p-6 flex items-center justify-between"
          >
            <div>
              <p className="text-slate-500 text-sm">{card.title}</p>
              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                {card.value}
              </h2>
            </div>

            <div className="text-3xl text-sky-500 bg-sky-100 p-4 rounded-xl">
              {card.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}