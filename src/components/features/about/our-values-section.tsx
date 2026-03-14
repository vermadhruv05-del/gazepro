import Container from "@/components/container";
import Typography from "@/components/shared/typography";
import Dote from "@/assets/black-dote-border.svg";
import OurValue1 from "@/assets/our-value1.svg";
import OurValue2 from "@/assets/our-value2.svg";
import OurValue3 from "@/assets/our-value3.svg";
import OurValue4 from "@/assets/our-value4.svg";
import OurValue5 from "@/assets/our-value5.svg";

const OurValuesSection = () => {
  return (
    <Container>
      <section className="space-y-7 md:space-y-14">
        <div className="space-y-3">
          <Typography as="section-title" className="pr-9 mx-auto">
            <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
            OUR VALUES
          </Typography>
          <Typography as="h2" className="uppercase text-center">
            OUR <span className="text-(--primary-green)"> VALUES</span>
          </Typography>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 justify-center gap-y-8">
          <div className="flex flex-col items-center gap-4 sm:px-8.5 sm:border-r border-(--primary-gray)">
            <figure className="aspect-square rounded-full shadow-2xl">
              <img
                src={OurValue1}
                alt="Our Value"
                className="w-full h-full object-contain"
              />
            </figure>
            <Typography as="h6" className="text-center">
              Clarity Over Noise
            </Typography>
          </div>
          <div className="flex flex-col items-center gap-4 sm:px-8.5 sm:border-r border-(--primary-gray)">
            <figure className="aspect-square rounded-full shadow-2xl">
              <img
                src={OurValue2}
                alt="Our Value"
                className="w-full h-full object-contain"
              />
            </figure>
            <Typography as="h6" className="text-center">
              Growth With Purpose
            </Typography>
          </div>
          <div className="flex flex-col items-center gap-4 sm:px-8.5 lg:border-r border-(--primary-gray)">
            <figure className="aspect-square rounded-full shadow-2xl">
              <img
                src={OurValue3}
                alt="Our Value"
                className="w-full h-full object-contain"
              />
            </figure>
            <Typography as="h6" className="text-center">
              Creator-First, Always
            </Typography>
          </div>
          <div className="flex flex-col items-center gap-4 sm:px-8.5 sm:border-r lg:border-r-0 xl:border-r border-(--primary-gray)">
            <figure className="aspect-square rounded-full shadow-2xl">
              <img
                src={OurValue4}
                alt="Our Value"
                className="w-full h-full object-contain"
              />
            </figure>
            <Typography as="h6" className="text-center">
              Performance Matters
            </Typography>
          </div>
          <div className="flex flex-col items-center gap-4 sm:px-8.5">
            <figure className="aspect-square rounded-full shadow-2xl">
              <img
                src={OurValue5}
                alt="Our Value"
                className="w-full h-full object-contain"
              />
            </figure>
            <Typography as="h6" className="text-center">
              Transparency & Trust
            </Typography>
          </div>
        </div>
      </section>
    </Container>
  );
};

export default OurValuesSection;
