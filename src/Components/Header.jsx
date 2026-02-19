import React, { useState } from "react";
import { Navbar, Container, Form, FormControl, Button, Nav, NavDropdown, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import Search from './Search';
import CartDrawer from "./CartDrawer";

function Header() {
  const [cartOpen, setCartOpen] = useState(false);
  // Dummy counts (later connect with Redux or Context)
  const cartCount = 2;
  const wishlistCount = 3;
  const user = true; // change to false to test logged out state

  return (
    <>
      <Navbar expand="lg" className="shadow-sm py-3 sticky-top navbar">
        <Container>

          {/* Logo */}
          <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 text-dark">
            MyShop
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbarScroll" />

          <Navbar.Collapse id="navbarScroll">

            <Search />

            {/* Right Section */}
            <Nav className="ms-auto align-items-center gap-3">

              {/* Wishlist */}
              {/* <Nav.Link as={Link} to="/wishlist" className="position-relative">
                <i className="bi bi-heart fs-5 text-dark"></i>
                {wishlistCount > 0 && (
                  <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle">
                    {wishlistCount}
                  </Badge>
                )}
              </Nav.Link> */}

              {/* Cart */}
              {/* Cart */}
              {/* <div className="position-relative">
                <button
                  onClick={() => setCartOpen(true)}
                  className="btn position-relative p-0 border-0 bg-transparent"
                >
                  <i className="bi bi-bag fs-5 text-dark"></i>

                  {cartCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {cartCount}
                    </span>
                  )}
                </button>
              </div> */}

              {/* <button onClick={() => setCartOpen(true)}>🛒</button> */}


              {/* User Profile */}
              {user ? (
                <NavDropdown
                  title={<i className="bi bi-person-circle fs-5 text-dark"></i>}
                  align="end"
                >
                  <NavDropdown.Item as={Link} to="/profile">
                    My Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/orders">
                    My Orders
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <Nav.Link as={Link} to="/login">
                  <i className="bi bi-person fs-5 text-dark"></i>
                </Nav.Link>
              )}

            </Nav>
          </Navbar.Collapse>

        </Container>
      </Navbar>
      <CartDrawer cartOpen={cartOpen} setCartOpen={setCartOpen} />

    </>
  );
}

export default Header;
