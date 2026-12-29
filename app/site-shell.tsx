import { BackToTop, CopyrightYear } from "./experience";
import { destinations } from "./navigation";
import Link from "next/link";
import { ArrowUpRight, CodeXml } from "lucide-react";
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
    <>
      <BackToTop />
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
              <Link href="/insights">Insights</Link>
            </div>
            <div>
              <strong>Let’s connect</strong>
              <Link href="/contact">Contact</Link>
              <div className="flex items-center">
                <a href={"mailto:" + email}>Mail us</a>{" "}
                <ArrowUpRight size={15} />
              </div>
            </div>
          </div>
          <div className="bottom">
            <span>© <CopyrightYear /> Delesoft Technologies</span>
            <div className="footer-links">
              <Link href="/privacy">Privacy</Link>
              <Link href="/cookies">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
