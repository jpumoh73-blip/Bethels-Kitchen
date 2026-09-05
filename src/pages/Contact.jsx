import { useState } from "react";
import {
  FaPhone,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

import "../css/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Replace with the caterer's real WhatsApp number
    const whatsappNumber = "2347033358574";

    const message = `
Hello Bethel's Kitchen!

My name is ${formData.name}.

Email: ${formData.email}
Phone: ${formData.phone}

Message:
${formData.message}
    `;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <main className="contact-page">

      {/* =========================
          HERO
      ========================= */}

      <section className="contact-hero">

        <div className="container">

          <span>GET IN TOUCH</span>

          <h1>
            We'd Love to
            <strong> Hear From You</strong>
          </h1>

          <p>
            Have a question about our meals, catering services,
            delivery or your order? Contact Bethel's Kitchen.
          </p>

        </div>

      </section>


      {/* =========================
          CONTACT CONTENT
      ========================= */}

      <section className="contact-section">

        <div className="container contact-container">

          {/* Contact Information */}

          <div className="contact-info">

            <span className="contact-label">
              CONTACT US
            </span>

            <h2>
              Let's Talk About
              <span> Your Order</span>
            </h2>

            <p>
              We're always happy to hear from our customers.
              Reach out to us and we'll get back to you as soon
              as possible.
            </p>


            {/* Phone */}

            <div className="contact-info-item">

              <div className="contact-icon">
                <FaPhone />
              </div>

              <div>
                <h4>Call Us</h4>

                <a href="tel:+2347033358574">
                  +234 703 335 8574
                </a>
              </div>

            </div>


            {/* WhatsApp */}

            <div className="contact-info-item">

              <div className="contact-icon whatsapp-icon">
                <FaWhatsapp />
              </div>

              <div>
                <h4>WhatsApp</h4>

                <a
                  href="https://wa.me/2347033358574"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat with us
                </a>
              </div>

            </div>


            {/* Email */}

            <div className="contact-info-item">

              <div className="contact-icon">
                <FaEnvelope />
              </div>

              <div>
                <h4>Email</h4>

                <a href="mailto:bethelskitchenhub@gmail.com">
                  bethelskitchenhub@gmail.com
                </a>
              </div>

            </div>


            {/* Location */}

            <div className="contact-info-item">

              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>

              <div>
                <h4>Location</h4>

                <p>
                  7, Market Street, Shopping Complex, Shop B10 Shomolu, Lagos.
                </p>
              </div>

            </div>


            {/* Opening Hours */}

            <div className="contact-info-item">

              <div className="contact-icon">
                <FaClock />
              </div>

              <div>
                <h4>Opening Hours</h4>

                <p>
                  Monday - Saturday
                  <br />
                  10:00 AM - 6:00 PM
                </p>
              </div>

            </div>

          </div>


          {/* =========================
              CONTACT FORM
          ========================= */}

          <div className="contact-form-container">

            <h3>Send Us a Message</h3>

            <p>
              Fill out the form and we'll receive your message
              through WhatsApp.
            </p>

            <form onSubmit={handleSubmit}>

              <div className="contact-form-row">

                <div className="contact-form-group">

                  <label>
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="contact-form-group">

                  <label>
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="08012345678"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>


              <div className="contact-form-group">

                <label>
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="contact-form-group">

                <label>
                  Message
                </label>

                <textarea
                  name="message"
                  rows="6"
                  placeholder="How can we help you?"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />

              </div>


              <button
                type="submit"
                className="contact-submit-btn"
              >
                Send Message
                <FaPaperPlane />
              </button>

            </form>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Contact;