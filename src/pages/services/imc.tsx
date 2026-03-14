import AddBannerSection from "@/components/features/services/add-banner-section";
import ChooseUsSection from "@/components/features/services/choose-us-section";
import ServicesBannerWithForm from "@/components/features/services/services-banner-with-form";
import WhatWeDoServiceSection from "@/components/features/services/what-we-do-service-section";
import {
  chooseUsImcData,
  servicesBannerData,
  whatWeDoServiceImcData,
} from "@/constants/constant-data";

const Imc = () => {
  return (
    <>
      <ServicesBannerWithForm data={servicesBannerData} formType="brand" />
      <WhatWeDoServiceSection {...whatWeDoServiceImcData} />
      <ChooseUsSection {...chooseUsImcData} />
      <AddBannerSection
        add={
          "Influencer Marketing 360° at Gaze Pro is built for brands that want influencer marketing to work — consistently, strategically, and at scale."
        }
      />
    </>
  );
};

export default Imc;
