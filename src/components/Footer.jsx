import { Link } from "react-router-dom";
import {
  FaWhatsapp,
  FaInstagram,
  FaTiktok,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "../css/Footer.css";

function Footer() {
  const whatsappNumber = "2347033358574";
  const phoneNumber = "+234 703 335 8574";

  return (
    <footer className="footer">

      <div className="container footer-container">

        {/* Brand */}
        <div className="footer-column footer-brand">
          <Link to="/" className="footer-logo">
            Bethel's <span>Kitchen</span>
          </Link>

          <p>
            Delicious homemade meals prepared with love.
            Order your favourite meals and enjoy fresh,
            tasty food delivered to you.
          </p>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            <FaWhatsapp />
            Order on WhatsApp
          </a>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/menu">Menu</Link>
            </li>

            <li>
              <Link to="/gallery">Gallery</Link>
            </li>

            <li>
              <Link to="/about">About Us</Link>
            </li>

            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-column">
          <h3>Contact Us</h3>

          <div className="contact-item">
            <FaPhone />
            <a href={`tel:${phoneNumber}`}>
              {phoneNumber}
            </a>
          </div>

          <div className="contact-item">
            <FaWhatsapp />
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </a>
          </div>

          <div className="contact-item">
            <FaEnvelope />
            <a href="mailto:bethelskitchenhub@gmail.com">
              bethelskitchenhub@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <FaMapMarkerAlt />
            <span>
              7, Market Street, Shopping Complex, Shop B10 Shomolu, Lagos.
            </span>
          </div>
        </div>

        {/* Social Media */}
        <div className="footer-column">
          <h3>Follow Us</h3>

          <p>
            Follow Bethel's Kitchen for delicious meals,
            new dishes and special offers.
          </p>

          <div className="social-links">

            <a
              href="https://instagram.com/bethelskitchen_"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

           <a
            href="https://www.tiktok.com/@bethelchukwu2"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
           >
            <FaTiktok />
         </a>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>

          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">

        <div className="container footer-bottom-content">

          <p>
            © {new Date().getFullYear()} Bethel's Kitchen.
            All rights reserved.
          </p>

          <p>
            Made with ❤️ for delicious food.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;