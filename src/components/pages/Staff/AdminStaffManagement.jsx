import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, UserCog, X } from "lucide-react";
import "./staff.css";

export default function AdminStaffManagement() {
  const [staffList, setStaffList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [activeTab, setActiveTab] = useState("All Staff");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({});

  const API_BASE = "http://localhost:8082/dine-ease/api/v1/staff";

  // ✅ Use token from localStorage (or fallback hardcoded one)
  const TOKEN =
    localStorage.getItem("token") ||
    "eyJhbGciOiJIUzUxMiJ9.eyJ1c2VySWQiOjYsInVzZXJuYW1lIjoiaWFteWFzc2luMjVAZ21haWwuY29tIiwic3ViIjoiaWFteWFzc2luMjVAZ21haWwuY29tIiwiaWF0IjoxNzU4Mzg2ODU5LCJleHAiOjE3NTgzODc3NTl9.2e-jEySG07A7MdISG4BK-PbA2C9lVA5vAc8d3UR48XYfUc6d0IG_a2EnoNrWN3k3hxknhlHpxxcVV8FO7GsWZw";

  // ✅ Fetch staff list from API
  useEffect(() => {
    fetch(`${API_BASE}/all`, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch staff");
        return res.json();
      })
      .then((data) => setStaffList(data))
      .catch((err) => {
        console.error("Error fetching staff:", err);
        setStaffList([]);
      });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Add or Update Staff
  const handleAddOrUpdate = async () => {
    if (
      !form.firstName ||
      !form.lastName ||
      !form.email ||
      !form.phone ||
      !form.role ||
      !form.shift ||
      !form.salary ||
      !form.startDate ||
      !form.endDate
    )
      return;

    try {
      if (editId) {
        // 🔹 Update staff
        const res = await fetch(`${API_BASE}/update-staff`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${TOKEN}`,
          },
          body: JSON.stringify(form),
        });
        if (res.ok) {
          const updated = staffList.map((s) =>
            s.id === editId ? { ...s, ...form } : s
          );
          setStaffList(updated);
          setEditId(null);
        }
      } else {
        // 🔹 Add staff
        const res = await fetch(`${API_BASE}/add`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${TOKEN}`,
          },
          body: JSON.stringify(form),
        });
        if (res.ok) {
          const newStaff = await res.json();
          setStaffList([...staffList, newStaff]);
        }
      }
    } catch (err) {
      console.error("Error saving staff:", err);
    }

    setForm({});
    setModalOpen(false);
  };

  // ✅ Edit staff
  const handleEdit = (staff) => {
    setForm(staff);
    setEditId(staff.id);
    setModalOpen(true);
  };

  // ✅ Delete staff
  const handleRemove = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/delete/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
      if (res.ok) {
        const updated = staffList.filter((s) => s.id !== id);
        setStaffList(updated);
      }
    } catch (err) {
      console.error("Error deleting staff:", err);
    }
  };

  // ✅ Filter staff by tab
  const filteredStaff =
    activeTab === "All Staff"
      ? staffList
      : staffList.filter((s) =>
          activeTab === "Chefs"
            ? s.role.toLowerCase().includes("chef")
            : activeTab === "Waiters"
            ? s.role.toLowerCase().includes("waiter")
            : !s.role.toLowerCase().includes("chef") &&
              !s.role.toLowerCase().includes("waiter")
        );

  return (
    <div className="staff-page">
      <h2 className="page-title">
        <UserCog size={22} /> Staff Management
      </h2>

      {/* Tabs + Add Button */}
      <div className="tabs-add-container">
        <div className="staff-tabs">
          {["All Staff", "Chefs", "Waiters", "Other"].map((tab) => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <button
          className="add-btn"
          onClick={() => {
            setForm({});
            setEditId(null);
            setModalOpen(true);
          }}
        >
          <Plus size={16} /> Add Staff
        </button>
      </div>

      {/* Staff Table */}
      <table className="staff-table">
        <thead>
          <tr>
            <th>Staff ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
            <th>Shift</th>
            <th>Salary</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStaff.map((staff) => (
            <tr key={staff.id}>
              <td>{staff.staffId}</td>
              <td>
                {staff.firstName} {staff.lastName}
              </td>
              <td>{staff.email}</td>
              <td>{staff.phone}</td>
              <td>{staff.role}</td>
              <td>{staff.shift}</td>
              <td>{staff.salary}</td>
              <td>{staff.startDate}</td>
              <td>{staff.endDate}</td>
              <td>
                <span className={`status ${staff.status?.toLowerCase() || ""}`}>
                  {staff.status || "Inactive"}
                </span>
              </td>
              <td>
                <button
                  className="action-btn edit"
                  onClick={() => handleEdit(staff)}
                >
                  <Edit size={14} /> Edit
                </button>
                <button
                  className="action-btn delete"
                  onClick={() => handleRemove(staff.id)}
                >
                  <Trash2 size={14} /> Remove
                </button>
              </td>
            </tr>
          ))}
          {filteredStaff.length === 0 && (
            <tr>
              <td colSpan={11} style={{ textAlign: "center", padding: "20px" }}>
                No staff in {activeTab}.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Modal */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editId ? "Edit Staff" : "Add Staff"}</h3>
              <button className="close-btn" onClick={() => setModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={form.firstName || ""}
                onChange={handleChange}
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={form.lastName || ""}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email || ""}
                onChange={handleChange}
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={form.phone || ""}
                onChange={handleChange}
              />
              <select
                name="role"
                value={form.role || ""}
                onChange={handleChange}
              >
                <option value="">Select Role</option>
                <option value="Chef">Chef</option>
                <option value="Waiter">Waiter</option>
                <option value="Cleaner">Cleaner</option>
                <option value="Security">Security</option>
                <option value="Accountant">Accountant</option>
              </select>
              <input
                type="text"
                name="shift"
                placeholder="Shift Timings (e.g. 9AM - 5PM)"
                value={form.shift || ""}
                onChange={handleChange}
              />
              <input
                type="text"
                name="salary"
                placeholder="Salary"
                value={form.salary || ""}
                onChange={handleChange}
              />
              <input
                type="date"
                name="startDate"
                value={form.startDate || ""}
                onChange={handleChange}
              />
              <input
                type="date"
                name="endDate"
                placeholder="Enter date or 'Ongoing'"
                value={form.endDate || ""}
                onChange={handleChange}
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password || ""}
                onChange={handleChange}
              />
            </div>
            <div className="modal-footer">
              <button className="add-btn" onClick={handleAddOrUpdate}>
                <Plus size={16} /> {editId ? "Update Staff" : "Add Staff"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
