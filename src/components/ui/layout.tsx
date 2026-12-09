import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
};

export default function Layout({ children, className = "" }: SectionProps) {
  return (
    <div
      className={`flex flex-col items-center p-2.5 rounded-[12px] border border-white/[0.08] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.3)] ${className}`}
    >
      {children}
    </div>
  );
}
