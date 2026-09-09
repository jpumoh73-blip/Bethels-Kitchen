import { useState } from "react";
import { useCart } from "../context/CartContext";
import { FaShoppingCart, FaStar } from "react-icons/fa";
import "../css/FoodCard.css";

function FoodCard({ food }) {
  const { addToCart } = useCart();
  const [showMessage, setShowMessage] = useState(false);

  const handleAddToCart = () => {
    addToCart(food);

    setShowMessage(true);

    setTimeout(() => {
      setShowMessage(false);
    }, 2000);
  };

  return (
    <div className="food-card">

      <img src={food.image} alt={food.name} />

      <div className="food-info">

        <div className="food-rating">
          <FaStar />
          {food.rating}
        </div>

        <h3>{food.name}</h3>

        <p className="price">
          ₦{food.price.toLocaleString()}
        </p>

        <p className="food-description">
          {food.description}
        </p>

        <div className="food-buttons">

          <button
            className="cart-btn"
            onClick={handleAddToCart}
          >
            <FaShoppingCart />
            Add to Cart
          </button>

        </div>

      </div>

      {showMessage && (
        <div className="cart-message">
          ✓ {food.name} added to cart!
        </div>
      )}

    </div>
  );
}

export default FoodCard;

