import Link from 'next/link';
import type { ReactNode } from 'react';
import { approvePost, revokeApproval } from '@/app/actions';
import { Shell } from '@/components/shell';
import { MarkedLabel, StateLabel, humanize, needsAction, providerLabel } from '@/components/status';
import { Badge, Button, Card, QueryNotices, Table } from '@/components/ui';
import { api, fmt } from '@/lib/api';
import { loadWorkspace } from '@/lib/workspace';

interface Publication {
  id: string;
  provider: string;
  accountName: string | null;
  state: string;
  scheduledLocal: string;
  scheduledTz: string;
  publishedAt: string | null;
  providerPostUrl: string | null;
  lastErrorMessage: string | null;
}
interface PendingApproval {
  postId: string;
  title: string;
  externalUrl: string | null;
  requestedPlatforms: string[];
  requestedPublishLocal: string | null;
  changedSinceApproval: boolean;
  lastApprovedAt: string | null;
}
interface Post {
  id: string;
  title: string;
  state: string;
  sourceStatus: string | null;
  externalUrl: string | null;
  validationErrors: { message: string }[] | null;
  aiAssisted: boolean;
  publications: Publication[];
}

const FILTERS = [
  'all',
  'scheduled',
  'publishing',
  'published',
  'partially_failed',
  'failed',
  'cancelled',
] as const;

/** A post needs a person when it, or any of its platforms, is in an alarm state. */
const postNeedsAction = (p: Post) =>
  needsAction(p.state, 'post') ||
  (p.validationErrors?.length ?? 0) > 0 ||
  p.publications.some((pub) => needsAction(pub.state, 'publication'));

/** "2026-01-14T09:00" (workspace-local) → { time: "09:00", day: "Tue 14 Jan" }. */
function boardTime(local: string | undefined): { time: string; day: string } | null {
  if (!local || local.length < 16) return null;
  const date = local.slice(0, 10);
  const d = new Date(`${date}T00:00:00Z`);
  const day = Number.isNaN(d.getTime())
    ? date
    : d.toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        timeZone: 'UTC',
      });
  return { time: local.slice(11, 16), day };
}

const WAITING = new Set(['pending', 'scheduled', 'queued', 'retry_wait']);

