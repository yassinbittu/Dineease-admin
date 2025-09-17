import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Header from "../../layout/Header";
import "./AdminAddRestaurant.css";

export default function AdminAddRestaurant() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: "", location: "", description: "" })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    localStorage.setItem("restaurantName", form.name)
    alert("Restaurant details saved!")
    navigate("/admin/dashboard")
  }

  return (
    <>
      <Header />
      <div className="page-container">
        <form onSubmit={handleSubmit} className="form-box">
          <h2>🍴 Add Restaurant</h2>
          <input
            type="text"
            name="name"
            placeholder="Restaurant Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
            required
          />
          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
          />
          <button type="submit">Save Restaurant</button>
        </form>
      </div>
    </>
  )
}
