import jollof from "../assets/images/foods/jollof.jpg";
import specialfriedRice from "../assets/images/foods/special-fried-rice.jpg";
import egusi from "../assets/images/foods/egusi.jpg";
import chicken from "../assets/images/foods/chicken.jpg";

const foods = [
  {
    id: 1,
    name: "Jollof Rice",
    description:"Jollof with whole Turkey & Dodo",
    price: 10000,
    image: jollof,
    category: "Rice",
    rating: 8.3,
  },
  {
    id: 2,
    name: " SpecialFried Rice",
    description: "2 litres & 4pcs of mixed protein",
    price: 30000,
    image: specialfriedRice,
    category: "Rice",
    rating: 9.3,
  },
  {
    id: 3,
    name: "Egusi Soup",
    description: "Egusi with assorted meat (2.5 liters) ",
    price: 30000,
    image: egusi,
    category: "Soup",
    rating: 9.6,
  },
  {
    id: 4,
    name: "Grilled Chicken",
    description: "Chicken salad (2 liters)",
    price: 20000,
    image: chicken,
    category: "Grill",
    rating: 8.7,
  },
];

export default foods;