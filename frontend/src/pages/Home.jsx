import { Link } from "react-router-dom";

export default function Home() {
  const token = localStorage.getItem("token");

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

         <div>
  <h1 className="text-3xl font-extrabold text-sky-500">
    🎊 Event ECE
  </h1>

  <p className="text-xs text-gray-500">
    Plan • Book • Celebrate
  </p>
</div>

          <div className="space-x-4">

            {!token ? (
              <>
                <Link
                  to="/login"
                  className="bg-sky-500 text-white px-4 py-2 rounded-lg"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-green-500 text-white px-4 py-2 rounded-lg"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/dashboard"
                  className="bg-sky-500 text-white px-4 py-2 rounded-lg"
                >
                  Dashboard
                </Link>

                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    window.location.href = "/";
                  }}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Logout
                </button>
              </>
            )}

          </div>

        </div>
      </nav>

      {/* Hero Section */}
  <section
  className="relative h-[600px] bg-cover bg-center"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1511578314322-379afb476865')",
  }}
>
  <div className="absolute inset-0 bg-black/50"></div>

  <div className="relative z-10 flex flex-col justify-center items-center h-full text-white text-center px-6">

    <h1 className="text-6xl font-bold mb-6">
      Plan Your Dream Event 🎉
    </h1>

    <p className="text-xl mb-8 max-w-2xl">
      Find Photographers, Decorators, DJs,
      Caterers and more in one place.
    </p>

    <Link
      to="/services"
      className="bg-sky-500 px-8 py-4 rounded-xl text-lg"
    >
      Explore Services
    </Link>

  </div>
</section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white text-center py-6">
        <p>© 2026 Event ECE. All Rights Reserved.</p>
      </footer>

    </div>
  );
}