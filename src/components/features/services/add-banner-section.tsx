import Container from "@/components/container";
import Typography from "@/components/shared/typography";
import leftComa from "@/assets/carbon_quotes.svg";
import rightComa from "@/assets/ph_quotes-fill.svg";

const AddBannerSection = ({ add }: any) => {
  return (
    <Container className="space-y-7 md:space-y-14 sm:mx-3.75 flex justify-between">
      <img src={leftComa} alt="Coma" className="size-6 sm:size-8" />
      <Typography as="h3" className="text-center sm:w-10/12">
        {add}
      </Typography>
      <img src={rightComa} alt="Coma" className="size-6 sm:size-8" />
    </Container>
  );
};

export default AddBannerSection;
