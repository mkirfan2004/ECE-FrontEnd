import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Services from "./pages/Services";

import CustomerDashboard from "./pages/CustomerDashboard";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import CustomerProfile from "./pages/CustomerProfile";
import CustomerSettings from "./pages/CustomerSettings";

import VendorDashboard from "./pages/VendorDashboard";
import VendorBookings from "./pages/VendorBookings";
import VendorReviews from "./pages/VendorReviews";
import VendorProfile from "./pages/VendorProfile";
import AddService from "./pages/AddService";
import MyServices from "./pages/MyServices";
import EditService from "./pages/EditService";
import VendorSettings from "./pages/VendorSettings";

import AdminBookings from "./pages/AdminBookings";
import AdminLayout from "./layout/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import AdminVendors from "./pages/AdminVendors";
import AdminCustomers from "./pages/AdminCustomers";
import AdminServices from "./pages/AdminServices";
import AdminPayments from "./pages/AdminPayments";
import AdminReviews from "./pages/AdminReviews";
import AdminReports from "./pages/AdminReports";
import AdminSettings from "./pages/AdminSettings";

import ProtectedRoute from "./components/ProtectedRoute";
import VendorLayout from "./layout/VendorLayout";
import CustomerLayout from "./layout/CustomerLayout";

import Notifications from "./pages/Notifications";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/services" element={<Services />} />

        {/* CUSTOMER */}
        <Route
          element={
            <ProtectedRoute role="customer">
              <CustomerLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/customer-dashboard" element={<CustomerDashboard />} />
          <Route path="/customer/services" element={<Services />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/customer/booking/:id" element={<Booking />} />
          <Route path="/customer/profile" element={<CustomerProfile />} />
          <Route path="/customer/notifications" element={<Notifications />} />
          <Route path="/customer/settings" element={<CustomerSettings />} />
        </Route>

        {/* VENDOR */}
        <Route
          path="/vendor"
          element={
            <ProtectedRoute role="vendor">
              <VendorLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<VendorDashboard />} />
          <Route path="add-service" element={<AddService />} />
          <Route path="my-services" element={<MyServices />} />
          <Route path="bookings" element={<VendorBookings />} />
          <Route path="edit-service/:id" element={<EditService />} />
          <Route path="reviews" element={<VendorReviews />} />
          <Route path="profile" element={<VendorProfile />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<VendorSettings />} />
        </Route>

        {/* SUPER ADMIN */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="vendors" element={<AdminVendors />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="payments" element={<AdminPayments />} />
          <Route path="reviews" element={<AdminReviews />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;