import { destinations } from "./navigation";
import Link from "next/link";
import { CodeXml } from "lucide-react";
import { Navigation } from "./interactive";
export const email = "contact@delesoft.com";

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Delesoft Technologies home">
      <CodeXml />
      <span>
        delesoft<small>Technologies</small>
      </span>
    </Link>
  );
}

export function SiteHeader({ current = "/" }: { current?: string }) {
  return (
    <div className="site-bar">
      <header className="wrap">
        <Brand />
        <Navigation current={current} />
      </header>
    </div>
  );
}
export function SiteFooter() {
  return (
    <footer className="night">
      <div className="wrap">
        <div className="grid3">
          <div>
            <Brand />
            <p>
              Thoughtful design. Powerful engineering.
              <br />
              Technology that takes you forward.
            </p>
          </div>
          <div>
            <strong>Explore</strong>
            {destinations.map(([name, href]) => (
              <a key={href} href={href}>
                {name === "Our work" ? "Work" : name}
              </a>
            ))}
          </div>
          <div>
            <strong>Let’s connect</strong>
            <a href={"mailto:" + email}>{email} ↗</a>
          </div>
        </div>
        <div className="bottom">
          © 2026 Delesoft Technologies<a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export function BlankPage({ current }: { current: string }) {
  return (
    <div id="top" className="flex min-h-dvh flex-col">
      <SiteHeader current={current} />
      <main className="flex-1" />
      <SiteFooter />
    </div>
  );
}
