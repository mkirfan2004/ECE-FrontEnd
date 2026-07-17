import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function DashboardLayout({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <div
        className={`transition-all duration-300 ${
          isOpen ? "ml-64" : "ml-20"
        }`}
      >
        <div
          className={`fixed top-0 right-0 z-50 transition-all duration-300 ${
            isOpen ? "left-64" : "left-20"
          }`}
        >
          <Topbar />
        </div>

        <main className="pt-24 px-6 pb-6">{children}</main>
      </div>
    </div>
  );
}