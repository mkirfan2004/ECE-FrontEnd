import { useEffect, useState } from "react";
import {
  FaStar,
  FaUserCircle,
  FaClipboardList,
  FaSearch,
  FaCommentDots,
} from "react-icons/fa";
import { getVendorReviews } from "../services/reviewService";

export default function VendorReviews() {
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");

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

  const averageRating =
    reviews.length === 0
      ? 0
      : (
          reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) /
          reviews.length
        ).toFixed(1);

  const filteredReviews = reviews.filter((review) => {
    const customer = review.customerId?.name?.toLowerCase() || "";
    const service = review.serviceId?.title?.toLowerCase() || "";
    const text = search.toLowerCase();

    return customer.includes(text) || service.includes(text);
  });

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <FaStar
        key={index}
        className={
          index < Number(rating)
            ? "text-yellow-400"
            : "text-gray-300"
        }
      />
    ));
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-gradient-to-r from-slate-900 to-sky-600 rounded-2xl p-8 text-white shadow-lg mb-8">
        <h1 className="text-3xl font-bold">Customer Reviews</h1>
        <p className="text-sky-100 mt-2">
          View ratings and feedback from customers.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Average Rating
              </p>
              <h2 className="text-4xl font-bold text-slate-800 mt-2">
                {averageRating}
              </h2>
              <div className="flex gap-1 mt-3">
                {renderStars(Math.round(averageRating))}
              </div>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-yellow-100 text-yellow-500 flex items-center justify-center text-2xl">
              <FaStar />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Total Reviews
              </p>
              <h2 className="text-4xl font-bold text-slate-800 mt-2">
                {reviews.length}
              </h2>
              <p className="text-sm text-gray-500 mt-3">
                Customer feedback received
              </p>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center text-2xl">
              <FaCommentDots />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            placeholder="Search by customer or service..."
            className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-sky-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {filteredReviews.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center text-gray-500">
          No reviews found.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredReviews.map((review) => (
            <div
              key={review._id}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition"
            >
              <div className="flex items-start gap-4">
                <FaUserCircle className="text-5xl text-sky-500 flex-shrink-0" />

                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <h2 className="font-bold text-lg text-slate-800">
                        {review.customerId?.name || "Customer"}
                      </h2>

                      <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                        <FaClipboardList className="text-sky-500" />
                        {review.serviceId?.title || "Service"}
                      </p>
                    </div>

                    <div className="flex gap-1">
                      {renderStars(review.rating || 0)}
                    </div>
                  </div>

                  <p className="mt-4 text-gray-700 leading-relaxed">
                    {review.comment}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}