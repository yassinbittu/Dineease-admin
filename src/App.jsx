import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Pages
import AdminDashboard from "./components/pages/Dashboard/AdminDashboard";
import AdminProfile from "./components/pages/Profile/AdminProfile";
import AdminHome from "./components/pages/Home/AdminHome";
import AdminItems from "./components/pages/Items/AdminItems";
import AdminTableManagement from "./components/pages/Table/AdminTableManagement";
import AdminStaffManagement from "./components/pages/Staff/AdminStaffManagement";
import AdminSettings from "./components/pages/Settings/AdminSettings";
import AdminRevenueManagement from "./components/pages/Revenue/AdminRevenueManagement";
// import AdminTableManagement from "./components/pages/Home/AdminTableManagement";

function App() {
  return (
    <Routes>
      {/* Default Redirect to Pages Dashboard */}
      <Route path="/" element={<Navigate to="/pages/dashboard" replace />} />

      {/* Pages Routes with Nested Routes */}
      <Route path="/pages" element={<AdminDashboard />}>
        <Route path="dashboard" element={<AdminHome />} />
        <Route path="profile" element={<AdminProfile />} />
        <Route path="items" element={<AdminItems />} />
        <Route path="table" element={<AdminTableManagement />} />
        <Route path="staff" element={<AdminStaffManagement />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="revenue" element={<AdminRevenueManagement />} />
      </Route>

      {/* Catch-all 404 */}
      <Route path="*" element={<h2 className="text-center mt-10">404 - Page Not Found</h2>} />
    </Routes>
  );
}

export default App;
