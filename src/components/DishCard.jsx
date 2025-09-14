import React from "react";

const DishCard = ({ dish, isSelected, onToggleSelection, onOpenModal }) => {
  const defaultImage =
    "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=300";

  return (
    <div className="dish-card">
      <div className="dish-image-container">
        <img
          src={dish.image || defaultImage}
          alt={dish.name}
          className="dish-image"
        />
        <div className={`dish-type-badge ${dish.type.toLowerCase()}`}>
          {dish.type === "VEG" ? "🥬" : "🍖"} {dish.type}
        </div>
      </div>

      <div className="dish-content">
        <div className="dish-header">
          <h3 className="dish-name">{dish.name}</h3>
          <span className="dish-category">{dish.category.name}</span>
        </div>

        <p className="dish-description">{dish.description}</p>

        <div className="dish-tags">
          <span className="meal-type-tag">{dish.mealType}</span>
          {dish.dishType && (
            <span className="dish-type-tag">{dish.dishType}</span>
          )}
        </div>

        <div className="dish-actions">
          <button className="ingredients-btn" onClick={onOpenModal}>
            🔍 Ingredients
          </button>

          <button
            className={`selection-btn ${isSelected ? "selected" : ""}`}
            onClick={onToggleSelection}
          >
            {isSelected ? "✓ Remove" : "+ Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DishCard;
