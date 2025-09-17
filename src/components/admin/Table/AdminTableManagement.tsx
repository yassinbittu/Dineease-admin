import { useState, useEffect } from "react";
import { CheckCircle, XCircle, Brush, Plus, Minus, Save, Sofa } from "lucide-react";
import "./tables.css";

type TableStatus = "available" | "booked" | "cleaning";
type TablePosition = "window" | "outdoor" | "center" | "private";

interface Table {
  id: number;
  status: TableStatus;
  capacity: number;
  position: TablePosition;
}

export default function AdminTableManagement() {
  const [tables, setTables] = useState<Table[]>([]);
  const [inputCount, setInputCount] = useState<number | "">("");
  const [filter, setFilter] = useState<{
    status?: TableStatus;
    capacity?: number;
    position?: TablePosition;
  }>({});

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tables") || "[]");
    setTables(stored);
    setInputCount(stored.length || "");
  }, []);

  const saveTables = (newTables: Table[]) => {
    setTables(newTables);
    setInputCount(newTables.length || "");
    localStorage.setItem("tables", JSON.stringify(newTables));
  };

  const handleAddTable = () => {
    const newTable: Table = {
      id: tables.length + 1,
      status: "available",
      capacity: 4,
      position: "center",
    };
    saveTables([...tables, newTable]);
  };

  const handleRemoveTable = () => {
    if (tables.length === 0) return;
    const updated = tables.slice(0, -1);
    saveTables(updated);
  };

  const handleSaveInput = () => {
    if (!inputCount || inputCount < 0) return;

    const newTables: Table[] = Array.from({ length: inputCount }, (_, i) => ({
      id: i + 1,
      status: tables[i]?.status || "available",
      capacity: tables[i]?.capacity || 4,
      position: tables[i]?.position || "center",
    }));

    saveTables(newTables);
  };

  const handleChangeStatus = (id: number, newStatus: TableStatus) => {
    const updated = tables.map((t) =>
      t.id === id ? { ...t, status: newStatus } : t
    );
    saveTables(updated);
  };

  const handleChangeCapacity = (id: number, capacity: number) => {
    const updated = tables.map((t) =>
      t.id === id ? { ...t, capacity } : t
    );
    saveTables(updated);
  };

  const handleChangePosition = (id: number, position: TablePosition) => {
    const updated = tables.map((t) =>
      t.id === id ? { ...t, position } : t
    );
    saveTables(updated);
  };

  // Apply filters
  const filteredTables = tables.filter((t) => {
    if (filter.status && t.status !== filter.status) return false;
    if (filter.position && t.position !== filter.position) return false;
    if (filter.capacity && t.capacity !== filter.capacity) return false;
    return true;
  });

  return (
    <div className="tables-page">
      <h2 className="page-title"><Sofa size={22} /> Table Management</h2>

      {/* Add / Remove Controls */}
      <div className="add-table-section">
        <button onClick={handleRemoveTable}>
          <Minus size={16} />
        </button>

        <input
          type="number"
          min="0"
          value={inputCount}
          onChange={(e) => setInputCount(Number(e.target.value))}
          className="table-input"
        />

        <button onClick={handleAddTable}>
          <Plus size={16} />
        </button>

        <button onClick={handleSaveInput}>
          <Save size={16} /> Save
        </button>
      </div>

      {/* Stats */}
      <div className="stats">
        <p>Total: {tables.length}</p>
        <p>Available: {tables.filter((t) => t.status === "available").length}</p>
        <p>Booked: {tables.filter((t) => t.status === "booked").length}</p>
        <p>Cleaning: {tables.filter((t) => t.status === "cleaning").length}</p>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <select
          onChange={(e) => setFilter({ ...filter, status: e.target.value as TableStatus })}
        >
          <option value="">All Status</option>
          <option value="available">Available</option>
          <option value="booked">Booked</option>
          <option value="cleaning">Cleaning</option>
        </select>

        <select
          onChange={(e) => setFilter({ ...filter, position: e.target.value as TablePosition })}
        >
          <option value="">All Positions</option>
          <option value="window">Window</option>
          <option value="outdoor">Outdoor</option>
          <option value="center">Center</option>
          <option value="private">Private</option>
        </select>

        <select
          onChange={(e) => setFilter({ ...filter, capacity: Number(e.target.value) })}
        >
          <option value="">All Capacities</option>
          <option value="2">2-seater</option>
          <option value="4">4-seater</option>
          <option value="6">6-seater</option>
          <option value="8">8-seater</option>
        </select>
      </div>

      {/* Table Grid */}
      <div className="tables-grid">
        {filteredTables.map((table) => (
          <div key={table.id} className={`table-card ${table.status}`}>
            <h3>Table {table.id}</h3>
            <p>Status: {table.status}</p>

            {/* Capacity */}
            <label>
              Capacity:
              <input
                type="number"
                min="2"
                max="12"
                value={table.capacity}
                onChange={(e) => handleChangeCapacity(table.id, Number(e.target.value))}
              />
            </label>

            {/* Position */}
            <label>
              Position:
              <select
                value={table.position}
                onChange={(e) =>
                  handleChangePosition(table.id, e.target.value as TablePosition)
                }
              >
                <option value="window">Window</option>
                <option value="outdoor">Outdoor</option>
                <option value="center">Center</option>
                <option value="private">Private</option>
              </select>
            </label>

            {/* Status Buttons */}
            <div className="actions">
              <button onClick={() => handleChangeStatus(table.id, "available")}>
                <CheckCircle size={16} /> Available
              </button>
              <button onClick={() => handleChangeStatus(table.id, "booked")}>
                <XCircle size={16} /> Booked
              </button>
              <button onClick={() => handleChangeStatus(table.id, "cleaning")}>
                <Brush size={16} /> Cleaning
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
