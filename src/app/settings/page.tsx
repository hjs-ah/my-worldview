import { PageHeader } from "@/components/page-header";
import { SettingsForm } from "@/app/settings/settings-form";

export default function SettingsPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader title="Settings" />
      <div className="px-6 py-5 max-w-[480px]">
        <SettingsForm />
      </div>
    </div>
  );
}
