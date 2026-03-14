import Typography from "@/components/shared/typography";
import Dote from "@/assets/black-dote-border.svg";
import Creator from "@/assets/brand-home-img.png";
import BrandForm from "@/components/shared/forms/brand-form";

const BrandFormSection = () => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center gap-16 xl:gap-19.5">
      <div className="lg:w-6/12">
        <Typography as="section-title" className="mb-3 pr-9">
          <img src={Dote} alt="Dote" className="w-3.75 h-3.75" />
          CONTACT US
        </Typography>
        <Typography as="h2" className="text-nowrap uppercase mb-5">
          CONTACT{" "}
          <span className="text-(--primary-green)">
            AS <br /> BRAND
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
        <BrandForm />
      </div>
    </div>
  );
};

export default BrandFormSection;
