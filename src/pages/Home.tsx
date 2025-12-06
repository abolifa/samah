import About from "@/components/about";
import Capabilities from "@/components/capabilities";
import Contact from "@/components/contact";
import Hero from "@/components/hero";
import Products from "@/components/products";
import WhyUs from "@/components/why-us";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <WhyUs />
      <Products />
      <Capabilities />
      <Contact />
    </>
  );
};

export default Home;
