import React from "react";

function ProductCard({ image, name, price, description }) {
  // Event handler for Buy Now button
  const handleBuyNow = () => {
    console.log(`You clicked Buy Now for: ${name}`);
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "16px",
        width: "220px",
        textAlign: "center",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        margin: "12px",
        backgroundColor: "#fff",
      }}
    >
      <img
        src={image}
        alt={name}
        style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
          borderRadius: "8px",
        }}
      />
      <h2 style={{ fontSize: "18px", margin: "10px 0" }}>{name}</h2>
      <p style={{ fontWeight: "bold", color: "#2c3e50" }}>₱{price}</p>
      <p style={{ fontSize: "14px", color: "#555" }}>{description}</p>
      <button
        onClick={handleBuyNow}
        style={{
          marginTop: "10px",
          padding: "10px 16px",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#293788ff",
          color: "white",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Buy Now
      </button>
    </div>
  );
}

export default ProductCard;
