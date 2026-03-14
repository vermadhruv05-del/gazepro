import Container from "@/components/container";
import Typography from "@/components/shared/typography";
import Dote from "@/assets/black-dote-border.svg";
import vectorImg from "@/assets/Vector 386.svg";
import { WE_WORK_STEPS } from "@/constants/constant-data";

const WeWorkSection = () => {
  return (
    <section>
      <Container className="space-y-7 md:space-y-14">
        <div className="flex flex-col items-center gap-3 w-full">
          <Typography as="section-title" className="pr-5 uppercase">
            <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
            How we Work
          </Typography>
          <Typography as="h2" className="uppercase text-center">
            The Gaze Pro <span className="text-(--primary-green)">Method</span>
          </Typography>
        </div>
        <div className="flex flex-wrap justify-center gap-9">
          {WE_WORK_STEPS?.map(({ id, image, title, direction, offset }) => {
            const isUp = direction === "up";

            return (
              <div
                key={id}
                className={`flex flex-col items-center ${offset ?? ""}`}
              >
                {!isUp && (
                  <figure className="max-w-33 aspect-square rounded-full shadow-2xl -mb-3">
                    <img
                      src={image}
                      alt="We Work"
                      className="w-full h-full object-contain"
                    />
                  </figure>
                )}

                <div className="relative w-fit">
                  {isUp && (
                    <div className="absolute top-5 left-3 right-3">
                      <Typography
                        as="section-title"
                        className="pr-5 flex items-center gap-2 mx-auto"
                      >
                        <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
                        STEP - {id}
                      </Typography>

                      <Typography
                        as="h6"
                        className="text-(--primary-black) text-center mt-5"
                      >
                        {title}
                      </Typography>
                    </div>
                  )}

                  <img
                    src={vectorImg}
                    alt="Vector Img"
                    className={`relative ${isUp ? "rotate-180" : ""}`}
                  />

                  {!isUp && (
                    <div className="absolute bottom-5 left-4 right-4">
                      <Typography
                        as="section-title"
                        className="pr-5 flex items-center gap-2 mx-auto"
                      >
                        <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
                        STEP - {id}
                      </Typography>

                      <Typography
                        as="h6"
                        className="text-(--primary-black) text-center mt-5"
                      >
                        {title}
                      </Typography>
                    </div>
                  )}
                </div>

                {isUp && (
                  <figure className="max-w-33 aspect-square rounded-full shadow-2xl -mt-3">
                    <img
                      src={image}
                      alt="We Work"
                      className="w-full h-full object-contain"
                    />
                  </figure>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default WeWorkSection;
