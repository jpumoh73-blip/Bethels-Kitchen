import { Link } from "react-router-dom";
import { FaCheckCircle, FaHome, FaUtensils } from "react-icons/fa";

import "../css/OrderSuccess.css";

function OrderSuccess() {
  return (
    <section className="order-success">

      <div className="container">

        <div className="success-card">

          <FaCheckCircle className="success-icon" />

          <h1>Order Placed Successfully!</h1>

          <p>
            Thank you for choosing <strong>Bethel's Kitchen</strong>.
            We've received your order and will begin preparing it shortly.
          </p>

          <div className="success-info">

            <div>
              <h4>Estimated Preparation Time</h4>
              <span>30 - 45 Minutes</span>
            </div>

            <div>
              <h4>Payment</h4>
              <span>Pay on Delivery / Transfer</span>
            </div>

          </div>

          <div className="success-buttons">

            <Link to="/" className="home-btn">
              <FaHome />
              Back Home
            </Link>

            <Link to="/menu" className="menu-btn">
              <FaUtensils />
              Order More Food
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default OrderSuccess;