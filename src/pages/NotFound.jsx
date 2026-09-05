import { Link } from "react-router-dom";
import { FaHome, FaArrowLeft } from "react-icons/fa";

import "../css/NotFound.css";

function NotFound() {
  return (
    <section className="notfound-page">

      <div className="container">

        <div className="notfound-content">

          <h1>404</h1>

          <h2>Oops! Page Not Found</h2>

          <p>
            The page you are looking for doesn't exist or may
            have been moved.
          </p>

          <div className="notfound-buttons">

            <Link to="/" className="home-btn">
              <FaHome />
              Go Home
            </Link>

            <button
              className="back-btn"
              onClick={() => window.history.back()}
            >
              <FaArrowLeft />
              Go Back
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default NotFound;