import Typography from "../typography";
import WhatWeDoIcon from "@/assets/waht-we-do-card-icon.svg";

interface WhatWeDoCardProps {
  title: string;
  description: string;
  borderColor: string;
  iconBgColor: string;
}

const WhatWeDoCard = ({
  title,
  description,
  borderColor,
  iconBgColor,
}: WhatWeDoCardProps) => {
  return (
    <div
      className="pt-15 px-3.5 pb-7 w-full bg-white rounded-[14px] border relative"
      style={{ borderColor }}
    >
      <figure
        className="p-3.25 rounded-full w-fit absolute -top-9"
        style={{ backgroundColor: iconBgColor }}
      >
        <img src={WhatWeDoIcon} alt="What We Do Icon" />
      </figure>
      <article className="space-y-3">
        <Typography as="h6" className="text-(--primary-black)">
          {title}
        </Typography>
        <Typography className="text-(--text-muted)">{description}</Typography>
      </article>
    </div>
  );
};

export default WhatWeDoCard;
