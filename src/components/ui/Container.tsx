import type { ElementType, ReactNode } from "react";

/** The single horizontal rhythm for the whole page. */
export function Container({
  as: Tag = "div",
  className = "",
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={`mx-auto w-full max-w-shell px-6 md:px-10 ${className}`}>
      {children}
    </Tag>
  );
}
