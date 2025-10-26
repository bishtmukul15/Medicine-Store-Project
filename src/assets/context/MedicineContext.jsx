import { createContext, useState } from "react";

export const MedicineContext = createContext();

const MedicineProvider = ({ children }) => {
  const [medicines, setMedicines] = useState([
    {
      id: 1,
      name: "Paracetamol",
      description:
        "Used to relieve pain and reduce fever. Commonly used for headaches, colds, and flu.",
      price: 25.0,
    },
    {
      id: 2,
      name: "Amoxicillin",
      description:
        "An antibiotic used to treat bacterial infections such as pneumonia, bronchitis, and ear infections.",
      price: 120.0,
    },
    {
      id: 3,
      name: "Cetirizine",
      description:
        "An antihistamine used to treat allergies, hay fever, and hives.",
      price: 45.0,
    },
    {
      id: 4,
      name: "Ibuprofen",
      description:
        "A nonsteroidal anti-inflammatory drug (NSAID) used for pain relief, inflammation, and fever.",
      price: 30.0,
    },
    {
      id: 5,
      name: "Omeprazole",
      description:
        "Used to treat acid reflux, ulcers, and other stomach-related issues by reducing stomach acid.",
      price: 85.0,
    },
  ]);

  const addMeds = (newMedicines) => {
    setMedicines((prev) => [...prev, { ...newMedicines, id: prev.length + 1 }]);
  };

  return (
    <MedicineContext.Provider value={{ medicines, addMeds }}>
      {children}
    </MedicineContext.Provider>
  );
};
export default MedicineProvider;
