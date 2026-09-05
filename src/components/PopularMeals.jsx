import foods from "../data/food";
import FoodCard from "./FoodCard";

import "../css/PopularMeals.css";

function PopularMeals() {
  return (
    <section className="popular-meals">

      <div className="container">

        <div className="section-title">
          <h2>Popular Meals</h2>

          <p>
            Customer favourites prepared fresh every day.
          </p>
        </div>

        <div className="foods-grid">

          {foods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default PopularMeals;