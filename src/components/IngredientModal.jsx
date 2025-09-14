import React from "react";

const IngredientModal = ({ dish, onClose }) => {
  if (!dish) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{dish.name}</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="dish-details">
            <img
              src={
                dish.image ||
                "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400"
              }
              alt={dish.name}
              className="modal-dish-image"
            />

            <div className="dish-info">
              <div className="info-row">
                <strong>Category:</strong> {dish.category.name}
              </div>
              <div className="info-row">
                <strong>Type:</strong>
                <span className={`type-badge ${dish.type.toLowerCase()}`}>
                  {dish.type === "VEG" ? "🥬" : "🍖"} {dish.type}
                </span>
              </div>
              <div className="info-row">
                <strong>Meal Type:</strong> {dish.mealType}
              </div>
              {dish.dishType && (
                <div className="info-row">
                  <strong>Dish Type:</strong> {dish.dishType}
                </div>
              )}
              <div className="info-row">
                <strong>Description:</strong> {dish.description}
              </div>
            </div>
          </div>

          <div className="ingredients-section">
            <h3>Ingredients</h3>
            {dish.ingredients && dish.ingredients.length > 0 ? (
              <ul className="ingredients-list">
                {dish.ingredients.map((ingredient, index) => (
                  <li key={index} className="ingredient-item">
                    {ingredient}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-ingredients">
                Ingredients information not available.
              </p>
            )}
          </div>

          <div className="party-info">
            {dish.forParty && (
              <span className="party-badge">🎉 Perfect for Parties</span>
            )}
            {dish.forChefit && (
              <span className="chef-badge">👨‍🍳 Chef's Special</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IngredientModal;
