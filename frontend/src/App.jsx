import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// ================= PUBLIC PAGES =================
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Services from "./pages/Services";

// ================= CUSTOMER PAGES =================
import CustomerDashboard from "./pages/CustomerDashboard";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import CustomerProfile from "./pages/CustomerProfile";
import CustomerSettings from "./pages/CustomerSettings";

// ================= VENDOR PAGES =================
import VendorDashboard from "./pages/VendorDashboard";
import VendorBookings from "./pages/VendorBookings";
import VendorReviews from "./pages/VendorReviews";
import VendorProfile from "./pages/VendorProfile";
import VendorSettings from "./pages/VendorSettings";
import AddService from "./pages/AddService";
import MyServices from "./pages/MyServices";
import EditService from "./pages/EditService";

// ================= ADMIN PAGES =================
import AdminDashboard from "./pages/AdminDashboard";
import AdminBookings from "./pages/AdminBookings";
import AdminVendors from "./pages/AdminVendors";
import AdminCustomers from "./pages/AdminCustomers";
import AdminServices from "./pages/AdminServices";
import AdminPayments from "./pages/AdminPayments";
import AdminReviews from "./pages/AdminReviews";
import AdminReports from "./pages/AdminReports";
import AdminSettings from "./pages/AdminSettings";

// ================= SHARED PAGES =================
import Notifications from "./pages/Notifications";

// ================= LAYOUTS =================
import CustomerLayout from "./layout/CustomerLayout";
import VendorLayout from "./layout/VendorLayout";
import AdminLayout from "./layout/AdminLayout";

// ================= ROUTE PROTECTION =================
import ProtectedRoute from "./components/ProtectedRoute";



import AdminAdmins from "./pages/AdminAdmins";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* =========================================
            PUBLIC ROUTES
        ========================================= */}

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route path="/services" element={<Services />} />

        {/* =========================================
            CUSTOMER ROUTES
        ========================================= */}

        <Route
          element={
            <ProtectedRoute allowedRoles={["customer"]} />
          }
        >
          <Route
            path="/customer"
            element={<CustomerLayout />}
          >
            <Route
              index
              element={
                <Navigate to="dashboard" replace />
              }
            />

            <Route
              path="dashboard"
              element={<CustomerDashboard />}
            />

            <Route
              path="services"
              element={<Services />}
            />

            <Route
              path="booking/:id"
              element={<Booking />}
            />

            <Route
              path="my-bookings"
              element={<MyBookings />}
            />

            <Route
              path="profile"
              element={<CustomerProfile />}
            />

            <Route
              path="notifications"
              element={<Notifications />}
            />

            <Route
              path="settings"
              element={<CustomerSettings />}
            />
          </Route>
        </Route>

        {/* =========================================
            VENDOR ROUTES
        ========================================= */}

        <Route
          element={
            <ProtectedRoute allowedRoles={["vendor"]} />
          }
        >
          <Route
            path="/vendor"
            element={<VendorLayout />}
          >
            <Route
              index
              element={
                <Navigate to="dashboard" replace />
              }
            />

            <Route
              path="dashboard"
              element={<VendorDashboard />}
            />

            <Route
              path="add-service"
              element={<AddService />}
            />

            <Route
              path="services"
              element={<MyServices />}
            />

            <Route
              path="bookings"
              element={<VendorBookings />}
            />

            <Route
              path="edit-service/:id"
              element={<EditService />}
            />

            <Route
              path="reviews"
              element={<VendorReviews />}
            />

            <Route
              path="profile"
              element={<VendorProfile />}
            />

            <Route
              path="notifications"
              element={<Notifications />}
            />

            <Route
              path="settings"
              element={<VendorSettings />}
            />
          </Route>
        </Route>

        {/* =========================================
            ADMIN AND SUPER ADMIN ROUTES
        ========================================= */}

        <Route
          element={
            <ProtectedRoute
              allowedRoles={["admin", "super_admin"]}
            />
          }
        >
          <Route
            path="/admin"
            element={<AdminLayout />}
          >
            <Route
              index
              element={
                <Navigate to="dashboard" replace />
              }
            />

            <Route
              path="dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="bookings"
              element={<AdminBookings />}
            />

            <Route
              path="vendors"
              element={<AdminVendors />}
            />

            <Route
              path="customers"
              element={<AdminCustomers />}
            />

            <Route
              path="services"
              element={<AdminServices />}
            />

            <Route
              path="payments"
              element={<AdminPayments />}
            />

            <Route
              path="reviews"
              element={<AdminReviews />}
            />

            <Route
              path="reports"
              element={<AdminReports />}
            />

            <Route
              path="notifications"
              element={<Notifications />}
            />

            <Route
              path="settings"
              element={<AdminSettings />}
            />

            <Route path="admins" element={<AdminAdmins />} />
          </Route>
        </Route>

        {/* =========================================
            INVALID ROUTE
        ========================================= */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
