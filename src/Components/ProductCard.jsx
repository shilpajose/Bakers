import React from "react";
import "../assets/css/ProductCard.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function ProductCard({ product }) {
  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -8 }}
    >
      <div className="product-image">
        <motion.img
          src={product.image}
          alt={product.title}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />

        <Link
          to={`/product-description-page/${product.id}`}
          className="hover-btn btn btn-light text-dark text-decoration-none"
        >
          View Product
        </Link>
      </div>

      <div className="product-info">
        <h4>{product.title}</h4>
        <p className="price">₹ {product.price}</p>
      </div>
    </motion.div>
  );
}

export default ProductCard;
