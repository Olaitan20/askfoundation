import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type Variant = "donate" | "primary" | "secondary" | "green";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap " +
  "transition-[transform,background-color,box-shadow,color,opacity] duration-300 ease-apple " +
  "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] select-none";

const variants: Record<Variant, string> = {
  // The one warm, confident CTA. Deep coral keeps white text readable.
  donate: "bg-coral-solid text-white shadow-coral hover:bg-[#B44B33]",
  primary: "bg-btn text-btn-ink hover:opacity-90",
  secondary: "bg-surface text-ink border border-line hover:border-faint",
  green: "bg-green-solid text-white hover:bg-[#336D45]",
};

const sizes: Record<Size, string> = {
  sm: "text-sm px-5 h-11",
  md: "text-[15px] px-6 h-12",
  lg: "text-[17px] px-8 h-14",
};

type ButtonProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: Variant;
  size?: Size;
  /** Stretch to full width below the `sm` breakpoint. */
  fullOnMobile?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  fullOnMobile = false,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <Link
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullOnMobile ? "w-full sm:w-auto" : ""} ${className}`}
      {...props}
    />
  );
}
