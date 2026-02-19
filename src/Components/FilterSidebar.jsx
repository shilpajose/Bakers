import React, { useState } from "react";
import "../assets/css/FilterSidebar.css";

function FilterSidebar({ isOpen, closeSidebar }) {
  const [openSection, setOpenSection] = useState("availability");

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? "" : section);
  };

  return (
    <>
      {/* Overlay (Mobile Only) */}
      {isOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}

      <div className={`sidebar ${isOpen ? "active" : ""}`}>
        <div className="mobile-header">
          <h3>Filters</h3>
          <button onClick={closeSidebar}>✕</button>
        </div>

        {/* Availability */}
        <div className="filter-section">
          <div
            className="filter-header"
            onClick={() => toggleSection("availability")}
          >
            <h4>Availability</h4>
            <span>{openSection === "availability" ? "−" : "+"}</span>
          </div>

          {openSection === "availability" && (
            <div className="filter-body">
              <label>
                <input type="checkbox" /> In stock (13)
              </label>
              <label>
                <input type="checkbox" /> Out of stock (5)
              </label>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="filter-section">
          <div
            className="filter-header"
            onClick={() => toggleSection("price")}
          >
            <h4>Price</h4>
            <span>{openSection === "price" ? "−" : "+"}</span>
          </div>

          {openSection === "price" && (
            <div className="filter-body">
              <input type="range" min="0" max="500" />
              <div className="price-inputs">
                <div>INR 0</div>
                <div>INR 500</div>
              </div>
            </div>
          )}
        </div>

        {/* Weight */}
        <div className="filter-section">
          <div
            className="filter-header"
            onClick={() => toggleSection("weight")}
          >
            <h4>Weight</h4>
            <span>{openSection === "weight" ? "−" : "+"}</span>
          </div>

          {openSection === "weight" && (
            <div className="filter-body">
              <label>
                <input type="checkbox" /> 100 gm (14)
              </label>
              <label>
                <input type="checkbox" /> 200 gm (4)
              </label>
              <label>
                <input type="checkbox" /> 400 gm (3)
              </label>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default FilterSidebar;
