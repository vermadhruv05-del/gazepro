import Container from "@/components/container";
import Typography from "@/components/shared/typography";
import Dote from "@/assets/black-dote-border.svg";
import RightTick from "@/assets/what-we-do-service-section-icon.svg";

type ServiceItem = {
  title: string;
  description: string;
};

type WhatWeDoServiceSectionProps = {
  heading: {
    before: string;
    highlight: string;
  };
  description: string[];
  approachTitle?: string;
  services: ServiceItem[];
};

const WhatWeDoServiceSection = ({
  heading,
  description,
  approachTitle,
  services,
}: WhatWeDoServiceSectionProps) => {
  return (
    <section>
      <Container className="flex flex-col md:flex-row gap-10 lg:gap-16 xl:gap-25">
        <article className="space-y-3 w-full md:w-1/2 lg:w-2/5">
          <Typography as="section-title" className="pr-3">
            <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
            WHAT WE DO
          </Typography>
          <Typography as="h2" className="uppercase">
            {heading?.before}{" "}
            <span className="text-(--primary-green)">{heading?.highlight}</span>
          </Typography>
          <div className="space-y-3.5 text-(--text-muted)">
            {description?.map((text, index) => (
              <Typography key={index}>{text}</Typography>
            ))}
          </div>
        </article>
        <div className="w-full md:w-1/2 lg:w-3/5 space-y-3">
          <Typography as="h6">{approachTitle}</Typography>
          {services?.map((item, index) => (
            <div key={index} className="flex items-start gap-1.5">
              <img src={RightTick} alt="Right Tick" />
              <div className="flex flex-col pt-0.5">
                <Typography as="p14-b">{item?.title}</Typography>
                <Typography as="p14" className="text-(--text-muted)">
                  {item?.description}
                </Typography>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhatWeDoServiceSection;
