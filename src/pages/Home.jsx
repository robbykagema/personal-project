import React from "react";
import { useFetch } from "../hooks/useFetch";

function Home() {
  const { data: storeInfo, loading } = useFetch("http://localhost:3001/store_info");

  if (loading) return <p className="text-center py-4 text-gray-500">Loading system profile details...</p>;

  return (
    <div className="space-y-8">
      <header className="bg-orange-100 border border-orange-200 p-8 rounded-xl shadow-sm">
        <h2 className="text-3xl font-extrabold text-espresso mb-2">E-Commerce Administrative Portal</h2>
        <p className="text-gray-600 max-w-2xl">Modify catalog items, verify wholesale rates, and append new asset resource definitions live.</p>
      </header>
      
      {storeInfo && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 max-w-xl">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Identity: {storeInfo.name}</h3>
          <p className="text-gray-700 mb-2"><strong>Mission Statement:</strong> {storeInfo.description}</p>
          <p className="text-gray-700"><strong>Support Endpoint:</strong> {storeInfo.phone_number}</p>
        </div>
      )}
    </div>
  );
}

export default Home;