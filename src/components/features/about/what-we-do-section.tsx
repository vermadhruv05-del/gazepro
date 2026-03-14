import Container from "@/components/container";
import Dote from "@/assets/black-dote-border.svg";
import Typography from "@/components/shared/typography";
import WhatWeDoCard from "@/components/shared/cards/what-we-do-card";
import { WHAT_WE_DO_DATA } from "@/constants/constant-data";

const WhatWeDoSection = () => {
  return (
    <section className="bg-(--primary-gray)/14 py-7 md:py-14">
      <Container className="space-y-14 md:space-y-20">
        <div className="space-y-3 flex flex-col items-center">
          <Typography as="section-title" className="pr-4">
            <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
            WHAT WE DO
          </Typography>
          <Typography as="h2" className="text-center uppercase">
            WHAT <span className="text-(--primary-green)">WE DELIVER</span>
          </Typography>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8 gap-y-16 xl:gap-y-0 xl:grid-cols-4 xl:gap-x-8">
          {WHAT_WE_DO_DATA?.map((item) => (
            <WhatWeDoCard key={item.id} {...item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhatWeDoSection;
