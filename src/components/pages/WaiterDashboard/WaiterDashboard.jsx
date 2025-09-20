import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { LayoutDashboard, Utensils, LogOut } from "lucide-react";
import "./waiterDashboard.css";

export default function WaiterDashboard() {
  const [waiterName, setWaiterName] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 768);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [assignedTables, setAssignedTables] = useState([]);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate assigned waiter data
    const name = localStorage.getItem("waiterName") || "Waiter John";
    const tables = JSON.parse(localStorage.getItem("assignedTables") || "[]");
    setWaiterName(name);
    setAssignedTables(tables.length ? tables : [
      { number: 1, status: "Needs Order", items: [] },
      { number: 2, status: "Order Placed", items: [{ name: "Pizza" }] },
      { number: 3, status: "Waiting to Serve", items: [{ name: "Pasta" }, { name: "Coke" }] },
    ]);
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        event.target instanceof Node &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("waiterName");
    localStorage.removeItem("assignedTables");
    navigate("/waiter/auth");
  };

  return (
    <div className="layout-container">
      {window.innerWidth <= 768 && sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : "collapsed"}`}>
        <div className="sidebar-header">
          <div className="sidebar-title">
            <Utensils size={22} />
            {sidebarOpen && <span style={{ marginLeft: "8px" }}>Dineease</span>}
          </div>
          <button
            className="hamburger desktop-only"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <nav>
          <Link
            to="/waiter/dashboard"
            onClick={() => window.innerWidth <= 768 && setSidebarOpen(false)}
          >
            <LayoutDashboard size={18} />
            {sidebarOpen && <span>Dashboard</span>}
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        <header className="dashboard-header">
          <button
            className="hamburger mobile-only"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className="header-left">Welcome, {waiterName}</div>

          <div className="header-right" ref={dropdownRef}>
            <div
              className="profile-circle"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {waiterName.charAt(0).toUpperCase()}
            </div>
            {dropdownOpen && (
              <div className="dropdown-menu">
                <button onClick={handleLogout}>
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Waiter Home Content */}
        <main className="dashboard-content">
          <h2 className="text-xl font-bold mb-4">My Assigned Tables</h2>
          <div className="tables-grid">
            {assignedTables.map((table, idx) => (
              <div key={idx} className="table-card">
                <h3>Table {table.number}</h3>
                <p>Status: {table.status}</p>
                <p>Items: {table.items?.length || 0}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
