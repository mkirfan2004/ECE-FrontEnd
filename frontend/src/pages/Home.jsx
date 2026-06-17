import { Link } from "react-router-dom";

export default function Home() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const dashboardPath =
    user.role === "vendor"
      ? "/vendor/dashboard"
      : user.role === "customer"
      ? "/customer-dashboard"
      : "/";

  return (
    <div className="min-h-screen bg-gray-100">
      {/* NAVBAR */}
      <nav className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-sky-500">
              🎊 Event ECE
            </h1>
            <p className="text-xs text-gray-500">Plan • Book • Celebrate</p>
          </div>

          <div className="space-x-4">
            {!token ? (
              <>
                <Link
                  to="/login"
                  className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <Link
                  to={dashboardPath}
                  className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg"
                >
                  Dashboard
                </Link>

                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    window.location.href = "/";
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        className="relative h-[650px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1511578314322-379afb476865')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-white text-center px-6">
          <p className="bg-white/20 px-5 py-2 rounded-full mb-5">
            One Stop Event Booking Platform
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
            Plan Your Dream Event 🎉
          </h1>

          <p className="text-lg md:text-2xl mb-8 max-w-3xl">
            Find wedding halls, photographers, decorators, caterers and event
            services in one trusted platform.
          </p>

          <div className="flex gap-4">
            <Link
              to="/services"
              className="bg-sky-500 hover:bg-sky-600 px-8 py-4 rounded-xl text-lg font-semibold"
            >
              Explore Services
            </Link>

            <Link
              to="/register"
              className="bg-white text-slate-900 hover:bg-gray-200 px-8 py-4 rounded-xl text-lg font-semibold"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* POPULAR SERVICES */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4">
            Popular Event Services
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Choose from trusted vendors for every celebration.
          </p>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                title: "Wedding Hall",
                icon: "🏛",
                desc: "Book halls and mandapams.",
              },
              {
                title: "Photography",
                icon: "📸",
                desc: "Capture beautiful moments.",
              },
              {
                title: "Catering",
                icon: "🍽",
                desc: "Food service for events.",
              },
              {
                title: "Decoration",
                icon: "🌸",
                desc: "Stage and venue decoration.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-xl transition text-center"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            How Event ECE Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow text-center">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold mb-3">Choose Service</h3>
              <p className="text-gray-600">
                Browse event services and compare vendors, price and details.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow text-center">
              <div className="text-5xl mb-4">📅</div>
              <h3 className="text-2xl font-bold mb-3">Book Online</h3>
              <p className="text-gray-600">
                Select your event date and send booking request to the vendor.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow text-center">
              <div className="text-5xl mb-4">🎊</div>
              <h3 className="text-2xl font-bold mb-3">Celebrate</h3>
              <p className="text-gray-600">
                Get confirmation notification and enjoy your perfect event.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ROLES */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4">
            One Platform, Three Powerful Roles
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Customers, vendors and super admin work together in one system.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 shadow rounded-2xl border-t-4 border-sky-500">
              <h3 className="text-2xl font-bold mb-3">👤 Customer</h3>
              <p className="text-gray-600">
                Search services, book events, track status and receive
                notifications.
              </p>
            </div>

            <div className="p-8 shadow rounded-2xl border-t-4 border-green-500">
              <h3 className="text-2xl font-bold mb-3">🏢 Vendor</h3>
              <p className="text-gray-600">
                Add services, manage bookings, accept or reject requests and
                grow business.
              </p>
            </div>

            <div className="p-8 shadow rounded-2xl border-t-4 border-purple-500">
              <h3 className="text-2xl font-bold mb-3">🛡 Super Admin</h3>
              <p className="text-gray-600">
                Control vendors, customers, bookings, payments and platform
                reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-sky-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-center">
          <div>
            <h2 className="text-5xl font-extrabold">500+</h2>
            <p className="mt-2">Events Managed</p>
          </div>

          <div>
            <h2 className="text-5xl font-extrabold">100+</h2>
            <p className="mt-2">Trusted Vendors</p>
          </div>

          <div>
            <h2 className="text-5xl font-extrabold">1000+</h2>
            <p className="mt-2">Happy Customers</p>
          </div>

          <div>
            <h2 className="text-5xl font-extrabold">4.9★</h2>
            <p className="mt-2">Average Rating</p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">
              Why Choose Event ECE?
            </h2>

            <div className="space-y-4">
              <p className="bg-white p-4 rounded-xl shadow">
                ✅ Easy online booking for all event services.
              </p>
              <p className="bg-white p-4 rounded-xl shadow">
                ✅ Vendor approval and secure platform control.
              </p>
              <p className="bg-white p-4 rounded-xl shadow">
                ✅ Wedding hall date locking avoids double booking.
              </p>
              <p className="bg-white p-4 rounded-xl shadow">
                ✅ Notifications for booking confirmation and rejection.
              </p>
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3"
            alt="Event Decoration"
            className="rounded-2xl shadow-xl h-[420px] w-full object-cover"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center bg-slate-900 text-white">
        <h2 className="text-4xl font-bold mb-4">
          Ready to Plan Your Next Event?
        </h2>

        <p className="mb-8 text-gray-300">
          Join Event ECE and make every celebration unforgettable.
        </p>

        <Link
          to="/register"
          className="bg-sky-500 hover:bg-sky-600 px-8 py-4 rounded-xl font-semibold"
        >
          Create Your Account
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center py-6">
        <p>© 2026 Event ECE. All Rights Reserved.</p>
      </footer>
    </div>
  );
}