"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ChartColumn,
  CodeXml,
  GraduationCap,
  Menu,
  Pause,
  Play,
  Moon,
  PenTool,
  Sun,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { destinations } from "./navigation";

// Replay at either viewport edge. Measure the whole services section because
// its sticky panel stays visible long after its initial layout position.
function replayOnEntry(trigger: Element | string) {
  return {
    trigger,
    start: "clamp(top 96%)",
    end: "bottom top",
    toggleActions: "restart none restart none",
  };
}

// A separate translate keeps the scroll
// movement independent of the entrance transform and image hover scale.
function sectionMotion(compact: boolean) {
  const distance = compact ? 22 : 62;
  const travel = compact ? 0.42 : 1;

  function slide(selector: string, direction: "left" | "right" | "up") {
    gsap.utils.toArray<HTMLElement>(selector).forEach((item, index) => {
      const vertical = direction === "up";
      const reveal = gsap.from(item, {
        x: vertical ? 0 : direction === "left" ? -distance : distance,
        y: vertical ? distance * 0.8 : 0,
        opacity: 0,
        delay: compact ? 0 : (index % 4) * 0.075,
        duration: compact ? 0.65 : 0.9,
        ease: "power3.out",
        scrollTrigger: replayOnEntry(item.closest("footer, #services") ?? item),
      });
      // Keyboard navigation should never land on a hidden control.
      const show = () => reveal.progress(1);
      item.addEventListener("focusin", show);
      cleanups.push(() => item.removeEventListener("focusin", show));
    });
  }

  const cleanups: Array<() => void> = [];
  function drift(selector: string, amount: number, finishAtRest = false) {
    gsap.utils.toArray<HTMLElement>(selector).forEach((item) => {
      const offset = amount * travel;
      gsap.fromTo(
        item,
        { "--drift": offset + "px" },
        {
          "--drift": (finishAtRest ? 0 : -offset) + "px",
          ease: "none",
          scrollTrigger: {
            trigger: item.parentElement,
            start: "clamp(top bottom)",
            end: "clamp(bottom top)",
            scrub: 0.65,
          },
        },
      );
    });
  }

  slide(".clients > *", "up");
  slide("section .kicker", "left");
  drift(".clients img", 12);
  slide("section > .wrap:not(.academy) > h2, #contact h2", "left");
  slide("section > .wrap > p, #contact .split > div > p", "up");
  slide(".systems", "right");
  drift(".nodes", 38);
  slide(".project", "up");
  drift(".screen", 22);
  drift(".phone", 52);
  slide(".roadmap article", "right");
  drift(".roadmap", 28);
  slide(".steps article", "left");
  drift(".steps", 25);
  slide(".concept", "up");
  drift(".art", 23);
  slide(".academy > div", "left");
  slide(".academy > svg, .academy > a", "right");
  drift(".academy > svg", 28);

  slide(".direct", "right");
  drift(".direct", 36, true);
  slide("footer .grid3 > div, footer .bottom", "up");
  drift("footer .grid3", 30, true);

  // Changing a service or reviewing a brief can move every trigger below it.
  const sizes = new ResizeObserver(() => ScrollTrigger.refresh());
  document
    .querySelectorAll(".systems, .direct")
    .forEach((el) => sizes.observe(el));
  return () => {
    sizes.disconnect();
    cleanups.forEach((cleanup) => cleanup());
  };
}

