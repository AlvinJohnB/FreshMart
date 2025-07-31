import { useState, useEffect } from "react";
import { Form, Button, Container } from "react-bootstrap";
import { Notyf } from "notyf";
import { useNavigate } from "react-router-dom";

function CreateProduct() {
  const navigate = useNavigate();
  const notyf = new Notyf();
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productPrice, setProductPrice] = useState(0);
  const [isBtnActive, setIsBtnActive] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch(`${process.env.REACT_APP_API_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        name: productName,
        description: productDescription,
        price: productPrice,
      }),
    })
      .then((response) => {
        if (!response.ok) {
          notyf.error("Failed to create product. Please try again.");
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then(() => {
        notyf.success("Product created successfully!");
        navigate("/products"); // Redirect to products page after creation
        // Reset Form
        setProductName("");
        setProductDescription("");
        setProductPrice(0);
        setIsBtnActive(false);
      });
  };

  useEffect(() => {
    if (productName && productDescription && productPrice > 0) {
      setIsBtnActive(true);
    } else {
      setIsBtnActive(false);
    }
  }, [productDescription, productName, productPrice]);

  return (
    <Container style={{ maxWidth: "500px", marginTop: "2rem" }}>
      <h2>Create Product</h2>
      <Form onSubmit={(e) => handleSubmit(e)}>
        <Form.Group className="mb-3" controlId="formProductName">
          <Form.Label>Product Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter product name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formProductDescription">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="Enter description"
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formProductPrice">
          <Form.Label>Price</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter price"
            value={productPrice}
            onChange={(e) => setProductPrice(e.target.value)}
          />
        </Form.Group>

        {/* <Form.Group className="mb-3" controlId="formProductImage">
          <Form.Label>Image URL</Form.Label>
          <Form.Control type="text" placeholder="Enter image URL" />
        </Form.Group> */}

        <Button disabled={!isBtnActive} variant="success" type="submit">
          Create
        </Button>
      </Form>
    </Container>
  );
}

export default CreateProduct;
