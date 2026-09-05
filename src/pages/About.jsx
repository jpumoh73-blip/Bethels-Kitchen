import aboutFood from "../assets/images/foods/about-food.jpg";
import { Link } from "react-router-dom";
import {
  FaHeart,
  FaUtensils,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

import "../css/About.css";

function About() {
  return (
    <main className="about-page">

      {/* =========================
          HERO
      ========================= */}

      <section className="about-hero">
        <div className="container">

          <span className="about-subtitle">
            ABOUT BETHEL'S KITCHEN
          </span>

          <h1>
            Good Food,
            <span> Made With Love.</span>
          </h1>

          <p>
            We prepare delicious homemade meals using quality
            ingredients, great recipes and a whole lot of love.
          </p>

        </div>
      </section>


      {/* =========================
          OUR STORY
      ========================= */}

      <section className="about-story">

        <div className="container about-story-container">

          <div className="about-image">

            <img
              src={aboutFood}
              alt="Delicious food prepared by Bethel's Kitchen"
            />

          </div>

          <div className="about-content">

            <span className="section-label">
              OUR STORY
            </span>

            <h2>
              Cooking With Passion,
              <span> Serving With Love.</span>
            </h2>

            <p>
              Bethel's Kitchen was created from a passion for
              preparing delicious food and bringing people
              together around the table.
            </p>

            <p>
              From everyday meals to special celebrations,
              we carefully prepare every order with attention
              to taste, quality and presentation.
            </p>

            <div className="about-highlights">

              <div>
                <FaCheckCircle />
                <span>Fresh ingredients</span>
              </div>

              <div>
                <FaCheckCircle />
                <span>Freshly prepared meals</span>
              </div>

              <div>
                <FaCheckCircle />
                <span>Quality service</span>
              </div>

              <div>
                <FaCheckCircle />
                <span>Customer satisfaction</span>
              </div>

            </div>

            <Link
              to="/menu"
              className="about-menu-btn"
            >
              Explore Our Menu
              <FaArrowRight />
            </Link>

          </div>

        </div>

      </section>


      {/* =========================
          VALUES
      ========================= */}

      <section className="about-values">

        <div className="container">

          <div className="about-section-title">

            <span>WHAT WE BELIEVE</span>

            <h2>
              Our <span>Values</span>
            </h2>

            <p>
              Everything we do is centered around good food
              and happy customers.
            </p>

          </div>


          <div className="values-grid">

            <div className="value-card">

              <div className="value-icon">
                <FaUtensils />
              </div>

              <h3>Quality Food</h3>

              <p>
                We use carefully selected ingredients and
                prepare every meal with attention to detail.
              </p>

            </div>


            <div className="value-card">

              <div className="value-icon">
                <FaHeart />
              </div>

              <h3>Made With Love</h3>

              <p>
                Food should feel homemade, comforting and
                special. That's what we aim for with every order.
              </p>

            </div>


            <div className="value-card">

              <div className="value-icon">
                <FaCheckCircle />
              </div>

              <h3>Customer First</h3>

              <p>
                Your satisfaction matters to us. We strive
                to provide a great experience from ordering
                to delivery.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          CTA
      ========================= */}

      <section className="about-cta">

        <div className="container">

          <h2>
            Ready to Enjoy Something Delicious?
          </h2>

          <p>
            Browse our menu and order your favourite meal today.
          </p>

          <Link
            to="/menu"
            className="about-cta-btn"
          >
            Order Now
            <FaArrowRight />
          </Link>

        </div>

      </section>

    </main>
  );
}

export default About;