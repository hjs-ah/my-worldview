import type { LucideIcon } from "lucide-react";

export function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-24 gap-3">
      <Icon size={22} strokeWidth={1.5} className="text-foreground-faint" />
      <p className="text-[13px] text-foreground-muted max-w-[320px] leading-relaxed">
        <span className="block text-foreground font-medium mb-1">{title}</span>
        {description}
      </p>
    </div>
  );
}
