import Link from 'next/link';
import type { ReactNode } from 'react';
import { signOut } from '@/app/actions';
import { Icon } from '@/components/icons';
import { MobileNav, PageTitle, SideNav, type NavGroup } from '@/components/nav';
import { Wordmark } from '@/components/site';

function navFor(id: string): NavGroup[] {
  const w = `/w/${id}`;
  return [
    {
      label: 'Content',
      items: [
        { label: 'Posts', href: `${w}/posts`, icon: 'posts' },
        { label: 'Analytics', href: `${w}/analytics`, icon: 'analytics' },
        { label: 'AI', href: `${w}/ai`, icon: 'ai' },
      ],
    },
    {
      label: 'Workspace',
      items: [
        { label: 'Connections', href: `${w}/connections`, icon: 'connections' },
        { label: 'Team', href: `${w}/team`, icon: 'team' },
        { label: 'Billing', href: `${w}/billing`, icon: 'billing' },
        { label: 'Settings', href: `${w}/settings`, icon: 'settings' },
      ],
    },
    {
      label: 'Platform',
      items: [
        { label: 'Developers', href: `${w}/developers`, icon: 'developers' },
        { label: 'Security', href: `${w}/security`, icon: 'security' },
      ],
    },
  ];
}

const HOME: NavGroup[] = [
  {
    label: 'Account',
    items: [
      { label: 'Workspaces', href: '/workspaces', icon: 'home' },
      { label: 'Your account', href: '/account', icon: 'settings' },
    ],
  },
];

function AccountLinks({ email }: { email: string }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Link
          href="/account"
          title="Your account"
          className="min-w-0 flex-1 truncate text-sm font-medium text-ink hover:text-brand"
        >
          {email}
        </Link>
        <form action={signOut}>
          <button
            type="submit"
            aria-label="Sign out"
            title="Sign out"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-faint hover:bg-paper hover:text-ink"
          >
            <Icon name="logout" />
          </button>
        </form>
      </div>
      <div className="flex gap-4 text-xs text-ink-faint">
        <Link href="/privacy" className="hover:text-ink">
          Privacy
        </Link>
        <Link href="/terms" className="hover:text-ink">
          Terms
        </Link>
      </div>
    </div>
  );
}

/** The current workspace and its role; links to the workspace list to switch. */
function WorkspaceSwitcher({ workspace }: { workspace: { name: string; role: string } }) {
  return (
    <Link
      href="/workspaces"
      className="flex items-center justify-between gap-2 rounded-xl bg-paper px-3 py-2.5 ring-1 ring-line transition-colors hover:ring-[#cfd3e3]"
      title="Switch workspace"
    >
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold">{workspace.name}</span>
        <span className="block text-xs text-ink-faint capitalize">{workspace.role}</span>
      </span>
      <svg
        viewBox="0 0 20 20"
        className="h-4 w-4 shrink-0 text-ink-faint"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        aria-hidden="true"
      >
        <path d="M7 8l3-3 3 3M7 12l3 3 3-3" strokeLinecap="square" />
      </svg>
    </Link>
  );
}

/** App frame: white side rail on desktop; on phones a top bar whose Menu opens the navigation. */
export function Shell({
  email,
  workspace,
  children,
}: {
  email: string;
  workspace?: { id: string; name: string; role: string } | undefined;
  children: ReactNode;
}) {
  const groups = workspace ? navFor(workspace.id) : HOME;
  return (
    <div className="app min-h-screen lg:flex">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-white lg:flex">
        <div className="flex h-16 items-center px-5">
          <Link href="/workspaces" aria-label="Postelyo workspaces">
            <Wordmark />
          </Link>
        </div>
        {workspace && (
          <div className="px-3 pb-2">
            <WorkspaceSwitcher workspace={workspace} />
          </div>
        )}
        <div className="flex-1 overflow-y-auto px-3 py-4">
          <SideNav groups={groups} />
        </div>
        <div className="border-t border-line p-4">
          <AccountLinks email={email} />
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 border-b border-line bg-white/85 backdrop-blur-xl lg:hidden">
          <div className="relative flex h-14 items-center justify-between gap-3 px-4">
            <Link href="/workspaces" aria-label="Postelyo workspaces">
              <Wordmark />
            </Link>
            <MobileNav
              groups={groups}
              header={workspace && <WorkspaceSwitcher workspace={workspace} />}
              footer={<AccountLinks email={email} />}
            />
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          <div className="mb-6 lg:mb-8">
            <PageTitle groups={groups} fallback="Postelyo" />
          </div>
          <main className="space-y-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
