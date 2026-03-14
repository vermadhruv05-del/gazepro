import Container from "@/components/container";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CreatorFormSection from "./creator-form-section";
import BrandFormSection from "./brand-form-section";

const FormSection = () => {
  return (
    <section>
      <Container>
        <Tabs defaultValue="creator">
          <TabsList className="mx-auto mb-14">
            <TabsTrigger value="creator">As a Creator</TabsTrigger>
            <TabsTrigger value="brand">As a Brand</TabsTrigger>
          </TabsList>
          <TabsContent value="creator">
            <CreatorFormSection />
          </TabsContent>
          <TabsContent value="brand">
            <BrandFormSection />
          </TabsContent>
        </Tabs>
      </Container>
    </section>
  );
};

export default FormSection;
