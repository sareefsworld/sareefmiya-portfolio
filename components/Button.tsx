import type { ButtonHTMLAttributes } from "react";

export default function Button({
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      data-cursor-hover
      className={`inline-flex items-center justify-center rounded-full bg-panel px-8 py-4 text-body-16 font-medium text-white transition hover:-translate-y-0.5 hover:bg-accent hover:shadow-lg active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
