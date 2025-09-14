import React from "react";
import DishCard from "./DishCard.jsx";

const DishList = ({
  dishes,
  selectedDishes,
  onToggleSelection,
  onOpenModal,
}) => {
  if (dishes.length === 0) {
    return (
      <div className="empty-state">
        <h3>No dishes found</h3>
        <p>Try adjusting your filters to see more options.</p>
      </div>
    );
  }

  return (
    <div className="dish-list">
      <div className="dishes-grid">
        {dishes.map((dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            isSelected={selectedDishes.includes(dish.id)}
            onToggleSelection={() => onToggleSelection(dish.id)}
            onOpenModal={() => onOpenModal(dish)}
          />
        ))}
      </div>
    </div>
  );
};

export default DishList;
