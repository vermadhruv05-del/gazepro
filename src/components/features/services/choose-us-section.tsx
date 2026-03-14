import Container from "@/components/container";
import Typography from "@/components/shared/typography";
import Dote from "@/assets/black-dote-border.svg";
import { Card } from "@/components/ui/card";

type ChooseUsSectionProps = {
  heading: {
    before: string;
    highlight: string;
  };
  points: string[];
};

const ChooseUsSection = ({ heading, points }: ChooseUsSectionProps) => {
  return (
    <section>
      <Container className="space-y-7 md:space-y-14">
        <article className="space-y-3 flex flex-col items-center">
          <Typography as="section-title" className="pr-3">
            <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
            CHOOSE US
          </Typography>
          <Typography as="h2" className="uppercase text-center">
            {heading?.before}{" "}
            <span className="text-(--primary-green) text-center">
              {heading?.highlight}
            </span>
          </Typography>
        </article>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 lg:gap-x-8 gap-y-4.5">
          {points?.map((text, index) => (
            <Card
              key={index}
              className="rounded-xl p-0 gap-0 flex-row overflow-hidden h-27 border-(--primary-green)"
            >
              <div className="w-3.25 rounded-4xl bg-(--primary-green)" />
              <Typography as="h6" className="px-5 flex items-center h-full">
                {text}
              </Typography>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ChooseUsSection;
