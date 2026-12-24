import type { Metadata } from 'next';
import { AuthLayout, AuthTitle } from '@/components/auth-layout';
import { CtaLink } from '@/components/site';

export const metadata: Metadata = { title: 'Account deleted', robots: { index: false } };

/** Shown after self-service account deletion (D64). */
export default function GoodbyePage() {
  return (
    <AuthLayout>
      <AuthTitle>Your account has been deleted</AuthTitle>
      <p className="mt-4 text-base leading-7 text-ink-soft">
        You are signed out everywhere. Workspaces you were the only member of are being purged, and
        social accounts you connected in shared workspaces were disconnected. A confirmation email
        is on its way.
      </p>
      <p className="mt-3 text-base leading-7 text-ink-soft">
        Your Notion pages are untouched. You can come back any time with a new account.
      </p>
      <div className="mt-8">
        <CtaLink href="/" variant="secondary">
          Back to the homepage
        </CtaLink>
      </div>
    </AuthLayout>
  );
}
