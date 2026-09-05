import { FaTrash } from "react-icons/fa";
import { useCart } from "../context/CartContext";

import "../css/CartItem.css";

function CartItem({ item }) {
  const {
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart();

  const itemTotal = item.price * item.quantity;

  return (
    <div className="cart-item">

      {/* Food Image */}
      <div className="cart-item-image">
        <img src={item.image} alt={item.name} />
      </div>

      {/* Food Information */}
      <div className="cart-item-info">
        <h3>{item.name}</h3>

        <p className="cart-item-price">
          ₦{item.price.toLocaleString()}
        </p>

        <p className="cart-item-category">
          {item.category}
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="cart-quantity">

        <button
          onClick={() => decreaseQty(item.id)}
          aria-label="Decrease quantity"
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          onClick={() => increaseQty(item.id)}
          aria-label="Increase quantity"
        >
          +
        </button>

      </div>

      {/* Item Total */}
      <div className="cart-item-total">
        <strong>
          ₦{itemTotal.toLocaleString()}
        </strong>
      </div>

      {/* Remove Button */}
      <button
        className="remove-cart-item"
        onClick={() => removeFromCart(item.id)}
        aria-label={`Remove ${item.name}`}
      >
        <FaTrash />
      </button>

    </div>
  );
}

export default CartItem;