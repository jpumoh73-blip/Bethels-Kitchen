import jollof from "../assets/images/foods/jollof.jpg";
import friedRice from "../assets/images/foods/fried-rice.jpg";
import egusi from "../assets/images/foods/egusi.jpg";
import chicken from "../assets/images/foods/chicken.jpg";

const foods = [
  {
    id: 1,
    name: "Jollof Rice",
    price: 3500,
    image: jollof,
    category: "Rice",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Fried Rice",
    price: 4000,
    image: friedRice,
    category: "Rice",
    rating: 4.9,
  },
  {
    id: 3,
    name: "Egusi Soup",
    price: 5000,
    image: egusi,
    category: "Soup",
    rating: 4.9,
  },
  {
    id: 4,
    name: "Grilled Chicken",
    price: 4500,
    image: chicken,
    category: "Grill",
    rating: 4.7,
  },
];

export default foods;