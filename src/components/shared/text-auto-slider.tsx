import Typography from "./typography";
import Dote from "@/assets/black-dote-border.svg";
import Dote2 from "@/assets/black-dote-border2.svg";

const SLIDER_TEXT = [
  {
    label: "Influencer Marketing",
    icon: Dote,
    color: "text-(--primary-dark-gray)",
  },
  {
    label: "Talent Management",
    icon: Dote2,
    color: "text-(--primary-green)",
  },
  {
    label: "BRAND CONTENT & IP PRODUCTION",
    icon: Dote,
    color: "text-(--primary-dark-gray)",
  },
];

const TextAutoSlider = () => {
  return (
    <div className="overflow-hidden">
      <section className="flex w-max items-center gap-4 sm:gap-7.5 animate-collaborate-slider">
        {[...SLIDER_TEXT, ...SLIDER_TEXT, ...SLIDER_TEXT, ...SLIDER_TEXT].map(
          (item, index) => (
            <div key={index} className="flex items-center gap-4 shrink-0">
              <img src={item?.icon} alt="Dot" className="w-3.75 h-3.75" />
              <Typography
                as="h5"
                className={`uppercase whitespace-nowrap ${item?.color}`}
              >
                {item?.label}
              </Typography>
            </div>
          )
        )}
      </section>
    </div>
  );
};

export default TextAutoSlider;
