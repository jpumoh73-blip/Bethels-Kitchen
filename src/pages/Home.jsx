import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import PopularMeals from "../components/PopularMeals";
import Testimonials from "../components/Testimonials";
import WhyChooseUs from "../components/WhyChooseUs";
import Footer from "../components/Footer";
import Reservation from "../components/Reservation";

import "../css/Home.css";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <PopularMeals />
      <WhyChooseUs/>
      <Testimonials/>
      <Reservation/>
      <Footer/>
    </>
  );
}

export default Home;