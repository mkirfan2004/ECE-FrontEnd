import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="ml-64">

        <div className="fixed top-0 left-64 right-0 z-50">
          <Topbar />
        </div>

        <main className="pt-24 px-6 pb-6">
          {children}
        </main>

      </div>

    </div>
  );
}