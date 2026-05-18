import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProductForm({ onAddProduct }) {
  const navigate = useNavigate();
  const [fields, setFields] = useState({ name: "", origin: "", description: "", price: "", image: "" });

  function handleTyping(e) {
    setFields({ ...fields, [e.target.name]: e.target.value });
  }

  function handlePostSubmit(e) {
    e.preventDefault();
    const cleanPayload = { ...fields, price: parseFloat(fields.price || 0) };

    fetch("http://localhost:3001/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cleanPayload)
    })
      .then((r) => r.json())
      .then((savedItem) => {
        onAddProduct(savedItem);
        navigate("/products");
      });
  }

  const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-espresso/20 focus:border-espresso text-sm";

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Provision New Catalog Resource</h2>
      <form onSubmit={handlePostSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">Product Label Identity</label>
          <input type="text" name="name" required placeholder="e.g., Espresso Supremo" value={fields.name} onChange={handleTyping} className={inputClass} />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">Origin Region Location</label>
          <input type="text" name="origin" required placeholder="e.g., Ethiopia" value={fields.origin} onChange={handleTyping} className={inputClass} />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">Flavor Notes</label>
          <textarea name="description" required placeholder="Describe acidity ratings, sensory profiles..." value={fields.description} onChange={handleTyping} className={`${inputClass} min-h-[100px]`} />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">Market Price ($)</label>
          <input type="number" step="0.01" name="price" required placeholder="14.99" value={fields.price} onChange={handleTyping} className={inputClass} />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">Image Resource Asset URL</label>
          <input type="url" name="image" placeholder="https://example.com/coffee.jpg" value={fields.image} onChange={handleTyping} className={inputClass} />
        </div>
        <button type="submit" className="w-full bg-espresso text-white font-medium py-2.5 rounded-lg hover:bg-amber-950 shadow transition-colors duration-150 text-sm mt-2 cursor-pointer">
          Commit to Server
        </button>
      </form>
    </div>
  );
}

export default AddProductForm;