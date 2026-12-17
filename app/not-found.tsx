import Link from "next/link";
import { LostSock } from "./lost-sock";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pt-20 text-center">
      <span aria-hidden className="outline-type absolute inset-x-0 top-1/2 -translate-y-1/2 text-[38vw]">
        404
      </span>
      <LostSock />
      <p className="label mt-6 text-muted">//error 404</p>
      <h1 className="font-display mt-3 text-[clamp(3rem,8vw,7rem)]">This page went missing in the wash.</h1>
      <p className="mt-4 max-w-md text-fg/70">Only one sock made it back. Let&apos;s get you somewhere that exists.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-ink">
          Back to the rail
        </Link>
        <Link href="/#quote" className="rounded-full border border-line px-6 py-3.5 text-sm hover:border-accent hover:text-accent">
          Get a quote
        </Link>
      </div>
    </section>
  );
}
