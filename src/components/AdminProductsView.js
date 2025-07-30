import React from "react";
import AdminProductCard from "./AdminProductCard";

function AdminProductsView({ products }) {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-3">Manage Products</h2>
      <div className="d-flex flex-wrap justify-content-center">
        {products.map((product) => (
          <AdminProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default AdminProductsView;
