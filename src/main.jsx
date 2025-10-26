import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import CartProvider from "./assets/context/CartContext.jsx";
import MedicineProvider from "./assets/context/MedicineContext.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MedicineProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </MedicineProvider>
  </StrictMode>
);
