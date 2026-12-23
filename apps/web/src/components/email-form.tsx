import { requestMagicLink } from '@/app/actions';

/** Email-only form shared by sign-in and sign-up; the server action sends the magic link. */
export function EmailForm({
  next,
  from,
  sent,
  label,
}: {
  next: string;
  from: 'sign-in' | 'sign-up';
  sent?: string | undefined;
  label: string;
}) {
  return (
    <form action={requestMagicLink} className="space-y-4">
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-ink-2">Work email</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          defaultValue={sent ?? undefined}
          className="h-13 w-full border-[1.5px] border-navy bg-white px-4 text-base text-navy placeholder:text-[#5a6a80] focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-navy"
        />
      </label>
      <input type="hidden" name="next" value={next} />
      <input type="hidden" name="from" value={from} />
      <button
        type="submit"
        className="inline-flex h-13 w-full items-center justify-center gap-2 bg-navy text-base font-semibold text-white transition-colors hover:bg-[#1a3561] active:translate-y-px"
      >
        {sent ? 'Send another link' : label}
        <svg
          viewBox="0 0 20 20"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path d="M4 10h12M11.5 5.5L16 10l-4.5 4.5" strokeLinecap="square" />
        </svg>
      </button>
    </form>
  );
}
