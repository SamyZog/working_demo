import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => (
  <div className={cn("text-2xl font-extrabold text-foreground", className)}>
    ZPIFS.
  </div>
);
