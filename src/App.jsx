import React from "react";
import "./App.css";
import logo from "./assets/logo.png";

function App() {
  return (
    <div className="app">
      <div className="container">
        <img src={logo} alt="Authentic Kapadwala Logo" className="logo" />

        <h1>COMING SOON</h1>

        <p className="subtitle">
          Our showroom is opening soon. Stay connected with us.
        </p>

        <a href="mailto:contact@authentickapadwala.com" className="contact-btn">
          CONTACT US
        </a>

        <div className="contact-details">
          <span>+91 93280 90379</span>
          <span>contact@authentickapadwala.com</span>
          <span>Nandasan, Gujrat, India</span>
        </div>
      </div>

      <footer>
        © {new Date().getFullYear()} AUTHENTIC KAPADWALA
      </footer>
    </div>
  );
}

export default App;