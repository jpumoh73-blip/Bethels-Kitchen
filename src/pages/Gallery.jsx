import "../css/Gallery.css";

import jollof from "../assets/images/foods/jollof.jpg";
import specialfriedrice from "../assets/images/foods/special-fried-rice.jpg";
import egusi from "../assets/images/foods/egusi.jpg";
import chicken from "../assets/images/foods/chicken.jpg";
import spaghetti from "../assets/images/foods/spaghetti.jpg";
import asianFriedRice from "../assets/images/foods/asianFriedRice.jpg";
import shawarma from "../assets/images/foods/shawarma.jpg";
import noodles from "../assets/images/foods/noodles.jpg";

const galleryImages = [
  {
    id: 1,
    image: jollof,
    title: "Jollof Rice",
  },
  {
    id: 2,
    image: specialfriedrice,
    title: "Special Fried Rice",
  },
  {
    id: 3,
    image: egusi,
    title: "Egusi Soup",
  },
  {
    id: 4,
    image: chicken,
    title: "Grilled Chicken",
  },
  {
    id: 5,
    image: spaghetti,
    title: "Spaghetti Bolognese",
  },
  {
    id: 6,
    image: asianFriedRice,
    title: "Asian Chicken Fried Rice",
  },
  {
    id: 7,
    image: shawarma,
    title: "Shawarma",
  },
  {
    id: 8,
    image: noodles,
    title: "Noodles",
  },
];

function Gallery() {
  return (
    <section className="gallery-page">

      <div className="container">

        <div className="gallery-header">

          <span>OUR GALLERY</span>

          <h1>
            Fresh Meals Made
            <span> With Love</span>
          </h1>

          <p>
            Browse some of our delicious meals prepared for
            birthdays, weddings, family events and everyday orders.
          </p>

        </div>

        <div className="gallery-grid">

          {galleryImages.map((item) => (
            <div
              className="gallery-card"
              key={item.id}
            >
              <img
                src={item.image}
                alt={item.title}
              />

              <div className="gallery-overlay">
                <h3>{item.title}</h3>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Gallery;