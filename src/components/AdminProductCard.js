import { Card, Button, Badge } from "react-bootstrap";
import ProductActiveToggle from "./ProductActiveToggle";

function AdminProductCard({ product, updateProduct, setProducts }) {
  const { name, description, price, isActive } = product;

  // Format price to Philippine Peso
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
    }).format(price);
  };

  return (
    <Card
      className={`h-100 shadow-sm admin-product-card col-12 col-md-2 mx-2 mb-2 ${
        !isActive ? "inactive-product" : ""
      }`}
      style={{
        borderRadius: "15px",
        overflow: "hidden",
        border: "1px solid #ccccccff",
        opacity: isActive ? 1 : 0.75,
        backgroundColor: isActive ? "#ffffff" : "#f8f9fa",
      }}
    >
      {/* Status Badge */}
      <div
        className="position-absolute"
        style={{ top: "10px", right: "10px", zIndex: 1 }}
      >
        <ProductActiveToggle setProducts={setProducts} product={product} />
        <Badge bg={isActive ? "success" : "secondary"}>
          {isActive ? "Active" : "Inactive"}
        </Badge>
      </div>

      {/* Product Image Placeholder */}
      <div
        className="card-img-top d-flex align-items-center justify-content-center"
        style={{
          height: "200px",
          background: isActive
            ? "linear-gradient(135deg, #81C784 0%, #4CAF50 100%)"
            : "linear-gradient(135deg, #9E9E9E 0%, #616161 100%)",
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
          className={`fw-bold mb-2 ${isActive ? "text-success" : "text-muted"}`}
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

        {/* Price Section */}
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span
              className={`fw-bold ${isActive ? "text-success" : "text-muted"}`}
              style={{ fontSize: "1.3rem" }}
            >
              {formatPrice(price)}
            </span>
            <small className="text-muted">per kg</small>
          </div>

          {/* Admin Action Button */}
          <div className="d-grid gap-2">
            <Button
              onClick={() => updateProduct(product)}
              variant="primary"
              size="sm"
              style={{
                borderRadius: "8px",
                fontWeight: "600",
                padding: "8px 16px",
              }}
            >
              <i className="fas fa-edit me-2"></i>
              Update Product
            </Button>
          </div>
        </div>
      </Card.Body>

      {/* Hover Effect Styles */}
      <style jsx>{`
        .admin-product-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .admin-product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15) !important;
        }
        .inactive-product {
          filter: grayscale(20%);
        }
        .inactive-product:hover {
          filter: grayscale(10%);
        }
      `}</style>
    </Card>
  );
}

export default AdminProductCard;
