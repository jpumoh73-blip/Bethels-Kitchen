import categories from "../data/categories";
import "../css/Categories.css";

function Categories() {
  return (
    <section className="categories">
      <div className="container">

        <div className="section-title">
          <h2>Browse By Category</h2>
          <p>
            Discover our freshly prepared meals for every occasion.
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <div className="category-card" key={category.id}>
              <span>{category.icon}</span>

              <h3>{category.name}</h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Categories;