import { useEffect, useState } from "react";
import { getMyServices, deleteService } from "../services/serviceService";
import { useNavigate } from "react-router-dom";

export default function MyServices() {
  const [services, setServices] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyServices();
  }, []);

  const fetchMyServices = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const res = await getMyServices(user._id);
      setServices(res.data || []);
    } catch (error) {
      console.log("My Services Error:", error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (!confirmDelete) return;

    try {
      await deleteService(id);
      alert("Service deleted successfully ✅");
      fetchMyServices();
    } catch (error) {
      console.log(error);
      alert("Delete failed ❌");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Services</h1>

      {services.length === 0 ? (
        <div className="bg-white shadow rounded-xl p-6">
          <p>No services found.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service._id}
              className="bg-white shadow rounded-xl overflow-hidden"
            >
              <img
                src={
                  service.image && service.image.trim() !== ""
                    ? service.image
                    : "https://placehold.co/600x400?text=No+Image"
                }
                alt={service.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-5">
                <h2 className="text-xl font-bold">{service.title}</h2>

                <p className="text-gray-600 mt-2">{service.description}</p>

                <p className="mt-2">
                  <strong>Category:</strong> {service.category}
                </p>

                <p className="text-sky-600 font-bold text-xl mt-3">
                  ₹{service.price}
                </p>

                <div className="flex gap-3 mt-5">
                  <button
                    onClick={() =>
                      navigate(`/vendor/edit-service/${service._id}`)
                    }
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(service._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}