import React from "react";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="hero">
      <h2>Delicious food delivered to you</h2>
      <p>Order now and enjoy tasty meals at home</p>
      <Link to="/orders">
        <button className="order-btn">Order Now</button>
      </Link>
      <Link to="/about">
        <button className="about"> About the Founder of thid website</button>
      </Link>
    </section>
  );
}

export default HomePage;
