import { useState, useEffect } from "react";
import { Form, Button, Container } from "react-bootstrap";
import { Notyf } from "notyf";
import { useNavigate } from "react-router-dom";

function Register() {
  const notyf = new Notyf();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobileNo: "",
    password: "",
    confirmPassword: "",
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
    if (
      formData.firstName === "" ||
      formData.lastName === "" ||
      formData.email === "" ||
      formData.mobileNo === "" ||
      formData.password === "" ||
      formData.confirmPassword === ""
    ) {
      setIsButtonActive(false);
    } else if (formData.password !== formData.confirmPassword) {
      setIsButtonActive(false);
    } else {
      setIsButtonActive(true);
    }
  }, [formData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here, such as validation and API calls
    console.log("Form submitted:", formData);
    // FETCH API call here to register the user
    fetch(`${process.env.REACT_APP_API_URL}/users/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((response) => {
        if (!response.ok) {
          notyf.error("Registration failed. Please try again.");
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        console.log("User registered successfully:", data);
        // Reset form after submission
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          mobileNo: "",
          password: "",
          confirmPassword: "",
        });
        notyf.success("Registration successful!");
        navigate("/login");
      })
      .catch((error) => {
        console.error("Error registering user:", error);
        notyf.error("An error occurred while registering.");
      });
  };

  return (
    <Container>
      <h2 className="mb-4">Register</h2>
      <Form onSubmit={(e) => handleSubmit(e)}>
        <Form.Group controlId="formBasicFirstName" className="mb-3">
          <Form.Label>First Name</Form.Label>
          <Form.Control
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={(e) => handleChange(e)}
            placeholder="Enter first name"
          />
        </Form.Group>
        <Form.Group controlId="formBasicLastName" className="mb-3">
          <Form.Label>Last Name</Form.Label>
          <Form.Control
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={(e) => handleChange(e)}
            placeholder="Enter last name"
          />
        </Form.Group>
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
        <Form.Group controlId="formBasicMobileNo" className="mb-3">
          <Form.Label>Mobile No</Form.Label>
          <Form.Control
            type="text"
            name="mobileNo"
            value={formData.mobileNo}
            onChange={(e) => handleChange(e)}
            placeholder="Enter mobile number"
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
        <Form.Group controlId="formBasicConfirmPassword" className="mb-3">
          <Form.Label>Confirm Password</Form.Label>
          <Form.Control
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={(e) => handleChange(e)}
            placeholder="Confirm Password"
          />
        </Form.Group>
        <Button variant="success" disabled={!isButtonActive} type="submit">
          Register
        </Button>
      </Form>
    </Container>
  );
}

export default Register;
