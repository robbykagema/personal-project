import React, { useState } from "react";
import ProductCard from "../components/ProductCard";

function ProductPage({ products, onUpdate, onDelete }) {
  const [searchTerm, setSearchTerm] = useState("");

  const displayedProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.origin.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="max-w-md">
        <input
          type="text"
          placeholder="Filter catalog dynamically by name or origin..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-espresso/40 focus:border-espresso text-base"
        />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedProducts.length > 0 ? (
          displayedProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onUpdate={onUpdate} 
              onDelete={onDelete} 
            />
          ))
        ) : (
          <p className="text-gray-500 col-span-full py-8 text-center bg-white rounded-lg border border-dashed border-gray-300">
            No active items map against your current search query criteria.
          </p>
        )}
      </div>
    </div>
  );
}

export default ProductPage;