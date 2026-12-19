import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-xl border border-[#DDD7CC] bg-[#FAF8F5] px-4 py-2 text-sm text-[#141413] placeholder:text-[#8E8982] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C7E]/30 focus-visible:border-[#2B4C7E] disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
