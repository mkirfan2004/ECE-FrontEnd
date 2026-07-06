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

export default function VendorSettings() {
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
      console.log(error);
    }
  };

  const changePassword = async () => {
    try {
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
          Vendor Settings
        </h1>
        <p className="text-slate-500">
          Manage security, notifications and support.
        </p>
      </div>

      {/* Security */}

      <section className="bg-white rounded-2xl shadow p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold mb-4">
          <FaLock className="text-sky-500" />
          Security
        </h2>

        {!showPasswordForm ? (
          <button
            onClick={() => setShowPasswordForm(true)}
            className="bg-slate-900 text-white px-5 py-3 rounded-xl"
          >
            Change Password
          </button>
        ) : (
          <>
            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="password"
                placeholder="Current Password"
                className="border rounded-xl p-3"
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
                placeholder="New Password"
                className="border rounded-xl p-3"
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
                placeholder="Confirm Password"
                className="border rounded-xl p-3"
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
                className="bg-sky-500 text-white px-5 py-3 rounded-xl"
              >
                Save Password
              </button>

              <button
                onClick={() => setShowPasswordForm(false)}
                className="bg-gray-200 px-5 py-3 rounded-xl"
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </section>

      {/* Notification */}

      <section className="bg-white rounded-2xl shadow p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold mb-4">
          <FaBell className="text-sky-500" />
          Notification Preferences
        </h2>

        {[
          "Booking Updates",
          "Customer Payments",
          "Booking Confirmations",
          "Reviews",
        ].map((item) => (
          <div
            key={item}
            className="flex justify-between items-center border-b py-3"
          >
            <span>{item}</span>

            <input
              type="checkbox"
              defaultChecked
              className="accent-sky-500 w-5 h-5"
            />
          </div>
        ))}

        <button className="mt-4 bg-sky-500 text-white px-5 py-3 rounded-xl">
          Save Preferences
        </button>
      </section>

      {/* Help */}

      <section className="bg-white rounded-2xl shadow p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold mb-4">
          <FaQuestionCircle className="text-sky-500" />
          Help & Support
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="border rounded-xl p-4">
            <FaEnvelope className="text-sky-500 mb-2" />
            <h3 className="font-semibold">Support Email</h3>
            <p>{platformSettings.supportEmail}</p>
          </div>

          <div className="border rounded-xl p-4">
            <FaPhone className="text-sky-500 mb-2" />
            <h3 className="font-semibold">Support Phone</h3>
            <p>{platformSettings.supportPhone}</p>
          </div>

          <div className="border rounded-xl p-4">
            <FaQuestionCircle className="text-sky-500 mb-2" />
            <h3 className="font-semibold">FAQ</h3>
            <p>Frequently asked questions for vendors.</p>
          </div>

          <div className="border rounded-xl p-4">
            <FaBug className="text-sky-500 mb-2" />
            <h3 className="font-semibold">Report Issue</h3>
            <p>Report any booking or payment issues.</p>
          </div>
        </div>
      </section>
    </div>
  );
}