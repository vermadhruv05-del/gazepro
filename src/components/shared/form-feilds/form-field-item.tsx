import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import clsx from "clsx";
import type { Control, FieldValues, Path } from "react-hook-form";

interface FormFieldItemProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  placeholder?: string;
  type?: "text" | "email" | "tel";
  textarea?: boolean;
  variant?: "default" | "service";
}

const VARIANT_STYLES = {
  default: {
    label: "text-(--text-muted) text-[16px] md:text-[18px] lg:text-[20px] ",
    input:
      "border-[#DDDDDD] bg-[#fafafa] text-[#666666] placeholder:text-[#999999] rounded-2xl h-13.5",
  },
  service: {
    label: "text-white text-[16px]",
    input:
      "border-[#A3A3A3] bg-transparent text-white placeholder:text-[#A3A3A3] rounded-[12px] h-12",
  },
};

function FormFieldItem<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  type = "text",
  textarea = false,
  variant = "default",
}: FormFieldItemProps<T>) {
  const styles = VARIANT_STYLES[variant];
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className={clsx(" font-normal", styles.label)}>
            {label}
          </FormLabel>
          <FormControl>
            {textarea ? (
              <Textarea
                placeholder={placeholder}
                {...field}
                className={clsx("resize-none", styles.input)}
              />
            ) : (
              <Input
                type={type}
                placeholder={placeholder}
                {...field}
                className={clsx(styles.input)}
              />
            )}
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export default FormFieldItem;
