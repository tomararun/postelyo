import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AuthLayout, AuthTitle } from '@/components/auth-layout';
import { EmailForm } from '@/components/email-form';
import { DevLinkNotice } from '@/components/dev-link';
import { SiteNotice } from '@/components/site';
import { devMagicLink, getMe } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Create your account',
  description: 'Start free: connect your Notion database and schedule your first post in minutes.',
  alternates: { canonical: '/sign-up' },
};

const STEPS = [
  'Enter your work email',
  'Open the link we send you',
  'Connect your Notion database',
];

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string }>;
}) {
  const { sent, error } = await searchParams;
  if (await getMe()) redirect('/welcome');
  const devLink = await devMagicLink(sent);
  return (
    <AuthLayout>
      <AuthTitle>Create your Postelyo account</AuthTitle>
      <p className="mt-3 text-base leading-7 text-ink-soft">
        No password to remember. We email you a secure link, and your workspace is ready when you
        open it.
      </p>
      <ol className="mt-7 space-y-2">
        {STEPS.map((s, i) => (
          <li
            key={s}
            className="flex items-center gap-3 rounded-xl bg-paper px-3 py-2.5 text-[15px] font-medium ring-1 ring-line"
          >
            <span className="brand-gradient flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white">
              {i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
      <div className="mt-8 space-y-4">
        {sent && (
          <SiteNotice kind="success">
            Almost there. Open the link we sent to <strong>{sent}</strong> within 15 minutes to
            finish creating your account.
          </SiteNotice>
        )}
        {devLink && <DevLinkNotice href={devLink} />}
        {error && <SiteNotice kind="error">{error}</SiteNotice>}
        <EmailForm next="/welcome" from="sign-up" sent={sent} label="Create free account" />
        <p className="-mt-1 text-[13px] text-ink-faint">Free plan, no card needed.</p>
        <p className="pt-2 text-[15px] text-ink-soft">
          Already have an account?{' '}
          <Link href="/sign-in" className="font-semibold text-brand hover:underline">
            Sign in
          </Link>
        </p>
        <p className="text-sm text-ink-faint">
          By creating an account you agree to the{' '}
          <Link href="/terms" className="underline underline-offset-2">
            terms
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </AuthLayout>
  );
}
