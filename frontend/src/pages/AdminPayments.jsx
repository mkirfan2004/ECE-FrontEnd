import { useEffect, useState } from "react";
import api from "../services/api";
import { FaMoneyBillWave } from "react-icons/fa";

export default function AdminPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  };

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/payments", authHeader);
      setPayments(res.data || []);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to fetch payments");
    } finally {
      setLoading(false);
    }
  };

  const verifyPayment = async (bookingId) => {
    try {
      await api.put(`/bookings/${bookingId}/verify-payment`, {}, authHeader);
      alert("Payment verified and booking confirmed ✅");
      fetchPayments();
    } catch (err) {
      alert(err.response?.data?.message || "Payment verification failed");
    }
  };

  const rejectBooking = async (bookingId) => {
    try {
      await api.put(
        `/bookings/${bookingId}/admin-status`,
        { status: "admin_rejected" },
        authHeader
      );

      alert("Booking rejected ❌");
      fetchPayments();
    } catch (err) {
      alert(err.response?.data?.message || "Reject failed");
    }
  };

  const statusClass = (status) => {
    if (status === "Paid") return "bg-green-100 text-green-700";
    if (status === "Cancelled") return "bg-red-100 text-red-700";
    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="p-8">
      <div className="bg-white rounded-2xl shadow p-6 mb-6 flex items-center gap-4">
        <div className="bg-sky-100 text-sky-500 p-4 rounded-xl text-2xl">
          <FaMoneyBillWave />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-800">Payments</h1>
          <p className="text-slate-500">
            Verify customer payment details and confirm bookings.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-x-auto">
        <table className="w-full text-left min-w-[1100px]">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="p-4">Customer</th>
              <th className="p-4">Service</th>
              <th className="p-4">Vendor</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Transaction ID</th>
              <th className="p-4">Status</th>
              <th className="p-4">Date</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" className="p-6 text-center text-slate-500">
                  Loading payments...
                </td>
              </tr>
            ) : payments.length === 0 ? (
              <tr>
                <td colSpan="8" className="p-6 text-center text-slate-500">
                  No payments found
                </td>
              </tr>
            ) : (
              payments.map((item) => (
                <tr key={item._id} className="border-t hover:bg-slate-50">
                  <td className="p-4">{item.customerName || "Unknown"}</td>
                  <td className="p-4">{item.serviceTitle || "Unknown"}</td>
                  <td className="p-4">{item.vendorName || "Unknown"}</td>

                  <td className="p-4 font-semibold">
                    ₹{Number(item.amount || 0).toLocaleString("en-IN")}
                  </td>

                  <td className="p-4">
                    {item.transactionId || (
                      <span className="text-slate-400">Not submitted</span>
                    )}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${statusClass(
                        item.paymentStatus
                      )}`}
                    >
                      {item.paymentStatus || "Pending"}
                    </span>
                  </td>

                  <td className="p-4">
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleDateString("en-IN")
                      : "-"}
                  </td>

                  <td className="p-4">
                    {item.bookingStatus === "payment_done" ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => verifyPayment(item._id)}
                          className="bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600"
                        >
                          Verify
                        </button>

                        <button
                          onClick={() => rejectBooking(item._id)}
                          className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600"
                        >
                          Reject
                        </button>
                      </div>
                    ) : item.bookingStatus === "confirmed" ? (
                      <span className="text-green-600 font-semibold">
                        Verified
                      </span>
                    ) : (
                      <span className="text-slate-400">No action</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}