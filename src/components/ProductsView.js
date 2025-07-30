import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";

function ProductsView({ products }) {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-3">Products</h2>
      <div className="d-flex flex-wrap justify-content-center">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductsView;
