import React from "react";

const Cart = ({ cartItems, removeFromCart }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
<div className="cart-container animate__animated animate__fadeInRight">
      <h4 className="mb-3">🛒 Cart</h4>
      {cartItems.length === 0 ? (
        <p className="text-muted">No items in cart.</p>
      ) : (
        <ul className="list-group">
          {cartItems.map((item, index) => (
            <li
              className="list-group-item d-flex justify-content-between align-items-center"
              key={index}
            >
              {item.name}
              <button
                className="btn btn-danger btn-sm"
                onClick={() => removeFromCart(item)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <hr />
      <h5>Total: ₹{total}</h5>
    </div>
  );
};

export default Cart;
