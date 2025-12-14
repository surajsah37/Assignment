import React, { useState } from "react";
import "../index.css";

function AddSweet() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !category || price <= 0 || quantity < 0) {
      alert("Please fill all fields correctly");
      return;
    }

    console.log({ name, category, price, quantity, image });

    setName("");
    setCategory("");
    setPrice("");
    setQuantity("");
    setImage("");
  };

  return (
    <div className="add-sweet-card">
      <h2>➕ Add New Sweet</h2>

      <form onSubmit={handleSubmit} className="add-sweet-form">
        <input
          placeholder="Sweet Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price (₹)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="Stock Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <input
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <button type="submit" className="add-btn">
          Add Sweet
        </button>
      </form>

      {image && (
        <img
          src={image}
          alt="Preview"
          className="preview-img"
        />
      )}
    </div>
  );
}

export default AddSweet;
