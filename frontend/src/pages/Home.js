import React from "react";
import SweetList from "../components/SweetList";
import AddSweet from "../components/AddSweet";

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Sweet Shop</h1>
      <AddSweet />
      <hr />
      <SweetList />
    </div>
  );
}
