import {useCart} from "../context/CartContext";
import { FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";
import "../css/FoodCard.css";

function FoodCard({ food }) {
  const { addToCart } = useCart();

  return (
    <div className="food-card">

      <img src={food.image} alt={food.name} />

      <div className="food-info">

        <div className="food-rating">
          <FaStar />
          {food.rating}
        </div>

        <h3>{food.name}</h3>

        <p className="price">₦{food.price.toLocaleString()}</p>
        <p className= "food-description">{food.description}</p>

        <div className="food-buttons">

          <button
  className="cart-btn"
  onClick={() => addToCart(food)}
>
  <FaShoppingCart />
  Add to Cart
</button>

        </div>

      </div>

    </div>
  );
}

export default FoodCard;