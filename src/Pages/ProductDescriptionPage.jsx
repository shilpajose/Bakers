import React, { useState } from "react";
import "../assets/css/ProductDescriptionPage.css";
import CartDrawer from "../Components/CartDrawer";

function ProductDescriptionPage() {
    const [cartOpen, setCartOpen] = useState(false);

  const product = {
    id: 1,
    title: "Chocolate Truffle Cake",
    description:
      "Chocolate Truffle Cake home made, rich chocolate and cream",
    price: 46.8,
    oldPrice: 52.0,
    images: [
      "https://picsum.photos/600/600?1",
      "https://picsum.photos/600/600?2",
      "https://picsum.photos/600/600?3",
      "https://picsum.photos/600/600?4",
    ],
  };

  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [selectedWeight, setSelectedWeight] = useState("100 gm");

  return (
    <div className="pdp-container">

      {/* LEFT - Thumbnails */}
      <div className="pdp-thumbnails">
        {product.images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="thumb"
            onClick={() => setSelectedImage(img)}
            className={selectedImage === img ? "active-thumb" : ""}
          />
        ))}
      </div>

      {/* CENTER - Main Image */}
      <div className="pdp-image">
        <img src={selectedImage} alt={product.title} />
      </div>

      {/* RIGHT - Product Info */}
      <div className="pdp-info">
        <h1>{product.title}</h1>

        <p className="pdp-description">{product.description}</p>

        <div className="price-section">
          <span className="old-price">₹ {product.oldPrice}</span>
          <span className="new-price">₹ {product.price}</span>
          <span className="discount">-10%</span>
        </div>

        {/* Weight Selection */}
        <div className="weight-section">
          <p>Weight:</p>
          <div className="weight-options">
            {["100 gm", "400 gm"].map((w) => (
              <button
                key={w}
                className={selectedWeight === w ? "active-weight" : ""}
                onClick={() => setSelectedWeight(w)}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity Selector */}
        <div className="quantity-cart">
          <div className="quantity-box">
            <button
              onClick={() =>
                setQuantity(quantity > 1 ? quantity - 1 : 1)
              }
            >
              −
            </button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)}>
              +
            </button>
          </div>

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
        </div>
              <CartDrawer cartOpen={cartOpen} setCartOpen={setCartOpen} />


        {/* Features */}
        <div className="features">
          <div>🧪 Toxin-free</div>
          <div>🎨 No Added Colours</div>
          <div>🪨 Stone Ground</div>
        </div>
      </div>
    </div>
  );
}

export default ProductDescriptionPage;
