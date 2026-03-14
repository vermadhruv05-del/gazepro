import AddBannerSection from "@/components/features/services/add-banner-section";
import ChooseUsSection from "@/components/features/services/choose-us-section";
import ServicesBannerWithForm from "@/components/features/services/services-banner-with-form";
import WhatWeDoServiceSection from "@/components/features/services/what-we-do-service-section";
import {
  chooseUsTmData,
  servicesBannerTmData,
  whatWeDoServiceTmData,
} from "@/constants/constant-data";

const Tm = () => {
  return (
    <>
      <ServicesBannerWithForm data={servicesBannerTmData} formType="creator" />
      <WhatWeDoServiceSection {...whatWeDoServiceTmData} />
      <ChooseUsSection {...chooseUsTmData} />
      <AddBannerSection
        add={
          "Gaze Pro Talents is for creators who want to grow strategically, collaborate with premium brands, and turn influence into a sustainable career."
        }
      />
    </>
  );
};

export default Tm;
