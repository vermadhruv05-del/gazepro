import { Card } from "@/components/ui/card";
import Typography from "../typography";

interface OurVisionMissionCardProps {
  image: string;
  title: string;
  descriptions: string[];
  bgColor: string;
}

const OurVisionMissionCard = ({
  image,
  title,
  descriptions,
  bgColor,
}: OurVisionMissionCardProps) => {
  return (
    <Card
      className={`rounded-[40px] rounded-tl-[118px] border-none p-8.5 ${bgColor}`}
    >
      <div>
        <img
          src={image}
          alt={title}
          className="max-w-30 sm:max-w-36.25 mb-8 sm:mb-11"
        />
        <Typography as="h4" className="text-white mb-3.5">
          {title}
        </Typography>
        <div className="space-y-3.5">
          {descriptions.map((text, index) => (
            <Typography key={index} className="text-(--primary-gray)">
              {text}
            </Typography>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default OurVisionMissionCard;
