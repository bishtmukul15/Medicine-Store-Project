import React from "react";
import MedicineForm from "./assets/components/MedicineForm";
import Medicine from "./assets/components/Medicine";
import Cart from "./assets/components/Cart";

const App = () => {
  return (
    <div>
      <Medicine />
      <MedicineForm />
      <Cart />
    </div>
  );
};

export default App;
