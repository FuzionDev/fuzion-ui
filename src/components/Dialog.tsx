import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "../lib/cn";

export type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
};

/**
 * Modal dialog built on the native <dialog> element, so focus trapping, Escape to
 * close and the backdrop come from the browser.
 */
export function Dialog({ open, onClose, title, description, children, footer, className }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal?.();
    if (!open && dialog.open) dialog.close?.();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop lands on the <dialog> element itself.
        if (event.target === ref.current) onClose();
      }}
      className={cn(
        "m-auto w-full max-w-md rounded-fui border border-fui-border p-0 backdrop:bg-black/40",
        className,
      )}
    >
      <div className="p-6">
        <h2 id={titleId} className="m-0 text-lg font-semibold">
          {title}
        </h2>
        {description && (
          <p id={descriptionId} className="m-0 mt-1 text-sm text-fui-muted-foreground">
            {description}
          </p>
        )}
        {children && <div className="mt-4">{children}</div>}
        {footer && <div className="mt-6 flex justify-end gap-2">{footer}</div>}
      </div>
    </dialog>
  );
}
