import { useEffect, useState } from "react";
import {
  FaEdit,
  FaPlus,
  FaTimes,
  FaTrash,
  FaUserShield,
} from "react-icons/fa";

import api from "../services/api";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  password: "",
};

export default function AdminAdmins() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);

  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      setLoading(true);

      const response = await api.get("/admin/admins");

      setAdmins(
        Array.isArray(response.data)
          ? response.data
          : []
      );
    } catch (error) {
      console.error(
        "Fetch admins error:",
        error?.response?.data || error
      );

      alert(
        error?.response?.data?.message ||
          "Failed to load admins"
      );
    } finally {
      setLoading(false);
    }
  };

  const openAddModal = () => {
    setEditingAdmin(null);
    setFormData(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (admin) => {
    setEditingAdmin(admin);

    setFormData({
      name: admin.name || "",
      email: admin.email || "",
      phone: admin.phone || "",
      password: "",
    });

    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setEditingAdmin(null);
    setFormData(emptyForm);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const cleanName = formData.name.trim();
    const cleanEmail = formData.email
      .trim()
      .toLowerCase();

    const cleanPhone = formData.phone.trim();

    if (!cleanName || !cleanEmail || !cleanPhone) {
      alert("Name, email and phone are required");
      return false;
    }

    if (!/^[0-9]{10}$/.test(cleanPhone)) {
      alert("Phone number must be exactly 10 digits");
      return false;
    }

    if (!editingAdmin && !formData.password) {
      alert("Password is required");
      return false;
    }

    if (
      formData.password &&
      formData.password.length < 6
    ) {
      alert(
        "Password must contain at least 6 characters"
      );
      return false;
    }

    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
    };

    if (formData.password) {
      payload.password = formData.password;
    }

    try {
      setSaving(true);

      if (editingAdmin) {
        const response = await api.put(
          `/admin/admins/${editingAdmin._id}`,
          payload
        );

        const updatedAdmin =
          response.data?.admin;

        setAdmins((previous) =>
          previous.map((admin) =>
            admin._id === editingAdmin._id
              ? updatedAdmin || {
                  ...admin,
                  ...payload,
                }
              : admin
          )
        );

        alert(
          response.data?.message ||
            "Admin updated successfully"
        );
      } else {
        const response = await api.post(
          "/admin/admins",
          payload
        );

        const createdAdmin =
          response.data?.admin;

        if (createdAdmin) {
          setAdmins((previous) => [
            createdAdmin,
            ...previous,
          ]);
        } else {
          await fetchAdmins();
        }

        alert(
          response.data?.message ||
            "Admin created successfully"
        );
      }

      closeModal();
    } catch (error) {
      console.error(
        "Save admin error:",
        error?.response?.data || error
      );

      alert(
        error?.response?.data?.message ||
          "Failed to save admin"
      );
    } finally {
      setSaving(false);
    }
  };

  const deleteAdmin = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this admin?"
    );

    if (!confirmed) return;

    try {
      const response = await api.delete(
        `/admin/admins/${id}`
      );

      setAdmins((previous) =>
        previous.filter(
          (admin) => admin._id !== id
        )
      );

      alert(
        response.data?.message ||
          "Admin deleted successfully"
      );
    } catch (error) {
      console.error(
        "Delete admin error:",
        error?.response?.data || error
      );

      alert(
        error?.response?.data?.message ||
          "Delete failed"
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}

      <div className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
              <FaUserShield className="text-xl" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Manage Admins
              </h1>

              <p className="text-sm text-slate-500">
                Create, edit and delete normal admin
                accounts.
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 font-semibold text-white transition hover:bg-sky-600"
        >
          <FaPlus />
          Add Admin
        </button>
      </div>

      {/* ADMIN TABLE */}

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        {loading ? (
          <div className="py-14 text-center text-lg font-semibold text-slate-600">
            Loading admins...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-100 text-left text-sm text-slate-600">
                  <th className="px-5 py-4">
                    Name
                  </th>

                  <th className="px-5 py-4">
                    Email
                  </th>

                  <th className="px-5 py-4">
                    Phone
                  </th>

                  <th className="px-5 py-4">
                    Role
                  </th>

                  <th className="px-5 py-4 text-center">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {admins.map((admin) => (
                  <tr
                    key={admin._id}
                    className="border-t border-slate-100 transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {admin.name}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {admin.email}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {admin.phone}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold capitalize text-sky-700">
                        {admin.role}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            openEditModal(admin)
                          }
                          className="flex items-center gap-2 rounded-lg bg-amber-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
                        >
                          <FaEdit />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            deleteAdmin(admin._id)
                          }
                          className="flex items-center gap-2 rounded-lg bg-red-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
                        >
                          <FaTrash />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {admins.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-5 py-12 text-center text-slate-500"
                    >
                      No normal admins found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ADD / EDIT MODAL */}

      {showModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingAdmin
                    ? "Edit Admin"
                    : "Add New Admin"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {editingAdmin
                    ? "Update the normal admin account."
                    : "Create a normal admin account."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-slate-200"
              >
                <FaTimes />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-6"
            >
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter admin name"
                  disabled={saving}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter admin email"
                  disabled={saving}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Phone
                </label>

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter 10-digit phone number"
                  maxLength={10}
                  disabled={saving}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={
                    editingAdmin
                      ? "Leave blank to keep current password"
                      : "Enter password"
                  }
                  disabled={saving}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />

                {editingAdmin && (
                  <p className="mt-2 text-xs text-slate-500">
                    Leave the password empty when you
                    do not want to change it.
                  </p>
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-sky-500 px-5 py-3 font-semibold text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingAdmin
                      ? "Update Admin"
                      : "Create Admin"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}