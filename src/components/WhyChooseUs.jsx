import {
  FaUtensils,
  FaLeaf,
  FaTruck,
  FaHeart,
  FaClock,
  FaShieldAlt,
} from "react-icons/fa";

import "../css/WhyChooseUs.css";

const reasons = [
  {
    id: 1,
    icon: <FaUtensils />,
    title: "Delicious Meals",
    text: "Enjoy tasty, freshly prepared meals made with quality ingredients.",
  },
  {
    id: 2,
    icon: <FaLeaf />,
    title: "Fresh Ingredients",
    text: "We carefully select fresh ingredients to give you great-tasting food.",
  },
  {
    id: 3,
    icon: <FaTruck />,
    title: "Fast Delivery",
    text: "Get your meals delivered conveniently to your preferred location.",
  },
  {
    id: 4,
    icon: <FaHeart />,
    title: "Made With Love",
    text: "Every meal is prepared with care and attention to detail.",
  },
  {
    id: 5,
    icon: <FaClock />,
    title: "On-Time Service",
    text: "We value your time and work hard to have your order ready when promised.",
  },
  {
    id: 6,
    icon: <FaShieldAlt />,
    title: "Quality You Can Trust",
    text: "Your satisfaction is important to us, from ordering to delivery.",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-choose-us">

      <div className="container">

        {/* Section Header */}
        <div className="section-title why-title">

          <span>WHY BETHEL'S KITCHEN?</span>

          <h2>
            Why Customers <span>Choose Us</span>
          </h2>

          <p>
            Great food, quality ingredients and excellent service
            come together to give you an amazing experience.
          </p>

        </div>

        {/* Reasons */}
        <div className="why-grid">

          {reasons.map((reason) => (
            <div
              className="why-card"
              key={reason.id}
            >

              <div className="why-icon">
                {reason.icon}
              </div>

              <h3>{reason.title}</h3>

              <p>{reason.text}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;