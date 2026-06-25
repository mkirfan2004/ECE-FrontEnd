import { useEffect, useState } from "react";
import { getMyBookings } from "../services/bookingService";
import { createReview } from "../services/reviewService";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [rating, setRating] = useState({});
  const [comment, setComment] = useState({});
  const [reviewedBookings, setReviewedBookings] = useState({});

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

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Bookings</h1>

      {bookings.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow">
          No bookings found.
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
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
                <span className="font-semibold text-yellow-600">
                  {booking.status}
                </span>
              </p>

              {booking.status === "Completed" &&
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

            {booking.status === "Completed" &&
  (booking.isReviewed || reviewedBookings[booking._id]) && (
    <div className="mt-5 bg-green-50 border border-green-200 text-green-700 rounded-xl p-3 font-medium">
      ✅ You have already submitted a review for this booking.
    </div>
)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}