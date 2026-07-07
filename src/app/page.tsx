import { auth } from "@/lib/auth";
import { AppShell } from "@/components/app-shell";
import { Dashboard } from "@/components/dashboard";

export default async function HomePage() {
  const session = await auth();
  const email = session?.user?.email ?? "";
  const name = session?.user?.name ?? email.split("@")[0] ?? "Admin";

  return (
    <AppShell user={{ name, email }}>
      <Dashboard name={name} />
    </AppShell>
  );
}
