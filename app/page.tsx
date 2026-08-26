import { AppShell } from "@/components/app-shell";
import { PopupListPage } from "@/components/popup-list/popup-list-page";

export default function Home() {
  return (
    <AppShell>
      <PopupListPage />
    </AppShell>
  );
}
