import Container from "@/components/container";
import CreatorForm from "@/components/shared/forms/creator-form";
import { Card } from "@/components/ui/card";
import Typography from "@/components/shared/typography";
import Dote from "@/assets/black-dote-border.svg";
import BrandForm from "@/components/shared/forms/brand-form";

type ServicesBannerWithFormProps = {
  data: {
    image: {
      src: string;
      position?: string;
    };
    content: {
      sectionTitle: string;
      heading: {
        before: string;
        highlight: string;
      };
      description: string[];
    };
  };
  formType: "creator" | "brand";
};

const ServicesBannerWithForm = ({
  data,
  formType,
}: ServicesBannerWithFormProps) => {
  const { image, content } = data;
  return (
    <section className="pt-2.5 px-2.5 relative max-w-480 mx-auto">
      <div className="relative w-full aspect-16/7 min-h-65 max-h-135 rounded-3xl overflow-hidden z-10">
        <img
          src={image?.src}
          alt="Banner"
          className="w-full h-full object-cover"
          style={{
            objectPosition: image.position || "center",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 z-20 flex items-center justify-center text-center">
          <Typography as="h1" className="text-white uppercase max-w-225 mx-4">
            India’s Data-Driven Influencer Marketing & Creator Partnership
            Agency
          </Typography>
        </div>
      </div>
      <Container className="relative z-20 mt-16 md:-mt-20">
        <Card className="p-0 lg:flex-row items-stretch overflow-hidden border-none shadow-2xl">
          <div className="w-full lg:w-5/12 h-full p-8 xl:p-12.5 xl:pr-18">
            <article className="space-y-3">
              <Typography as="section-title" className="pr-3.5">
                <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
                {content?.sectionTitle}
              </Typography>
              <Typography as="h2" className="uppercase">
                {content?.heading?.before} <br />
                <span className="text-(--primary-green)">
                  {content?.heading?.highlight}
                </span>
              </Typography>
              <div className="space-y-3.5 text-(--text-muted)">
                {content?.description?.map((text, index) => (
                  <Typography key={index}>{text}</Typography>
                ))}
              </div>
            </article>
          </div>
          <div
            className="w-full lg:w-7/12 bg-(--primary-black) p-8 xl:p-11.25"
            id="contact"
          >
            {formType === "creator" && <CreatorForm type="service" />}
            {formType === "brand" && <BrandForm type="service" />}
          </div>
        </Card>
      </Container>
    </section>
  );
};

export default ServicesBannerWithForm;
