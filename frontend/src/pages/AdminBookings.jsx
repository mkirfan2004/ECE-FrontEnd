import { useEffect, useState } from "react";
import {
  FaCalendarAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaSearch,
  FaUser,
  FaStore,
  FaClipboardList,
  FaMoneyBillWave,
} from "react-icons/fa";
import api from "../services/api";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/bookings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBookings(res.data || []);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  const adminDecision = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/bookings/${id}/admin-status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(
        status === "payment_pending"
          ? "Payment request sent to customer ✅"
          : "Booking rejected by Super Admin ❌"
      );

      fetchBookings();
    } catch (error) {
      console.log(error);
      alert("Admin decision failed");
    }
  };

  const verifyPayment = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/bookings/${id}/verify-payment`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Payment verified and booking confirmed ✅");
      fetchBookings();
    } catch (error) {
      console.log(error);
      alert("Payment verification failed");
    }
  };

  const formatStatus = (status) => {
    const labels = {
      pending: "Pending - Waiting Vendor",
      vendor_approved: "Vendor Approved",
      vendor_rejected: "Vendor Rejected",
      payment_pending: "Payment Request Sent",
      payment_done: "Payment Submitted",
      confirmed: "Confirmed",
      admin_rejected: "Admin Rejected",
      completed: "Completed",
      cancelled: "Cancelled",
    };

    return labels[status] || status;
  };

  const getStatusClass = (status) => {
    if (status === "confirmed") return "bg-green-100 text-green-700";
    if (status === "vendor_approved") return "bg-blue-100 text-blue-700";
    if (status === "vendor_rejected") return "bg-red-100 text-red-700";
    if (status === "payment_pending") return "bg-orange-100 text-orange-700";
    if (status === "payment_done") return "bg-indigo-100 text-indigo-700";
    if (status === "admin_rejected") return "bg-red-100 text-red-700";
    if (status === "completed") return "bg-purple-100 text-purple-700";

    return "bg-yellow-100 text-yellow-700";
  };

  const filteredBookings = bookings.filter((b) => {
    const searchText = search.toLowerCase();

    return (
      b.customerId?.name?.toLowerCase().includes(searchText) ||
      b.serviceId?.title?.toLowerCase().includes(searchText) ||
      b.serviceId?.vendorId?.name?.toLowerCase().includes(searchText)
    );
  });

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-xl shadow text-gray-500">
        Loading admin bookings...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-gradient-to-r from-slate-900 to-sky-600 rounded-2xl p-8 text-white shadow-lg mb-8">
        <h1 className="text-3xl font-bold">Super Admin Bookings</h1>
        <p className="text-sky-100 mt-2">
          Review vendor decisions, send payment request, and verify payment.
        </p>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <div className="relative w-full md:max-w-md">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            placeholder="Search customer, vendor or service..."
            className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-sky-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {filteredBookings.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center text-gray-500">
          No bookings found.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((b) => {
            const status = b.status || "pending";
            const canSendPaymentRequest = status === "vendor_approved";
            const canVerifyPayment = status === "payment_done";

            return (
              <div
                key={b._id}
                className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5"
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
                            status
                          )}`}
                        >
                          {formatStatus(status)}
                        </span>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3 text-sm text-gray-600">
                      <p className="flex items-center gap-2">
                        <FaUser className="text-sky-500" />
                        Customer: {b.customerId?.name || "Customer"}
                      </p>

                      <p className="flex items-center gap-2">
                        <FaStore className="text-sky-500" />
                        Vendor: {b.serviceId?.vendorId?.name || "Vendor"}
                      </p>

                      <p className="flex items-center gap-2">
                        <FaCalendarAlt className="text-sky-500" />
                        Event Date:{" "}
                        {new Date(b.eventDate).toLocaleDateString()}
                      </p>

                      <p>Price: ₹{b.serviceId?.price || 0}</p>
                    </div>

                    {(status === "payment_pending" ||
                      status === "payment_done" ||
                      status === "confirmed") && (
                      <div className="mt-4 bg-orange-50 border border-orange-200 rounded-xl p-4 text-sm">
                        <p className="font-bold text-orange-700 mb-2">
                          Payment Details
                        </p>
                        <p>Method: {b.paymentMethod || "GPay / UPI"}</p>
                        <p>Amount: ₹{b.paymentAmount || b.serviceId?.price}</p>
                        <p>UPI ID: {b.upiId || "eventece@okaxis"}</p>
                        <p>Payment Status: {b.paymentStatus}</p>
                        {b.transactionId && (
                          <p>Transaction ID: {b.transactionId}</p>
                        )}
                      </div>
                    )}

                    {status === "confirmed" && (
                      <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4 text-sm">
                        <p className="font-bold text-green-700 mb-2">
                          Contact Details Shared
                        </p>
                        <p>Customer Phone: {b.customerId?.phone}</p>
                        <p>Vendor Phone: {b.serviceId?.vendorId?.phone}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-3">
                    {canSendPaymentRequest && (
                      <>
                        <button
                          onClick={() =>
                            adminDecision(b._id, "payment_pending")
                          }
                          className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl font-semibold transition"
                        >
                          <FaMoneyBillWave />
                          Send Payment Request
                        </button>

                        <button
                          onClick={() =>
                            adminDecision(b._id, "admin_rejected")
                          }
                          className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-semibold transition"
                        >
                          <FaTimesCircle />
                          Reject
                        </button>
                      </>
                    )}

                    {canVerifyPayment && (
                      <button
                        onClick={() => verifyPayment(b._id)}
                        className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl font-semibold transition"
                      >
                        <FaCheckCircle />
                        Verify Payment & Confirm
                      </button>
                    )}

                    {!canSendPaymentRequest && !canVerifyPayment && (
                      <p className="text-sm font-semibold text-gray-500">
                        Waiting / Action completed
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