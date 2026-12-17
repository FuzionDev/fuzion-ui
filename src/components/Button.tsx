import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../lib/cn";

const variants = {
  primary: "border-transparent bg-fui-primary text-fui-primary-foreground hover:opacity-90",
  secondary: "border-transparent bg-fui-muted text-current hover:bg-fui-border",
  outline: "border-fui-border bg-transparent hover:bg-fui-muted",
  danger: "border-transparent bg-fui-danger text-white hover:opacity-90",
  ghost: "border-transparent bg-transparent hover:bg-fui-muted",
} as const;

const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
} as const;

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** Shows a spinner and disables the button. */
  loading?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", loading = false, disabled, className, children, type = "button", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        // Explicit border/font reset: the stylesheet ships without preflight.
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-fui border border-solid font-medium font-[inherit] transition",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fui-primary",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
});
