
import { useState, useEffect } from "react";
function Cart() {

  const [cart, setCart] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const buyNow = () => {
    alert("Payment Successful ✅");
    localStorage.removeItem("cart");
    setCart([]);
  };

  return (
    <div className="container">

      <h1>🛒 Cart</h1>

      {cart.length === 0 ? (
        <h3>No items</h3>
      ) : (
        cart.map((item, i) => (
          <div className="card" key={i}>
            <h3>{item.title}</h3>
            <p>₹{item.price}</p>
          </div>
        ))
      )}

      <h2>Total: ₹{total}</h2>

      {cart.length > 0 && (
        <button className="buy-btn" onClick={buyNow}>
          Buy Now 💳
        </button>
      )}

    </div>
  );
}
export default Cart;
