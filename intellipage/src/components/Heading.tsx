import { clsx } from "clsx";
import React from "react";

export const TopHeading = ({ children }: { children: React.ReactNode }) => {
  return <span className="text-white/90">{children}</span>;
};
export const SubHeading = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <span
      className={clsx(
        `bg-linear-to-br font-serif from-blue-200 via-blue-400 to-blue-600 bg-clip-text`,
        className,
      )}
    >
      {children}
    </span>
  );
};
export const SectionLabel = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={clsx(
        ` inline-flex items-center gap-2 mb-4 text-sm font-semibold bg-linear-to-br text-transparent font-serif tracking-[0.14rem] uppercase from-blue-200 via-blue-400 to-blue-600 bg-clip-text`,
        className,
      )}
    >
      <span className=" w-4 bg-blue-600 h-px" />
      {children}
      <span className=" w-4 bg-blue-600 h-px" />
    </p>
  );
};

export const SectionHeading = ({ gray, blue }: { gray: string; blue: string }) => {
  return (
    <p className="font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-tight">
      <TopHeading>{gray}</TopHeading>
      <br />
      <SubHeading>{blue}</SubHeading>
    </p>
  );
};



