import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  FaCalendarAlt,
  FaGlassCheers,
  FaCamera,
  FaUtensils,
  FaPaintBrush,
  FaCheckCircle,
  FaSignInAlt,
  FaUserPlus,
  FaSignOutAlt,
} from "react-icons/fa";
import api from "../services/api";

export default function Home() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [platformSettings, setPlatformSettings] = useState({
    websiteName: "EVENT EASE",
    supportEmail: "",
    supportPhone: "",
    companyAddress: "",
  });

  useEffect(() => {
    fetchPlatformSettings();
  }, []);

  const fetchPlatformSettings = async () => {
    try {
      const res = await api.get("/settings");

      if (res.data.platform) {
        setPlatformSettings({
          websiteName: res.data.platform.websiteName || "EVENT EASE",
          supportEmail: res.data.platform.supportEmail || "",
          supportPhone: res.data.platform.supportPhone || "",
          companyAddress: res.data.platform.companyAddress || "",
        });
      }
    } catch (error) {
      console.log("Platform settings error:", error);
    }
  };

  const services = [
    {
      title: "Wedding Hall",
      icon: <FaGlassCheers />,
      desc: "Book halls and mandapams for your celebration.",
    },
    {
      title: "Photography",
      icon: <FaCamera />,
      desc: "Capture your best moments professionally.",
    },
    {
      title: "Catering",
      icon: <FaUtensils />,
      desc: "Find food services for every event.",
    },
    {
      title: "Decoration",
      icon: <FaPaintBrush />,
      desc: "Beautiful stage and venue decoration.",
    },
  ];

  const features = [
    "Easy online booking",
    "Trusted event vendors",
    "No double booking for halls",
    "Instant booking notifications",
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-sky-500 rounded-xl flex items-center justify-center text-white">
              <FaCalendarAlt className="text-xl" />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">
                {platformSettings.websiteName}
              </h1>
              <p className="text-xs text-gray-500">
                Event Easy And Complete Experience
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            {!token ? (
              <>
                <Link
                  to="/login"
                  className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-xl font-semibold transition"
                >
                  <FaSignInAlt />
                  Login
                </Link>

                <Link
                  to="/register"
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-xl font-semibold transition"
                >
                  <FaUserPlus />
                  Register
                </Link>
              </>
            ) : (
              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  localStorage.removeItem("user");
                  window.location.href = "/";
                }}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-semibold transition"
              >
                <FaSignOutAlt />
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>

      <section
        className="relative min-h-[560px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-slate-950/70"></div>

        <div className="relative z-10 max-w-7xl mx-auto min-h-[560px] flex items-center px-6">
          <div className="max-w-3xl text-white">
            <p className="inline-block bg-white/15 border border-white/20 px-5 py-2 rounded-full mb-6">
              Plan • Book • Celebrate
            </p>

            <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
              {platformSettings.websiteName}
            </h1>

            <p className="text-xl md:text-2xl text-gray-200 mb-8">
              Your complete event booking and management platform.
            </p>

            <div className="flex gap-4 flex-wrap">
              <Link
                to={`/${user?.role}/services`}
                className="px-6 py-3 bg-sky-500 text-white rounded-xl hover:bg-sky-600 transition"
              >
                Explore Services
              </Link>

              <Link
                to="/register"
                className="bg-white text-slate-900 hover:bg-gray-200 px-8 py-4 rounded-xl text-lg font-semibold transition"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4">
            Popular Services
          </h2>

          <p className="text-center text-gray-600 mb-12">
            Find trusted vendors for your events.
          </p>

          <div className="grid md:grid-cols-4 gap-6">
            {services.map((item) => (
              <div
                key={item.title}
                className="bg-gray-50 p-6 rounded-2xl shadow-sm hover:shadow-lg transition text-center border border-gray-100"
              >
                <div className="w-16 h-16 mx-auto bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center text-3xl mb-5">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">
              Why Choose {platformSettings.websiteName}?
            </h2>

            <p className="text-gray-600 mb-6">
              {platformSettings.websiteName} helps customers book event services
              easily and helps vendors manage their business professionally.
            </p>

            <div className="space-y-4">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3"
                >
                  <FaCheckCircle className="text-green-500 flex-shrink-0" />
                  <span className="font-medium text-slate-700">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80"
            alt="Event Decoration"
            className="rounded-2xl shadow-xl h-[390px] w-full object-cover"
          />
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-2">
          <h3 className="text-xl font-bold">
            {platformSettings.websiteName}
          </h3>

          {platformSettings.companyAddress && (
            <p className="text-gray-300">{platformSettings.companyAddress}</p>
          )}

          {platformSettings.supportEmail && (
            <p className="text-gray-300">{platformSettings.supportEmail}</p>
          )}

          {platformSettings.supportPhone && (
            <p className="text-gray-300">{platformSettings.supportPhone}</p>
          )}

          <p className="text-gray-400">
            © 2026 {platformSettings.websiteName}. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}