import Container from "@/components/container";
import aboutImg from "@/assets/section-image/home-about-image.png";
import Typography from "@/components/shared/typography";
import Dote from "@/assets/black-dote-border.svg";

const AboutSection = () => {
  return (
    <Container>
      <section className="flex flex-col xl:flex-row xl:items-center gap-8">
        <div className="w-full xl:w-1/2">
          <figure className="w-full aspect-607/463">
            <img src={aboutImg} alt="About Image" className="w-full h-full" />
          </figure>
        </div>
        <article className="space-y-3 w-full xl:w-1/2">
          <Typography as="section-title" className="pr-9">
            <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
            ABOUT US
          </Typography>
          <Typography as="h2" className="uppercase">
            ABOUT us <span className="text-(--primary-green)">GAZE PRO</span>
          </Typography>
          <div className="space-y-4 text-(--text-muted)">
            <Typography>
              The influencer marketing industry is crowded with noise random
              collaborations, mismatched creators, and short-term campaigns that
              rarely deliver real impact.
            </Typography>
            <Typography>
              At the same time, creators often face inconsistent opportunities,
              unclear pricing, and little guidance on long-term growth. Gaze Pro
              was built to bring structure and clarity to both sides.
            </Typography>
            <Typography>
              We are a modern influencer marketing company helping brands scale
              through{" "}
              <span className="text-(--primary-green)">
                Creator-Led Campaigns, Gaze Pro Talents, and Brand Content
                Production
              </span>{" "}
              while enabling creators to grow with purpose, direction, and
              consistency.
            </Typography>
            <Typography as="h6-b" className="text-(--primary-green)">
              Influence, designed to perform and scale.
            </Typography>
          </div>
        </article>
      </section>
    </Container>
  );
};

export default AboutSection;
