import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  meta,
  action,
  className,
}: {
  title: string;
  meta?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-baseline justify-between border-b border-divider px-4 sm:px-6 py-3.5 sm:py-4",
        className
      )}
    >
      <div className="flex items-baseline gap-3">
        <h1 className="text-[15px] font-semibold tracking-tight">{title}</h1>
        {meta && (
          <span className="font-mono text-[11px] text-foreground-faint tabular-nums">
            {meta}
          </span>
        )}
      </div>
      {action}
    </div>
  );
}
