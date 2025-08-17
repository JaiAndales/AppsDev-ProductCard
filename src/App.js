// src/App.js
import React from "react";
import ProductCard from "./components/ProductCard";

function App() {
  // Array of product objects
  const products = [
    {
      id: 1,
      image: "https://www.moon-audio.com/cdn/shop/files/sony-wh-1000xm5-main-04__89780.1669671666.1280.1280.png?v=1719253289&width=600",
      name: "Wireless Headphones",
      price: 199.00,
      description: "Noise-cancelling over-ear headphones."
    },
    {
      id: 2,
      image: "https://cdn0.it4profit.com/s3size/el:t/f:webp/h:590/rt:fill/w:590/plain/s3://cms/canyon/dc/b8/dcb8dc74a2a76e9e90526ddbfd759ba7/57780.png",
      name: "Smartwatch",
      price: 499.00,
      description: "Track your health and notifications on the go."
    },
    {
      id: 3,
      image: "https://xiaomistoreph.com/cdn/shop/products/MiWebsite-MiCompactBluetoothSpeaker2_1024x1024.png?v=1749553882",
      name: "Bluetooth Speaker",
      price: 250.00,
      description: "Portable speaker with deep bass."
    },
    {
      id: 4,
      image: "https://stancephilippines.com/cdn/shop/products/Portable-Adjustable-Laptop-Stand_1024x1024.jpg?v=1675308912",
      name: "Laptop Stand",
      price: 80.00,
      description: "Ergonomic aluminum laptop stand."
    },
    {
      id: 5,
      image: "https://keychron.ph/cdn/shop/files/image_2025_02_18T08_35_53_027Z.png?v=1747374849&width=1214",
      name: "Mechanical Keyboard",
      price: 180.00,
      description: "RGB backlit mechanical keyboard."
    },
    {
      id: 6,
      image: "https://www.itech.ph/wp-content/uploads/2024/04/Razer-Viper-V3-Pro-Ultra-White-1-1.jpg",
      name: "Gaming Mouse",
      price: 360.00,
      description: "High precision wireless gaming mouse."
    }
  ];

  return (
    <div style={styles.container}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          image={product.image}
          name={product.name}
          price={product.price}
          description={product.description}
        />
      ))}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
    padding: "20px",
  },
};

export default App;
