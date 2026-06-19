import type { LucideIcon } from "lucide-react";
import { EmptyNotebookIllustration } from "@/components/illustrations/empty-notebook";

export function EmptyState({
  icon: Icon,
  title,
  description,
  illustration = false,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Use the hand-drawn notebook illustration instead of the plain icon —
   * reserved for the highest-traffic empty states (Notes, Home) so it
   * doesn't get diluted by repetition across every minor empty list. */
  illustration?: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-20 gap-4">
      {illustration ? (
        <EmptyNotebookIllustration className="w-32 h-auto text-foreground-faint" />
      ) : (
        <Icon size={22} strokeWidth={1.5} className="text-foreground-faint" />
      )}
      <p className="text-[13px] text-foreground-muted max-w-[320px] leading-relaxed">
        <span className="block text-foreground font-semibold mb-1">{title}</span>
        {description}
      </p>
    </div>
  );
}
