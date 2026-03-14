import AddBannerSection from "@/components/features/services/add-banner-section";
import ChooseUsSection from "@/components/features/services/choose-us-section";
import ServicesBannerWithForm from "@/components/features/services/services-banner-with-form";
import WhatWeDoServiceSection from "@/components/features/services/what-we-do-service-section";
import {
  chooseUsBcmData,
  servicesBannerBcmData,
  whatWeDoServiceBcmData,
} from "@/constants/constant-data";

const Bcm = () => {
  return (
    <>
      <ServicesBannerWithForm data={servicesBannerBcmData} formType="brand" />
      <WhatWeDoServiceSection {...whatWeDoServiceBcmData} />
      <ChooseUsSection {...chooseUsBcmData} />
      <AddBannerSection
        add={
          "Ready to scale your brand with content that works? Work with Gaze Pro"
        }
      />
    </>
  );
};

export default Bcm;
