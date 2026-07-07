import Link from "next/link";
import { HomeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { FullWidthDivider } from "@/components/full-width-divider";

export default function NotFound() {
  return (
    <main className="flex min-h-svh w-full items-center justify-center overflow-hidden">
      <div>
        <FullWidthDivider />
        <Empty>
          <EmptyHeader>
            <EmptyTitle className="font-black font-mono text-8xl">
              404
            </EmptyTitle>
            <EmptyDescription>
              La pagina che cerchi è stata spostata o non esiste.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button render={<Link href="/" />} nativeButton={false}>
              <HomeIcon data-icon="inline-start" />
              Torna alla dashboard
            </Button>
          </EmptyContent>
        </Empty>
        <FullWidthDivider />
      </div>
    </main>
  );
}
