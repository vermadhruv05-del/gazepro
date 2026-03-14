import React from "react";
import { cn } from "@/lib/utils";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

const Container = ({ children, className }: ContainerProps) => {
  return (
    <div
      className={cn(
        "max-w-480 mx-auto px-4 md:px-16 lg:px-24 xl:px-40",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Container;
