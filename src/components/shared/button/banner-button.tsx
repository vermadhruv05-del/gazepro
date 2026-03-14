import clsx from "clsx";
import { Button } from "@/components/ui/button";
import BlackArrow from "@/assets/black-arrow.svg";
import WhiteArrow from "@/assets/white-arrow.svg";
import { Link } from "react-router-dom";

interface BannerButtonProps {
  label: string;
  variant?: "primary" | "outline";
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  href?: string;
  target?: "_self" | "_blank";
}

const VARIANT_STYLES = {
  primary:
    "bg-white text-black hover:bg-white hover:border-black hover:shadow-[0_0_0_1px_rgba(0,0,0,0.6)]",
  outline:
    "bg-transparent border border-white text-white hover:bg-transparent  hover:border-white hover:shadow-[0_0_0_1px_rgba(255,255,255,0.8)]",
};

const BannerButton: React.FC<BannerButtonProps> = ({
  label,
  variant = "primary",
  className,
  onClick,
  disabled = false,
  type = "button",
  href,
  target = "_self",
}) => {
  const icon = variant === "primary" ? WhiteArrow : BlackArrow;

  const baseClasses = clsx(
    "cursor-pointer rounded-full text-[11.46px] font-semibold pl-3.75 pr-0.75 h-8.5 flex items-center border",
    "transition disabled:opacity-50 disabled:cursor-not-allowed",
    VARIANT_STYLES[variant],
    className,
  );

  const content = (
    <>
      {label}
      <span
        className={clsx(
          "h-7.5 w-7.5 flex justify-center items-center rounded-full ml-4",
          variant === "primary" ? "bg-black" : "bg-white",
        )}
      >
        <img src={icon} alt={label} className="w-2.25 h-2.25 object-contain" />
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        to={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={baseClasses}
      >
        {content}
      </Link>
    );
  }

  return (
    <Button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={baseClasses}
    >
      {content}
    </Button>
  );
};

export default BannerButton;
