import { useState } from "react";
import { useCart } from "../context/CartContext";
import "../css/Checkout.css";

function Checkout() {
  const { cartItems } = useCart();

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
  });

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = () => {
    const orderList = cartItems
      .map(
        (item) =>
          `• ${item.name} x${item.quantity} - ₦${(
            item.price * item.quantity
          ).toLocaleString()}`
      )
      .join("%0A");

    const message =
      `Hello Bethel's Kitchen,%0A%0A` +
      `I'd like to place an order.%0A%0A` +
      `${orderList}%0A%0A` +
      `Total: ₦${total.toLocaleString()}%0A%0A` +
      `Name: ${customer.name}%0A` +
      `Phone: ${customer.phone}%0A` +
      `Address: ${customer.address}%0A` +
      `Note: ${customer.note}`;

    // Replace with the caterer's WhatsApp number
    const phone = "2347033358574";

    window.open(
      `https://wa.me/${phone}?text=${message}`,
      "_blank"
    );
  };

  return (
    <div className="checkout-page container">

      <h1>Checkout</h1>

      <div className="checkout-form">

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Delivery Address"
          rows="4"
          onChange={handleChange}
        />

        <textarea
          name="note"
          placeholder="Extra Instructions (Optional)"
          rows="3"
          onChange={handleChange}
        />

        <h2>Total: ₦{total.toLocaleString()}</h2>

        <button
          className="order-btn"
          onClick={placeOrder}
        >
          Place Order on WhatsApp
        </button>

      </div>

    </div>
  );
}

export default Checkout;