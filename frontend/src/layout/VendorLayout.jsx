// src/layout/VendorLayout.jsx

import VendorSidebar from "../components/VendorSidebar";

export default function VendorLayout({ children }) {
  return (
    <div className="flex bg-gray-100 min-h-screen">

      <VendorSidebar />

      <main className="flex-1 p-8">
        {children}
      </main>

    </div>
  );
}