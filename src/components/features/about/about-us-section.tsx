import Container from "@/components/container";
import Typography from "@/components/shared/typography";
import Dote from "@/assets/black-dote-border.svg";
import aboutImg from "@/assets/about-page-img.png";

const AboutUsSection = () => {
  return (
    <Container>
      <section className="flex flex-col lg:flex-row xl:items-center gap-13.5">
        <article className="space-y-3 w-full lg:w-1/2">
          <Typography as="section-title" className="pr-9">
            <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
            ABOUT US
          </Typography>
          <Typography as="h2" className="uppercase">
            ABOUT <span className="text-(--primary-green)">GAZE PRO</span>
          </Typography>
          <div className="space-y-4 text-(--text-muted)">
            <Typography>
              Gaze Pro is a modern influencer marketing and talent management
              company built to help brands scale through creators and help
              creators build sustainable, long-term careers with the right
              opportunities.
            </Typography>
            <Typography>
              In an industry full of noise, one-off collaborations, and random
              campaigns, we bring structure, strategy, and clarity.
            </Typography>
            <Typography>
              Through Influencer Marketing 360°, Gaze Pro Talents, and Brand
              Content & IP Production, we create campaigns that don’t just grab
              attention they deliver measurable growth for brands and real
              career value for creators.
            </Typography>
            <Typography>
              Because at Gaze Pro, influence is not just about reach it’s about
              impact that lasts.
            </Typography>
          </div>
        </article>{" "}
        <div className="w-full lg:w-1/2">
          <figure className="w-full aspect-472/477">
            <img
              src={aboutImg}
              alt="About Image"
              className="w-full h-full object-contain"
            />
          </figure>
        </div>
      </section>
    </Container>
  );
};

export default AboutUsSection;
