import { type ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-border bg-white p-6 md:p-8 ${
        hover ? "transition-all duration-300 hover:shadow-lg hover:border-accent/30 hover:-translate-y-1" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
