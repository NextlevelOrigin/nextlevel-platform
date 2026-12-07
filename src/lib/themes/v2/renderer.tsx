import * as React from "react";
import type { ContainerMode } from "./types";

export function SectionContainerV2({
  container,
  className = "",
  children,
}: {
  container: ContainerMode;
  className?: string;
  children: React.ReactNode;
}) {
  if (container === "full") {
    return <div className={`w-full ${className}`}>{children}</div>;
  }
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 ${className}`}>{children}</div>;
}