export default async function PostsPage({
  params,
  searchParams,
}: {
  params: Promise<{ workspaceId: string }>;
  searchParams: Promise<{ state?: string; notice?: string; error?: string }>;
}) {
  const { workspaceId } = await params;
  const q = await searchParams;
  const { me, membership, workspace } = await loadWorkspace(workspaceId, `/w/${workspaceId}/posts`);
  const [{ posts }, approvals] = await Promise.all([
    api<{ posts: Post[] }>(
      `/v1/workspaces/${workspaceId}/posts${q.state ? `?state=${encodeURIComponent(q.state)}` : ''}`,
    ),
    workspace.approval?.required
      ? api<{ pending: PendingApproval[] }>(`/v1/workspaces/${workspaceId}/approvals`)
      : Promise.resolve({ pending: [] as PendingApproval[] }),
  ]);
  const isReviewer =
    membership.role === 'owner' || (workspace.approval?.reviewers ?? []).includes(me.user.id);
  const isAdmin = membership.role === 'owner' || membership.role === 'admin';

  // Needs-action first, otherwise keep the api's order.
  const attention = posts.filter(postNeedsAction);
  const rest = posts.filter((p) => !postNeedsAction(p));
  const scheduledCount = posts.filter((p) => p.state === 'scheduled').length;
  const publishedCount = posts.filter((p) => p.state === 'published').length;
  // The next departure: the earliest waiting publication (workspace-local times).
  const nextId = posts
    .flatMap((p) => p.publications)
    .filter((pub) => WAITING.has(pub.state))
    .sort((a, b) => a.scheduledLocal.localeCompare(b.scheduledLocal))[0]?.id;
  const active = q.state ?? 'all';
  const base = `/w/${workspaceId}/posts`;

  return (
    <Shell
      email={me.user.email}
      workspace={{ id: workspaceId, name: membership.name, role: membership.role }}
    >
      <QueryNotices notice={q.notice} error={q.error} />

      {/* Summary line: what needs a person, what is waiting, what went out. */}
      <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1 border border-rule bg-white px-5 py-3 text-base font-semibold text-ink-2">
        <Figure n={attention.length} alarm={attention.length > 0}>
          {attention.length === 1 ? 'needs action' : 'need action'}
        </Figure>
        <Link href={`${base}?state=scheduled`} className="underline-offset-4 hover:underline">
          <Figure n={scheduledCount}>scheduled</Figure>
        </Link>
        <Link href={`${base}?state=published`} className="underline-offset-4 hover:underline">
          <Figure n={publishedCount}>published</Figure>
        </Link>
      </p>

      {workspace.approval?.required && (
        <Card title="Awaiting approval">
          {approvals.pending.length === 0 ? (
            <p className="text-sm text-ink-2">Nothing waiting for a reviewer.</p>
          ) : (
            <Table head={['Post', 'Platforms', 'Publish date', 'State', '']}>
              {approvals.pending.map((p) => (
                <tr key={p.postId}>
                  <td>
                    {p.externalUrl ? (
                      <a href={p.externalUrl} rel="noopener" className="font-semibold underline">
                        {p.title}
                      </a>
                    ) : (
                      <span className="font-semibold">{p.title}</span>
                    )}
                  </td>
                  <td>{p.requestedPlatforms.join(', ')}</td>
                  <td className="tnum">{p.requestedPublishLocal ?? '–'}</td>
                  <td>
                    <Badge tone={p.changedSinceApproval ? 'warning' : 'neutral'}>
                      {p.changedSinceApproval ? 'Changed since approval' : 'Awaiting approval'}
                    </Badge>
                  </td>
                  <td className="sm:text-right">
                    <div className="flex gap-2 sm:justify-end">
                      {isReviewer && (
                        <form action={approvePost.bind(null, workspaceId, p.postId)}>
                          <Button>Approve</Button>
                        </form>
                      )}
                      {isAdmin && p.lastApprovedAt && (
                        <form action={revokeApproval.bind(null, workspaceId, p.postId)}>
                          <Button variant="danger">Revoke</Button>
                        </form>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </Table>
          )}
          <p className="text-sm text-ink-2">
            Reviewers approve the exact text they see in Notion; any later edit needs a new
            approval.
          </p>
        </Card>
      )}

      <section className="border border-rule bg-white">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-navy px-5 py-4 sm:px-6">
          <h2 className="text-lg font-bold tracking-[-0.01em]">Posts</h2>
          <nav aria-label="Filter posts by state" className="-mb-1 flex flex-wrap gap-1 text-sm">
            {FILTERS.map((f) => (
              <Link
                key={f}
                href={f === 'all' ? base : `${base}?state=${f}`}
                aria-current={active === f ? 'page' : undefined}
              >
                {f === 'all' ? 'All' : humanize(f)}
              </Link>
            ))}
          </nav>
        </div>

        {posts.length === 0 ? (
          <p className="px-5 py-8 text-base text-ink-2 sm:px-6">
            {active === 'all'
              ? 'No posts yet. Connect Notion and set a page to Scheduled.'
              : `No ${humanize(active).toLowerCase()} posts.`}
          </p>
        ) : (
          <>
            {attention.length > 0 && (
              <>
                <Band tone="alarm">Needs action</Band>
                <ul className="divide-y divide-rule">
                  {attention.map((p) => (
                    <PostRow key={p.id} post={p} workspaceId={workspaceId} nextId={nextId} />
                  ))}
                </ul>
              </>
            )}
            {rest.length > 0 && (
              <>
                {attention.length > 0 && <Band>Everything else</Band>}
                <ul className="divide-y divide-rule">
                  {rest.map((p) => (
                    <PostRow key={p.id} post={p} workspaceId={workspaceId} nextId={nextId} />
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </section>
    </Shell>
  );
}

function Figure({
  n,
  alarm = false,
  children,
}: {
  n: number;
  alarm?: boolean;
  children: ReactNode;
}) {
  return (
    <span className="inline-flex items-baseline gap-1.5">
      <span
        className={`tnum font-narrow text-2xl leading-none font-bold ${alarm ? 'text-alarm' : 'text-navy'}`}
      >
        {n}
      </span>
      {children}
    </span>
  );
}

function Band({ tone, children }: { tone?: 'alarm'; children: ReactNode }) {
  return (
    <p
      className={`border-b border-rule px-5 py-2 font-narrow text-xs font-bold tracking-[0.12em] uppercase sm:px-6 ${
        tone === 'alarm' ? 'bg-[#fdf0ee] text-[#7d1a12]' : 'bg-ground text-ink-2'
      }`}
    >
      {children}
    </p>
  );
}

function PostRow({
  post: p,
  workspaceId,
  nextId,
}: {
  post: Post;
  workspaceId: string;
  nextId: string | undefined;
}) {
  const errors = p.validationErrors ?? [];
  const lead = boardTime(
    [...p.publications].sort((a, b) => a.scheduledLocal.localeCompare(b.scheduledLocal))[0]
      ?.scheduledLocal,
  );
  return (
    <li className="grid gap-x-6 px-5 py-4 sm:grid-cols-[88px_minmax(0,1fr)] sm:px-6">
      {/* Time first: when this post departs. */}
      <div className="max-sm:mb-1 max-sm:flex max-sm:items-baseline max-sm:gap-2">
        <p className="tnum font-narrow text-2xl leading-none font-bold">{lead?.time ?? '––:––'}</p>
        <p className="text-xs font-semibold text-ink-2 sm:mt-1">{lead?.day ?? 'No date'}</p>
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1">
          <div className="min-w-0">
            <p className="text-base font-bold">
              {p.externalUrl ? (
                <a
                  href={p.externalUrl}
                  rel="noopener"
                  className="underline-offset-4 hover:underline"
                >
                  {p.title}
                </a>
              ) : (
                p.title
              )}
            </p>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-2">
              <span>In Notion: {p.sourceStatus ?? '–'}</span>
              {p.aiAssisted && <Badge>AI assisted</Badge>}
            </p>
          </div>
          <StateLabel state={p.state} of="post" className="text-sm" />
        </div>

        {errors.length > 0 && (
          <p className="mt-2 text-sm text-alarm">
            <MarkedLabel label="Validation error" kind="alarm" className="mr-2" />
            {errors.map((e) => e.message).join(' ')}
          </p>
        )}

        {p.publications.length > 0 && (
          <ul className="mt-3 border-t border-rule">
            {p.publications.map((pub) => {
              const t = boardTime(pub.scheduledLocal);
              const next = pub.id === nextId;
              // One platform: its time is already the post's time, unless it carries the plate.
              const showTime = p.publications.length > 1 || next;
              return (
                <li
                  key={pub.id}
                  className="grid grid-cols-[56px_minmax(0,1fr)] gap-x-4 gap-y-1 border-b border-rule py-2.5 text-sm last:border-b-0 sm:grid-cols-[56px_minmax(0,1.2fr)_minmax(0,1fr)_auto] sm:items-baseline"
                >
                  <span
                    className={`tnum self-start justify-self-start font-narrow text-base font-bold ${
                      next ? 'bg-signal px-1' : ''
                    }`}
                  >
                    {showTime && (t?.time ?? '–')}
                    {next && <span className="sr-only"> (next departure)</span>}
                  </span>
                  <span className="min-w-0">
                    <span className="font-semibold">{providerLabel(pub.provider)}</span>
                    {pub.accountName && <span className="text-ink-2"> · {pub.accountName}</span>}
                    {pub.publishedAt && (
                      <span className="tnum block text-xs text-ink-2">
                        Published {fmt(pub.publishedAt)}
                      </span>
                    )}
                  </span>
                  <span className="max-sm:col-start-2">
                    <StateLabel state={pub.state} of="publication" />
                  </span>
                  {/* The reason sits right under the status; links come after it. */}
                  {pub.lastErrorMessage && (
                    <span className="text-alarm max-sm:col-start-2 sm:col-span-3 sm:col-start-2 sm:row-start-2">
                      {pub.lastErrorMessage}
                    </span>
                  )}
                  <span className="flex gap-4 max-sm:col-start-2 sm:col-start-4 sm:row-start-1">
                    <Link
                      href={`/w/${workspaceId}/publications/${pub.id}`}
                      className="font-semibold underline decoration-[1.5px] underline-offset-4 hover:decoration-signal"
                    >
                      Details
                    </Link>
                    {pub.providerPostUrl && (
                      <a
                        href={pub.providerPostUrl}
                        rel="noopener"
                        className="font-semibold underline decoration-[1.5px] underline-offset-4 hover:decoration-signal"
                      >
                        View post
                      </a>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </li>
  );
}
