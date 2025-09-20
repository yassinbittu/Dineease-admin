import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// =================== Admin Pages ===================
import AdminAuthPage from "./components/pages/Auth/AdminAuthPage.jsx";
import AdminDashboard from "./components/pages/Dashboard/AdminDashboard.jsx";
import AdminProfile from "./components/pages/Profile/AdminProfile.jsx";
import AdminHome from "./components/pages/Home/AdminHome.jsx";
import AdminItems from "./components/pages/Items/AdminItems.jsx";
import AdminAddRestaurant from "./components/pages/AddRestaurant/AdminAddRestaurant.jsx";
import AdminTableManagement from "./components/pages/Table/AdminTableManagement.jsx";
import AdminStaffManagement from "./components/pages/Staff/AdminStaffManagement.jsx";
import AdminSettings from "./components/pages/Settings/AdminSettings.jsx";
import AdminRevenueManagement from "./components/pages/Revenue/AdminRevenueManagement.jsx";

// =================== Waiter Pages ===================
import WaiterDashboard from "./components/pages/WaiterDashboard/WaiterDashboard.jsx";
// import TableOrderDetail from "./components/pages/TableOrderDetail/TableOrderDetail.jsx";
// import BillGeneration from "./components/pages/BillGeneration/BillGeneration.jsx";

const App = () => {
  return (
    <Routes>
      {/* Default Redirect */}
      <Route path="/" element={<Navigate to="/pages/auth" replace />} />
      <Route path="/superadmin" element={<Navigate to="/pages/auth" replace />} />

      {/* Admin Authentication */}
      <Route path="/pages/auth" element={<AdminAuthPage />} />

      {/* Add Restaurant */}
      <Route path="/pages/add-restaurant" element={<AdminAddRestaurant />} />

      {/* Admin Dashboard with Nested Routes */}
      <Route path="/pages" element={<AdminDashboard />}>
        <Route path="profile" element={<AdminProfile />} />
        <Route path="dashboard" element={<AdminHome />} />
        <Route path="items" element={<AdminItems />} />
        <Route path="table" element={<AdminTableManagement />} />
        <Route path="staff" element={<AdminStaffManagement />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="revenue" element={<AdminRevenueManagement />} />
      </Route>

      {/* Waiter Routes */}
      <Route path="/waiter/dashboard" element={<WaiterDashboard />} />
      {/* <Route path="/waiter/table/:id" element={<TableOrderDetail />} />
      <Route path="/waiter/bill/:id" element={<BillGeneration />} /> */}

      {/* Catch-all 404 */}
      <Route
        path="*"
        element={<h2 className="text-center mt-10">404 - Page Not Found</h2>}
      />
    </Routes>
  );
};

export default App;
