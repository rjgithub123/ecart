import React from "react";
import "./App.css";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1 className="logo">E-Cart Hub</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <h2>Empowering Small Businesses Online</h2>
        <p>
          Get a modern, mobile-friendly e-commerce website for your local shop at a minimal cost.
          Sell your products online and reach more customers today!
        </p>
        <button className="cta-btn">Get Started</button>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About Us</h2>
        <p>
          <strong>E-Cart Hub</strong> helps local business owners go digital.  
          We build affordable e-commerce websites that are fast, responsive, and easy to manage —
          perfect for small retailers, food shops, or fashion boutiques.
        </p>
      </section>

      {/* Products Section */}
      <ProductCard />

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 E-Cart Hub. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
