import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-tight transition-colors",
  {
    variants: {
      variant: {
        default: "border-[#D8D2C7] bg-[#F3EFE8] text-[#141413]",
        accent: "border-[#2B4C7E]/25 bg-[#2B4C7E]/10 text-[#2B4C7E]",
        terracotta: "border-[#C2593F]/25 bg-[#C2593F]/10 text-[#C2593F]",
        outline: "border-[#D8D2C7] bg-transparent text-[#57544F]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
