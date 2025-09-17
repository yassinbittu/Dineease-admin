import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, UserCog, X } from "lucide-react";
import "./staff.css";

interface Staff {
  id: number;
  staffId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  shift: string;
  salary: string;
  startDate: string;
  endDate: string | "Ongoing";
  status: "Active" | "Pending" | "Inactive";
}

export default function AdminStaffManagement() {
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [editId, setEditId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState("All Staff");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<Partial<Staff>>({});

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("staffList") || "[]");
    setStaffList(stored);
  }, []);

  const saveStaff = (newStaff: Staff[]) => {
    setStaffList(newStaff);
    localStorage.setItem("staffList", JSON.stringify(newStaff));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddOrUpdate = () => {
    if (
      !form.firstName ||
      !form.lastName ||
      !form.email ||
      !form.phone ||
      !form.role ||
      !form.shift ||
      !form.salary ||
      !form.startDate ||
      !form.status
    )
      return;

    if (editId) {
      const updated = staffList.map((s) =>
        s.id === editId ? ({ ...s, ...form } as Staff) : s
      );
      saveStaff(updated);
      setEditId(null);
    } else {
      const newStaff: Staff = {
        id: Date.now(),
        staffId: "STF" + Math.floor(1000 + Math.random() * 9000), // auto generated ID
        firstName: form.firstName!,
        lastName: form.lastName!,
        email: form.email!,
        phone: form.phone!,
        role: form.role!,
        shift: form.shift!,
        salary: form.salary!,
        startDate: form.startDate!,
        endDate: form.endDate || "Ongoing",
        status: form.status as "Active" | "Pending" | "Inactive",
      };
      saveStaff([...staffList, newStaff]);
    }

    setForm({});
    setModalOpen(false);
  };

  const handleEdit = (staff: Staff) => {
    setForm(staff);
    setEditId(staff.id);
    setModalOpen(true);
  };

  const handleRemove = (id: number) => {
    const updated = staffList.filter((s) => s.id !== id);
    saveStaff(updated);
  };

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
                <span className={`status ${staff.status.toLowerCase()}`}>
                  {staff.status}
                </span>
              </td>
              <td>
                <button className="action-btn edit" onClick={() => handleEdit(staff)}>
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
              <select name="role" value={form.role || ""} onChange={handleChange}>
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
                type="text"
                name="endDate"
                placeholder="Enter date or 'Ongoing'"
                value={form.endDate || ""}
                onChange={handleChange}
              />
              <select
                name="status"
                value={form.status || ""}
                onChange={handleChange}
              >
                <option value="">Select Status</option>
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Inactive">Inactive</option>
              </select>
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
