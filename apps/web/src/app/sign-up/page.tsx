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
      <p className="mb-4 inline-flex bg-signal px-2 py-0.5 text-sm font-bold">
        Free plan, no card needed
      </p>
      <AuthTitle>Create your Postelyo account</AuthTitle>
      <p className="mt-3 text-base leading-7 text-ink-2">
        No password to remember. We email you a secure link, and your workspace is ready when you
        open it.
      </p>
      <ol className="mt-6 border-t border-rule">
        {STEPS.map((s, i) => (
          <li
            key={s}
            className="flex items-center gap-4 border-b border-rule py-3 text-base font-medium"
          >
            <span className="tnum w-6 font-narrow text-lg font-bold text-ink-2">{i + 1}</span>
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
        <p className="pt-2 text-base text-ink-2">
          Already have an account?{' '}
          <Link href="/sign-in" className="font-semibold text-navy underline underline-offset-4">
            Sign in
          </Link>
        </p>
        <p className="text-sm text-ink-2">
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
