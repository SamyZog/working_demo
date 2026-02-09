import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const Section = ({ children, ...props }: ComponentProps<"section">) => {
  return (
    <section
      {...props}
      className={cn("w-full bg-background px-4 py-16", props.className)}
    >
      <div className="mx-auto w-full max-w-laptop">{children}</div>
    </section>
  );
};
