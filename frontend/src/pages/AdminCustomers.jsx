import { useEffect, useState } from "react";
import api from "../services/api";
import { FaSearch, FaUsers, FaTrash } from "react-icons/fa";

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  const fetchCustomers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/admin/customers", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCustomers(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name?.toLowerCase().includes(search.toLowerCase()) ||
      customer.email?.toLowerCase().includes(search.toLowerCase())
  );

  const deleteCustomer = async (id) => {
    const confirmDelete = window.confirm("Delete this customer?");
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/admin/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchCustomers();
    } catch (err) {
      console.log(err);
      alert("Failed to delete customer");
    }
  };

  return (
    <div>
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Customer Management
          </h1>
          <p className="text-slate-500 mt-1">
            Manage all registered customers
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex items-center gap-3 w-full md:w-80">
          <FaSearch className="text-slate-400" />
          <input
            type="text"
            placeholder="Search customers..."
            className="outline-none w-full text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-500 flex items-center justify-center">
            <FaUsers />
          </div>
          <h2 className="text-xl font-bold text-slate-800">
            Customers List
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="py-4 px-5">Name</th>
                <th className="py-4 px-5">Email</th>
                <th className="py-4 px-5">Phone</th>
                <th className="py-4 px-5">Role</th>
                <th className="py-4 px-5">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr
                    key={customer._id}
                    className="border-t text-slate-700 hover:bg-slate-50"
                  >
                    <td className="py-4 px-5 font-medium">
                      {customer.name}
                    </td>
                    <td className="py-4 px-5">{customer.email}</td>
                    <td className="py-4 px-5">
                      {customer.phone || "Hidden"}
                    </td>
                    <td className="py-4 px-5">
                      <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-600">
                        {customer.role}
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <button
                        onClick={() => deleteCustomer(customer._id)}
                        className="px-3 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-500 hover:text-white transition"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="py-8 text-center text-slate-500"
                  >
                    No customers found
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