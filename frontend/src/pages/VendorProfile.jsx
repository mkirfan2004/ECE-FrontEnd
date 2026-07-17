import { useEffect, useState } from "react";
import {
  FaUserCircle,
  FaEnvelope,
  FaUserTie,
  FaPhone,
  FaEdit,
  FaSave,
  FaPaperPlane,
  FaCheckCircle,
} from "react-icons/fa";
import api from "../services/api";

export default function VendorProfile() {
  const [user, setUser] = useState({});
  const [editMode, setEditMode] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);

  const phoneChanged = form.phone !== user.phone;

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/users/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(res.data);

      setForm({
        name: res.data.name || "",
        email: res.data.email || "",
        phone: res.data.phone || "",
      });

      setOtp("");
      setOtpSent(false);
      setPhoneVerified(false);
    } catch (err) {
      console.log(err);
    }
  };

  const sendOtp = async () => {
    try {
      if (!form.phone || form.phone.length !== 10) {
        alert("Phone number must be 10 digits");
        return;
      }

      const token = localStorage.getItem("token");

      const res = await api.post(
        "/users/send-phone-otp",
        { phone: form.phone },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOtpSent(true);
      setPhoneVerified(false);

      alert(res.data?.message || "OTP sent successfully");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Failed to send OTP");
    }
  };

  const verifyOtp = async () => {
    try {
      if (!otp.trim()) {
        alert("Please enter OTP");
        return;
      }

      const token = localStorage.getItem("token");

      const res = await api.post(
        "/users/verify-phone-otp",
        { otp },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPhoneVerified(true);
      alert(res.data?.message || "Phone verified successfully");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "OTP verification failed");
    }
  };

  const saveProfile = async () => {
    try {
      if (!form.name.trim()) {
        alert("Name is required");
        return;
      }

      if (!/\S+@\S+\.\S+/.test(form.email)) {
        alert("Enter a valid email address");
        return;
      }

      if (form.phone && form.phone.length !== 10) {
        alert("Phone number must be 10 digits");
        return;
      }

      if (phoneChanged && !phoneVerified) {
        alert("Please verify phone number with OTP");
        return;
      }

      const token = localStorage.getItem("token");

      const res = await api.put("/users/profile", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      localStorage.setItem("user", JSON.stringify(res.data));
      setUser(res.data);

      alert("Profile updated successfully ✅");

      setEditMode(false);
      setOtp("");
      setOtpSent(false);
      setPhoneVerified(false);
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Update failed ❌");
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Vendor Profile
        </h1>

        <p className="text-gray-500 mt-1">
          Manage your account information.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="bg-white rounded-2xl shadow p-8 text-center">
          <FaUserCircle className="text-8xl text-sky-500 mx-auto mb-5" />

          <h2 className="text-2xl font-bold">{user.name}</h2>

          <p className="text-gray-500 capitalize mt-1">{user.role}</p>

          <div className="mt-8 space-y-4 text-left">
            <div className="flex items-center gap-3">
              <FaEnvelope className="text-sky-500" />
              <span>{user.email}</span>
            </div>

            <div className="flex items-center gap-3">
              <FaPhone className="text-green-500" />
              <span>{user.phone || "Not Added"}</span>
            </div>

            <div className="flex items-center gap-3">
              <FaUserTie className="text-purple-500" />
              <span>Vendor Account</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Personal Information</h2>

            {!editMode ? (
              <button
                onClick={() => setEditMode(true)}
                className="flex items-center gap-2 bg-sky-500 text-white px-5 py-2 rounded-xl hover:bg-sky-600"
              >
                <FaEdit />
                Edit
              </button>
            ) : (
              <button
                onClick={saveProfile}
                className="flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700"
              >
                <FaSave />
                Save
              </button>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <label className="block mb-2 font-semibold">Full Name</label>

              <input
                type="text"
                disabled={!editMode}
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                className="w-full border rounded-xl p-3 disabled:bg-gray-100"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold">Email Address</label>

              <input
                type="email"
                disabled={!editMode}
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                className="w-full border rounded-xl p-3 disabled:bg-gray-100"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold">Phone Number</label>

              <input
                type="text"
                disabled={!editMode}
                value={form.phone}
                onChange={(e) => {
                  setForm({
                    ...form,
                    phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                  });

                  setOtp("");
                  setOtpSent(false);
                  setPhoneVerified(false);
                }}
                className="w-full border rounded-xl p-3 disabled:bg-gray-100"
                maxLength={10}
              />

              {editMode && phoneChanged && (
                <div className="mt-4 bg-sky-50 border border-sky-100 rounded-xl p-4">
                  <p className="text-sm text-slate-600 mb-3">
                    You changed your phone number. Please verify it with OTP
                    before saving.
                  </p>

                  <button
                    type="button"
                    onClick={sendOtp}
                    className="flex items-center gap-2 bg-sky-500 text-white px-4 py-2 rounded-xl hover:bg-sky-600"
                  >
                    <FaPaperPlane />
                    {otpSent ? "Resend OTP" : "Send OTP"}
                  </button>

                  {otpSent && (
                    <div className="mt-4 flex flex-col sm:flex-row gap-3">
                      <input
                        type="text"
                        placeholder="Enter OTP"
                        value={otp}
                        onChange={(e) =>
                          setOtp(
                            e.target.value.replace(/\D/g, "").slice(0, 6)
                          )
                        }
                        className="border rounded-xl p-3 flex-1"
                        maxLength={6}
                      />

                      <button
                        type="button"
                        onClick={verifyOtp}
                        className="flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700"
                      >
                        <FaCheckCircle />
                        Verify OTP
                      </button>
                    </div>
                  )}

                  {phoneVerified && (
                    <p className="mt-3 text-green-600 font-semibold">
                      Phone number verified ✅
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}