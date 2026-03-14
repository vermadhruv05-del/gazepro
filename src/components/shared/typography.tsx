import React, { type JSX, type ReactNode } from "react";
import clsx from "clsx";

type TypographyVariant =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "h6-b"
  | "section-title"
  | "p-b"
  | "p"
  | "p14"
  | "p14-b"
  | "label"
  | "span"
  | "caption";

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  as?: TypographyVariant;
  children: ReactNode;
  className?: string;
}

const styleMap: Record<TypographyVariant, string> = {
  h1: "text-[24px] md:text-[44px] lg:text-[50px] xl:text-[57px] font-bold leading-[30px] md:leading-[40px] lg:leading-[64px]",
  h2: "text-[30px] md:text-[36px] lg:text-[48px] font-bold lg:leading-[54px]",
  h3: "text-[28px] md:text-[30px] lg:text-[32px] font-bold leading-[40px]",
  h4: "text-[24px] md:text-[26px] lg:text-[28px] font-bold",
  h5: "text-[20px] md:text-[22px] lg:text-[24px] font-bold",
  h6: "text-[18px] md:text-[20px] font-semibold leading-[28px]",
  "h6-b": "text-[18px] md:text-[20px] font-bold",
  "p-b": "font-semibold text-base",
  p: "font-normal text-base",
  p14: "text-[14px] font-normal",
  "p14-b": "text-[14px] font-semibold",
  label: "",
  span: "",
  "section-title":
    "text-sm text-[var(--primary-dark-gray)] font-normal flex items-center gap-2 border border-[#449968] rounded-full py-2 pl-3 w-fit",
  caption: "",
};

const getValidTag = (tag: TypographyVariant): keyof JSX.IntrinsicElements => {
  if (tag === "caption") return "span";
  return tag as keyof JSX.IntrinsicElements;
};

const Typography = ({
  as = "p",
  children,
  className,
  ...rest
}: TypographyProps) => {
  const Component = getValidTag(as);
  const style = styleMap[as] || "";

  return React.createElement(
    Component,
    { className: clsx(style, className), ...rest },
    children,
  );
};

export default Typography;
