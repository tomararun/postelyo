'use client';

import { useActionState, type ReactNode } from 'react';
import type { SecretResult } from '@/app/actions';

/**
 * A form whose server action returns a secret that must be shown once and
 * never travel through a URL (security.md §7). The secret stays in the
 * component state of this page load; reloading clears it.
 */
export function SecretForm({
  action,
  submitLabel,
  children,
}: {
  action: (prev: SecretResult, formData: FormData) => Promise<SecretResult>;
  submitLabel: string;
  children: ReactNode;
}) {
  const [state, formAction, pending] = useActionState(action, {} as SecretResult);
  return (
    <form action={formAction} className="space-y-3">
      {state.error && (
        <p
          role="alert"
          className="rounded-xl bg-bad-soft px-4 py-3 text-sm text-[#7f1d16] ring-1 ring-[#f6d3cf] ring-inset"
        >
          {state.error}
        </p>
      )}
      {state.secret && (
        <div
          role="status"
          className="space-y-2 rounded-xl bg-ok-soft px-4 py-3 text-sm text-[#14532d] ring-1 ring-[#cdebd9] ring-inset"
        >
          <p className="font-semibold">
            {state.label ?? 'Secret'}: copy it now, it is not shown again.
          </p>
          <code className="block rounded-lg bg-white px-2 py-1.5 font-mono text-xs break-all text-ink">
            {state.secret}
          </code>
        </div>
      )}
      {children}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-9 items-center justify-center rounded-lg bg-brand px-3.5 text-sm font-semibold text-white shadow-[0_6px_16px_-8px_rgb(79_70_229/0.8)] transition-colors hover:bg-brand-deep disabled:opacity-50"
      >
        {pending ? 'Working…' : submitLabel}
      </button>
    </form>
  );
}
