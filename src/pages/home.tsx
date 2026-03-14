import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AboutSection from "@/components/features/home/about-section";
import FormSection from "@/components/features/home/form-section";
import ServiceSection from "@/components/features/home/service-section";
import WeCollabrateSection from "@/components/features/home/we-collabrate-section";
import WeWorkSection from "@/components/features/home/we-work-section";
// import TextAutoSlider from "@/components/shared/text-auto-slider";
import SliderHeroSection from "@/components/shared/slider-hero-section";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo === "contact") {
      const section = document.getElementById("contact");

      section?.scrollIntoView({ behavior: "smooth" });

      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return (
    <>
      <SliderHeroSection />
      <AboutSection />
      <ServiceSection />
      <WeWorkSection />
      <WeCollabrateSection />
      <div id="contact">
        <FormSection />
      </div>
    </>
  );
};

export default Home;
