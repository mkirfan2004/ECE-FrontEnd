import { useEffect, useState } from "react";
import {
  FaCalendarAlt,
  FaSearch,
  FaUser,
  FaCheckCircle,
  FaTimesCircle,
  FaClipboardList,
  FaMoneyBillWave,
} from "react-icons/fa";
import api from "../services/api";

export default function VendorBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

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
        `/bookings/${id}/vendor-status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(
        status === "vendor_approved"
          ? "Booking approved and sent to Super Admin ✅"
          : "Booking rejected and sent to Super Admin ❌"
      );

      fetchBookings();
    } catch (err) {
      console.log(err);
      alert("Update failed ❌");
    }
  };

  const getStatusClass = (status) => {
    const value = (status || "").toLowerCase();

    if (value === "confirmed") return "bg-green-100 text-green-700";
    if (value === "vendor_approved") return "bg-blue-100 text-blue-700";
    if (value === "vendor_rejected") return "bg-red-100 text-red-700";
    if (value === "payment_pending") return "bg-orange-100 text-orange-700";
    if (value === "payment_done") return "bg-indigo-100 text-indigo-700";
    if (value === "admin_rejected") return "bg-red-100 text-red-700";
    if (value === "completed") return "bg-purple-100 text-purple-700";
    if (value === "cancelled") return "bg-gray-100 text-gray-700";

    return "bg-yellow-100 text-yellow-700";
  };

  const formatStatus = (status) => {
    const value = status || "pending";

    const labels = {
      pending: "Pending",
      vendor_approved: "Vendor Approved - Waiting Admin",
      vendor_rejected: "Vendor Rejected - Waiting Admin",
      payment_pending: "Payment Pending",
      payment_done: "Payment Submitted - Waiting Verification",
      confirmed: "Confirmed by Super Admin",
      admin_rejected: "Rejected by Super Admin",
      completed: "Completed",
      cancelled: "Cancelled",
    };

    return labels[value] || value;
  };

  const sortedBookings = [...bookings].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const filteredBookings = sortedBookings.filter((b) => {
    const status = (b.status || "pending").toLowerCase();
    const serviceTitle = b.serviceId?.title?.toLowerCase() || "";
    const customerName = b.customerId?.name?.toLowerCase() || "";
    const searchText = search.toLowerCase();

    const matchesSearch =
      serviceTitle.includes(searchText) || customerName.includes(searchText);

    const matchesFilter = filter === "all" || status === filter;

    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm text-gray-500">
        Loading bookings...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-gradient-to-r from-slate-900 to-sky-600 rounded-2xl p-8 text-white shadow-lg mb-8">
        <h1 className="text-3xl font-bold">Vendor Bookings</h1>
        <p className="text-sky-100 mt-2">
          Approve or reject requests. Final confirmation happens after Super
          Admin verifies customer payment.
        </p>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search service or customer..."
              className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-sky-400"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-sky-400"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Bookings</option>
            <option value="pending">Pending</option>
            <option value="vendor_approved">Vendor Approved</option>
            <option value="vendor_rejected">Vendor Rejected</option>
            <option value="payment_pending">Payment Pending</option>
            <option value="payment_done">Payment Done</option>
            <option value="confirmed">Confirmed</option>
            <option value="admin_rejected">Admin Rejected</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {filteredBookings.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center text-gray-500">
          No bookings found.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((b) => {
            const status = (b.status || "pending").toLowerCase();
            const isPending = status === "pending";
            const isConfirmed = status === "confirmed";

            return (
              <div
                key={b._id}
                className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5 hover:shadow-md transition"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
                        <FaClipboardList />
                      </div>

                      <div>
                        <h2 className="text-xl font-bold text-slate-800">
                          {b.serviceId?.title || "Service"}
                        </h2>

                        <span
                          className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-bold ${getStatusClass(
                            b.status
                          )}`}
                        >
                          {formatStatus(b.status)}
                        </span>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3 text-sm text-gray-600">
                      <p className="flex items-center gap-2">
                        <FaUser className="text-sky-500" />
                        Customer: {b.customerId?.name || "User"}
                      </p>

                      <p className="flex items-center gap-2">
                        <FaCalendarAlt className="text-sky-500" />
                        Event Date:{" "}
                        {new Date(b.eventDate).toLocaleDateString()}
                      </p>

                      {(status === "payment_pending" ||
                        status === "payment_done" ||
                        status === "confirmed") && (
                        <p className="flex items-center gap-2">
                          <FaMoneyBillWave className="text-sky-500" />
                          Payment: {b.paymentStatus || "pending"} | ₹
                          {b.paymentAmount || b.serviceId?.price || 0}
                        </p>
                      )}

                      {status === "payment_done" && (
                        <p className="font-semibold text-indigo-700">
                          Transaction ID: {b.transactionId || "Not available"}
                        </p>
                      )}

                      {isConfirmed && (
                        <>
                          <p className="text-green-700 font-semibold">
                            Email: {b.customerId?.email || "Not available"}
                          </p>
                          <p className="text-green-700 font-semibold">
                            Phone: {b.customerId?.phone || "Not available"}
                          </p>
                        </>
                      )}
                    </div>

                    {!isConfirmed && (
                      <p className="mt-3 text-xs text-gray-400">
                        Contact details will show only after Super Admin
                        verifies payment and confirms this booking.
                      </p>
                    )}
                  </div>

                  <div className="flex gap-3">
                    {isPending ? (
                      <>
                        <button
                          onClick={() =>
                            updateStatus(b._id, "vendor_approved")
                          }
                          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl font-semibold transition"
                        >
                          <FaCheckCircle />
                          Accept
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(b._id, "vendor_rejected")
                          }
                          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-semibold transition"
                        >
                          <FaTimesCircle />
                          Reject
                        </button>
                      </>
                    ) : (
                      <p className="text-sm font-semibold text-gray-500">
                        Action completed
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}