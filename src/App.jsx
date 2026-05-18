import React from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import AddProductForm from "./pages/AddProductForm";
import { useFetch } from "./hooks/useFetch";

function App() {
  const { data: products, setData: setProducts, loading } = useFetch("http://localhost:3001/products");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <h2 className="text-2xl font-bold text-espresso animate-pulse">Brewing Portal Assets...</h2>
      </div>
    );
  }

  function handleAddProduct(newProduct) {
    setProducts([...products, newProduct]);
  }

  function handleUpdateProduct(updatedProduct) {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  }

  function handleDeleteProduct(id) {
    setProducts(products.filter(p => p.id !== id));
  }

  return (
    <div className="min-h-screen bg-cream">
      <NavBar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route 
            path="/products" 
            element={
              <ProductPage 
                products={products} 
                onUpdate={handleUpdateProduct} 
                onDelete={handleDeleteProduct} 
              />
            } 
          />
          <Route 
            path="/add-product" 
            element={<AddProductForm onAddProduct={handleAddProduct} />} 
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;