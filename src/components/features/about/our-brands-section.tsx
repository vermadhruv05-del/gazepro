import Container from "@/components/container";
import Typography from "@/components/shared/typography";
import Dote from "@/assets/black-dote-border.svg";
import OurBrandsCard from "@/components/shared/cards/our-brands-card";
import { BRANDS_DATA } from "@/constants/constant-data";

const OurBrandsSection = () => {
  return (
    <Container>
      <section className="flex flex-col lg:flex-row lg:items-center gap-10 xl:gap-15.5">
        <article className="space-y-3 w-full lg:w-5/12">
          <Typography as="section-title" className="pr-3.5">
            <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
            OUR BRANDS
          </Typography>

          <Typography as="h2" className="uppercase">
            What OUR{" "}
            <span className="text-(--primary-green)">client & BRANDS SAY</span>
          </Typography>

          <Typography className="text-(--text-muted)">
            Feedback from brands we’ve started building with
          </Typography>
        </article>

        <div className="w-full lg:w-7/12">
          {BRANDS_DATA?.map((item, index) => (
            <OurBrandsCard
              key={item?.id}
              name={item?.name}
              // image={item?.image}
              message={item?.message}
              active={index === 1}
            />
          ))}
        </div>
      </section>
    </Container>
  );
};

export default OurBrandsSection;
