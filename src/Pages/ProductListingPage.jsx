import React, { useState } from "react";
import ProductCard from "../Components/ProductCard";
import ProductDrawer from "../Components/ProductDrawer";
import FilterSidebar from "../Components/FilterSidebar";
import Banner from "../Components/Banner";
import "../assets/css/ProductListing.css";
import "../assets/css/ProductDrawer.css";
import { motion } from "framer-motion";

function ProductListing() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const products = [
    {
      id: 1,
      title: "Chocolate piece cake half kg",
      price: 461.8,
      image: "https://picsum.photos/400/400?1",
    },
    {
      id: 2,
      title: "Crispy banana chips",
      price: 58,
      image: "https://picsum.photos/400/400?2",
    },
    {
      id: 3,
      title: "Homemade unniyappam",
      price: 40.5,
      image: "https://picsum.photos/400/400?3",
    },
    {
      id: 4,
      title: "Spicy mixture",
      price: 40.5,
      image: "https://picsum.photos/400/400?4",
    },
    {
      id: 5,
      title: "Egg puffs",
      price: 40.5,
      image: "https://picsum.photos/400/400?5",
    },
    {
      id: 6,
      title: "Homemade unniyappam",
      price: 40.5,
      image: "https://picsum.photos/400/400?6",
    },
  ];

  /* Animation Variants */
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <>
      <Banner />

      <div className="plp-wrapper">

        {/* Mobile Filter Button */}
        <div className="mobile-filter-btn d-md-none">
          <button
            className="btn btn-dark"
            onClick={() => setIsSidebarOpen(true)}
          >
            ☰ Filters
          </button>
        </div>

        <div className="plp-container">

          {/* Sidebar */}
          <FilterSidebar
            isOpen={isSidebarOpen}
            closeSidebar={() => setIsSidebarOpen(false)}
          />

          {/* Animated Product Grid */}
          <motion.div
            className="product-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {products.map((product) => (
              <motion.div key={product.id} variants={itemVariants}>
                <ProductCard
                  product={product}
                  openDrawer={setSelectedProduct}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Drawer */}
        <ProductDrawer
          product={selectedProduct}
          closeDrawer={() => setSelectedProduct(null)}
        />
      </div>
    </>
  );
}

export default ProductListing;
