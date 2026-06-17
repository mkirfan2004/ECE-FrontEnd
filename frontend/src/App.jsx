import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Services from "./pages/Services";

// Customer Pages
import CustomerDashboard from "./pages/CustomerDashboard";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";

// Vendor Pages
import VendorDashboard from "./pages/VendorDashboard";
import VendorBookings from "./pages/VendorBookings";
import VendorReviews from "./pages/VendorReviews";
import VendorProfile from "./pages/VendorProfile";
import VendorSettings from "./pages/VendorSettings";
import AddService from "./pages/AddService";
import MyServices from "./pages/MyServices";
import EditService from "./pages/EditService";

// Components
import ProtectedRoute from "./components/ProtectedRoute";

// Layout
import VendorLayout from "./layout/VendorLayout";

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
          <Route path="settings" element={<VendorSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;