import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AuthLayout, AuthTitle } from '@/components/auth-layout';
import { EmailForm } from '@/components/email-form';
import { DevLinkNotice } from '@/components/dev-link';
import { SiteNotice } from '@/components/site';
import { devMagicLink, getMe } from '@/lib/api';

export const metadata: Metadata = { title: 'Sign in', robots: { index: false } };

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string; next?: string }>;
}) {
  const { sent, error, next } = await searchParams;
  const target = next && next.startsWith('/') && !next.startsWith('//') ? next : '/workspaces';
  if (await getMe()) redirect(target);
  const devLink = await devMagicLink(sent);
  return (
    <AuthLayout>
      <AuthTitle>Welcome back</AuthTitle>
      <p className="mt-3 text-base leading-7 text-ink-soft">
        Sign in with your email. We&apos;ll send you a one-time link, no password needed.
      </p>
      <div className="mt-8 space-y-4">
        {sent && (
          <SiteNotice kind="success">
            Check your inbox at <strong>{sent}</strong> for a sign-in link. It is valid for 15
            minutes.
          </SiteNotice>
        )}
        {devLink && <DevLinkNotice href={devLink} />}
        {error && <SiteNotice kind="error">{error}</SiteNotice>}
        <EmailForm next={target} from="sign-in" sent={sent} label="Continue with email" />
        <p className="pt-2 text-[15px] text-ink-soft">
          New to Postelyo?{' '}
          <Link href="/sign-up" className="font-semibold text-brand hover:underline">
            Create a free account
          </Link>
        </p>
        <p className="text-sm text-ink-faint">
          Teams on single sign-on are sent to their identity provider automatically.
        </p>
      </div>
    </AuthLayout>
  );
}
