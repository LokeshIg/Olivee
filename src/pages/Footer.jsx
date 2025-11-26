import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import { BsInstagram, BsFacebook, BsTwitter, BsPinterest } from "react-icons/bs";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* About Section */}
        <div className="footer-box">
          <h2>O L I V E</h2>
          <p>
            OLIVE is your modern fashion destination offering premium-quality
            Men's and Women's wear. We bring curated collections designed for
            comfort, confidence, and everyday fashion.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/women">Women</Link></li>
            <li><Link to="/men">Men</Link></li>
            <li><Link to="/kids">Kids</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/cart">My Cart</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-box">
          <h3>Customer Support</h3>
          <p>Email: support@olivefashion.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Mon–Sat: 10AM – 6PM</p>
        </div>

        {/* Social Icons */}
        <div className="footer-box">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#"><BsInstagram /></a>
            <a href="#"><BsFacebook /></a>
            <a href="#"><BsTwitter /></a>
            <a href="#"><BsPinterest /></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 OLIVE Fashion Store. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
