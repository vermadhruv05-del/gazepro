import Container from "../container";
import pach from "@/assets/side-pach.svg";
import Typography from "./typography";
import BannerButton from "./button/banner-button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { HERO_SLIDES } from "@/constants/hero-slider-data";
import TextAutoSlider from "./text-auto-slider";

const SliderHeroSection = () => {
  return (
    <section className="relative max-w-480 mx-auto overflow-hidden">
      <Swiper
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        spaceBetween={0}
        loop
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          el: ".hero-dots",
        }}
        className="w-full  overflow-hidden"
      >
        {HERO_SLIDES?.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-screen">
              <div
                className="hidden sm:block absolute inset-0 bg-cover bg-top bg-no-repeat"
                style={{ backgroundImage: `url(${slide.image})` }}
              />

              <div
                className="sm:hidden absolute inset-0 bg-cover bg-top bg-no-repeat"
                style={{ backgroundImage: `url(${slide.imageMd})` }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />

              <Container className="relative z-10 h-full flex items-center">
                <div className="text-white">
                  <Typography as="h1" className="uppercase mb-4 max-w-156">
                    {slide.title}
                  </Typography>

                  {/* <Typography as="h6-b" className="max-w-120.25">
                    {slide.description}
                  </Typography> */}

                  <div className="mb-11 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5.5">
                    {slide?.services?.map((service, i) => (
                      <div
                        key={i}
                        className="relative py-3 px-3 lg:px-6 bg-white/10 backdrop-blur-md border border-gray-300 rounded-xl text-center"
                      >
                        <img
                          src={pach}
                          alt="pach"
                          className="absolute left-0 top-1/2 -translate-y-1/2"
                        />
                        <Typography as="h6">{service}</Typography>
                      </div>
                    ))}
                  </div>

                  <BannerButton
                    label={slide?.button?.label}
                    href={slide?.button?.href}
                    variant="primary"
                    className="w-fit"
                  />

                  {/* <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-1.25 mt-9.5">
                    <BannerButton
                      label="Start a Campaign"
                      variant="outline"
                      className="w-fit"
                      href="https://forms.gle/2EA56ECfKRs8Ynko9"
                      target="_blank"
                    />
                    <BannerButton
                      label="Gaze Pro Talents"
                      variant="primary"
                      className="w-fit"
                      href="https://docs.google.com/forms/d/e/1FAIpQLSfeLLEO3p1xlxrTRpdel2d-0zeB4UoNg6UotI4a0rw3Fmx_Aw/viewform?usp=publish-editor"
                      target="_blank"
                    />
                  </div> */}
                </div>
              </Container>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="hero-dots" ></div>
      <div className="absolute bottom-20  bg-amber-300 left-0 z-100 transform -rotate-1">
        <TextAutoSlider/>
      </div>
      <div className="absolute bottom-0  bg-amber-50 left-0 z-100 transform rotate-2">
        <TextAutoSlider/>
      </div>
      
    </section>
  );
};

export default SliderHeroSection;
