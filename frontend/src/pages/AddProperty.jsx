import { useState } from "react";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/AddProperty.css";

export default function AddProperty() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/properties/add", { title, location, price }, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setMessage("✅ Property added successfully!");
      setTitle("");
      setLocation("");
      setPrice("");
    } catch (err) {
      setMessage("❌ Failed to add property");
    }
  };

  return (
    <div className="add-container">
      <div className="add-card">
        <h2>Add New Property 🏗️</h2>
        {message && <p>{message}</p>}
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Property Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Price (₹)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <button type="submit">Add Property</button>
        </form>
      </div>
    </div>
  );
}
