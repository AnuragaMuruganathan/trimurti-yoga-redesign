import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
};

export default function Reveal({ children, className = "" }: RevealProps) {
  return <div className={`reveal ${className}`.trim()}>{children}</div>;
}
