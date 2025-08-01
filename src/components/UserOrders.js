import { useEffect, useState } from "react";
import { Table, Badge, Container } from "react-bootstrap";

function UserOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // fetch orders
    const fetchOrders = () => {
      fetch(`${process.env.REACT_APP_API_URL}/orders/my-orders`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
        .then((response) => {
          if (!response.ok) {
            console.error("Failed to fetch orders");
            throw new Error("Failed to fetch orders");
          }
          return response.json();
        })
        .then((data) => {
          console.log(data.orders);
          setOrders(data.orders);
        })
        .catch((error) => {
          console.error("Error fetching orders:", error);
        });
    };

    fetchOrders();
  }, []);

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-success fw-bold">My Orders</h2>
      </div>

      {orders.length === 0 ? (
        <div
          className="text-center py-5 shadow-sm"
          style={{
            borderRadius: "15px",
            backgroundColor: "#f8f9fa",
            border: "1px solid #e0e0e0",
          }}
        >
          <div className="text-muted">
            <i
              className="fas fa-shopping-bag text-success mb-3"
              style={{ fontSize: "3rem", opacity: 0.3 }}
            ></i>
            <h5 className="text-muted mb-2">No orders found</h5>
            <p className="mb-0" style={{ fontSize: "0.9rem" }}>
              Your orders will appear here once you make a purchase.
            </p>
          </div>
        </div>
      ) : (
        <div
          className="table-responsive shadow-sm"
          style={{ borderRadius: "15px", overflow: "hidden" }}
        >
          <Table striped hover className="mb-0">
            <thead
              style={{
                background: "linear-gradient(135deg, #81C784 0%, #4CAF50 100%)",
              }}
            >
              <tr>
                <th className="text-dark fw-bold">Date</th>
                <th className="text-dark fw-bold">Order ID</th>
                <th className="text-dark fw-bold">Status</th>
                <th className="text-dark fw-bold">Items</th>
                <th className="text-dark fw-bold text-end">Total Amount</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>
                    <small className="text-muted">
                      {new Date(order.orderedOn).toLocaleDateString()}
                    </small>
                    <br />
                    <small className="text-muted">
                      {new Date(order.orderedOn).toLocaleTimeString()}
                    </small>
                  </td>
                  <td>
                    <code
                      className="text-success bg-light px-2 py-1"
                      style={{ borderRadius: "6px", fontSize: "0.85rem" }}
                    >
                      #{order._id.slice(-8)}
                    </code>
                  </td>
                  <td>
                    <Badge
                      bg={
                        order.status === "Completed"
                          ? "success"
                          : order.status === "Pending" ||
                            order.status === "pending"
                          ? "warning"
                          : order.status === "Processing"
                          ? "info"
                          : "secondary"
                      }
                      text={
                        order.status === "Pending" || order.status === "pending"
                          ? "dark"
                          : ""
                      }
                    >
                      {order.status}
                    </Badge>
                  </td>
                  <td>
                    {order.productsOrdered ? (
                      <div>
                        {order.productsOrdered.map((product, index) => (
                          <div
                            key={index}
                            className="mb-1"
                            style={{ fontSize: "0.9rem" }}
                          >
                            <i
                              className="fas fa-box me-2 text-success"
                              style={{ fontSize: "0.8rem" }}
                            ></i>
                            <strong>{product.productId.name}</strong>
                            <span className="text-muted ms-2">
                              (Qty: {product.quantity}) - ₱
                              {product.subtotal.toLocaleString("en-PH", {
                                minimumFractionDigits: 2,
                              })}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="text-muted">No items</span>
                    )}
                  </td>
                  <td className="text-end">
                    <strong
                      className="text-success"
                      style={{ fontSize: "1.1rem" }}
                    >
                      ₱
                      {order.totalPrice.toLocaleString("en-PH", {
                        minimumFractionDigits: 2,
                      })}
                    </strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </Container>
  );
}

export default UserOrders;
