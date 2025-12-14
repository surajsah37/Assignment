
import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";


// ✅ Input styling
const inputStyle = {
  padding: "12px",
  fontSize: "14px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  outline: "none",
  width: "100%",
};

export default function Cart() {
  const navigate = useNavigate();

  // 🔥 GLOBAL CART STATE (Context API)
  const { cartItems, cartQty, setCartQty, setCartItems } =
    useContext(CartContext);

  // Address state
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    pincode: "",
  });

  // Increase quantity
  const increaseQty = (id, stock) => {
    setCartQty((prev) => ({
      ...prev,
      [id]: Math.min((prev[id] || 0) + 1, stock),
    }));
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    setCartQty((prev) => {
      const updated = { ...prev, [id]: Math.max((prev[id] || 0) - 1, 0) };

      // Remove item if qty becomes 0
      if (updated[id] === 0) {
        delete updated[id];
        setCartItems((items) =>
          items.filter((item) => item.id !== id)
        );
      }
      return updated;
    });
  };

  // Calculate total
  const grandTotal = cartItems.reduce(
    (sum, item) => sum + (cartQty[item.id] || 0) * item.price,
    0
  );

  // Place order
  const placeOrder = () => {
    if (
      !address.name ||
      !address.phone ||
      !address.street ||
      !address.city ||
      !address.pincode
    ) {
      alert("Please fill complete delivery address");
      return;
    }

    alert("✅ Order placed successfully!");

    // Clear cart after order
    setCartItems([]);
    setCartQty({});

    navigate("/");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <>
          <p>No items in cart</p>
          <button onClick={() => navigate("/")}>
            ← Back to Sweet List
          </button>
        </>
      ) : (
        <>
          {/* CART ITEMS */}
          {cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: "grid",
                gridTemplateColumns: "80px 1fr 140px 100px",
                gap: "15px",
                alignItems: "center",
                marginBottom: "15px",
                paddingBottom: "10px",
                borderBottom: "1px solid #ddd",
              }}
            >
              {/* IMAGE */}
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "70px",
                  height: "70px",
                  objectFit: "cover",
                  borderRadius: "6px",
                }}
              />

              {/* NAME */}
              <b>{item.name}</b>

              {/* QUANTITY */}
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <b>{cartQty[item.id]}</b>
                <button onClick={() => increaseQty(item.id, item.quantity)}>
                  +
                </button>
              </div>

              {/* PRICE */}
              <div style={{ textAlign: "right", fontWeight: "bold" }}>
                ₹{cartQty[item.id] * item.price}
              </div>
            </div>
          ))}

          {/* TOTAL */}
          <h3 style={{ textAlign: "right", marginTop: "10px" }}>
            Total Amount: ₹{grandTotal}
          </h3>

          {/* DELIVERY ADDRESS */}
          <hr style={{ margin: "30px 0" }} />

          <div
            style={{
              maxWidth: "700px",
              margin: "0 auto",
              padding: "25px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              background: "#fafafa",
            }}
          >
            <h3 style={{ marginBottom: "20px" }}>📍 Delivery Address</h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "15px",
              }}
            >
              <input
                placeholder="Full Name"
                value={address.name}
                onChange={(e) =>
                  setAddress({ ...address, name: e.target.value })
                }
                style={inputStyle}
              />

              <input
                placeholder="Phone Number"
                value={address.phone}
                onChange={(e) =>
                  setAddress({ ...address, phone: e.target.value })
                }
                style={inputStyle}
              />

              <input
                placeholder="Street Address"
                value={address.street}
                onChange={(e) =>
                  setAddress({ ...address, street: e.target.value })
                }
                style={{ ...inputStyle, gridColumn: "span 2" }}
              />

              <input
                placeholder="City"
                value={address.city}
                onChange={(e) =>
                  setAddress({ ...address, city: e.target.value })
                }
                style={inputStyle}
              />

              <input
                placeholder="Pincode"
                value={address.pincode}
                onChange={(e) =>
                  setAddress({ ...address, pincode: e.target.value })
                }
                style={inputStyle}
              />
            </div>

            <button
              onClick={placeOrder}
              style={{
                marginTop: "20px",
                width: "100%",
                padding: "14px",
                fontSize: "16px",
                background: "#28a745",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              ✅ Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}

