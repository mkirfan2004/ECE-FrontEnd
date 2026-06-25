export default function VendorReviews() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-gradient-to-r from-slate-900 to-sky-600 rounded-2xl p-8 text-white shadow-lg mb-8">
        <h1 className="text-3xl font-bold">Customer Reviews</h1>
        <p className="text-sky-100 mt-2">
          View reviews and ratings from your customers.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <p className="text-gray-500 text-center">
          No reviews yet.
        </p>
      </div>
    </div>
  );
}