import React, { useState } from "react";
import { Link } from "react-router-dom";
import '../assets/css/ProductDrawer.css'
import CartDrawer from "./CartDrawer";

function ProductDrawer({ product, closeDrawer }) {
    const [cartOpen, setCartOpen] = useState(false);

  if (!product) return null;

  return (
    <div className="drawer-overlay" onClick={closeDrawer}>
      <div
        className="drawer"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={closeDrawer}>
          ✕
        </button>

        <img
          src={product.image}
          alt={product.title}
          className="drawer-img"
        />

        <h3>{product.title}</h3>
        <p className="drawer-price">₹ {product.price}</p>

{/* onClick={() => setCartOpen(true)} */}
        <button className="add-cart-btn" onClick={() => {
                            const message = `
                            Hello, I want to place an order.

                            Product: Khetika Turmeric Powder
                            Weight: 100 gm
                            Price: ₹ 46.80
                            Quantity: 1

                            Subtotal: ₹ 46.80
                                `;

                            const encodedMessage = encodeURIComponent(message);

                            window.open(
                                `https://wa.me/123456789?text=${encodedMessage}`,
                                "_blank"
                            );
                        }}>
          Chat On Whatsapp to buy

          
        </button>
      <CartDrawer cartOpen={cartOpen} setCartOpen={setCartOpen} />

        <Link to={`/product-description-page/${product.id}`} className="view-link">
          View Full Details →
        </Link>
      </div>
    </div>
  );
}

export default ProductDrawer;
