import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import heroImage from "../assets/images/hero/hero-food.png";

import "../css/Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-container">
        
        <div className="hero-content">
          <span className="hero-subtitle">
            🍽️ Fresh • Homemade • Delicious
          </span>

          <h1>
            Delicious Meals
            <br />
            Made With <span>Love</span>
          </h1>

          <p>
            Welcome to <strong>Bethel's Kitchen</strong>.
            We prepare fresh homemade meals for birthdays,
            weddings, offices, family events and everyday
            cravings.
          </p>

          <div className="hero-buttons">
            <Link to="/menu" className="btn btn-primary">
              Order Now
            </Link>

            <Link to="/about" className="btn btn-secondary">
              Learn More
            </Link>
          </div>
        </div>

        <motion.div
          className="hero-image"
          animate={{ y: [0, -15, 0] }}
          transition={{
            repeat: Infinity,
            duration: 4,
          }}
        >
          <img src={heroImage} alt="Delicious Food" />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;