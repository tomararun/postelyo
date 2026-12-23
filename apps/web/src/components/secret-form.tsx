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
          className="border-[1.5px] border-alarm bg-[#fdf0ee] px-4 py-3 text-sm text-[#7d1a12]"
        >
          {state.error}
        </p>
      )}
      {state.secret && (
        <div
          role="status"
          className="space-y-2 border-[1.5px] border-go bg-[#edf7f0] px-4 py-3 text-sm text-[#14552a]"
        >
          <p className="font-semibold">
            {state.label ?? 'Secret'}: copy it now, it is not shown again.
          </p>
          <code className="block bg-white px-2 py-1.5 font-mono text-xs break-all text-navy">
            {state.secret}
          </code>
        </div>
      )}
      {children}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-10 items-center justify-center bg-navy px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1a3561] disabled:opacity-50"
      >
        {pending ? 'Working…' : submitLabel}
      </button>
    </form>
  );
}
