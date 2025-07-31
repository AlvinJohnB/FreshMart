import { useState } from "react";
import AdminProductCard from "./AdminProductCard";
import UpdateProductModal from "./UpdateProductModal";
import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function AdminProductsView({ products, setProducts }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  const handleClose = () => {
    setShowUpdateModal(false);
    setSelectedProduct(null);
  };

  const updateProduct = (product) => {
    setSelectedProduct(product);
    setShowUpdateModal(true);
  };

  return (
    <div className="container mt-4">
      <div className="row align-items-center justify-content-center mb-4 mx-auto">
        <h2 className="text-center mb-3 me-2">Manage Products</h2>
        <Button
          className="col-md-11"
          variant="success"
          size="sm"
          as={Link}
          to="/add-product"
        >
          + Add Product
        </Button>
      </div>

      <div className="d-flex flex-wrap justify-content-center">
        {products.map((product) => (
          <AdminProductCard
            key={product._id}
            product={product}
            updateProduct={updateProduct}
            setProducts={setProducts}
          />
        ))}

        {/* Update Product Modal */}
        <UpdateProductModal
          show={showUpdateModal}
          product={selectedProduct}
          setProducts={setProducts}
          handleClose={handleClose}
        />
      </div>
    </div>
  );
}

export default AdminProductsView;
