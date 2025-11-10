import { useEffect, useState } from "react";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/Home.css";

export default function Home() {
  const [properties, setProperties] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    api.get("/properties").then(res => setProperties(res.data));
  }, []);

  const buyProperty = async (id) => {
    await api.put(`/properties/buy/${id}`, {}, {
      headers: { Authorization: `Bearer ${user.token}` }
    });
    setProperties(properties.map(p => p._id === id ? { ...p, status: "sold" } : p));
  };

  return (
    <div className="home-container">
      <h2 className="home-header">🏠 Available Properties</h2>
      <div className="property-grid">
        {properties.map(p => (
          <div key={p._id} className="property-card">
            <h3>{p.title}</h3>
            <p><b>Location:</b> {p.location}</p>
            <p><b>Price:</b> ₹{p.price}</p>
            <p><b>Status:</b> {p.status}</p>
            {p.status === "available" && user && (
              <button onClick={() => buyProperty(p._id)}>Buy Now</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
