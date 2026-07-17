import { useEffect, useState } from "react";
import api from "../services/api";
import { FaStar } from "react-icons/fa";

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/admin/reviews", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReviews(res.data);
    } catch (err) {
      console.log("Admin reviews error:", err);
    }
  };

  return (
    <div className="p-8">
      <div className="bg-white rounded-2xl shadow p-6 mb-6 flex items-center gap-4">
        <div className="bg-yellow-100 text-yellow-500 p-4 rounded-xl text-2xl">
          <FaStar />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-800">Reviews</h1>
          <p className="text-slate-500">
            View all customer reviews and ratings.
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
              <th className="p-4">Rating</th>
              <th className="p-4">Comment</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>

          <tbody>
            {reviews.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-slate-500">
                  No reviews found
                </td>
              </tr>
            ) : (
              reviews.map((review) => (
                <tr key={review._id} className="border-t hover:bg-slate-50">
                  <td className="p-4">{review.customerName}</td>
                  <td className="p-4">{review.serviceTitle}</td>
                  <td className="p-4">{review.vendorName}</td>
                  <td className="p-4 text-yellow-500 font-bold">
                    ⭐ {review.rating}
                  </td>
                  <td className="p-4">{review.comment}</td>
                  <td className="p-4">
                    {new Date(review.createdAt).toLocaleDateString()}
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