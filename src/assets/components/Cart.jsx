import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import Card from "./Card"; // ✅ Import your reusable Card component

const Cart = () => {
  const {
    addToCart,
    cartItems,
    removeFromCart,
    clearCart,
    calculateTotal,
    generateBill,
  } = useContext(CartContext);

  const [bill, setBill] = useState([]);

  const handleGenBill = () => {
    const newBill = generateBill();
    setBill(newBill);
  };

  return (
    <Card>
      <h2>Your Cart</h2>

      <div style={{ marginBottom: "10px" }}>
        <button
          onClick={handleGenBill}
          style={{
            backgroundColor: "#007bff",
            color: "#fff",
            padding: "8px 12px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Generate Bill
        </button>
      </div>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                borderBottom: "1px solid #ddd",
                padding: "8px 0",
                marginBottom: "8px",
              }}
            >
              <h3>Name: {item.name}</h3>
              <p>Price: Rs.{item.price}</p>
              <p>Quantity: {item.quantity}</p>
              <div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  style={{
                    marginRight: "8px",
                    backgroundColor: "#dc3545",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    padding: "5px 10px",
                    cursor: "pointer",
                  }}
                >
                  -
                </button>
                <button
                  onClick={() => addToCart(item)}
                  style={{
                    backgroundColor: "#28a745",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    padding: "5px 10px",
                    cursor: "pointer",
                  }}
                >
                  +
                </button>
              </div>
            </div>
          ))}
          <h3>Total: Rs.{calculateTotal.toFixed(2)}</h3>
          <button
            onClick={clearCart}
            style={{
              marginTop: "10px",
              backgroundColor: "#6c757d",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              padding: "8px 12px",
              cursor: "pointer",
            }}
          >
            Clear Cart
          </button>
        </div>
      )}

      {/* ✅ Bill section */}
      {bill.length > 0 && (
        <div
          style={{
            marginTop: "20px",
            borderTop: "1px solid gray",
            paddingTop: "10px",
          }}
        >
          <h2>🧾 Bill</h2>
          {bill.map((item, index) => (
            <div key={index}>
              <p>
                {item.name} — {item.quantity} × Rs.{item.price} = Rs.
                {item.total.toFixed(2)}
              </p>
            </div>
          ))}
          <h3>Grand Total: Rs.{calculateTotal.toFixed(2)}</h3>
        </div>
      )}
    </Card>
  );
};

export default Cart;
