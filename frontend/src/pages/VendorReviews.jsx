import { useEffect, useState } from "react";
import { getVendorReviews } from "../services/reviewService";

export default function VendorReviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await getVendorReviews();
      setReviews(res.data || []);
    } catch (error) {
      console.log("Review Error:", error);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Customer Reviews</h1>

      <p className="text-gray-600 mb-6">
        View ratings and feedback from customers.
      </p>

      {reviews.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow">
          No reviews yet.
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review._id} className="bg-white p-5 rounded-xl shadow">
              <h2 className="font-bold text-lg">
                {review.customerId?.name || "Customer"}
              </h2>

              <p className="text-sm text-gray-500">
                {review.serviceId?.title || "Service"}
              </p>

              <p className="text-yellow-500 mt-2">
                {"⭐".repeat(review.rating || 0)}
              </p>

              <p className="mt-3 text-gray-700">{review.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}