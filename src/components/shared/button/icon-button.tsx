import React from "react";
import { Button } from "@/components/ui/button";
import arrow from "@/assets/black-arrow.svg";
import arrowWhite from "@/assets/white-arrow.svg";
import clsx from "clsx";

type IconButtonVariant = "white" | "black";

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon?: string;
  variant?: IconButtonVariant;
}

const VARIANT_STYLES = {
  white: {
    button:
      "bg-white hover:bg-white text-black hover:border-black hover:shadow-[0_0_0_1px_rgba(0,0,0,0.6)]",
    iconWrap: "bg-black",
  },
  black: {
    button:
      "bg-black hover:bg-black text-white hover:border-white hover:shadow-[0_0_0_1px_rgba(255,255,255,0.8)]",
    iconWrap: "bg-white",
  },
};

const VARIANT_ICONS = {
  white: arrowWhite,
  black: arrow,
};

const IconButton: React.FC<IconButtonProps> = ({
  label,
  icon,
  variant = "white",
  className,
  type = "button",
  ...props
}) => {
  const styles = VARIANT_STYLES[variant];
  const iconSrc = icon || VARIANT_ICONS[variant];

  return (
    <Button
      type={type}
      className={clsx(
        "rounded-full text-base font-semibold pl-5 pr-1 h-11 flex items-center transition-colors cursor-pointer border",
        styles.button,
        className,
      )}
      {...props}
    >
      {label}

      <span
        className={clsx(
          "h-9.5 w-9.5 flex justify-center items-center rounded-full ml-1.75",
          styles.iconWrap,
        )}
      >
        <img src={iconSrc} alt={label} className="w-4 h-6.25 object-contain" />
      </span>
    </Button>
  );
};

export default IconButton;
