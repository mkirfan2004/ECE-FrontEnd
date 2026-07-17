import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getServices } from "../services/serviceService";

export default function Services() {
  const [services, setServices] = useState([]);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await getServices();
        setServices(res.data || []);
      } catch (error) {
        console.log("Services Error:", error);
      }
    };

    fetchServices();
  }, []);

  const getBookingPath = (serviceId) => {
    if (!token) return "/login";
if (user.role === "customer") return `/customer/booking/${serviceId}`;
    if (user.role === "vendor") return "/vendor/dashboard";
    if (user.role === "admin") return "/admin/dashboard";
    return "/login";
  };

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Event Services</h1>

      {services.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow">
          <p>No services available.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service._id}
              className="bg-white rounded-xl shadow overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={
                  service.image && service.image.trim() !== ""
                    ? service.image
                    : "https://placehold.co/600x400?text=No+Image"
                }
                alt={service.title}
                className="w-full h-52 object-cover"
              />

              <div className="p-5">
                <h2 className="text-xl font-bold">{service.title}</h2>
                <p className="text-gray-600 mt-2">{service.description}</p>

                <p className="mt-3">
                  <strong>Category:</strong> {service.category}
                </p>

                <p className="text-sky-600 font-bold text-xl mt-3">
                  ₹{service.price}
                </p>

                {user.role === "vendor" || user.role === "admin" ? (
                  <p className="mt-4 text-sm text-slate-500">
                    Booking is available only for customers.
                  </p>
                ) : (
                  <Link
                    to={getBookingPath(service._id)}
                    className="inline-block mt-4 bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg"
                  >
                    Book Now
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}