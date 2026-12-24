/** Local development only (D67): the sign-in link shown on screen because no email is sent. */
export function DevLinkNotice({ href }: { href: string }) {
  return (
    <div className="rounded-2xl bg-warn-soft px-4 py-3.5 text-sm text-[#713f12] ring-1 ring-[#f4e2bb] ring-inset">
      <p className="font-semibold">Development mode: no email is sent.</p>
      <p className="mt-1">
        Use the link the api just created. It works once and expires in 15 minutes.
      </p>
      <a
        href={href}
        className="mt-3 inline-flex h-10 items-center rounded-full bg-ink px-4 text-sm font-semibold text-white hover:bg-[#1c2340]"
      >
        Open sign-in link
      </a>
    </div>
  );
}
