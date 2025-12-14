import React, { useEffect, useState, useContext } from "react";
import { getSweets } from "../api/api";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function SweetList() {
  const navigate = useNavigate();

  // 🔥 GLOBAL CART STATE
  const { cartItems, setCartItems, cartQty, setCartQty } =
    useContext(CartContext);

  const [sweets, setSweets] = useState([]);

  // ================= FETCH SWEETS =================
  useEffect(() => {
    fetchSweets();
  }, []);

  const fetchSweets = async () => {
    try {
      const data = await getSweets();
      setSweets(data);
    } catch (error) {
      console.error("Error fetching sweets", error);
    }
  };

  // ================= CART SYNC =================
  useEffect(() => {
    const items = sweets.filter((sweet) => cartQty[sweet.id] > 0);
    setCartItems(items);
  }, [cartQty, sweets, setCartItems]);

  // ================= QUANTITY CONTROLS =================
  const increaseQty = (id, stock) => {
    setCartQty((prev) => ({
      ...prev,
      [id]: Math.min((prev[id] || 0) + 1, stock),
    }));
  };

  const decreaseQty = (id) => {
    setCartQty((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 0) - 1, 0),
    }));
  };

  // ================= BUY WITH LOGIN CHECK =================
  const handleBuy = (sweet) => {
    const token = localStorage.getItem("token"); // OR isLoggedIn

    if (!token) {
      alert("Please login to buy this product");
      navigate("/login");
      return;
    }

    // Logged in → add product
    setCartQty((prev) => ({
      ...prev,
      [sweet.id]: Math.min(
        (prev[sweet.id] || 0) + 1,
        sweet.quantity
      ),
    }));
  };

  // ================= TOTAL ITEMS =================
  const totalSelectedItems = Object.values(cartQty).reduce(
    (sum, qty) => sum + qty,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>🍬 Sweet List</h2>

      <button
        onClick={() => navigate("/cart")}
        style={{
          marginBottom: "20px",
          padding: "8px 14px",
          cursor: "pointer",
        }}
      >
        🛒 Open Cart ({totalSelectedItems})
      </button>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {sweets.map((sweet) => (
          <div
            key={sweet.id}
            style={{
              border: "1px solid #ccc",
              width: "250px",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <img
              src={sweet.image || "https://via.placeholder.com/250"}
              alt={sweet.name}
              style={{
                width: "100%",
                height: "160px",
                objectFit: "cover",
                borderRadius: "6px",
              }}
            />

            <h3>{sweet.name}</h3>
            <p><b>Category:</b> {sweet.category}</p>
            <p><b>Price:</b> ₹{sweet.price}</p>
            <p><b>Stock:</b> {sweet.quantity}</p>

            {/* Quantity Controls */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginTop: "10px",
              }}
            >
              <button onClick={() => decreaseQty(sweet.id)}>-</button>
              <b>{cartQty[sweet.id] || 0}</b>
              <button
                onClick={() => increaseQty(sweet.id, sweet.quantity)}
              >
                +
              </button>
            </div>

            {/* Buy Button */}
            <button
              onClick={() => handleBuy(sweet)}
              style={{
                marginTop: "12px",
                padding: "6px 12px",
                width: "100%",
                background: "#22c55e",
                color: "white",
                border: "none",
                cursor: "pointer",
                borderRadius: "4px",
              }}
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
