import React, { useState } from "react";

export default function Products() {
  const items = [
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Bag", price: 800, category: "Bags" },
    { name: "Headphones", price: 1200, category: "Electronics" },
    { name: "Pen", price: 10, category: "Stationery" },
  ];

  const [cat, setCat] = useState("All");

  const filtered =
    cat === "All" ? items : items.filter((p) => p.category === cat);

  return (
    <div>
      <h2>Product List</h2>

      <select onChange={(e) => setCat(e.target.value)}>
        <option>All</option>
        <option>Stationery</option>
        <option>Bags</option>
        <option>Electronics</option>
      </select>

      <ul>
        {filtered.map((p, i) => (
          <li key={i}>
            {p.name} – ₹{p.price} ({p.category})
          </li>
        ))}
      </ul>
    </div>
  );
}
