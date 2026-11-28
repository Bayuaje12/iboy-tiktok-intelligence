import { Sidebar } from "./sidebar";
import { AppFooter } from "./app-footer";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen md:pl-64">
      <Sidebar />
      <div className="flex min-h-screen flex-col">
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
        <AppFooter />
      </div>
    </div>
  );
}
