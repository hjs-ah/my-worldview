import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { BookOpen } from "lucide-react";

export default function TheologyPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader title="Theology" meta="0 updates" />
      <EmptyState
        icon={BookOpen}
        title="No updates yet"
        description="A feed of peer-reviewed theology resources will populate here in a later phase."
      />
    </div>
  );
}
