import React from "react";
import "../assets/css/SubHeader.css";

function SubHeader() {
  return (
    <div className="subheader">

      <div className="sub-left">
        🍞 Freshly Baked Everyday | 🚚 Free Delivery Above ₹499
      </div>

      <div className="sub-center">
        <a href="#">Cakes</a>
        <a href="#">Breads</a>
        <a href="#">Pastries</a>
        <a href="#">Cookies</a>
        <a href="#">Cupcakes</a>
        <a href="#">Specials</a>
      </div>

      <div className="sub-right">
        🎂 Today’s Special: Chocolate Truffle Cake
      </div>

    </div>
  );
}

export default SubHeader;
