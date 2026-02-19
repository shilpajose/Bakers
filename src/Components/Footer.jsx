import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="text-dark pt-5 pb-3 mt-5">
      <Container>
        <Row className="text-center text-md-start">

          {/* Logo + About */}
          <Col md={4} className="mb-4">
            <h4 className="fw-bold">MyShop</h4>
            <p className="text-muted">
              Your one-stop shop for the best products at affordable prices.
              Quality, trust, and fast delivery guaranteed.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={2} className="mb-4">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-decoration-none text-dark">Home</Link></li>
              <li><Link to="/shop" className="text-decoration-none text-dark">Shop</Link></li>
              <li><Link to="/about" className="text-decoration-none text-dark">About</Link></li>
              <li><Link to="/contact" className="text-decoration-none text-dark">Contact</Link></li>
            </ul>
          </Col>

          {/* Customer Service */}
          <Col md={3} className="mb-4">
            <h6 className="fw-bold">Customer Service</h6>
            <ul className="list-unstyled">
              <li><Link to="/faq" className="text-decoration-none text-dark">FAQ</Link></li>
              <li><Link to="/returns" className="text-decoration-none text-dark">Returns</Link></li>
              <li><Link to="/privacy" className="text-decoration-none text-dark">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-decoration-none text-dark">Terms & Conditions</Link></li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col md={3} className="mb-4">
            <h6 className="fw-bold">Contact Us</h6>
            <p className="mb-1">
              <i className="bi bi-geo-alt"></i> Kochi, Kerala
            </p>
            <p className="mb-1">
              <i className="bi bi-telephone"></i> +91 9876543210
            </p>
            <p>
              <i className="bi bi-envelope"></i> support@myshop.com
            </p>

            {/* Social Icons */}
            <div className="d-flex justify-content-center justify-content-md-start gap-3 mt-3">
              <i className="bi bi-facebook fs-5" style={{ cursor: "pointer" }}></i>
              <i className="bi bi-instagram fs-5" style={{ cursor: "pointer" }}></i>
              <i className="bi bi-twitter fs-5" style={{ cursor: "pointer" }}></i>
              <i className="bi bi-youtube fs-5" style={{ cursor: "pointer" }}></i>
            </div>
          </Col>

        </Row>

        <hr className="border-secondary" />

        {/* Bottom Section */}
        <div className="text-center text-muted">
          © {new Date().getFullYear()} MyShop. All Rights Reserved.
        </div>

      </Container>
    </footer>
  );
}

export default Footer;
