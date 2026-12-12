import Link from "next/link";
import type { ReactNode } from "react";
import { profile } from "./content";
import { ReplayIntroButton } from "./motion";
import { SiteNav } from "./nav";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="page-shell">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="wrap header flex flex-wrap items-center justify-between gap-3">
        <Link className="wordmark" href="/">
          {profile.name}
        </Link>
        <SiteNav />
      </header>
      <main id="main" className="page-main">
        {children}
      </main>
      <footer className="wrap footer flex flex-wrap items-center justify-between gap-3">
        <span>{profile.name}</span>
        <div className="flex items-center gap-5">
          <ReplayIntroButton />
          <Link className="arrow-link" href="/projects">
            <span>Projects</span>
            <span className="link-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <a className="arrow-link" href="#main">
            <span>Back to top</span>
            <span className="link-arrow-up" aria-hidden="true">
              ↑
            </span>
          </a>
        </div>
      </footer>
    </div>
  );
}
