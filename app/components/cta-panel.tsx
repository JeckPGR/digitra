import type { ReactNode } from "react";

type CtaPanelProps = {
  action: ReactNode;
  secondaryAction?: ReactNode;
  className?: string;
  description: ReactNode;
  eyebrow?: ReactNode;
  title: ReactNode;
};

export function CtaPanel({
  action,
  secondaryAction,
  className = "",
  description,
  eyebrow,
  title,
}: CtaPanelProps) {
  return (
    <div
      className={`mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-surface-subtle p-7 sm:p-10 md:flex md:items-center md:justify-between md:gap-10 ${className}`}
    >
      <div className="mb-6 max-w-xl md:mb-0">
        {eyebrow ? (
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-2xl font-semibold leading-tight text-slate-950 sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      </div>

      <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:items-center">
        {action}
        {secondaryAction}
      </div>
    </div>
  );
}
