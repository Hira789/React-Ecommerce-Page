import React from "react";
import ProductList from "./components/ProductList";
import Interview from "./interview/Interview"; // ✅ sahi path

const App = () => {
  return (
    <div>
      <h1>My Products</h1>
      <ProductList />
      <h2>Interview Products</h2>
      <Interview /> {/* ✅ yahan show hoga */}
    </div>
  );
};

export default App;
