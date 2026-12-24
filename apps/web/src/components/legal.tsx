import Link from 'next/link';
import { SiteNotice, Wordmark } from '@/components/site';

/** Placeholder wording (Phase 3); mirrors apps/api routes/legal.ts. Replace after legal review. */
export const PRIVACY = [
  'Postelyo stores the content you schedule, the results of publishing it, the social accounts you connect (access tokens encrypted at rest) and the Notion integration token you provide, in order to publish on your behalf and report back.',
  'We do not sell data. Tokens are decrypted only inside the background worker at publish time and never shown in the interface or logs.',
  'Deleting a workspace removes its content, connections and tokens; anonymised audit records are retained for security purposes. You can download your data and delete your account yourself on the Your account page; deleting your account also disconnects social accounts you connected in shared workspaces.',
  'Contact: privacy@postelyo.example (placeholder).',
];

export const TERMS = [
  'Postelyo publishes content to third-party platforms on your instruction. You are responsible for the content and for complying with each platform’s terms (LinkedIn, X, Meta).',
  'The service is provided as is during the pilot. Availability targets and support terms will be published with paid plans.',
  'Plan limits are enforced as described on the Billing page; downgrades take effect after the current period or a grace period after failed payment.',
  'Contact: legal@postelyo.example (placeholder).',
];

export function LegalPage({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <div className="site min-h-screen bg-paper">
      <header className="border-b border-line bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-3xl items-center px-5">
          <Link href="/" aria-label="Postelyo home" className="rounded-lg">
            <Wordmark />
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl space-y-6 px-5 py-14">
        <h1 className="text-4xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-5xl">
          {title}
        </h1>
        <SiteNotice kind="info">Placeholder text pending legal review.</SiteNotice>
        {paragraphs.map((p) => (
          <p key={p} className="max-w-[68ch] text-[17px] leading-8 text-ink-soft">
            {p}
          </p>
        ))}
      </main>
    </div>
  );
}
