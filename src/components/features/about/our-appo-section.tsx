import Container from "@/components/container";
import Dote from "@/assets/black-dote-border.svg";
import Typography from "@/components/shared/typography";
import OURAPPROACH from "@/assets/Our-appo-image.png";
import OurApproachCard from "@/components/shared/cards/our-approach-card";
import { APPROACH_CARDS } from "@/constants/constant-data";

const OurAppoSection = () => {
  return (
    <section>
      <Container className="space-y-7 md:space-y-14">
        <div className="space-y-3">
          <Typography as="section-title" className="pr-4">
            <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
            OUR APPROACH
          </Typography>
          <Typography as="h2" className="uppercase">
            The Gaze Pro <span className="text-(--primary-green)"> Way</span>
          </Typography>
        </div>
        <div className="pb-43.75 hidden lg:block lg:relative">
          <img src={OURAPPROACH} alt="OUR APPROACH" className="w-full" />
          {APPROACH_CARDS?.map((card, index) => (
            <OurApproachCard
              key={index}
              title={card?.title}
              des={card?.des}
              image={card?.image}
              className={card?.className}
            />
          ))}
        </div>
        <div className="block lg:hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {APPROACH_CARDS?.map((card, index) => (
              <OurApproachCard
                key={index}
                title={card?.title}
                des={card?.des}
                image={card?.image}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default OurAppoSection;
