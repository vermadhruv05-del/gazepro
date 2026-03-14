import Container from "@/components/container";
import Typography from "@/components/shared/typography";
import Dote from "@/assets/black-dote-border.svg";
import OurVisionMissionCard from "@/components/shared/cards/our-vision-mission-card";
import { VISION_MISSION_DATA } from "@/constants/constant-data";

const OurVisionMissionSection = () => {
  return (
    <section className="bg-(--primary-green)/10 pt-12.5 pb-9.5">
      <Container className="space-y-8.5">
        <div className="flex flex-col items-center gap-3 w-full">
          <Typography as="section-title" className="bg-white pr-4.5">
            <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
            OUR VISION & MISSION
          </Typography>
          <Typography as="h2" className="uppercase">
            OUR <span className="text-(--primary-green)">Vision & mission</span>
          </Typography>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7.5">
          {VISION_MISSION_DATA?.map((item) => (
            <OurVisionMissionCard
              key={item?.title}
              image={item?.image}
              title={item?.title}
              descriptions={item?.descriptions}
              bgColor={item?.bgColor}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default OurVisionMissionSection;
