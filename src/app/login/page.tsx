"use client";

import { useActionState } from "react";
import { AtSignIcon, LockIcon } from "lucide-react";
import { login, type LoginState } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

export default function LoginPage() {
  const [state, action, pending] = useActionState<LoginState, FormData>(
    login,
    undefined,
  );

  return (
    <main className="relative flex min-h-svh w-full items-center justify-center overflow-hidden p-6">
      <div className="fade-in slide-in-from-bottom-4 w-full max-w-sm animate-in space-y-6 duration-600">
        <div className="flex justify-center">
          <Logo className="h-5" />
        </div>

        <div className="flex flex-col space-y-1 text-center">
          <h1 className="font-bold text-2xl tracking-wide">Accedi</h1>
          <p className="text-muted-foreground text-sm">
            Inserisci le tue credenziali per continuare.
          </p>
        </div>

        <form action={action} className="space-y-2">
          <InputGroup>
            <InputGroupInput
              name="email"
              type="email"
              placeholder="tuo@esempio.com"
              autoComplete="email"
              required
            />
            <InputGroupAddon align="inline-start">
              <AtSignIcon />
            </InputGroupAddon>
          </InputGroup>

          <InputGroup>
            <InputGroupInput
              name="password"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              required
            />
            <InputGroupAddon align="inline-start">
              <LockIcon />
            </InputGroupAddon>
          </InputGroup>

          {state?.error && (
            <p className="text-destructive text-sm">{state.error}</p>
          )}

          <Button className="w-full" disabled={pending} type="submit">
            {pending ? "Accesso…" : "Accedi"}
          </Button>
        </form>
      </div>
    </main>
  );
}
