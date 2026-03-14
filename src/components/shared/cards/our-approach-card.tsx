import Typography from "../typography";

interface OurApproachCardProps {
  title: string;
  des: string;
  image: string;
  className?: string;
}

const OurApproachCard = ({
  title,
  des,
  image,
  className = "",
}: OurApproachCardProps) => {
  return (
    <div className={`${className}`}>
      <div className="lg:max-w-44 xl:max-w-52 2xl:max-w-56.5 text-center relative pt-3.5 mt-10">
        <img src={image} alt="One Image" className="absolute top-0 right-4" />
        <Typography as="h6-b" className="text-(--primary-black)">
          {title}
        </Typography>
        <Typography className="text-(--text-muted) mt-3">{des}</Typography>
      </div>
    </div>
  );
};

export default OurApproachCard;
