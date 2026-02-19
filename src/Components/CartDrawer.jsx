import React from "react";
import "../assets/css/CartDrawer.css"

function CartDrawer({ cartOpen, setCartOpen }) {
    if (!cartOpen) return null;

    const cartItem = {
        id: 1,
        title: "Khetika Turmeric Powder",
        weight: "100 gm",
        price: 46.8,
        oldPrice: 52.0,
        quantity: 1,
        image: "https://picsum.photos/200/200?1",
    };

    const freeShippingTarget = 499;
    const currentTotal = cartItem.price * cartItem.quantity;
    const remaining = freeShippingTarget - currentTotal;

    return (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
            <div
                className="cart-drawer"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="cart-header">
                    <h3>Your cart (1)</h3>
                    <button onClick={() => setCartOpen(false)}>✕</button>
                </div>

                {/* Free Shipping */}
                <div className="shipping-bar">
                    <p>
                        Spend ₹ {remaining.toFixed(2)} more for FREE shipping!
                    </p>
                    <div className="progress">
                        <div
                            className="progress-fill"
                            style={{
                                width: `${(currentTotal / freeShippingTarget) * 100}%`,
                            }}
                        />
                    </div>
                </div>

                {/* Cart Item */}
                <div className="cart-item">
                    <img src={cartItem.image} alt="" />

                    <div className="cart-info">
                        <h4>{cartItem.title}</h4>
                        <p>Weight: {cartItem.weight}</p>

                        <div className="quantity-row">
                            <div className="qty-box">
                                <button>−</button>
                                <span>{cartItem.quantity}</span>
                                <button>+</button>
                            </div>

                            <span className="delete">🗑</span>
                        </div>
                    </div>

                    <div className="price-section">
                        <span className="old-price">₹ {cartItem.oldPrice}</span>
                        <span className="new-price">₹ {cartItem.price}</span>
                    </div>
                </div>

                {/* Footer */}
                <div className="cart-footer">
                    <div className="subtotal">
                        <span>Subtotal</span>
                        <span>₹ {currentTotal.toFixed(2)}</span>
                    </div>

                    <p className="shipping-note">
                        Shipping & taxes calculated at checkout
                    </p>

                    {/* <button className="checkout-btn">
                        CHECK OUT
                    </button> */}
                    <button
                        className="checkout-btn"
                        onClick={() => {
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
                        }}
                    >
                        CHECK OUT
                    </button>

                </div>
            </div>
        </div>
    );
}

export default CartDrawer;
