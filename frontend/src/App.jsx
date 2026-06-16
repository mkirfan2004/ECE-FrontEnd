import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Services from "./pages/Services";

import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";

// Customer Dashboard
import CustomerDashboard from "./pages/CustomerDashboard";

// Vendor Pages
import VendorDashboard from "./pages/VendorDashboard";
import VendorBookings from "./pages/VendorBookings";
import VendorReviews from "./pages/VendorReviews";
import VendorProfile from "./pages/VendorProfile";
import VendorSettings from "./pages/VendorSettings";

import AddService from "./pages/AddService";
import MyServices from "./pages/MyServices";
import EditService from "./pages/EditService";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/services" element={<Services />} />

        {/* ================= CUSTOMER ================= */}
        <Route
          path="/customer-dashboard"
          element={
            <ProtectedRoute role="customer">
              <CustomerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute role="customer">
              <MyBookings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking/:id"
          element={
            <ProtectedRoute role="customer">
              <Booking />
            </ProtectedRoute>
          }
        />

        {/* ================= VENDOR ================= */}
        <Route
          path="/vendor/dashboard"
          element={
            <ProtectedRoute role="vendor">
              <VendorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/vendor/add-service"
          element={
            <ProtectedRoute role="vendor">
              <AddService />
            </ProtectedRoute>
          }
        />

        <Route
          path="/vendor/my-services"
          element={
            <ProtectedRoute role="vendor">
              <MyServices />
            </ProtectedRoute>
          }
        />

        <Route
          path="/vendor/bookings"
          element={
            <ProtectedRoute role="vendor">
              <VendorBookings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/vendor/edit-service/:id"
          element={
            <ProtectedRoute role="vendor">
              <EditService />
            </ProtectedRoute>
          }
        />

        <Route
          path="/vendor/reviews"
          element={
            <ProtectedRoute role="vendor">
              <VendorReviews />
            </ProtectedRoute>
          }
        />

        <Route
          path="/vendor/profile"
          element={
            <ProtectedRoute role="vendor">
              <VendorProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/vendor/settings"
          element={
            <ProtectedRoute role="vendor">
              <VendorSettings />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;