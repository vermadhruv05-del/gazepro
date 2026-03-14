import Typography from "@/components/shared/typography";
import Dote from "@/assets/black-dote-border.svg";
import Container from "@/components/container";
import ServiceCard from "@/components/shared/cards/service-card";
import { servicesData } from "@/constants/services-data";

const ServiceSection = () => {
  return (
    <section className="bg-(--primary-gray)/14 py-7.5 md:py-15">
      <Container className="space-y-7 md:space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-3">
          <div className="space-y-3">
            <Typography as="section-title" className="pr-9 uppercase">
              <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
              Our Service
            </Typography>
            <Typography as="h2" className="uppercase">
              What We <br />
              <span className="text-(--primary-green)">Do Best</span>
            </Typography>
          </div>
          <Typography className="text-(--text-muted)">
            We help brands scale faster using high-performing creators, UGC at
            volume, and data-driven influencer campaigns. From strategy to
            execution, Gaze Pro delivers content and collaborations that convert
            — not just impressions.
          </Typography>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
          {servicesData?.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              image={service.image}
              bgColor={service.bgColor}
              slug={service.slug}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ServiceSection;
