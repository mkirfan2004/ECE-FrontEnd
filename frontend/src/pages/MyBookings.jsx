import { useEffect, useState } from "react";
import { getMyBookings } from "../services/bookingService";
import { createReview } from "../services/reviewService";
import api from "../services/api";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [rating, setRating] = useState({});
  const [comment, setComment] = useState({});
  const [reviewedBookings, setReviewedBookings] = useState({});
  const [transactionId, setTransactionId] = useState({});

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await getMyBookings();
      setBookings(res.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const submitPayment = async (bookingId) => {
    try {
      const txnId = transactionId[bookingId];

      if (!txnId) {
        alert("Please enter Transaction ID");
        return;
      }

      const token = localStorage.getItem("token");

      await api.put(
        `/bookings/${bookingId}/payment-submit`,
        {
          transactionId: txnId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Payment details submitted ✅");
      setTransactionId({ ...transactionId, [bookingId]: "" });
      fetchBookings();
    } catch (error) {
      console.log(error);
      alert("Payment submit failed ❌");
    }
  };

  const submitReview = async (booking) => {
    try {
      const selectedRating = rating[booking._id];
      const selectedComment = comment[booking._id];

      if (!selectedRating || !selectedComment) {
        alert("Please add rating and comment");
        return;
      }

      await createReview({
        bookingId: booking._id,
        rating: Number(selectedRating),
        comment: selectedComment,
      });

      alert("Review submitted successfully ✅");

      setReviewedBookings({
        ...reviewedBookings,
        [booking._id]: true,
      });

      setRating({ ...rating, [booking._id]: "" });
      setComment({ ...comment, [booking._id]: "" });
    } catch (error) {
      console.log("Review Submit Error:", error.response?.data || error);
      alert(error.response?.data?.message || "Review failed ❌");
    }
  };

  const formatStatus = (status) => {
    const labels = {
      pending: "Pending - Waiting for Vendor",
      vendor_approved: "Vendor Approved - Waiting for Super Admin",
      vendor_rejected: "Vendor Rejected - Waiting for Super Admin Review",
      payment_pending: "Payment Pending - Please Pay",
      payment_done: "Payment Submitted - Waiting Verification",
      confirmed: "Confirmed by Super Admin",
      admin_rejected: "Rejected by Super Admin",
      completed: "Completed",
      cancelled: "Cancelled",
    };

    return labels[status] || status;
  };

  const getStatusClass = (status) => {
    if (status === "confirmed") return "text-green-600";
    if (status === "payment_pending") return "text-orange-600";
    if (status === "payment_done") return "text-indigo-600";
    if (status === "vendor_approved") return "text-blue-600";
    if (status === "vendor_rejected") return "text-red-600";
    if (status === "admin_rejected") return "text-red-600";
    if (status === "completed") return "text-purple-600";

    return "text-yellow-600";
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Bookings</h1>

      {bookings.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow">
          No bookings found.
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => {
            const status = booking.status || "pending";
            const vendor = booking.serviceId?.vendorId;
            const canViewContact = status === "confirmed";
            const canSubmitPayment = status === "payment_pending";

            return (
              <div key={booking._id} className="bg-white p-5 rounded-xl shadow">
                <h2 className="text-xl font-bold">
                  {booking.serviceId?.title || "Service"}
                </h2>

                <p className="mt-2">
                  Event Date:{" "}
                  {new Date(booking.eventDate).toLocaleDateString()}
                </p>

                <p className="mt-2">
                  Status:{" "}
                  <span className={`font-semibold ${getStatusClass(status)}`}>
                    {formatStatus(status)}
                  </span>
                </p>

                <div className="mt-4 bg-gray-50 border rounded-xl p-4">
                  <h3 className="font-bold mb-2">Vendor Details</h3>

                  <p>Name: {vendor?.name || "Vendor"}</p>

                  {canViewContact ? (
                    <>
                      <p>Email: {vendor?.email || "Not available"}</p>
                      <p>Phone: {vendor?.phone || "Not available"}</p>
                    </>
                  ) : (
                    <p className="text-sm text-gray-500 mt-2">
                      Contact details will show only after Super Admin verifies
                      payment and confirms this booking.
                    </p>
                  )}
                </div>

                {(status === "payment_pending" ||
                  status === "payment_done" ||
                  status === "confirmed") && (
                  <div className="mt-4 bg-orange-50 border border-orange-200 rounded-xl p-4">
                    <h3 className="font-bold text-orange-700 mb-2">
                      GPay / UPI Payment
                    </h3>

                    <p>
  Amount:
  <span className="font-semibold text-green-600">
    {" "}
    {booking.currency || "INR ₹"}{" "}
    {booking.paymentAmount || booking.serviceId?.price}
  </span>
</p>

<p>
  UPI ID:
  <span className="font-semibold text-blue-600">
    {" "}
    {booking.upiId}
  </span>
</p>

<p>
  Commission:
  <span className="font-semibold text-purple-600">
    {" "}
    {booking.commission}%
  </span>
</p>

<p>
  Payment Status:
  <span className="font-semibold">
    {" "}
    {booking.paymentStatus}
  </span>
</p>

                    {booking.transactionId && (
                      <p>Transaction ID: {booking.transactionId}</p>
                    )}

                    {canSubmitPayment && (
                      <div className="mt-4">
                        <input
                          type="text"
                          placeholder="Enter GPay / UPI Transaction ID"
                          className="w-full border p-3 rounded mb-3"
                          value={transactionId[booking._id] || ""}
                          onChange={(e) =>
                            setTransactionId({
                              ...transactionId,
                              [booking._id]: e.target.value,
                            })
                          }
                        />

                        <button
                          onClick={() => submitPayment(booking._id)}
                          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                        >
                          Submit Payment Details
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {status === "completed" &&
                  !booking.isReviewed &&
                  !reviewedBookings[booking._id] && (
                    <div className="mt-5 border-t pt-4">
                      <h3 className="font-bold mb-3">Write a Review</h3>

                      <select
                        className="w-full border p-2 rounded mb-3"
                        value={rating[booking._id] || ""}
                        onChange={(e) =>
                          setRating({
                            ...rating,
                            [booking._id]: e.target.value,
                          })
                        }
                      >
                        <option value="">Select Rating</option>
                        <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                        <option value="4">⭐⭐⭐⭐ Good</option>
                        <option value="3">⭐⭐⭐ Average</option>
                        <option value="2">⭐⭐ Poor</option>
                        <option value="1">⭐ Very Poor</option>
                      </select>

                      <textarea
                        className="w-full border p-2 rounded mb-3"
                        placeholder="Write your review..."
                        value={comment[booking._id] || ""}
                        onChange={(e) =>
                          setComment({
                            ...comment,
                            [booking._id]: e.target.value,
                          })
                        }
                      />

                      <button
                        onClick={() => submitReview(booking)}
                        className="bg-sky-500 text-white px-4 py-2 rounded hover:bg-sky-600"
                      >
                        Submit Review
                      </button>
                    </div>
                  )}

                {status === "completed" &&
                  (booking.isReviewed || reviewedBookings[booking._id]) && (
                    <div className="mt-5 bg-green-50 border border-green-200 text-green-700 rounded-xl p-3 font-medium">
                      ✅ You have already submitted a review for this booking.
                    </div>
                  )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}