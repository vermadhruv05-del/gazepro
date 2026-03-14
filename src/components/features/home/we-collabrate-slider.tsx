import { Card } from "@/components/ui/card";
import Img1 from "@/assets/we-collabrate-slider/Img1.svg";
import Img2 from "@/assets/we-collabrate-slider/Img2.svg";
import Img3 from "@/assets/we-collabrate-slider/Img3.svg";
import Img4 from "@/assets/we-collabrate-slider/Img4.svg";
import Img5 from "@/assets/we-collabrate-slider/Img5.svg";
import Img6 from "@/assets/we-collabrate-slider/Img6.svg";
import Img7 from "@/assets/we-collabrate-slider/Img7.svg";
import Img8 from "@/assets/we-collabrate-slider/Img8.svg";
import Img9 from "@/assets/we-collabrate-slider/Img9.svg";
import Img10 from "@/assets/we-collabrate-slider/Img10.svg";
import Img11 from "@/assets/we-collabrate-slider/Img11.svg";

const IMAGES = [
  Img1,
  Img2,
  Img3,
  Img4,
  Img5,
  Img6,
  Img7,
  Img8,
  Img9,
  Img10,
  Img11,
];

const WeCollabrateSlider = () => {
  return (
    <div className="overflow-hidden">
      <hr className="border-t border-(--primary-green) h-px mx-3.5" />
      <div className="pt-11 pb-12.5">
        <ul className="flex w-max gap-6 sm:gap-8 lg:gap-12.5 animate-collaborate-slider">
          {[...IMAGES, ...IMAGES, ...IMAGES].map((img, index) => (
            <Card
              key={index}
              className="rounded-2xl shadow-none border-none  w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-35 p-3 flex items-center justify-center shrink-0"
            >
              <img
                src={img}
                alt="We Collaborate"
                className="w-full h-auto object-contain"
              />
            </Card>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default WeCollabrateSlider;
