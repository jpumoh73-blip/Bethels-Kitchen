import { useParams, Link } from "react-router-dom";
import { FaArrowLeft, FaShoppingCart, FaStar } from "react-icons/fa";

import foods from "../data/food";
import { useCart } from "../context/CartContext.jsx";

import "../css/FoodDetails.css";

function FoodDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const food = foods.find((item) => item.id === Number(id));

  if (!food) {
    return (
      <section className="food-details not-found">
        <div className="container">
          <h2>Food Not Found</h2>

          <Link to="/menu" className="back-btn">
            <FaArrowLeft />
            Back to Menu
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="food-details">
      <div className="container">

        <Link to="/menu" className="back-btn">
          <FaArrowLeft />
          Back to Menu
        </Link>

        <div className="food-details-container">

          <div className="food-image">
            <img src={food.image} alt={food.name} />
          </div>

          <div className="food-info">

            <span className="category">
              {food.category}
            </span>

            <h1>{food.name}</h1>

            <div className="rating">
              <FaStar />
              <span>{food.rating}</span>
            </div>

            <h2 className="price">
              ₦{food.price.toLocaleString()}
            </h2>

            <p className="description">
              Our {food.name} is freshly prepared using premium
              ingredients to give you an unforgettable taste.
              Perfect for lunch, dinner, family gatherings,
              parties and special occasions.
            </p>

            <button
              className="add-cart-btn"
              onClick={() => addToCart(food)}
            >
              <FaShoppingCart />
              Add to Cart
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default FoodDetails;