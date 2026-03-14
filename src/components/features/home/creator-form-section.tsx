import Typography from "@/components/shared/typography";
import Dote from "@/assets/black-dote-border.svg";
import Creator from "@/assets/creator-home-img.png";
import CreatorForm from "@/components/shared/forms/creator-form";

const CreatorFormSection = () => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center gap-16 xl:gap-19.5">
      <div className="lg:w-6/12">
        <Typography as="section-title" className="mb-3 pr-9">
          <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
          CONTACT US
        </Typography>
        <Typography as="h2" className="text-nowrap uppercase mb-5">
          Join Gaze Pro{" "}
          <span className="text-(--primary-green)">
            AS <br /> a Creator
          </span>
        </Typography>
        <figure className="w-full aspect-463/334">
          <img
            src={Creator}
            alt="Creator Image"
            className="w-full h-full object-cover"
          />
        </figure>
      </div>
      <div className="lg:w-7/12">
        <CreatorForm />
      </div>
    </div>
  );
};

export default CreatorFormSection;
