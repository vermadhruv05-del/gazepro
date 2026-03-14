import { Link } from "react-router-dom";
import Typography from "../typography";
import Arrow from "@/assets/bg-arrow-icon.svg";

interface ServiceCardProps {
  title: string;
  description: string[];
  image: string;
  bgColor?: string;
  slug?: string;
}

const ServiceCard = ({
  title,
  description,
  image,
  slug = "#",
  bgColor = "bg-(--bg-pink-soft)",
}: ServiceCardProps) => {
  return (
    <Link
      className={`rounded-3xl ${bgColor} flex flex-col justify-between`}
      to={slug}
    >
      <div className="mx-4.5 mt-4.5 flex flex-col justify-between gap-1 h-full">
        <div className="space-y-3">
          <Typography as="h5">{title}</Typography>
          <div className="min-h-48">
            {description.map((text, index) => (
              <Typography key={index} className="text-(--text-muted) mb-1.5">
                {text}
              </Typography>
            ))}
          </div>
        </div>
        <img src={Arrow} alt="Arrow" className="w-9.5 h-9.5" />
      </div>
      <img src={image} alt="Service Image" className="p-2.5" />
    </Link>
  );
};

export default ServiceCard;
