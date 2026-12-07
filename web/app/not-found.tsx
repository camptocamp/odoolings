import Link from 'next/link';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions, homeLinks } from '@/lib/layout.shared';

// GitHub Pages serves the exported 404.html for every unknown URL under the site.
export default function NotFound() {
  return (
    <HomeLayout {...baseOptions()} links={homeLinks}>
      <div
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 flex-col items-center justify-center gap-5 px-6 py-24 text-center focus:outline-none"
      >
        <p
          aria-hidden
          className="text-[clamp(6rem,24vw,12rem)] leading-none text-fd-primary"
          style={{ fontFamily: 'var(--font-geist-pixel-square)' }}
        >
          404
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
        <p className="max-w-md text-pretty text-fd-muted-foreground">
          The link may be old, or the page may have moved. Start from the tutorial, or use search
          to find what you need.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/docs"
            className="rounded-full bg-fd-primary px-6 py-3 font-semibold text-fd-primary-foreground transition-colors hover:bg-fd-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring motion-reduce:transition-none"
          >
            Open the tutorial
          </Link>
          <Link
            href="/"
            className="rounded-full border border-fd-border px-6 py-3 font-medium transition-colors hover:bg-fd-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring motion-reduce:transition-none"
          >
            Back to home
          </Link>
        </div>
      </div>
    </HomeLayout>
  );
}
