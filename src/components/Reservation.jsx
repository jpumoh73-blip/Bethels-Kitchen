import { useState } from "react";
import { FaCalendarAlt, FaUsers, FaPhone, FaEnvelope } from "react-icons/fa";

import "../css/Reservation.css";

function Reservation() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    guests: "",
    eventType: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const whatsappNumber = "2347033358574"; // Replace with the caterer's WhatsApp number

  const whatsappMessage = `🍽️ *New Catering Booking Request*

👤 Name: ${formData.name}
📞 Phone: ${formData.phone}
📧 Email: ${formData.email}
📅 Event Date: ${formData.date}
👥 Number of Guests: ${formData.guests}
🎉 Event Type: ${formData.eventType}

📝 Additional Information:
${formData.message}`;

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank");

  setSubmitted(true);

  setFormData({
    name: "",
    phone: "",
    email: "",
    date: "",
    guests: "",
    eventType: "",
    message: "",
  });
};

  return (
    <section className="reservation" id="reservation">

      <div className="container reservation-container">

        {/* Left Side */}
        <div className="reservation-content">

          <span className="reservation-subtitle">
            CATERING & EVENTS
          </span>

          <h2>
            Planning an <span>Event?</span>
          </h2>

          <p>
            Let Bethel's Kitchen take care of the food.
            Whether it's a birthday, wedding, office event,
            family gathering or special celebration, we're
            ready to make your event delicious.
          </p>

          <div className="reservation-features">

            <div className="reservation-feature">
              <FaCalendarAlt />
              <div>
                <h4>Flexible Dates</h4>
                <p>Choose a date that works for your event.</p>
              </div>
            </div>

            <div className="reservation-feature">
              <FaUsers />
              <div>
                <h4>Any Event Size</h4>
                <p>From small gatherings to large celebrations.</p>
              </div>
            </div>

            <div className="reservation-feature">
              <FaPhone />
              <div>
                <h4>Easy Communication</h4>
                <p>We'll contact you after your request.</p>
              </div>
            </div>

          </div>

        </div>

        {/* Form */}
        <div className="reservation-form-container">

          <div className="reservation-form-header">
            <h3>Book Our Catering</h3>
            <p>
              Fill in the details below and we'll get back to you.
            </p>
          </div>

          {submitted && (
            <div className="reservation-success">
              🎉 Your request has been received!
              <br />
              We'll contact you shortly.
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="form-row">

              <div className="form-group">
                <label>Your Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>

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

            <div className="form-group">

              <label>Email Address</label>

              <div className="input-with-icon">
                <FaEnvelope />

                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

            </div>

            <div className="form-row">

              <div className="form-group">

                <label>Event Date</label>

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-group">

                <label>Number of Guests</label>

                <input
                  type="number"
                  name="guests"
                  min="1"
                  placeholder="e.g. 50"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>

            <div className="form-group">

              <label>Event Type</label>

              <select
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select event type
                </option>

                <option value="birthday">
                  Birthday
                </option>

                <option value="wedding">
                  Wedding
                </option>

                <option value="office">
                  Office Event
                </option>

                <option value="party">
                  Party
                </option>

                <option value="family">
                  Family Gathering
                </option>

                <option value="other">
                  Other
                </option>

              </select>

            </div>

            <div className="form-group">

              <label>Additional Information</label>

              <textarea
                name="message"
                rows="4"
                placeholder="Tell us about your event..."
                value={formData.message}
                onChange={handleChange}
              />

            </div>

            <button
              type="submit"
              className="reservation-btn"
            >
              Send Booking Request
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Reservation;