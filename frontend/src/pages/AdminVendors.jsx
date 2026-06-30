import { useEffect, useState } from "react";
import api from "../services/api";
import { FaSearch, FaUserTie, FaTrash } from "react-icons/fa";

export default function AdminVendors() {
  const [vendors, setVendors] = useState([]);
  const [search, setSearch] = useState("");

  const fetchVendors = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/admin/vendors", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setVendors(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const filteredVendors = vendors.filter(
    (vendor) =>
      vendor.name?.toLowerCase().includes(search.toLowerCase()) ||
      vendor.email?.toLowerCase().includes(search.toLowerCase())
  );

  const updateVendorStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/admin/vendors/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchVendors();
    } catch (err) {
      console.log(err);
      alert("Failed to update vendor status");
    }
  };

  const deleteVendor = async (id) => {
    const confirmDelete = window.confirm("Delete this vendor?");
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/admin/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchVendors();
    } catch (err) {
      console.log(err);
      alert("Failed to delete vendor");
    }
  };

  const statusClass = (status) => {
    if (status === "approved") return "bg-green-100 text-green-600";
    if (status === "rejected") return "bg-red-100 text-red-600";
    return "bg-yellow-100 text-yellow-600";
  };

  return (
    <div>
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Vendor Management
          </h1>
          <p className="text-slate-500 mt-1">
            Approve or reject vendor accounts
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex items-center gap-3 w-full md:w-80">
          <FaSearch className="text-slate-400" />
          <input
            type="text"
            placeholder="Search vendors..."
            className="outline-none w-full text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-500 flex items-center justify-center">
            <FaUserTie />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Vendors List</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="py-4 px-5">Name</th>
                <th className="py-4 px-5">Email</th>
                <th className="py-4 px-5">Phone</th>
                <th className="py-4 px-5">Role</th>
                <th className="py-4 px-5">Status</th>
                <th className="py-4 px-5">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredVendors.length > 0 ? (
                filteredVendors.map((vendor) => (
                  <tr
                    key={vendor._id}
                    className="border-t text-slate-700 hover:bg-slate-50"
                  >
                    <td className="py-4 px-5 font-medium">{vendor.name}</td>
                    <td className="py-4 px-5">{vendor.email}</td>
                    <td className="py-4 px-5">{vendor.phone || "Hidden"}</td>

                    <td className="py-4 px-5">
                      <span className="px-3 py-1 rounded-full text-xs bg-purple-100 text-purple-600">
                        {vendor.role}
                      </span>
                    </td>

                    <td className="py-4 px-5">
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${statusClass(
                          vendor.status
                        )}`}
                      >
                        {vendor.status || "pending"}
                      </span>
                    </td>

                    <td className="py-4 px-5">
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            updateVendorStatus(vendor._id, "approved")
                          }
                          disabled={vendor.status === "approved"}
                          className="px-3 py-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-500 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            updateVendorStatus(vendor._id, "rejected")
                          }
                          disabled={vendor.status === "rejected"}
                          className="px-3 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-500 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition"
                        >
                          Reject
                        </button>

                        <button
                          onClick={() => deleteVendor(vendor._id)}
                          className="px-3 py-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-red-500 hover:text-white transition"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-500">
                    No vendors found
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