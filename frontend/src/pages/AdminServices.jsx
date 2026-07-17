import { useEffect, useState } from "react";
import api from "../services/api";
import { FaSearch, FaBriefcase, FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    image: "",
  });

  const fetchServices = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/admin/services", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setServices(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const startEdit = (service) => {
    setEditId(service._id);
    setForm({
      title: service.title || "",
      description: service.description || "",
      category: service.category || "",
      price: service.price || "",
      image: service.image || "",
    });
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm({
      title: "",
      description: "",
      category: "",
      price: "",
      image: "",
    });
  };

  const updateService = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(`/admin/services/${id}`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Service updated successfully");
      cancelEdit();
      fetchServices();
    } catch (err) {
      console.log(err);
      alert("Failed to update service");
    }
  };

  const deleteService = async (id) => {
    if (!window.confirm("Delete this service?")) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/admin/services/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchServices();
    } catch (err) {
      console.log(err);
      alert("Failed to delete service");
    }
  };

  const filteredServices = services.filter(
    (service) =>
      service.title?.toLowerCase().includes(search.toLowerCase()) ||
      service.category?.toLowerCase().includes(search.toLowerCase()) ||
      service.vendorId?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Service Management</h1>
          <p className="text-slate-500 mt-1">Edit or delete vendor uploaded services</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex items-center gap-3 w-full md:w-80">
          <FaSearch className="text-slate-400" />
          <input
            type="text"
            placeholder="Search services..."
            className="outline-none w-full text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-500 flex items-center justify-center">
            <FaBriefcase />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Services List</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="py-4 px-5">Image</th>
                <th className="py-4 px-5">Title</th>
                <th className="py-4 px-5">Category</th>
                <th className="py-4 px-5">Price</th>
                <th className="py-4 px-5">Vendor</th>
                <th className="py-4 px-5">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredServices.length > 0 ? (
                filteredServices.map((service) => (
                  <tr key={service._id} className="border-t text-slate-700 hover:bg-slate-50">
                    <td className="py-4 px-5">
                      <img
                        src={service.image || "https://via.placeholder.com/80"}
                        alt={service.title}
                        className="w-16 h-12 object-cover rounded-lg"
                      />
                    </td>

                    <td className="py-4 px-5">
                      {editId === service._id ? (
                        <input
                          className="border rounded-lg px-3 py-2 w-56"
                          value={form.title}
                          onChange={(e) => setForm({ ...form, title: e.target.value })}
                        />
                      ) : (
                        <span className="font-medium">{service.title}</span>
                      )}
                    </td>

                    <td className="py-4 px-5">
                      {editId === service._id ? (
                        <input
                          className="border rounded-lg px-3 py-2 w-40"
                          value={form.category}
                          onChange={(e) => setForm({ ...form, category: e.target.value })}
                        />
                      ) : (
                        service.category
                      )}
                    </td>

                    <td className="py-4 px-5">
                      {editId === service._id ? (
                        <input
                          type="number"
                          className="border rounded-lg px-3 py-2 w-32"
                          value={form.price}
                          onChange={(e) => setForm({ ...form, price: e.target.value })}
                        />
                      ) : (
                        `₹${service.price}`
                      )}
                    </td>

                    <td className="py-4 px-5">
                      {service.vendorId?.name || "Unknown"}
                    </td>

                    <td className="py-4 px-5">
                      {editId === service._id ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateService(service._id)}
                            className="px-3 py-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-500 hover:text-white transition"
                          >
                            <FaSave />
                          </button>

                          <button
                            onClick={cancelEdit}
                            className="px-3 py-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-500 hover:text-white transition"
                          >
                            <FaTimes />
                          </button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            onClick={() => startEdit(service)}
                            className="px-3 py-2 rounded-lg bg-sky-100 text-sky-600 hover:bg-sky-500 hover:text-white transition"
                          >
                            <FaEdit />
                          </button>

                          <button
                            onClick={() => deleteService(service._id)}
                            className="px-3 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-500 hover:text-white transition"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-500">
                    No services found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}