import { useNavigate } from "react-router-dom"
import "./SuperAdmin.css"

export default function SuperAdminDashboardPage() {
  const navigate = useNavigate()

  return (
    <>
      {/* 🔴 Super Admin Header */}
      <header className="superadmin-header">
        <h1 className="superadmin-title">Dineease</h1>
      </header>

      <div className="page-container">
        <div className="button-group">
          <button
            onClick={() => navigate("/admin/auth")}
            className="superadmin-btn"
          >
            🔑 Sign In
          </button>
        </div>
      </div>
    </>
  )
}
