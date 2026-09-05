import { useState } from "react";

import SearchBar from "../components/SearchBar.jsx";
import FoodCard from "../components/FoodCard.jsx";

import foods from "../data/food";

import "../css/Menu.css";

function Menu() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(foods.map((food) => food.category)),
  ];

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      food.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="menu-page">

      <div className="container">

        <div className="menu-header">

          <span>OUR MENU</span>

          <h1>
            Delicious Meals
            <span> Just For You</span>
          </h1>

          <p>
            Browse our freshly prepared meals and order your
            favourites.
          </p>

        </div>

        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <div className="category-filter">

          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? "active"
                  : ""
              }
              onClick={() =>
                setSelectedCategory(category)
              }
            >
              {category}
            </button>
          ))}

        </div>

        {filteredFoods.length > 0 ? (
          <div className="menu-grid">

            {filteredFoods.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
              />
            ))}

          </div>
        ) : (
          <div className="no-food">
            <h3>No meals found.</h3>
            <p>Try another search or category.</p>
          </div>
        )}

      </div>

    </section>
  );
}

export default Menu;