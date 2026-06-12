import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../layout/DashboardLayout";
import { getServices } from "../services/serviceService";

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await getServices();
        setServices(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchServices();
  }, []);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          Event Services
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service._id}
              className="bg-white rounded-xl shadow p-5"
            >
              <h2 className="text-xl font-bold">
                {service.title}
              </h2>

              <p className="text-gray-600 mt-2">
                {service.description}
              </p>

              <p className="mt-3 font-semibold">
                Category: {service.category}
              </p>

              <p className="text-sky-600 font-bold mt-2">
                ₹{service.price}
              </p>

              <Link
                to={`/booking/${service._id}`}
                className="inline-block mt-4 bg-sky-500 text-white px-4 py-2 rounded-lg"
              >
                Book Now
              </Link>
            </div>
          ))}
        </div>

      </div>
    </DashboardLayout>
  );
}