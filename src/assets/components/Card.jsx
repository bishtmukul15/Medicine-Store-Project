// components/Card.jsx
import React from "react";

const Card = ({ title, description, price, onAdd, children }) => {
  const isMedicineCard = title && price; // detect if it's used for a product

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "20px",
        margin: "10px",
        width: isMedicineCard ? "250px" : "400px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {isMedicineCard ? (
        <>
          <h2 style={{ marginBottom: "10px", color: "#333" }}>{title}</h2>
          <p style={{ fontSize: "14px", color: "#555", flexGrow: 1 }}>
            {description}
          </p>
          <p style={{ fontWeight: "bold", marginTop: "10px" }}>Rs.{price}</p>
          {onAdd && (
            <button
              onClick={onAdd}
              style={{
                marginTop: "10px",
                padding: "8px 12px",
                backgroundColor: "#28a745",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          )}
        </>
      ) : (
        // For generic content like forms, etc.
        <div>{children}</div>
      )}
    </div>
  );
};

export default Card;
