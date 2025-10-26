import React, { useContext, useState } from "react";
import Card from "./Card";
import { MedicineContext } from "../context/MedicineContext";
const MedicineForm = () => {
  const { addMeds } = useContext(MedicineContext);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
  });
  const handleForm = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) {
      alert("Please enter medicine name and price");
      return;
    }

    addMeds({
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
    });

    setFormData({ name: "", description: "", price: "" });
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  return (
    <Card>
      <div>
        <h1>Medicine Store</h1>
        <div>
          <form onSubmit={handleForm}>
            <input
              type="text"
              name="name"
              placeholder="medicine name"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="description"
              placeholder="description"
              value={formData.description}
              onChange={handleChange}
            />
            <input
              type="number"
              name="price"
              placeholder="price"
              value={formData.price}
              onChange={handleChange}
            />
            <button type="submit">Add Medicine</button>
          </form>
        </div>
      </div>
    </Card>
  );
};

export default MedicineForm;
