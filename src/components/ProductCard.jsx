import React, { useState } from "react";

function ProductCard({ product, onUpdate, onDelete }) {
  const { id, name, description, origin, price, image } = product;
  const [isEditing, setIsEditing] = useState(false);
  const [priceInput, setPriceInput] = useState(price);

  function handlePatchSubmit(e) {
    e.preventDefault();
    fetch(`http://localhost:3001/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: parseFloat(priceInput) }),
    })
      .then((r) => r.json())
      .then((updatedItem) => {
        onUpdate(updatedItem);
        setIsEditing(false);
      });
  }

  function handleDelete() {
    fetch(`http://localhost:3001/products/${id}`, {
      method: "DELETE",
    }).then(() => onDelete(id));
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-md transition-shadow duration-200">
      <img src={image || "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500"} alt={name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
      <div className="p-5 flex flex-col flex-grow space-y-3">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{name}</h3>
          <p className="text-xs font-semibold text-espresso inline-block bg-orange-50 px-2 py-0.5 rounded mt-1">📍 Region: {origin}</p>
        </div>
        <p className="text-sm text-gray-600 line-clamp-3 flex-grow">{description}</p>
        
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          {isEditing ? (
            <form onSubmit={handlePatchSubmit} className="flex items-center gap-2 w-full">
              <input
                type="number"
                step="0.01"
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                className="w-24 px-2 py-1 text-sm border rounded focus:ring-1 focus:ring-espresso"
              />
              <button type="submit" className="bg-emerald-600 text-white text-xs font-medium px-3 py-1.5 rounded hover:bg-emerald-700 cursor-pointer">Save</button>
              <button type="button" onClick={() => setIsEditing(false)} className="bg-gray-400 text-white text-xs font-medium px-2 py-1.5 rounded hover:bg-gray-500 cursor-pointer">X</button>
            </form>
          ) : (
            <>
              <span className="text-xl font-black text-gray-900">${price.toFixed(2)}</span>
              <button onClick={() => setIsEditing(true)} className="text-xs font-medium text-espresso border border-espresso px-3 py-1.5 rounded hover:bg-espresso hover:text-white transition-colors duration-150 cursor-pointer">Edit Price</button>
            </>
          )}
        </div>
        <button onClick={handleDelete} className="w-full bg-red-50 text-red-600 font-medium text-sm py-2 rounded-lg hover:bg-red-100 transition-colors duration-150 mt-2 cursor-pointer">
          Remove Resource
        </button>
      </div>
    </div>
  );
}

export default ProductCard;