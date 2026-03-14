import AboutBannerSection from "@/components/features/about/about-banner-section";
import AboutUsSection from "@/components/features/about/about-us-section";
import OurAppoSection from "@/components/features/about/our-appo-section";
import OurBrandsSection from "@/components/features/about/our-brands-section";
import OurValuesSection from "@/components/features/about/our-values-section";
import OurVisionMissionSection from "@/components/features/about/our-vision-mission-section";
import WhatWeDoSection from "@/components/features/about/what-we-do-section";
import FormSection from "@/components/features/home/form-section";

const About = () => {
  return (
    <>
      <AboutBannerSection />
      <AboutUsSection />
      <OurValuesSection />
      <WhatWeDoSection />
      <OurAppoSection />
      <OurVisionMissionSection />
      <OurBrandsSection />
      <div id="contact">
        <FormSection />
      </div>
    </>
  );
};

export default About;
