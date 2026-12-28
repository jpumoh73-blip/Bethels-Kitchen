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
            We prepare fresh homemade meals for weddings, offices, family events and everyday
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
  initial={{ opacity: 0, x: 100 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
>
  <img
    src={heroImage}
    alt="Delicious Food"
    onError={() => console.log("Image failed to load")}
  />
</motion.div>

      </div>
    </section>
  );
}

export default Hero;