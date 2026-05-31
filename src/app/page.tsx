import { auth } from "@/lib/auth";
import { logout } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ExampleChart } from "@/components/charts/example-chart";

export default async function HomePage() {
  const session = await auth();

  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col gap-6 p-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">{session?.user?.email}</p>
        </div>
        <form action={logout}>
          <Button type="submit" variant="outline">
            Esci
          </Button>
        </form>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Esempio grafico</CardTitle>
          <CardDescription>
            Wrapper Recharts in src/components/charts/.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ExampleChart />
        </CardContent>
      </Card>
    </main>
  );
}
