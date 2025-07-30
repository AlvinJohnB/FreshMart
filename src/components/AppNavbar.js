import { useContext } from "react";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import UserContext from "../context/UserContext";
import { NavLink } from "react-router-dom";

function AppNavbar() {
  const { user } = useContext(UserContext);
  return (
    <Navbar bg="success" variant="dark" expand="md">
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          E-Commerce App
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/products">
              Products
            </Nav.Link>
            <Nav.Link as={NavLink} to="/cart">
              Cart
            </Nav.Link>
            <Nav.Link as={NavLink} to="/orders">
              Orders
            </Nav.Link>
            {user ? (
              <NavDropdown title="Profile" id="basic-nav-dropdown">
                <NavDropdown.Item as={NavLink} to="/profile">
                  View Profile
                </NavDropdown.Item>

                <NavDropdown.Divider />
                <NavDropdown.Item as={NavLink} to="/logout">
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login">
                  Login
                </Nav.Link>
                <Nav.Link as={NavLink} to="/register">
                  Register
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
