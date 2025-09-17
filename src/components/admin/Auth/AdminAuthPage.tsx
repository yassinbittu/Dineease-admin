import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "./AdminAuthPage.css"

export default function AdminAuthPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: "", email: "", password: "" })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.password) {
      alert("All fields are required!")
      return
    }

    // Save admin details to localStorage
    localStorage.setItem("adminName", form.name)
    localStorage.setItem("adminEmail", form.email)
    localStorage.setItem("adminPassword", form.password)

    // Keep track of logged in admin
    localStorage.setItem("loggedInAdmin", form.name)

    // Check restaurant
    const restaurant = localStorage.getItem("restaurantName")
    if (restaurant) {
      navigate("/admin/dashboard")
    } else {
      navigate("/admin/add-restaurant")
    }
  }

  return (
    <div className="page-container">
      <form onSubmit={handleSubmit} className="form-box">
        <h2>🔑 Sign In</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Sign In</button>
      </form>
    </div>
  )
}
