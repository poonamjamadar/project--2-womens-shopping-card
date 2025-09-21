import React from "react";
import { Navbar, Container, Nav, Form, FormControl, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaSearch } from "react-icons/fa";

function NavbarComponent({ cartCount, wishlistCount }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        {/* Brand */}
        <Navbar.Brand as={Link} to="/">Lady Luxe💃👜</Navbar.Brand>

        {/* Search bar */}
        <Form className="d-flex mx-auto w-50">
          <FormControl type="search" placeholder="Search for fashion..." className="me-2" />
          <Button variant="outline-light">
            <FaSearch />
          </Button>
        </Form>

        {/* Links */}
        <Nav>
          <Nav.Link as={Link} to="/">Home</Nav.Link>
          <Nav.Link as={Link} to="/wishlist">
            <FaHeart /> ({wishlistCount})
          </Nav.Link>
          <Nav.Link as={Link} to="/cart">
            <FaShoppingCart /> ({cartCount})
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;