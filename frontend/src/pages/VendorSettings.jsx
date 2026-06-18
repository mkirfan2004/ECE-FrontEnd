import VendorLayout from "../layout/VendorLayout";

export default function VendorReviews() {
  return (
    <VendorLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-2">Customer Reviews</h1>
        <p className="text-gray-600 mb-6">
          View reviews and ratings from customers.
        </p>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">No reviews yet.</p>
        </div>
      </div>
    </VendorLayout>
  );
}