import { useEffect, useState } from "react";
import { Container, Card, Button, Row } from "react-bootstrap";
import CartItemCard from "../components/CartItemCard";
import { Notyf } from "notyf";
import Swal from "sweetalert2";

function Cart() {
  const notyf = new Notyf();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetchCartItems();
  }, []);

  const fetchCartItems = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/cart/get-cart`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      if (!data.cart || !data.cart.cartItems) {
        setCartItems([]);
      } else {
        setCartItems(data.cart.cartItems);
      }
    } catch (error) {
      console.error("Error fetching cart items:", error);
      notyf.error("Error fetching cart items");
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.subtotal, 0);
  };

  const handleCheckOut = () => {
    // fetch
    fetch(`${process.env.REACT_APP_API_URL}/orders/checkout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          notyf.error("Failed to checkout");
          throw new Error("Failed to checkout");
        }
        return response.json();
      })
      .then((data) => {
        // console.log("Checkout successful:", data);
        Swal.fire({
          title: "Checkout Successful",
          text: "Your order has been placed successfully.",
          icon: "success",
          confirmButtonText: "OK",
        });
        setCartItems([]);
      })
      .catch((error) => {
        notyf.error(`Error during checkout: ${error}`);
      });
  };

  const handleClearCart = () => {
    Swal.fire({
      title: "Clear Cart?",
      text: "Are you sure you want to remove all items from your cart?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, clear cart",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`${process.env.REACT_APP_API_URL}/cart/clear-cart`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })
          .then((response) => {
            if (!response.ok) {
              throw new Error("Failed to clear cart");
            }
            return response.json();
          })
          .then((data) => {
            setCartItems([]);
            notyf.success("Cart cleared successfully");
          })
          .catch((error) => {
            console.error("Error clearing cart:", error);
            notyf.error("Failed to clear cart");
          });
      }
    });
  };

  return (
    <Container className="mt-4">
      <div className="d-flex align-items-center mb-4">
        <i
          className="fas fa-shopping-cart me-3 text-success"
          style={{ fontSize: "2rem" }}
        ></i>
        <h2 className="mb-0 text-success fw-bold">Your Cart</h2>
      </div>

      {cartItems.length === 0 ? (
        <Card
          className="text-center py-5"
          style={{
            borderRadius: "15px",
            border: "1px solid #e0e0e0",
          }}
        >
          <Card.Body>
            <i
              className="fas fa-shopping-cart text-muted mb-3"
              style={{ fontSize: "4rem", opacity: 0.3 }}
            ></i>
            <h4 className="text-muted mb-3">Your cart is empty</h4>
            <p className="text-muted">
              Start shopping to add items to your cart
            </p>
          </Card.Body>
        </Card>
      ) : (
        <>
          {/* Cart Summary */}
          <Card
            className="my-4 shadow-sm border-rounded-top"
            style={{
              borderRadius: "15px",
              border: "1px solid #e0e0e0",
            }}
          >
            <Card.Body className="p-4">
              <Row>
                {cartItems.map((item) => (
                  <CartItemCard
                    key={item.id}
                    item={item}
                    fetchCartItems={fetchCartItems}
                  />
                ))}
              </Row>

              <hr style={{ margin: "1rem 0", borderColor: "#e0e0e0" }} />
              <div className="d-flex justify-content-between align-items-center mb-4">
                <span
                  className="fw-bold text-success"
                  style={{ fontSize: "1.4rem" }}
                >
                  Total Amount:
                </span>
                <span
                  className="fw-bold text-success"
                  style={{ fontSize: "1.6rem" }}
                >
                  ₱
                  {calculateTotal().toLocaleString("en-PH", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>

              <div className="d-flex gap-2">
                <Button
                  onClick={handleCheckOut}
                  variant="success"
                  size="lg"
                  className="flex-grow-1"
                  style={{
                    borderRadius: "10px",
                    fontWeight: "600",
                    padding: "12px",
                    fontSize: "1.1rem",
                    border: "none",
                    boxShadow: "0 4px 15px rgba(76, 175, 80, 0.3)",
                  }}
                >
                  <i className="fas fa-credit-card me-2"></i>
                  Proceed to Checkout
                </Button>

                <Button
                  onClick={handleClearCart}
                  variant="outline-danger"
                  size="lg"
                  style={{
                    borderRadius: "10px",
                    fontWeight: "600",
                    padding: "12px",
                    fontSize: "0.9rem",
                    minWidth: "120px",
                  }}
                >
                  <i className="fas fa-trash me-2"></i>
                  Clear Cart
                </Button>
              </div>
            </Card.Body>
          </Card>
        </>
      )}

      {/* Custom Styles */}
      <style jsx>{`
        .cart-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15) !important;
        }

        .btn-outline-success:hover {
          background-color: #28a745;
          border-color: #28a745;
        }

        .btn-outline-danger:hover {
          background-color: #dc3545;
          border-color: #dc3545;
          color: white;
        }
      `}</style>
    </Container>
  );
}

export default Cart;
