import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Super Admin Pages
import SuperAdminDashboardPage from "./components/superadmin/SuperAdminDashboardPage";

// Admin Pages
import AdminAuthPage from "./components/admin/Auth/AdminAuthPage";
import AdminDashboard from "./components/admin/Dashboard/AdminDashboard";
import AdminProfile from "./components/admin/Profile/AdminProfile";
import AdminHome from "./components/admin/Home/AdminHome";
import AdminItems from "./components/admin/Items/AdminItems";
import AdminAddRestaurant from "./components/admin/AddRestaurant/AdminAddRestaurant";
import AdminTableManagement from "./components/admin/Table/AdminTableManagement";
import AdminStaffManagement from "./components/admin/Staff/AdminStaffManagement";
import AdminSettings from "./components/admin/Settings/AdminSettings";
import AdminRevenueManagement from "./components/admin/Revenue/AdminRevenueManagement";

const App: React.FC = () => {
  return (
    <Routes>
      {/* Default Redirects */}
      <Route path="/" element={<Navigate to="/superadmin/dashboard" replace />} />
      <Route path="/superadmin" element={<Navigate to="/superadmin/dashboard" replace />} />

      {/* Super Admin */}
      <Route path="/superadmin/dashboard" element={<SuperAdminDashboardPage />} />

      {/* Admin Authentication */}
      <Route path="/admin/auth" element={<AdminAuthPage />} />

      {/* Add Restaurant (if not added yet) */}
      <Route path="/admin/add-restaurant" element={<AdminAddRestaurant />} />

      {/* Admin Dashboard with Nested Routes */}
      <Route path="/admin" element={<AdminDashboard />}>
        <Route path="profile" element={<AdminProfile />} />
        <Route path="dashboard" element={<AdminHome />} />
        <Route path="items" element={<AdminItems />} />
        <Route path="table" element={<AdminTableManagement />} />
        <Route path="staff" element={<AdminStaffManagement />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="revenue" element={<AdminRevenueManagement />} />
      </Route>

      {/* Catch-all 404 */}
      <Route
        path="*"
        element={<h2 className="text-center mt-10">404 - Page Not Found</h2>}
      />
    </Routes>
  );
};

export default App;
