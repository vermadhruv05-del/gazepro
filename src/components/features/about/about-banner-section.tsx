import banner from "@/assets/about-banner.png";
import Container from "@/components/container";
import Typography from "@/components/shared/typography";
import { Card } from "@/components/ui/card";
import { NumberTicker } from "@/components/ui/number-ticker";

const AboutBannerSection = () => {
  return (
    <section className="pt-2.5 px-2.5 max-w-480 mx-auto h-auto">
      <div className="relative">
        <img
          src={banner}
          alt="Banner"
          className="w-full h-full max-h-135 2xl:max-h-155 object-cover rounded-3xl object-top overflow-hidden"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent rounded-3xl" />
        <div className="absolute inset-0 z-20 flex items-center justify-center text-center">
          <Typography as="h1" className="text-white uppercase max-w-225 mx-4">
            India’s Data-Driven Influencer Marketing & Creator Partnership
            Agency
          </Typography>
        </div>
      </div>
      <Container className="z-20 mt-16 sm:-mt-20 lg:-mt-24 relative">
        <Card className="p-0 border-none shadow-[0_10px_20px_rgba(68,153,104,0.35)]">
          <article className="space-y-3 py-5 xl:py-9.5 px-7 xl:px-15.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 xl:gap-12 2xl:gap-21.5">
            <div className="flex flex-col justify-center gap-3 text-center">
              <Typography as="h3" className="text-(--primary-green)">
                Headquarters
              </Typography>
              <Typography as="p14" className="text-(--text-muted)">
                in New Delhi, <br /> India
              </Typography>
            </div>
            <div className="flex flex-col justify-center gap-3 text-center">
              <NumberTicker
                value={5.67}
                decimalPlaces={2}
                className="text-4xl font-bold tracking-tighter whitespace-pre-wrap text-(--primary-green) dark:text-white"
              />
              <Typography as="p14" className="text-(--text-muted)">
                Years Industry <br /> Experience
              </Typography>
            </div>
            <div className="flex flex-col justify-center gap-3 text-center">
              <NumberTicker
                value={3500.00}
                decimalPlaces={2}
                className="text-4xl font-bold tracking-tighter whitespace-pre-wrap text-(--primary-green) dark:text-white"
              />
              <Typography as="p14" className="text-(--text-muted)">
                Campaigns <br /> Delivered
              </Typography>
            </div>
            <div className="flex flex-col justify-center gap-3 text-center">
              <Typography as="h3" className="text-(--primary-green)">
                1M+
              </Typography>
              <Typography as="p14" className="text-(--text-muted)">
                Creator Network <br /> Access
              </Typography>
            </div>
          </article>
        </Card>
      </Container>
    </section>
  );
};

export default AboutBannerSection;
