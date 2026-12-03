import type { ComponentPropsWithoutRef } from "react";

type Props = ComponentPropsWithoutRef<"a"> & { variant?: "primary" | "secondary" };

export function ActionLink({ variant = "primary", className = "", ...props }: Props) {
  return <a className={`action ${variant} ${className}`} {...props} />;
}
