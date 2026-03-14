// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import Typography from "../typography";
import coma from "@/assets/our-brand-icon.svg";
import muteComa from "@/assets/our-brand-icon-mute.svg";

interface OurBrandsCardProps {
  active?: boolean;
  name: string;
  message: string;
  // image: string;
}

const OurBrandsCard = ({
  active = false,
  name,
  message,
  // image,
}: OurBrandsCardProps) => {
  return (
    <Card
      className={`
        rounded-xl p-0 gap-0 flex-row overflow-hidden transition-all sm:w-3/4
        ${
          active
            ? "border-(--primary-green)"
            : "border-(--primary-gray) sm:float-right"
        }
        border mb-4.5
      `}
    >
      <div
        className={`
          w-1.75
          ${active ? "bg-(--primary-green)" : "bg-(--primary-gray)"}
        `}
      />

      <div className="p-3.5 pr-5 flex-1 flex flex-col sm:flex-row sm:items-center gap-4 w-full">
        {/* <Avatar className="rounded-full size-22.5">
          <AvatarImage src={image} alt={name} />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar> */}

        <article className="flex-1">
          <div className="flex items-center gap-4 justify-between">
            <Typography as="p-b">{name}</Typography>
            <img
              src={active ? coma : muteComa}
              alt="Coma"
              className="w-[23.77px]"
            />
          </div>
          <Typography as="p14" className="text-(--text-muted)">
            {message}
          </Typography>
        </article>
      </div>
    </Card>
  );
};

export default OurBrandsCard;
