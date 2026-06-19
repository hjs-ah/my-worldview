import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { CheckSquare } from "lucide-react";

export default function TasksPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader title="Tasks" meta="0 open" />
      <EmptyState
        icon={CheckSquare}
        title="No tasks yet"
        description="Priority levels, checkboxes, and Haiku-powered organizing arrive in a later phase."
      />
    </div>
  );
}
