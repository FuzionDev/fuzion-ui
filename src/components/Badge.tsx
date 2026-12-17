import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";

const tones = {
  neutral: "bg-fui-muted text-fui-muted-foreground",
  primary: "bg-fui-primary/10 text-fui-primary",
  success: "bg-green-100 text-green-800",
  warning: "bg-amber-100 text-amber-800",
  danger: "bg-fui-danger/10 text-fui-danger",
} as const;

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & { tone?: keyof typeof tones };

export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", tones[tone], className)}
      {...props}
    />
  );
}
