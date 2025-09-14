import React, { useState, useEffect } from "react";
import Filters from "./components/Filters.jsx";
import DishList from "./components/DishList.jsx";
import IngredientModal from "./components/IngredientModal.jsx";
import { mockDishes } from "./data/mockDishes";
import "./App.css";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [modalState, setModalState] = useState({ isOpen: false, dish: null });
  const [filteredDishes, setFilteredDishes] = useState(mockDishes);

  // Filter dishes based on current filters
  useEffect(() => {
    let filtered = mockDishes;

    // Filter by category
    if (selectedCategory !== "ALL") {
      filtered = filtered.filter((dish) => dish.mealType === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter((dish) =>
        dish.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    // Filter by veg only
    if (vegOnly) {
      filtered = filtered.filter((dish) => dish.type === "VEG");
    }

    setFilteredDishes(filtered);
  }, [selectedCategory, searchTerm, vegOnly]);

  const toggleDishSelection = (dishId) => {
    setSelectedDishes((prev) => {
      if (prev.includes(dishId)) {
        return prev.filter((id) => id !== dishId);
      } else {
        return [...prev, dishId];
      }
    });
  };

  const openModal = (dish) => {
    setModalState({ isOpen: true, dish });
  };

  const closeModal = () => {
    setModalState({ isOpen: false, dish: null });
  };

  const getSelectedDishesDetails = () => {
    return mockDishes.filter((dish) => selectedDishes.includes(dish.id));
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎉 Party Menu Selection</h1>
        <p>Choose your favorite dishes for the perfect party!</p>
      </header>

      <Filters
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        vegOnly={vegOnly}
        setVegOnly={setVegOnly}
      />

      <main className="main-content">
        <DishList
          dishes={filteredDishes}
          selectedDishes={selectedDishes}
          onToggleSelection={toggleDishSelection}
          onOpenModal={openModal}
        />
      </main>

      {selectedDishes.length > 0 && (
        <div className="selected-summary">
          <h3>Selected Dishes ({selectedDishes.length})</h3>
          <div className="selected-dishes">
            {getSelectedDishesDetails().map((dish) => (
              <span key={dish.id} className="selected-dish-tag">
                {dish.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {modalState.isOpen && (
        <IngredientModal dish={modalState.dish} onClose={closeModal} />
      )}
    </div>
  );
}

export default App;