export function Motion() {
  const [paused, setPaused] = useState(false);
  const playback = useRef<gsap.core.Timeline | null>(null);
  const stopped = useRef(false);
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ anchors: true, autoRaf: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.from(".hero h1 > span", {
        scrollTrigger: replayOnEntry("h1"),
        x: -10,
        scale: 0.975,
        transformOrigin: "left center",
        stagger: 0.09,
        duration: 0.85,
        ease: "power3.out",
      });
      gsap.from(".dash", {
        scrollTrigger: replayOnEntry(".scene"),
        opacity: 0,
        y: 52,
        scale: 0.93,
        stagger: 0.2,
        duration: 1.1,
        ease: "power3.out",
      });

      gsap.from(".snippet", {
        scrollTrigger: replayOnEntry(".scene"),
        opacity: 0,
        x: -38,
        scale: 0.9,
        duration: 0.85,
        ease: "power3.out",
      });

      // Each line keeps its full layout width while the mask and caret advance.
      const cycle = gsap.timeline({ repeat: -1, paused: true });
      playback.current = cycle;
      cycle
        .set(".snippet pre > span", { "--typed": "0%", "--caret": 0 })
        .set(".toast,.ready", { opacity: 0 })
        .set(".running", { opacity: 1 })
        .set(".chart svg", { clipPath: "inset(0 100% 0 0)" });
      let time = 0.7;
      for (const line of document.querySelectorAll(".snippet pre > span")) {
        const characters = line.textContent.length;
        const duration = characters * 0.042;
        cycle
          .set(line, { "--caret": 1 }, time)
          .to(
            line,
            { "--typed": "100%", duration, ease: "steps(" + characters + ")" },
            time,
          )
          .set(line, { "--caret": 0 }, time + duration + 0.1);
        time += duration + 0.13;
      }
      cycle
        .to(
          ".chart svg",
          {
            clipPath: "inset(0 0% 0 0)",
            duration: time - 0.5,
            ease: "power1.out",
          },
          0.5,
        )
        .fromTo(
          ".metrics strong",
          { y: 6, opacity: 0.45 },
          { y: 0, opacity: 1, stagger: 0.12, duration: 0.5 },
          time - 1,
        )
        .to(".running", { opacity: 0, duration: 0.2 }, time)
        .to(".ready", { opacity: 1, duration: 0.3 }, time + 0.2)
        .fromTo(
          ".toast",
          { y: 24, scale: 0.82, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.65, ease: "back.out(1.6)" },
          time + 0.3,
        )
        .fromTo(
          ".toast svg",
          { scale: 0 },
          { scale: 1, duration: 0.5, ease: "back.out(2)" },
          time + 0.55,
        )
        .to(
          ".snippet pre,.ready,.toast,.chart svg",
          { opacity: 0, duration: 0.4 },
          time + 3.7,
        )
        .set(".snippet pre,.chart svg", { opacity: 1 });
      // Animate the sample data without modifying React's text nodes.
      const totals = document.querySelectorAll<HTMLElement>(".metrics strong");
      const amount = { progress: 0 };
      const money = new Intl.NumberFormat("en-IE", {
        maximumFractionDigits: 0,
      });
      cycle.fromTo(
        amount,
        { progress: 0 },
        {
          progress: 1,
          duration: 2.3,
          ease: "power2.out",
          onUpdate: () => {
            const p = amount.progress;
            const values = [
              "€" + money.format(21880 + 2800 * p),
              String(Math.round(20 + 4 * p)),
              (15.4 + 3.2 * p).toFixed(1) + "%",
            ];
            totals.forEach((el, index) => (el.dataset.value = values[index]));
          },
        },
        0.7,
      );
      const period = cycle.duration();
      cycle
        .fromTo(
          ".snippet",
          { y: 0 },
          {
            y: -15,
            repeat: 1,
            yoyo: true,
            ease: "sine.inOut",
            duration: period / 2,
            immediateRender: false,
          },
          0,
        )
        .fromTo(
          ".signal",
          { strokeDashoffset: 0 },
          { strokeDashoffset: -1600, duration: period, ease: "none" },
          0,
        )
        .to(
          ".network circle",
          {
            fill: "#477acf",
            stagger: 0.45,
            duration: 1,
            repeat: 1,
            yoyo: true,
          },
          0,
        );
      const visibility = ScrollTrigger.create({
        trigger: ".scene",
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          cycle.paused(!self.isActive || stopped.current);
        },
      });
      cycle.paused(!visibility.isActive || stopped.current);

      gsap.from(".core", {
        scale: 0.4,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.7)",
        scrollTrigger: replayOnEntry("#services"),
      });
      gsap.from(".nodes button", {
        delay: 0.25,
        scale: 0.8,
        opacity: 0,
        stagger: 0.13,
        duration: 0.65,
        ease: "back.out(1.4)",
        scrollTrigger: replayOnEntry("#services"),
      });
      gsap.fromTo(
        ".steps",
        { "--progress": 0 },
        {
          "--progress": 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".steps",
            start: "top 86%",
            end: "bottom 54%",
            scrub: 0.4,
          },
        },
      );
      gsap.from(".browser, .dash aside, .metrics > div, .chart", {
        scrollTrigger: replayOnEntry(".scene"),
        y: 14,
        opacity: 0,
        stagger: 0.09,
        duration: 0.65,
        ease: "power2.out",
      });
      for (const art of document.querySelectorAll(".art")) {
        gsap.from(art.children, {
          scaleY: 0,
          transformOrigin: "bottom",
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: replayOnEntry(art),
        });
      }
      gsap.to(".orbit", {
        yPercent: 15,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".snippet", {
        yPercent: -26,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
      return () => {
        lenis.destroy();
        playback.current = null;
        totals.forEach((el) => delete el.dataset.value);
        // Restore the complete illustration if preferences change mid-cycle.
        document
          .querySelectorAll(".scene [style], .signal, .network circle")
          .forEach((element) => {
            element.removeAttribute("style");
          });
      };
    });
    mm.add(
      "(pointer: fine) and (min-width: 901px) and (prefers-reduced-motion: no-preference)",
      () => {
        const hero = document.querySelector<HTMLElement>(".hero");
        if (!hero) return;
        const ease = { duration: 0.75, ease: "power3.out" };
        const tilt = gsap.quickTo(".scene", "rotationY", ease);
        const lift = gsap.quickTo(".scene", "rotationX", ease);
        const shift = gsap.quickTo(".toast", "x", ease);
        const follow = (event: PointerEvent) => {
          if (stopped.current) return;
          const x = event.clientX / window.innerWidth - 0.5;
          hero.style.setProperty("--pointer-x", event.clientX + "px");
          hero.style.setProperty(
            "--pointer-y",
            event.clientY - hero.getBoundingClientRect().top + "px",
          );
          tilt(x * 10);
          lift((0.5 - event.clientY / window.innerHeight) * 7);
          shift(x * 24);
        };
        function reset() {
          tilt(0);
          lift(0);
          shift(0);
        }
        const buttons = gsap.utils.toArray<HTMLElement>(".primary, .visit");
        const disconnect = buttons.map((button) => {
          const x = gsap.quickTo(button, "x", ease);
          const y = gsap.quickTo(button, "y", ease);
          function attract(event: PointerEvent) {
            if (stopped.current) return;
            const rect = button.getBoundingClientRect();
            x((event.clientX - rect.left - rect.width / 2) * 0.09);
            y((event.clientY - rect.top - rect.height / 2) * 0.16);
          }
          function leave() {
            x(0);
            y(0);
          }
          button.addEventListener("pointermove", attract);
          button.addEventListener("pointerleave", leave);
          return () => {
            button.removeEventListener("pointermove", attract);
            button.removeEventListener("pointerleave", leave);
          };
        });
        hero.addEventListener("pointermove", follow);
        hero.addEventListener("pointerleave", reset);
        return () => {
          disconnect.forEach((remove) => remove());
          hero.removeEventListener("pointermove", follow);
          hero.removeEventListener("pointerleave", reset);
        };
      },
    );
    return () => mm.revert();
  }, []);
  useGSAP(
    () => {
      if (paused) return;
      const media = gsap.matchMedia();
      media.add(
        {
          compact: "(max-width: 900px)",
          desktop: "(min-width: 901px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        ({ conditions }) => {
          if (conditions?.motion)
            return sectionMotion(Boolean(conditions.compact));
        },
      );
      return () => media.revert();
    },
    { dependencies: [paused], revertOnUpdate: true },
  );

  return (
    <button
      className="playback"
      data-paused={paused}
      onClick={() => {
        stopped.current = !stopped.current;
        playback.current?.paused(stopped.current);
        setPaused(stopped.current);
      }}
    >
      {paused ? <Play /> : <Pause />} {paused ? "Play" : "Pause"} motion
    </button>
  );
}
export function Navigation({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const bar = document.querySelector(".site-bar");
    const compact = () =>
      bar?.classList.toggle("floating", window.scrollY > 40);
    compact();
    window.addEventListener("scroll", compact, { passive: true });
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      try {
        if (localStorage.getItem("delesoft-theme")) return;
      } catch {
        return;
      }
      document.documentElement.classList.toggle("dark", scheme.matches);
    };
    scheme.addEventListener("change", sync);
    return () => {
      window.removeEventListener("scroll", compact);
      scheme.removeEventListener("change", sync);
    };
  }, []);
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("delesoft-theme", dark ? "dark" : "light");
    } catch {
      // Keep the current choice for this page when storage is blocked.
    }
  }
  return (
    <>
      <nav id="navigation" className={open ? "open" : ""}>
        {destinations.map(([name, href]) => (
          <a
            key={href}
            className="micro"
            aria-current={current === href ? "page" : undefined}
            href={href}
            onClick={() => setOpen(false)}
          >
            {name}
          </a>
        ))}
      </nav>
      <div className="tools">
        <button className="theme-toggle" onClick={toggleTheme}>
          <span className="to-light">
            <Sun />
            <span className="sr-only">Switch to light mode</span>
          </span>
          <span className="to-dark">
            <Moon />
            <span className="sr-only">Switch to dark mode</span>
          </span>
        </button>
        <a
          className="btn primary"
          href="/contact"
          onClick={() => setOpen(false)}
        >
          Start a project <ArrowUpRight />
        </a>
        <button
          className="toggle"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label="Navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </>
  );
}
const systems = [
  [
    "Software Engineering",
    CodeXml,
    "The lead system. Product-grade web platforms, internal tools and APIs built to survive real traffic, real teams and real deadlines.",
    [
      "Custom web and mobile platforms, internal tools and APIs",
      "Distributed integrations, legacy upgrades and technical audits",
      "Automated CI/CD, release engineering and handover",
    ],
    "TypeScript React Node.js PostgreSQL Cloud",
  ],
  [
    "UX/UI & Product Design",
    PenTool,
    "From the first user interview to a tested interface, design decisions stay close to engineering.",
    [
      "User research and journey mapping",
      "Wireframes and interactive prototypes",
      "Accessible component libraries and design systems",
    ],
    "Figma UX UI Prototyping",
  ],
  [
    "Data & Analytics",
    ChartColumn,
    "Bring business data together and make the numbers easier to act on.",
    [
      "Data modelling and automated reporting",
      "Dashboards built around business decisions",
      "Data quality checks and integrations",
    ],
    "SQL Power-BI Excel",
  ],
  [
    "Digital Skills & Training",
    GraduationCap,
    "Practical sessions for individuals and teams using real reporting and analysis tasks.",
    [
      "Spreadsheet skills and automation",
      "SQL queries and data analysis",
      "Power BI dashboards and team workshops",
    ],
    "Excel SQL Power-BI",
  ],
] as const;
export function Systems() {
  const [active, select] = useState(0);
  useEffect(() => {
    const section = document.getElementById("services");
    const panel = section?.querySelector<HTMLElement>(".wrap");
    if (!section || !panel) return;
    let previous = -1;
    function followScroll() {
      if (!section || !panel || getComputedStyle(panel).position !== "sticky")
        return;
      const top = parseFloat(getComputedStyle(panel).top);
      const padding = parseFloat(getComputedStyle(section).paddingTop);
      const distance = section.offsetHeight - panel.offsetHeight - 2 * padding;
      const position = top - section.getBoundingClientRect().top - padding;
      const index = Math.min(
        3,
        Math.max(0, Math.floor((4 * position) / Math.max(distance, 1))),
      );
      if (index !== previous) {
        previous = index;
        if (
          !section.contains(document.activeElement) ||
          !document.activeElement?.matches(":focus-visible")
        )
          select(index);
      }
    }
    followScroll();
    window.addEventListener("scroll", followScroll, { passive: true });
    window.addEventListener("resize", followScroll);
    return () => {
      window.removeEventListener("scroll", followScroll);
      window.removeEventListener("resize", followScroll);
    };
  }, []);
  const [title, , description, items, tags] = systems[active];
  return (
    <div className="split systems">
      <div className="nodes" role="group" aria-label="Choose a service">
        {systems.map(([name, Icon], i) => (
          <button
            key={name}
            aria-controls="service-details"
            onClick={() => select(i)}
            aria-pressed={i === active}
          >
            <Icon />
            <small className="micro">0{i + 1}</small>
            {name}
          </button>
        ))}
        <svg
          className="wiring"
          viewBox="0 0 600 420"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path className="perimeter" d="M100 210 300 70 500 210 300 350Z" />
          {systems.map(([name], i) => (
            <g key={name} className={active === i ? "connected" : ""}>
              {[
                ["M300 210H100", "M300 210V70", "M300 210H500", "M300 210V350"],
                [
                  "M300 210L145 160V70",
                  "M300 210L455 160V70",
                  "M300 210L145 260V350",
                  "M300 210L455 260V350",
                ],
              ].map((paths, layout) => (
                <g key={layout} className={layout ? "compact" : "wide"}>
                  <path d={paths[i]} pathLength="100" />
                  <path d={paths[i]} pathLength="100" className="packet" />
                </g>
              ))}
            </g>
          ))}
        </svg>
        <div className="core" key={active}>
          <span className="micro">● Core</span>DELESOFT
        </div>
      </div>
      <article id="service-details" aria-live="polite" key={active}>
        <small className="micro">
          {"// "}0{active + 1}{" "}
          {active === 0 ? "Lead system" : "Connected system"}
        </small>
        <h3>{title}</h3>
        <p>{description}</p>
        <ul>
          {items.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="tags">
          {tags.split(" ").map((t) => (
            <span className="micro" key={t}>
              {t}
            </span>
          ))}
        </div>
        <a
          href={
            active === 3
              ? "/academy"
              : "/services/" + ["software", "design", "data"][active]
          }
          className="micro"
        >
          {active === 3 ? "Explore Academy" : "Explore service"} ↗
        </a>
        <a
          className="micro ml-4"
          href={
            "/contact?topic=" +
            encodeURIComponent(
              [
                "Software engineering",
                "Product design",
                "Data & analytics",
                "Training",
              ][active],
            )
          }
        >
          Enquire ↗
        </a>
      </article>
    </div>
  );
}
