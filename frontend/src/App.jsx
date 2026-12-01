
import React from "react";
import "./App.css";

function App() {
  return (
    <div className="website">

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">
          <h2>SS <span>ENTERPRISES</span></h2>
          <p>COURIER & LOGISTICS</p>
        </div>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="#tracking">Track Shipment</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="login-btn">Admin Login</button>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Delivering Trust,<br />
            <span>Every Step of the Way.</span>
          </h1>

          <p>
            Fast, reliable and secure courier services.
            Track your shipment anytime with SS Enterprises.
          </p>

          <a href="#tracking" className="hero-btn">
            Track Your Shipment →
          </a>
        </div>
      </section>

      {/* Tracking Section */}
      <section className="tracking" id="tracking">
        <h2>Track Your Shipment</h2>
        <p>Enter your POD / AWB number to check shipment details.</p>

        <div className="tracking-box">
          <input
            type="text"
            placeholder="Enter your POD Number"
          />
          <button>Track Now</button>
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <h2>Our Services</h2>
        <p>Reliable courier solutions for your business.</p>

        <div className="service-cards">

          <div className="service-card">
            <h3>📦 Domestic Courier</h3>
            <p>Fast and secure delivery across India.</p>
          </div>

          <div className="service-card">
            <h3>🚚 Shipment Tracking</h3>
            <p>Track your shipments using POD numbers.</p>
          </div>

          <div className="service-card">
            <h3>🏢 Business Logistics</h3>
            <p>Courier management solutions for businesses.</p>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <h2>Contact SS Enterprises</h2>
        <p>Need help with your shipment? Contact our team.</p>
        <p>Email: s.s.enterprises@example.com</p>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 SS Enterprises. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;
