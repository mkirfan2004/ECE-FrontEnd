import { useEffect, useState } from "react";
import {
  FaLock,
  FaBell,
  FaQuestionCircle,
  FaEnvelope,
  FaPhone,
  FaBug,
} from "react-icons/fa";
import api from "../services/api";

export default function CustomerSettings() {
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const [platformSettings, setPlatformSettings] = useState({
    supportEmail: "support@eventece.com",
    supportPhone: "+91 98765 43210",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await api.get("/settings");

      if (res.data.platform) {
        setPlatformSettings({
          supportEmail:
            res.data.platform.supportEmail || "support@eventece.com",
          supportPhone:
            res.data.platform.supportPhone || "+91 98765 43210",
        });
      }
    } catch (error) {
      console.log("Settings fetch error:", error);
    }
  };

  const changePassword = async () => {
    try {
      if (
        !passwordData.currentPassword ||
        !passwordData.newPassword ||
        !passwordData.confirmPassword
      ) {
        return alert("All password fields are required");
      }

      if (passwordData.newPassword !== passwordData.confirmPassword) {
        return alert("New password and confirm password do not match");
      }

      if (passwordData.newPassword.length < 6) {
        return alert("Password must be at least 6 characters");
      }

      await api.put("/users/change-password", passwordData, {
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

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Customer Settings
        </h1>
        <p className="text-slate-500">
          Manage security, notifications, and support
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
          <FaBell className="text-sky-500" /> Notification Preferences
        </h2>

        {[
          "Booking Updates",
          "Vendor Approval",
          "Payment Updates",
          "Booking Confirmation",
          "Review Reminder",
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

        <button className="mt-4 bg-sky-500 text-white px-5 py-3 rounded-xl hover:bg-sky-600">
          Save Preferences
        </button>
      </section>

      <section className="bg-white rounded-2xl shadow p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-800 mb-4">
          <FaQuestionCircle className="text-sky-500" /> Help & Support
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="border rounded-xl p-4">
            <FaEnvelope className="text-sky-500 mb-2" />
            <h3 className="font-semibold text-slate-800">Contact Support</h3>
            <p className="text-sm text-slate-500">
              {platformSettings.supportEmail}
            </p>
          </div>

          <div className="border rounded-xl p-4">
            <FaPhone className="text-sky-500 mb-2" />
            <h3 className="font-semibold text-slate-800">Support Phone</h3>
            <p className="text-sm text-slate-500">
              {platformSettings.supportPhone}
            </p>
          </div>

          <div className="border rounded-xl p-4">
            <FaQuestionCircle className="text-sky-500 mb-2" />
            <h3 className="font-semibold text-slate-800">FAQ</h3>
            <p className="text-sm text-slate-500">
              Common questions about bookings and payments
            </p>
          </div>

          <div className="border rounded-xl p-4">
            <FaBug className="text-sky-500 mb-2" />
            <h3 className="font-semibold text-slate-800">Report Issue</h3>
            <p className="text-sm text-slate-500">
              Report booking or payment related issues
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}