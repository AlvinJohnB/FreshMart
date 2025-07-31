import React from "react";
import { Card, Button, Badge } from "react-bootstrap";
import { Notyf } from "notyf";

function ProductCard({ product }) {
  const notyf = new Notyf();
  const { name, description, price } = product;

  // Format price to Philippine Peso
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
    }).format(price);
  };

  const handleAddToCart = (product) => {
    // fetch req
    fetch(`${process.env.REACT_APP_API_URL}/cart/add-to-cart`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        productId: product._id,
        quantity: 1,
        subtotal: product.price,
      }),
    })
      .then((response) => {
        console.log("Response:", response);
        if (response.ok) {
          notyf.success(`${product.name} added to cart successfully`);
        } else {
          notyf.error(`Failed to add ${product.name} to cart`);
        }
      })
      .catch((error) => {
        notyf.error(`Error adding ${product.name} to cart: ${error}`);
      });
  };

  return (
    <Card
      className="h-100 shadow-sm product-card col-12 col-md-2 mx-2 mb-2"
      style={{
        borderRadius: "15px",
        overflow: "hidden",
        border: "1px solid #ccccccff",
      }}
    >
      {/* Product Image Placeholder */}
      <div
        className="card-img-top d-flex align-items-center justify-content-center"
        style={{
          height: "200px",
          background: "linear-gradient(135deg, #81C784 0%, #4CAF50 100%)",
          position: "relative",
        }}
      >
        {/* Product Icon/Placeholder */}
        <div className="text-white text-center">
          <i
            className="fas fa-apple-alt"
            style={{ fontSize: "3rem", opacity: 0.3 }}
          ></i>
          <div style={{ fontSize: "0.8rem", opacity: 0.7, marginTop: "5px" }}>
            Product Image
          </div>
        </div>
      </div>

      <Card.Body className="d-flex flex-column">
        {/* Product Name */}
        <Card.Title
          className="fw-bold text-success mb-2"
          style={{ fontSize: "1.1rem", minHeight: "2.2rem" }}
        >
          {name}
        </Card.Title>

        {/* Product Description */}
        <Card.Text
          className="text-muted flex-grow-1"
          style={{
            fontSize: "0.9rem",
            lineHeight: "1.4",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {description}
        </Card.Text>

        {/* Price and Add to Cart Section */}
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span
              className="fw-bold text-success"
              style={{ fontSize: "1.3rem" }}
            >
              {formatPrice(price)}
            </span>
            <small className="text-muted">per kg</small>
          </div>

          {/* Action Buttons */}
          <div className="d-grid gap-2">
            <Button
              onClick={() => handleAddToCart(product)}
              variant="success"
              size="sm"
              style={{
                borderRadius: "8px",
                fontWeight: "600",
                padding: "8px 16px",
              }}
            >
              <i className="fas fa-shopping-cart me-2"></i>
              Add to Cart
            </Button>
          </div>
        </div>
      </Card.Body>

      {/* Hover Effect Styles */}
      <style jsx>{`
        .product-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15) !important;
        }
      `}</style>
    </Card>
  );
}

export default ProductCard;
