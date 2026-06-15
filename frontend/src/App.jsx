import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Services from "./pages/Services";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";

import AddService from "./pages/AddService";
import VendorBookings from "./pages/VendorBookings";

import VendorDashboard from "./pages/VendorDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";

import ProtectedRoute from "./components/ProtectedRoute";


import MyServices from "./pages/MyServices";
import EditService from "./pages/EditService";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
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
            <ProtectedRoute>
              <Booking />
            </ProtectedRoute>
          }
        />

        {/* VENDOR */}
        <Route
          path="/vendor-dashboard"
          element={
            <ProtectedRoute role="vendor">
              <VendorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-service"
          element={
            <ProtectedRoute role="vendor">
              <AddService />
            </ProtectedRoute>
          }
        />

        <Route
          path="/vendor-bookings"
          element={
            <ProtectedRoute role="vendor">
              <VendorBookings />
            </ProtectedRoute>
          }
        />





            <Route
  path="/my-services"
  element={
    <ProtectedRoute role="vendor">
      <MyServices />
    </ProtectedRoute>
  }
/>


<Route
  path="/edit-service/:id"
  element={<EditService />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;