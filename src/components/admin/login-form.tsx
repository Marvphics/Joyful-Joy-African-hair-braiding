"use client";

import { useActionState } from "react";
import { ArrowRight, Loader2, LockKeyhole } from "lucide-react";
import { loginAction, type ActionState } from "@/app/admin/actions";
import { fieldClass, labelClass } from "@/components/admin/admin-ui";

const initial: ActionState = { ok: false };

export function LoginForm({ hint }: { hint?: string }) {
  const [state, formAction, pending] = useActionState(loginAction, initial);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          className={fieldClass}
          placeholder="you@salon.com"
        />
      </div>
      <div>
        <label htmlFor="password" className={labelClass}>
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={fieldClass}
          placeholder="••••••••"
        />
      </div>

      {state.message ? (
        <p
          className="border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive"
          role="alert"
        >
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 w-full items-center justify-center gap-2 bg-ink px-5 text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-canvas transition-colors hover:bg-brand disabled:opacity-60"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Signing in…
          </>
        ) : (
          <>
            <LockKeyhole className="size-4" aria-hidden />
            Sign in
            <ArrowRight className="size-4" aria-hidden />
          </>
        )}
      </button>

      {hint ? (
        <p className="border border-border bg-canvas/70 px-3 py-2.5 text-[0.68rem] leading-relaxed text-ink-soft">
          {hint}
        </p>
      ) : null}
    </form>
  );
}
