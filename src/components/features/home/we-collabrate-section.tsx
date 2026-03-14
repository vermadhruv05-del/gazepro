import Container from "@/components/container";
import Typography from "@/components/shared/typography";
import Dote from "@/assets/black-dote-border.svg";
import { WE_COLLABORATE_DATA } from "@/constants/constant-data";
import CollaborateCard from "@/components/shared/cards/collaborate-card";
import WeCollabrateSlider from "./we-collabrate-slider";

const WeCollabrateSection = () => {
  return (
    <section className="bg-(--primary-green)/10 pt-14">
      <Container className="space-y-8.5">
        <div className="flex flex-col items-center gap-3 w-full">
          <Typography as="section-title" className="bg-white pr-5 uppercase">
            <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
            Who we work with
          </Typography>
          <Typography as="h2" className="uppercase">
            built <span className="text-(--primary-green)">For</span>
          </Typography>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8 pb-12">
          {WE_COLLABORATE_DATA?.map((item) => (
            <CollaborateCard key={item?.id} {...item} />
          ))}
        </div>
      </Container>
      <WeCollabrateSlider />
    </section>
  );
};

export default WeCollabrateSection;
