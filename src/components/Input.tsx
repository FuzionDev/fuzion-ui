import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cn } from "../lib/cn";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  /** Help text shown under the field. */
  hint?: string;
  /** Error message. Marks the field invalid and is announced to screen readers. */
  error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, id, className, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-medium">
        {label}
      </label>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
        className={cn(
          "h-10 rounded-fui border bg-transparent px-3 text-sm",
          "focus:outline-2 focus:outline-offset-1 focus:outline-fui-primary",
          error ? "border-fui-danger" : "border-fui-border",
          className,
        )}
        {...props}
      />
      {hint && (
        <p id={hintId} className="m-0 text-xs text-fui-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="m-0 text-xs text-fui-danger">
          {error}
        </p>
      )}
    </div>
  );
});
