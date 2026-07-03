import { useEffect, useState } from "react";
import {
  FaUserShield,
  FaLock,
  FaMoneyBillWave,
  FaBell,
  FaCog,
} from "react-icons/fa";
import api from "../services/api";

export default function AdminSettings() {
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });


  const changePassword = async () => {
  try {
    await api.put("/admin/change-password", passwordData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    alert("Password changed successfully");

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setShowPasswordForm(false);
  } catch (error) {
    alert(error.response?.data?.message || "Password change failed");
  }
};



  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/admin/profile", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setProfile({
        name: res.data.name || "",
        email: res.data.email || "",
        phone: res.data.phone || "",
      });
    } catch (error) {
      console.log("Fetch profile error:", error);
    }
  };

  const saveProfile = async () => {
    try {
      await api.put("/admin/profile", profile, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const oldUser = JSON.parse(localStorage.getItem("user"));

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...oldUser,
          name: profile.name,
          email: profile.email,
          phone: profile.phone,
        })
      );

      alert("Profile updated successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Profile update failed");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-bold text-slate-800">Admin Settings</h1>
        <p className="text-slate-500">
          Manage profile, payment and platform settings
        </p>
      </div>


    

<section className="bg-white rounded-2xl shadow p-6">
  <h2 className="flex items-center gap-2 text-xl font-bold text-slate-800 mb-4">
    <FaLock className="text-sky-500" /> Security
  </h2>

  {!showPasswordForm ? (
    <button
      onClick={() => setShowPasswordForm(true)}
      className="bg-slate-900 text-white px-5 py-3 rounded-xl hover:bg-slate-800"
    >
      Change Password
    </button>
  ) : (
   

<>
  <div className="grid md:grid-cols-3 gap-4">
    <input
      type="password"
      className="border rounded-xl px-4 py-3"
      placeholder="Current Password"
      value={passwordData.currentPassword}
      onChange={(e) =>
        setPasswordData({
          ...passwordData,
          currentPassword: e.target.value,
        })
      }
    />

    <input
      type="password"
      className="border rounded-xl px-4 py-3"
      placeholder="New Password"
      value={passwordData.newPassword}
      onChange={(e) =>
        setPasswordData({
          ...passwordData,
          newPassword: e.target.value,
        })
      }
    />

    <input
      type="password"
      className="border rounded-xl px-4 py-3"
      placeholder="Confirm Password"
      value={passwordData.confirmPassword}
      onChange={(e) =>
        setPasswordData({
          ...passwordData,
          confirmPassword: e.target.value,
        })
      }
    />
  </div>

  <div className="flex gap-3 mt-4">
    <button
      onClick={changePassword}
      className="bg-sky-500 text-white px-5 py-3 rounded-xl hover:bg-sky-600"
    >
      Save Password
    </button>

    <button
      onClick={() => setShowPasswordForm(false)}
      className="bg-slate-200 text-slate-700 px-5 py-3 rounded-xl hover:bg-slate-300"
    >
      Cancel
    </button>
  </div>
</>

  )}
</section>

      <section className="bg-white rounded-2xl shadow p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-800 mb-4">
          <FaMoneyBillWave className="text-sky-500" /> Payment Settings
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          <input
            className="border rounded-xl px-4 py-3"
            defaultValue="eventece@okaxis"
            placeholder="UPI ID"
          />
          <input
            className="border rounded-xl px-4 py-3"
            defaultValue="10"
            placeholder="Commission %"
          />
          <input
            className="border rounded-xl px-4 py-3 bg-slate-100"
            value="INR ₹"
            readOnly
          />
        </div>

        <button className="mt-4 bg-sky-500 text-white px-5 py-3 rounded-xl hover:bg-sky-600">
          Save Payment Settings
        </button>
      </section>

      <section className="bg-white rounded-2xl shadow p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-800 mb-4">
          <FaBell className="text-sky-500" /> Notification Settings
        </h2>

        {[
          "Booking Requests",
          "Vendor Approval",
          "Customer Payment",
          "Payment Verification",
          "Reviews",
        ].map((item) => (
          <div
            key={item}
            className="flex items-center justify-between border-b py-3"
          >
            <span className="text-slate-700">{item}</span>
            <input
              type="checkbox"
              defaultChecked
              className="w-5 h-5 accent-sky-500"
            />
          </div>
        ))}
      </section>

      <section className="bg-white rounded-2xl shadow p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-800 mb-4">
          <FaCog className="text-sky-500" /> Platform Settings
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            className="border rounded-xl px-4 py-3"
            defaultValue="Event ECE"
            placeholder="Website Name"
          />
          <input
            className="border rounded-xl px-4 py-3"
            placeholder="Support Email"
          />
          <input
            className="border rounded-xl px-4 py-3"
            placeholder="Support Phone"
          />
          <input
            className="border rounded-xl px-4 py-3"
            placeholder="Company Address"
          />
        </div>

        <button className="mt-4 bg-sky-500 text-white px-5 py-3 rounded-xl hover:bg-sky-600">
          Save Platform Settings
        </button>
      </section>
    </div>
  );
}