import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createWorkspace } from '@/app/actions';
import { Icon } from '@/components/icons';
import { Shell } from '@/components/shell';
import { Badge, Button, Card, Input, QueryNotices } from '@/components/ui';
import { api, getMe } from '@/lib/api';

export const metadata = { title: 'Workspaces' };

export default async function WorkspacesPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const me = await getMe();
  if (!me) redirect('/sign-in?next=%2Fworkspaces');
  const q = await searchParams;
  // First-run nudge: the workspace you own has no Notion database connected yet.
  const owned = me.workspaces.find((w) => w.role === 'owner');
  const needsSetup = owned
    ? await api<{ sources: { status: string; disconnectedAt: string | null }[] }>(
        `/v1/workspaces/${owned.id}/content-sources`,
      )
        .then((r) => !r.sources.some((s) => s.status === 'active' && !s.disconnectedAt))
        .catch(() => false)
    : false;
  return (
    <Shell email={me.user.email}>
      <QueryNotices notice={q.notice} error={q.error} />
      {needsSetup && (
        <div className="gradient-ring flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 shadow-soft">
          <div>
            <p className="font-semibold">Finish setting up {owned!.name}</p>
            <p className="mt-1 text-sm text-ink-soft">
              Connect your Notion database and a social account to start publishing.
            </p>
          </div>
          <Button href="/welcome">Continue setup</Button>
        </div>
      )}
      <section>
        <p className="mb-3 text-sm text-ink-soft">
          Pick a workspace to open its posts, connections and results.
        </p>
        <ul className="divide-y divide-line overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-line">
          {me.workspaces.map((w) => (
            <li key={w.id}>
              <Link
                href={`/w/${w.id}/posts`}
                className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-paper"
              >
                <span
                  aria-hidden="true"
                  className="brand-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base font-semibold text-white uppercase"
                >
                  {w.name.slice(0, 1)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold">{w.name}</span>
                  <span className="block truncate text-sm text-ink-soft">{w.slug}</span>
                </span>
                <Badge>
                  <span className="capitalize">{w.role}</span>
                </Badge>
                <span className="hidden items-center gap-1 text-sm font-semibold sm:inline-flex">
                  Open
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Card
        title="Create a workspace"
        description="Separate brands or clients each get their own workspace, accounts and team."
      >
        <form action={createWorkspace} className="grid gap-4 sm:grid-cols-[1fr_1fr_auto]">
          <Input name="name" label="Name" required placeholder="Acme Marketing" />
          <Input name="defaultTimezone" label="Default time zone (IANA)" defaultValue="UTC" />
          <div className="flex items-end">
            <Button>Create workspace</Button>
          </div>
        </form>
      </Card>
    </Shell>
  );
}
