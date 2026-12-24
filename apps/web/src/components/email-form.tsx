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
        <span className="mb-2 block text-sm font-medium text-ink">Work email</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          defaultValue={sent ?? undefined}
          className="h-12 w-full rounded-xl bg-white px-4 text-[15px] text-ink shadow-soft ring-1 ring-line transition-shadow placeholder:text-ink-faint focus:ring-2 focus:ring-brand focus:outline-none"
        />
      </label>
      <input type="hidden" name="next" value={next} />
      <input type="hidden" name="from" value={from} />
      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgb(79_70_229/0.8)] transition-all hover:-translate-y-px hover:bg-brand-deep active:translate-y-0"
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
          <path d="M4 10h12M11.5 5.5L16 10l-4.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </form>
  );
}
