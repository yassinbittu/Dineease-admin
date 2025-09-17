import { useEffect, useState } from "react";
import {
  Newspaper,
  MoreVertical,
  Edit3,
  Trash2,
  PlusSquare,
  X,
} from "lucide-react";
import "./items.css";

/* =====================
   Interfaces
===================== */
interface Review {
  rating: number;
  comment: string;
}

interface MenuItem {
  dishName: string;
  cost: string;
  description: string;
  type: "veg" | "nonveg";
  imageUrl: string;
  category: string;
  subCategory: string;
  reviews: Review[];
}

export default function AdminItems() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [search, setSearch] = useState("");
  const [menuOpenIndex, setMenuOpenIndex] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [vegFilter, setVegFilter] = useState(false);
  const [nonVegFilter, setNonVegFilter] = useState(false);

  const [newItem, setNewItem] = useState<MenuItem>({
    dishName: "",
    cost: "",
    description: "",
    type: "veg",
    imageUrl: "",
    category: "Food",
    subCategory: "",
    reviews: [],
  });

  /* =====================
     Load items safely
  ===================== */
  const loadMenuItems = (): MenuItem[] => {
    try {
      const stored = localStorage.getItem("menuItems");
      if (!stored) return [];

      const parsed: unknown = JSON.parse(stored);

      if (Array.isArray(parsed)) {
        return parsed.map((item: MenuItem) => ({
          dishName: item.dishName ?? "",
          cost: String(item.cost ?? ""),
          description: item.description ?? "",
          type: item.type === "nonveg" ? "nonveg" : "veg",
          imageUrl: item.imageUrl ?? "",
          category: item.category ?? "Food",
          subCategory: item.subCategory ?? "",
          reviews: Array.isArray(item.reviews) ? item.reviews : [],
        }));
      }

      return [];
    } catch {
      return [];
    }
  };

  useEffect(() => {
    setItems(loadMenuItems());
  }, []);

  /* =====================
     Delete item
  ===================== */
  const handleDelete = (index: number) => {
    const updated = [...items];
    updated.splice(index, 1);
    setItems(updated);
    localStorage.setItem("menuItems", JSON.stringify(updated));
    setMenuOpenIndex(null);
  };

  /* =====================
     Save item
  ===================== */
  const handleSave = () => {
    if (!newItem.dishName || !newItem.cost || !newItem.imageUrl) {
      alert("Please fill all fields and upload an image.");
      return;
    }

    const updated = [...items];

    if (editingIndex !== null) {
      updated[editingIndex] = { ...newItem };
    } else {
      updated.push({ ...newItem });
    }

    setItems(updated);
    localStorage.setItem("menuItems", JSON.stringify(updated));

    setNewItem({
      dishName: "",
      cost: "",
      description: "",
      type: "veg",
      imageUrl: "",
      category: "Food",
      subCategory: "",
      reviews: [],
    });
    setEditingIndex(null);
    setShowModal(false);
  };

  /* =====================
     Edit item
  ===================== */
  const handleEdit = (index: number) => {
    setNewItem({ ...items[index] });
    setEditingIndex(index);
    setShowModal(true);
    setMenuOpenIndex(null);
  };

  /* =====================
     Image Upload
  ===================== */
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewItem({ ...newItem, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  /* =====================
     Stars Renderer
  ===================== */
  const renderStars = (rating: number) => {
    return (
      <div className="review-stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={star <= rating ? "star filled" : "star"}>
            ★
          </span>
        ))}
      </div>
    );
  };

  /* =====================
     Filter items
  ===================== */
  const filteredItems = items.filter((item) => {
    const matchesSearch = item.dishName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      (!vegFilter && !nonVegFilter) ||
      (vegFilter && item.type === "veg") ||
      (nonVegFilter && item.type === "nonveg");

    return matchesSearch && matchesFilter;
  });

  /* =====================
     Render
  ===================== */
  return (
    <div className="items-page">
      <h2 className="page-title">
        <Newspaper size={22} style={{ marginRight: "8px" }} /> Menu Management
      </h2>

      <div className="items-header">
        <input
          type="text"
          placeholder="Search food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <button
          className="add-btn"
          onClick={() => {
            setNewItem({
              dishName: "",
              cost: "",
              description: "",
              type: "veg",
              imageUrl: "",
              category: "Food",
              subCategory: "",
              reviews: [],
            });
            setEditingIndex(null);
            setShowModal(true);
          }}
        >
          <PlusSquare size={18} /> Add Item
        </button>
      </div>

      {/* Filters */}
      <div className="filter-switches">
        <label className="switch">
          <input
            type="checkbox"
            checked={vegFilter}
            onChange={() => setVegFilter(!vegFilter)}
          />
          <span className="slider veg"></span>
          <span className="switch-label">Veg</span>
        </label>

        <label className="switch">
          <input
            type="checkbox"
            checked={nonVegFilter}
            onChange={() => setNonVegFilter(!nonVegFilter)}
          />
          <span className="slider nonveg"></span>
          <span className="switch-label">Non-Veg</span>
        </label>
      </div>

      {filteredItems.length === 0 ? (
        <p className="empty-message">No items found.</p>
      ) : (
        <div className="items-grid">
          {filteredItems.map((item, index) => (
            <div key={index} className="item-card">
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.dishName}
                  className="item-img"
                />
              )}
              <h3 className="item-name">{item.dishName}</h3>
              <p className="item-cost">₹ {item.cost}</p>
              <p className="item-desc">{item.description}</p>
              <p className={`item-type ${item.type}`}>
                {item.type === "veg" ? "Veg" : "Non-Veg"}
              </p>
              <p className="category">
                {item.category} → {item.subCategory || "General"}
              </p>

              {/* Display ALL reviews */}
              <div className="reviews">
                {item.reviews.length > 0 ? (
                  item.reviews.map((review, i) => (
                    <div key={i} className="review-block">
                      {renderStars(review.rating)}
                      <p className="review-comment">"{review.comment}"</p>
                    </div>
                  ))
                ) : (
                  <p className="review-comment">No reviews yet</p>
                )}
              </div>

              {/* Dropdown menu */}
              <div className="menu-wrapper">
                <button
                  className="menu-btn"
                  onClick={() =>
                    setMenuOpenIndex(menuOpenIndex === index ? null : index)
                  }
                >
                  <MoreVertical size={20} />
                </button>

                {menuOpenIndex === index && (
                  <div className="menu-dropdown">
                    <button onClick={() => handleEdit(index)}>
                      <Edit3 size={16} /> Edit
                    </button>
                    <button onClick={() => handleDelete(index)}>
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingIndex !== null ? "Edit Item" : "Add New Item"}</h3>
              <button
                onClick={() => {
                  setShowModal(false);
                  setEditingIndex(null);
                }}
              >
                <X size={20} />
              </button>
            </div>

            <input
              type="text"
              placeholder="Dish Name"
              value={newItem.dishName}
              onChange={(e) =>
                setNewItem({ ...newItem, dishName: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Cost"
              value={newItem.cost}
              onChange={(e) =>
                setNewItem({ ...newItem, cost: e.target.value })
              }
            />
            <textarea
              placeholder="Description"
              value={newItem.description}
              onChange={(e) =>
                setNewItem({ ...newItem, description: e.target.value })
              }
            />
            <select
              value={newItem.type}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  type: e.target.value as "veg" | "nonveg",
                })
              }
            >
              <option value="veg">Veg</option>
              <option value="nonveg">Non-Veg</option>
            </select>

            {/* Category */}
            <select
              value={newItem.category}
              onChange={(e) =>
                setNewItem({ ...newItem, category: e.target.value })
              }
            >
              <option value="Food">Food</option>
              <option value="Drink">Drink</option>
              <option value="Dessert">Dessert</option>
              <option value="Starter">Starter</option>
              <option value="Main Course">Main Course</option>
            </select>

            {/* SubCategory */}
            <input
              type="text"
              placeholder="Subcategory (e.g., Plain Rice, Cold Drink)"
              value={newItem.subCategory}
              onChange={(e) =>
                setNewItem({ ...newItem, subCategory: e.target.value })
              }
            />

            <input type="file" accept="image/*" onChange={handleImageUpload} />
            {newItem.imageUrl && (
              <img src={newItem.imageUrl} alt="Preview" className="item-img" />
            )}

            <button className="save-btn" onClick={handleSave}>
              {editingIndex !== null ? "Update Item" : "Save Item"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
