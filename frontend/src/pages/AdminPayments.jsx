import { useEffect, useState } from "react";
import api from "../services/api";
import { FaMoneyBillWave } from "react-icons/fa";

export default function AdminPayments() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/admin/payments", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPayments(res.data);
    } catch (err) {
      console.log("Payments error:", err);
    }
  };

  return (
    <div className="p-8">
      <div className="bg-white rounded-2xl shadow p-6 mb-6 flex items-center gap-4">
        <div className="bg-sky-100 text-sky-500 p-4 rounded-xl text-2xl">
          <FaMoneyBillWave />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Payments
          </h1>
          <p className="text-slate-500">
            View payment details based on customer bookings.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="p-4">Customer</th>
              <th className="p-4">Service</th>
              <th className="p-4">Vendor</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>

          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-slate-500">
                  No payments found
                </td>
              </tr>
            ) : (
              payments.map((item) => (
                <tr key={item._id} className="border-t hover:bg-slate-50">
                  <td className="p-4">{item.customerName}</td>
                  <td className="p-4">{item.serviceTitle}</td>
                  <td className="p-4">{item.vendorName}</td>
                  <td className="p-4 font-semibold">₹{item.amount}</td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-700">
                      {item.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4">
                    {new Date(item.createdAt).toLocaleDateString()}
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