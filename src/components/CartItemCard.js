import { useEffect, useState } from "react";
import { Card, Button, Form, Col } from "react-bootstrap";
import { Notyf } from "notyf";

function CartItemCard({ item, fetchCartItems }) {
  const notyf = new Notyf();
  const [loading, setLoading] = useState(false);
  const [oldQuantity, setOldQuantity] = useState(item.quantity);
  const [quantity, setQuantity] = useState(item.quantity);

  const removeFromCart = async (itemId) => {
    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/cart/${itemId}/remove-from-cart`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ productId: itemId }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to remove item from cart");
      }

      // Refresh cart items after removal
      await fetchCartItems();
      notyf.success("Item removed from cart successfully");
    } catch (error) {
      console.error("Error removing item from cart:", error);
      notyf.error("Error removing item from cart");
    }
    setLoading(false);
  };

  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;

    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/cart/update-cart-quantity`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            productId: itemId,
            newQuantity: parseInt(newQuantity),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update quantity");
      }

      // Refresh cart items after update
      await fetchCartItems();
      notyf.success("Quantity updated successfully");
    } catch (error) {
      console.error("Error updating quantity:", error);
      notyf.error("Error updating quantity");
    }
    setLoading(false);
  };
  return (
    <Col xs={12} md={6} lg={4} key={item.id} className="mb-4">
      <Card
        className="h-100 shadow-sm cart-card"
        style={{
          borderRadius: "15px",
          overflow: "hidden",
          border: "1px solid #a19f9fff",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        {/* Product Header with Gradient */}
        <div
          className="card-header border-0"
          style={{
            background: "linear-gradient(135deg, #81C784 0%, #4CAF50 100%)",
            padding: "1rem",
          }}
        >
          <div className="d-flex align-items-center text-white">
            <i
              className="fas fa-shopping-bag me-2"
              style={{ fontSize: "1.2rem" }}
            ></i>
            <h6 className="mb-0 fw-bold" style={{ fontSize: "1rem" }}>
              {item.productId.name}
            </h6>
          </div>
        </div>

        <Card.Body className="p-3">
          {/* Price Information */}
          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted" style={{ fontSize: "0.9rem" }}>
                Unit Price:
              </span>
              <span
                className="fw-bold text-success"
                style={{ fontSize: "1.1rem" }}
              >
                ₱
                {parseFloat(item.productId.price).toLocaleString("en-PH", {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <span className="text-muted" style={{ fontSize: "0.9rem" }}>
                Subtotal:
              </span>
              <span
                className="fw-bold text-success"
                style={{ fontSize: "1.2rem" }}
              >
                ₱
                {parseFloat(item.subtotal).toLocaleString("en-PH", {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>
          {/* Qty Control */}
          <div className="mb-3">
            <Form.Label
              className="text-muted mb-2 me-2"
              style={{ fontSize: "0.9rem", fontWeight: "600" }}
            >
              Quantity
            </Form.Label>
            <Form.Control
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              onBlur={(e) => {
                const newValue = Number(e.target.value);
                if (newValue !== oldQuantity) {
                  updateQuantity(item.productId._id, newValue);
                  setOldQuantity(newValue);
                }
              }}
              className="form-control-sm"
              disabled={loading}
              style={{
                display: "inline-block",
                fontWeight: "bold",
                fontSize: "1rem",
                marginRight: "10px",
              }}
            />
          </div>
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => removeFromCart(item.productId._id)}
            disabled={loading}
            className="w-100"
            style={{
              borderRadius: "8px",
              fontWeight: "600",
              padding: "10px",
              transition: "all 0.3s ease",
            }}
          >
            <i className="fas fa-trash-alt me-2"></i>
            Remove from Cart
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default CartItemCard;
