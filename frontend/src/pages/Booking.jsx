import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getServiceById } from "../services/serviceService";
import { createBooking } from "../services/bookingService";

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [eventDate, setEventDate] = useState("");
  const [loading, setLoading] = useState(false);

  // Load service details
  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await getServiceById(id);
        setService(res.data);
      } catch (error) {
        console.log("Service Error:", error);
      }
    };

    fetchService();
  }, [id]);

  // BOOKING FUNCTION (FIXED)
  const handleBooking = async () => {
    if (!eventDate) {
      alert("Please select an event date");
      return;
    }

    setLoading(true);

    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");

      if (!user._id) {
        alert("User not logged in");
        setLoading(false);
        return;
      }

      const res = await createBooking({
        customerId: user._id,
        serviceId: id,
        eventDate,
      });

      console.log("Booking Response:", res);

      // IMPORTANT: check response properly
      if (res && res.data) {
        alert("Booking Created Successfully ✅");
        navigate("/my-bookings");
      } else {
        throw new Error("Invalid response from server");
      }

    } catch (error) {
      console.log("Booking Error:", error);
      alert("Booking Failed ❌");

    } finally {
      setLoading(false);
    }
  };

  if (!service) {
    return (
      <div className="p-6">
        <h2>Loading service...</h2>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-xl p-6">

        <h1 className="text-3xl font-bold mb-4">
          Book Service
        </h1>

        <h2 className="text-2xl font-semibold">
          {service.title}
        </h2>

        <p className="text-gray-600 mt-2">
          {service.description}
        </p>

        <p className="mt-4">
          <strong>Category:</strong> {service.category}
        </p>

        <p className="text-sky-600 font-bold text-2xl mt-3">
          ₹{service.price}
        </p>

        <div className="mt-6">
          <label className="block mb-2 font-medium">
            Select Event Date
          </label>

          <input
            type="date"
            className="border rounded-lg p-3 w-full"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
          />
        </div>

        <button
          onClick={handleBooking}
          disabled={loading}
          className="mt-6 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold w-full disabled:opacity-50"
        >
          {loading ? "Creating Booking..." : "Confirm Booking"}
        </button>

      </div>
    </div>
  );
}