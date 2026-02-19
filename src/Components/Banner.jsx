import React, { useEffect } from "react";
import { Carousel } from "bootstrap";

function Banner() {

  useEffect(() => {
    const carouselElement = document.querySelector("#heroCarousel");

    if (carouselElement) {
      new Carousel(carouselElement, {
        interval: 3000,   // Slide every 3 seconds
        ride: "carousel", // Start automatically
        pause: false,     // Don't stop on hover
        wrap: true        // Infinite loop
      });
    }
  }, []);

  return (
    <div className="container-fluid px-0">
      <div
        id="heroCarousel"
        className="carousel slide"
      >
        {/* Indicators */}
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="0"
            className="active"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="1"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="2"
          ></button>
        </div>

        {/* Slides */}
        <div className="carousel-inner">

          {/* Slide 1 */}
          <div className="carousel-item active">
            <img
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da"
              className="d-block w-100"
              alt="Slide 1"
              style={{ height: "450px", objectFit: "cover" }}
            />
            <div className="carousel-caption d-none d-md-block">
              <h2 className="fw-bold">New Arrivals</h2>
              <p>Discover the latest trends</p>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
              className="d-block w-100"
              alt="Slide 2"
              style={{ height: "450px", objectFit: "cover" }}
            />
            <div className="carousel-caption d-none d-md-block">
              <h2 className="fw-bold">Big Discounts</h2>
              <p>Up to 50% Off</p>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
              className="d-block w-100"
              alt="Slide 3"
              style={{ height: "450px", objectFit: "cover" }}
            />
            <div className="carousel-caption d-none d-md-block">
              <h2 className="fw-bold">Premium Collection</h2>
              <p>Shop the best quality products</p>
            </div>
          </div>

        </div>

        {/* Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  );
}

export default Banner;
