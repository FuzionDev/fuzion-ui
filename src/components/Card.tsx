import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  title?: ReactNode;
  description?: ReactNode;
  /** Buttons or links shown at the bottom right. */
  footer?: ReactNode;
};

export function Card({ title, description, footer, className, children, ...props }: CardProps) {
  return (
    <div className={cn("rounded-fui border border-fui-border p-5", className)} {...props}>
      {(title || description) && (
        <div className="mb-4">
          {title && <h3 className="m-0 text-base font-semibold">{title}</h3>}
          {description && <p className="m-0 mt-1 text-sm text-fui-muted-foreground">{description}</p>}
        </div>
      )}
      {children}
      {footer && <div className="mt-5 flex justify-end gap-2">{footer}</div>}
    </div>
  );
}
