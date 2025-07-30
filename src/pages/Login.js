import { useState, useEffect, useContext } from "react";
import { Form, Button, Container, Row, Col } from "react-bootstrap";
import { Notyf } from "notyf";
import { useNavigate } from "react-router-dom";
import UserContext from "../context/UserContext";

function Login() {
  const notyf = new Notyf();
  const navigate = useNavigate();
  const { fetchUserData } = useContext(UserContext);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [isButtonActive, setIsButtonActive] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  useEffect(() => {
    if (formData.email === "" || formData.password === "") {
      setIsButtonActive(false);
    } else {
      setIsButtonActive(true);
    }
  }, [formData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch(`${process.env.REACT_APP_API_URL}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((response) => {
        if (!response.ok) {
          notyf.error("Login failed. Please check your credentials.");
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        // Handle successful login, e.g., set user context or redirect
        // console.log("Login successful:", data);
        localStorage.setItem("token", data.access);
        fetchUserData(data.access);
        notyf.success("Login successful!");
        navigate("/products"); // Redirect to products page after login
      })
      .catch((error) => {
        console.error("Error logging in:", error);
        notyf.error("An error occurred while logging in.");
      });
  };

  return (
    <Container>
      <Row className="justify-content-md-center">
        <Col md={6}>
          <h2 className="mb-4">Login</h2>
          <Form onSubmit={(e) => handleSubmit(e)}>
            <Form.Group controlId="formBasicEmail" className="mb-3">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={(e) => handleChange(e)}
                placeholder="Enter email"
              />
            </Form.Group>

            <Form.Group controlId="formBasicPassword" className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={formData.password}
                onChange={(e) => handleChange(e)}
                placeholder="Password"
              />
            </Form.Group>

            <Button variant="success" type="submit" disabled={!isButtonActive}>
              Login
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;
