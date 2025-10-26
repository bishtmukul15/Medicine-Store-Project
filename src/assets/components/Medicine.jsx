import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Card from "./Card";
import { MedicineContext } from "../context/MedicineContext";

const Medicine = () => {
  const { addToCart } = useContext(CartContext);
  const { medicines } = useContext(MedicineContext);
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {medicines.map((item) => (
        <Card
          key={item.id}
          title={item.name}
          description={item.description}
          price={item.price}
          onAdd={() => addToCart(item)}
        />
      ))}
    </div>
  );
};

export default Medicine;
