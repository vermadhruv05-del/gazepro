import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import IconButton from "../button/icon-button";
import FormFieldItem from "../form-feilds/form-field-item";
import { useState } from "react";
import { toast } from "sonner";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Enter valid phone number"),
  email: z.string().email("Enter valid email"),
  comment: z.string().optional(),
});

type BrandFormValues = z.infer<typeof formSchema>;

type CreatorFormProps = {
  type?: "creator" | "service";
};

const BrandForm = ({ type = "creator" }: CreatorFormProps) => {
  const [loading, setLoading] = useState(false);

  const form = useForm<BrandFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      comment: "",
    },
  });

  const isService = type === "service";
  const fieldVariant = isService ? "service" : "default";

  async function onSubmit(values: BrandFormValues) {
    try {
      setLoading(true);

      const payload = {
        name: values.name,
        phone: values.phone,
        email: values.email,
        comment: values.comment || "",
      };

      const response = await fetch("https://gazepro.in/brand-form.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      await response.text();

      if (!response.ok) {
        toast.error("Something went wrong");
      }

      toast.success("Brand request submitted successfully.");
      form.reset();
    } catch (error) {
      toast.error("Failed to submit brand request.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4.5">
        <FormFieldItem
          control={form.control}
          name="name"
          label="Your Brand Name*"
          placeholder="Enter your brand name"
          variant={fieldVariant}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5 sm:gap-10.5">
          <FormFieldItem
            control={form.control}
            name="phone"
            label="Phone Number*"
            placeholder="Enter mobile no"
            type="tel"
            variant={fieldVariant}
          />

          <FormFieldItem
            control={form.control}
            name="email"
            label="Email*"
            placeholder="Enter your email"
            type="email"
            variant={fieldVariant}
          />
        </div>

        <FormFieldItem
          control={form.control}
          name="comment"
          label="Any Brief/Comments"
          placeholder="Enter Brief/Comments"
          textarea
          variant={fieldVariant}
        />
        <div className="mt-9">
          <IconButton
            type="submit"
            label={loading ? "Submitting..." : "Submit"}
            variant={isService ? "white" : "black"}
            disabled={loading}
          />
        </div>
      </form>
    </Form>
  );
};

export default BrandForm;
