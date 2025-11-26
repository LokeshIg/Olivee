import React, { useContext } from "react";
import { CartContext } from "../process/CartProvider";
import CartProduct from "../components/CartProduct";
import "./Cart.css";
import { totalItem, totalPrice } from "../process/CartReducer";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart } = useContext(CartContext);

  return (
    <div className="cart-container">

      {/* ✅ Home Link */}
      <div className="cart-header">
        <Link to="/" className="home-link">←Go Home</Link>
      </div>

      {/* ✅ If cart is empty */}
      {cart.length === 0 && <h2 className="no-cart">No items in the cart</h2>}

      {/* ✅ Main cart layout */}
      <div className="cart-content">
        <div className="cart-left">
          {cart.map((prod) => (
            <CartProduct key={prod.id} product={prod} />
          ))}
        </div>

        <div className="cart-right">
          <div className="cart-summary">
            <h5>Total Items: {totalItem(cart)}</h5>
            <h5>Total Price: € {totalPrice(cart)}</h5>

            <button className="checkout-btn">Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
