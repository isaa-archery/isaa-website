import Link from "next/link";
import { ExternalIcon } from "@/components/Icons";

// Pill buttons in the display face. Primary = orange with ink text and a hard ink
// edge that presses down on hover and all the way when pressed; secondary = 2px ink outline that fills on hover.
// On dark panels the outline turns white. 48px minimum height; focus is the global
// orange ring.

type ButtonProps = {
  href: string;
  variant?: "primary" | "secondary";
  onDark?: boolean;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
};

const styles = {
  light: {
    primary: "bg-orange text-ink shadow-press hover:translate-y-[2px] hover:shadow-press-sm active:translate-y-[4px] active:shadow-none",
    secondary: "border-2 border-ink text-ink hover:bg-ink hover:text-white active:border-green-dark active:bg-green-dark active:text-white",
  },
  dark: {
    primary: "bg-orange text-ink hover:bg-lime",
    secondary: "border-2 border-white text-white hover:bg-white hover:text-ink",
  },
};

export function Button({ href, variant = "primary", onDark = false, external = false, className = "", children }: ButtonProps) {
  const cls = `inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 font-display text-[17px] font-bold leading-none transition-[transform,box-shadow,background-color,color] duration-[120ms] ${
    styles[onDark ? "dark" : "light"][variant]
  } ${className}`;

  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        <ExternalIcon />
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
