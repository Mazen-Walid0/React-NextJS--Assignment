import { AppShell } from "@/components/app-shell";
import { PopupCreatePage } from "@/components/popup-create/popup-create-page";

export default function CreatePopupPage() {
  return (
    <AppShell>
      <PopupCreatePage mode="create" />
    </AppShell>
  );
}
