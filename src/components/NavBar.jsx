import React, { useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <Navbar bg="light" expand="lg" fixed="top" expanded={open}>
      <Container>
        <Navbar.Brand style={{ color: "#fd0d71ff", fontWeight: "bold" }}>
          PORTFOLIO
        </Navbar.Brand>

        <Navbar.Toggle onClick={() => setOpen(!open)} />

        <Navbar.Collapse>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" onClick={() => setOpen(false)} style={{ color: "#fd0d71ff" }}>
             <b>Home</b>
            </Nav.Link>
            <Nav.Link as={Link} to="/about" onClick={() => setOpen(false)} style={{ color: "#fd0d71ff" }}>
              <b>About</b>
            </Nav.Link>
            <Nav.Link as={Link} to="/projects" onClick={() => setOpen(false)} style={{ color: "#fd0d71ff" }}>
            <b>Project</b>
            </Nav.Link>
            <Nav.Link as={Link} to="/contact" onClick={() => setOpen(false)} style={{ color: "#fd0d71ff" }}>
              <b>Contact</b>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
