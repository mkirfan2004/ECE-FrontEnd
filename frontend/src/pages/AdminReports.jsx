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
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export default function AdminReports() {
  const [report, setReport] = useState({});
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("year");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    fetchReports("year");
  }, []);

  const fetchReports = async (
    selectedFilter = filter,
    customStart = startDate,
    customEnd = endDate
  ) => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      let url = `/admin/reports?filter=${selectedFilter}`;

      if (selectedFilter === "custom") {
        url += `&startDate=${customStart}&endDate=${customEnd}`;
      }

      const res = await api.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReport(res.data || {});
    } catch (err) {
      console.log("Admin reports error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterClick = (type) => {
    setFilter(type);
    fetchReports(type);
  };

  const handleCustomApply = () => {
    if (!startDate || !endDate) {
      alert("Please select both start date and end date");
      return;
    }

    setFilter("custom");
    fetchReports("custom", startDate, endDate);
  };

  const money = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const mainCards = [
    { title: "Customers", value: report.totalCustomers || 0, icon: <FaUsers /> },
    { title: "Vendors", value: report.totalVendors || 0, icon: <FaUserTie /> },
    { title: "Services", value: report.totalServices || 0, icon: <FaTools /> },
    {
      title: "Bookings",
      value: report.totalBookings || 0,
      icon: <FaClipboardList />,
    },
    { title: "Reviews", value: report.totalReviews || 0, icon: <FaStar /> },
  ];

  const revenueCards = [
    {
      title: "Today Revenue",
      value: money(report.todayRevenue),
      icon: <FaMoneyBillWave />,
    },
    {
      title: "Month Revenue",
      value: money(report.monthlyRevenue),
      icon: <FaChartBar />,
    },
    {
      title: "Year Revenue",
      value: money(report.yearlyRevenue),
      icon: <FaMoneyBillWave />,
    },
    {
      title: "Total Revenue",
      value: money(report.totalRevenue),
      icon: <FaMoneyBillWave />,
    },
  ];

  const bookingStatusData = [
    { name: "Pending", value: report.pendingBookings || 0 },
    { name: "Confirmed", value: report.confirmedBookings || 0 },
    { name: "Completed", value: report.completedBookings || 0 },
    { name: "Cancelled", value: report.cancelledBookings || 0 },
  ];

  const graphTitle =
    filter === "today"
      ? "Today Revenue"
      : filter === "week"
      ? "This Week Revenue"
      : filter === "month"
      ? "This Month Revenue"
      : filter === "custom"
      ? "Custom Date Revenue"
      : "This Year Revenue";

  const COLORS = ["#f59e0b", "#0ea5e9", "#22c55e", "#ef4444"];

  if (loading && !report.graphData) {
    return (
      <div className="p-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-bold text-slate-700">
            Loading reports...
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 min-h-screen">
      <div className="bg-white rounded-2xl shadow p-6 flex items-center gap-4">
        <div className="bg-sky-100 text-sky-500 p-4 rounded-xl text-2xl">
          <FaChartBar />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-800">Admin Reports</h1>
          <p className="text-slate-500">
            Revenue, bookings and platform performance overview.
          </p>
        </div>
      </div>

      <section>
        <h2 className="text-lg font-bold text-slate-800 mb-4">
          Platform Summary
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-5">
          {mainCards.map((card, index) => (
            <ReportCard key={index} card={card} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-800 mb-4">
          Revenue Summary
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {revenueCards.map((card, index) => (
            <ReportCard key={index} card={card} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-800 mb-4">
          Booking Status
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <StatusCard
            title="Pending"
            value={report.pendingBookings || 0}
            icon={<FaClock />}
            color="text-yellow-500 bg-yellow-100"
          />
          <StatusCard
            title="Confirmed"
            value={report.confirmedBookings || 0}
            icon={<FaCheckCircle />}
            color="text-sky-500 bg-sky-100"
          />
          <StatusCard
            title="Completed"
            value={report.completedBookings || 0}
            icon={<FaCheckCircle />}
            color="text-green-500 bg-green-100"
          />
          <StatusCard
            title="Cancelled"
            value={report.cancelledBookings || 0}
            icon={<FaTimesCircle />}
            color="text-red-500 bg-red-100"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex flex-col gap-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  {graphTitle}
                </h2>
                <p className="text-sm text-slate-500">Revenue graph</p>
              </div>

              <div className="bg-slate-100 p-1 rounded-xl flex gap-1">
                {["today", "week", "month", "year"].map((type) => (
                  <button
                    type="button"
                    key={type}
                    onClick={() => handleFilterClick(type)}
                    disabled={loading}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                      filter === type
                        ? "bg-sky-500 text-white"
                        : "text-slate-600 hover:bg-white"
                    }`}
                  >
                    {type === "today"
                      ? "Today"
                      : type === "week"
                      ? "Week"
                      : type === "month"
                      ? "Month"
                      : "Year"}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-end gap-3">
              <div>
                <label className="block text-sm text-slate-500 mb-1">
                  From
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-300"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-500 mb-1">
                  To
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-300"
                />
              </div>

              <button
                type="button"
                onClick={handleCustomApply}
                disabled={loading}
                className={`px-5 py-2 rounded-lg text-sm font-semibold ${
                  filter === "custom"
                    ? "bg-sky-500 text-white"
                    : "bg-slate-800 text-white hover:bg-slate-700"
                }`}
              >
                Apply
              </button>
            </div>
          </div>

          <div className="h-72">
            {loading ? (
              <div className="h-full flex items-center justify-center text-slate-500">
                Updating chart...
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
  <LineChart
    data={report.graphData || []}
    margin={{ top: 30, right: 30, left: 20, bottom: 10 }}
  >
    <CartesianGrid strokeDasharray="3 3" />

    <XAxis
      dataKey="label"
      tick={{ fontSize: 12 }}
    />

    <YAxis
      tickFormatter={(value) => `₹${value / 1000}k`}
    />

    <Tooltip
      formatter={(value) => [money(value), "Revenue"]}
      labelFormatter={(label) => `Date: ${label}`}
    />

    <Line
      type="monotone"
      dataKey="revenue"
      name="Revenue"
      stroke="#0ea5e9"
      strokeWidth={3}
      dot={{ r: 5 }}
      activeDot={{ r: 8 }}
      label={{
        position: "top",
        formatter: (value) => money(value),
        fontSize: 11,
      }}
    />
  </LineChart>
</ResponsiveContainer>
 
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-1">
            Booking Status Chart
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Booking status overview.
          </p>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={bookingStatusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={95}
                  label
                >
                  {bookingStatusData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}

function ReportCard({ card }) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 flex items-center justify-between">
      <div>
        <p className="text-slate-500 text-sm">{card.title}</p>
        <h2 className="text-2xl font-bold text-slate-800 mt-2">
          {card.value}
        </h2>
      </div>

      <div className="text-2xl text-sky-500 bg-sky-100 p-3 rounded-xl">
        {card.icon}
      </div>
    </div>
  );
}

function StatusCard({ title, value, icon, color }) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 flex items-center justify-between">
      <div>
        <p className="text-slate-500 text-sm">{title}</p>
        <h2 className="text-2xl font-bold text-slate-800 mt-2">{value}</h2>
      </div>

      <div className={`text-2xl p-3 rounded-xl ${color}`}>{icon}</div>
    </div>
  );
}