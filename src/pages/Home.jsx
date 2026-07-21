import Navbar from "../components/Navbar/Navbar";
import HeroSection from "../components/HeroSection";
import Categories from "../components/Categories";
import FeaturedJobs from "../components/FeaturedJobs/FeaturedJobs";
import WhyChoose from "../components/WhyChoose/WhyChoose";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f8f9fc",
      }}
    >
      <Navbar />
      <HeroSection />
      <Categories />
      <FeaturedJobs />
      <WhyChoose />
      <Footer />
    </div>
  );
}

export default Home;