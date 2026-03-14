import { Card } from "@/components/ui/card";
import Typography from "@/components/shared/typography";
import clsx from "clsx";
import ActiveImg from "@/assets/WE-COLLABRATE-WITH-active.svg";
import NormalImg from "@/assets/WE-COLLABRATE-WITH.svg";

const CollaborateCard = ({ title }: any) => {
  return (
    <Card
      className={clsx(
        "group rounded-[18px] p-4 md:p-6 flex-row items-center gap-5",
        "border border-(--primary-green) bg-transparent shadow-none",
        "transition-all duration-500 ease-out",
        "hover:bg-(--primary-green) hover:shadow-2xl hover:-translate-y-1",
      )}
    >
      <img
        src={NormalImg}
        alt={title}
        className="w-14 h-14 block group-hover:hidden"
      />
      <img
        src={ActiveImg}
        alt={title}
        className="w-14 h-14 hidden group-hover:block"
      />

      <Typography
        as="h6"
        className="text-(--primary-black) transition-colors group-hover:text-white"
      >
        {title}
      </Typography>
    </Card>
  );
};

export default CollaborateCard;
