import { FaStar, FaQuoteLeft } from "react-icons/fa";

import "../css/Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Happy Customer",
    rating: 5,
    message:
      "The food was absolutely delicious! The Jollof Rice was fresh, tasty and well packaged. I'll definitely be ordering again.",
  },
  {
    id: 2,
    name: "Daniel Okafor",
    role: "Regular Customer",
    rating: 5,
    message:
      "Bethel's Kitchen never disappoints. The food arrived on time and everything tasted amazing. Highly recommended!",
  },
  {
    id: 3,
    name: "Mary Williams",
    role: "Happy Customer",
    rating: 5,
    message:
      "I ordered food for my family and everyone loved it. The portions were great and the customer service was excellent.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials">

      <div className="container">

        <div className="section-title testimonial-title">
          <span>WHAT OUR CUSTOMERS SAY</span>

          <h2>
            Loved by Our <span>Customers</span>
          </h2>

          <p>
            We take pride in preparing delicious meals
            that keep our customers coming back.
          </p>
        </div>

        <div className="testimonials-grid">

          {testimonials.map((testimonial) => (
            <div
              className="testimonial-card"
              key={testimonial.id}
            >

              <FaQuoteLeft className="quote-icon" />

              <div className="testimonial-rating">
                {Array.from({ length: testimonial.rating }).map(
                  (_, index) => (
                    <FaStar key={index} />
                  )
                )}
              </div>

              <p className="testimonial-message">
                "{testimonial.message}"
              </p>

              <div className="testimonial-author">
                <div className="author-avatar">
                  {testimonial.name.charAt(0)}
                </div>

                <div>
                  <h4>{testimonial.name}</h4>
                  <span>{testimonial.role}</span>
                </div>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Testimonials;