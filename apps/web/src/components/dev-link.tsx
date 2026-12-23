/** Local development only (D67): the sign-in link shown on screen because no email is sent. */
export function DevLinkNotice({ href }: { href: string }) {
  return (
    <div className="border-[1.5px] border-navy bg-signal px-4 py-3 text-sm text-navy">
      <p className="font-semibold">Development mode: no email is sent.</p>
      <p className="mt-1">
        Use the link the api just created. It works once and expires in 15 minutes.
      </p>
      <a
        href={href}
        className="mt-3 inline-flex h-10 items-center bg-navy px-4 text-sm font-semibold text-white hover:bg-[#1a3561]"
      >
        Open sign-in link
      </a>
    </div>
  );
}
