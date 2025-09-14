import React from "react";

const Filters = ({
  selectedCategory,
  setSelectedCategory,
  searchTerm,
  setSearchTerm,
  vegOnly,
  setVegOnly,
}) => {
  const categories = ["ALL", "STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

  return (
    <div className="filters-container">
      {/* Category Tabs */}
      <div className="category-tabs">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-tab ${selectedCategory === category ? "active" : ""}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Search and Veg Filter */}
      <div className="filter-controls">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search dishes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="veg-filter">
          <label className="veg-checkbox">
            <input
              type="checkbox"
              checked={vegOnly}
              onChange={(e) => setVegOnly(e.target.checked)}
            />
            <span className="checkmark"></span>
            Veg Only
          </label>
        </div>
      </div>
    </div>
  );
};

export default Filters;
