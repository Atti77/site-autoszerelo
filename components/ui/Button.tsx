import type { ReactNode } from "react";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-semibold whitespace-nowrap transition";

const variants = {
  primary: "bg-accent-strong text-surface shadow-sm hover:brightness-110",
  outline: "border border-line-strong bg-surface text-primary hover:border-primary",
};

type ButtonStyle = { variant?: keyof typeof variants; fullWidth?: boolean };

const buttonClass = ({ variant = "primary", fullWidth = false }: ButtonStyle) =>
  `${base} ${variants[variant]} ${fullWidth ? "w-full" : ""}`;

export function ButtonLink({
  href,
  external = false,
  children,
  ...style
}: ButtonStyle & { href: string; external?: boolean; children: ReactNode }) {
  return (
    <a
      href={href}
      className={buttonClass(style)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function Button({
  onClick,
  opensDialog = false,
  children,
  ...style
}: ButtonStyle & { onClick: () => void; opensDialog?: boolean; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup={opensDialog ? "dialog" : undefined}
      className={buttonClass(style)}
    >
      {children}
    </button>
  );
}
