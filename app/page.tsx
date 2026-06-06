import About from "./components/About";
import CTABanner from "./components/CTABanner";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Testimonials from "./components/Testimonials";

const Page = () => {
  return (
    <div>
      <Hero />
      <About />
      <CTABanner />
      <Products />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Page;
