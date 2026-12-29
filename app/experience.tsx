"use client";
import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  Play,
  Pause,
  ArrowUp,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import Lenis from "lenis";
import { art, type Art } from "./catalog";

export function CopyrightYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    let timer: number;
    function refresh() {
      const now = new Date();
      setYear(now.getFullYear());
      const midnight = new Date(now).setHours(24, 0, 0, 0);
      timer = window.setTimeout(refresh, midnight - now.getTime());
    }
    refresh();
    return () => window.clearTimeout(timer);
  }, []);

  return year;
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    function check() {
      const range = document.documentElement.scrollHeight - innerHeight;
      setVisible(
        range > 0 &&
          scrollY >= range - Math.min(innerHeight * 0.65, range * 0.2),
      );
    }
    const observer = new ResizeObserver(check);
    observer.observe(document.body);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    check();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  return (
    <a
      className="back-top"
      aria-label="Back to top"
      href="#top"
      hidden={!visible}
    >
      <ArrowUp size={20} />
    </a>
  );
}

export function MotionLayer() {
  useEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion: no-preference)");
    let stop = () => {};
    function start() {
      stop();
      if (!pref.matches) return;
      const lenis = new Lenis({ autoRaf: true, anchors: true });
      const animations = new Map<Element, Animation>();
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
            if (!isIntersecting || target.matches(":focus-within")) return;
            animations.get(target)?.cancel();
            const hero = target.matches(".banner .reveal");
            const y = hero ? 10 : boundingClientRect.top < 0 ? -22 : 26;
            const anim = target.animate(
              [
                { opacity: hero ? 1 : 0.2, transform: "translateY(" + y + "px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              { duration: 640, easing: "cubic-bezier(.18,.75,.22,1)" },
            );
            animations.set(target, anim);
          });
        },
        { rootMargin: "0px 0px -2% 0px" },
      );
      const observe = () =>
        document
          .querySelectorAll(
            ".inside .reveal, .inside h2, .inside .tile, .inside .feature-img",
          )
          .forEach((el) => observer.observe(el));
      const changes = new MutationObserver(() => {
        for (const [node, animation] of animations) {
          if (!node.isConnected) {
            observer.unobserve(node);
            animation.cancel();
            animations.delete(node);
          }
        }
        observe();
      });
      const page = document.querySelector(".inside");
      if (page) changes.observe(page, { childList: true, subtree: true });
      observe();
      stop = () => {
        animations.forEach((a) => a.cancel());
        observer.disconnect();
        changes.disconnect();
        lenis.destroy();
      };
    }
    start();
    pref.addEventListener("change", start);
    return () => {
      stop();
      pref.removeEventListener("change", start);
    };
  }, []);
  return null;
}

export function Filter({
  labels,
  groups,
  children,
}: {
  labels: string[];
  groups: string[];
  children: ReactNode[];
}) {
  const [active, choose] = useState("All");
  return (
    <>
      <div className="filters" role="group" aria-label="Filter results">
        {["All", ...labels].map((label) => (
          <button
            key={label}
            aria-pressed={active === label}
            onClick={() => choose(label)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="catalog-grid">
        {children.map((child, i) =>
          active === "All" || groups[i] === active ? child : null,
        )}
      </div>
    </>
  );
}

export function Gallery({
  images,
  title,
  preview = false,
}: {
  images: Art[];
  title: string;
  preview?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, set] = useState(0);
  const [playing, play] = useState(false);
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(
      () => set((i) => (i + 1) % images.length),
      3200,
    );
    return () => clearInterval(timer);
  }, [playing, images.length]);
  function move(by: number) {
    play(false);
    set((i) => (i + by + images.length) % images.length);
  }
  return (
    <>
      {preview ? (
        <div className="preview-controls">
          <button
            aria-label={"Play " + title + " slideshow"}
            onClick={() => {
              set(0);
              setOpened(true);
              dialog.current?.showModal();
              play(true);
            }}
          >
            <Play size={16} />
          </button>
          <button
            aria-label={"Expand " + title + " preview"}
            onClick={() => {
              set(0);
              setOpened(true);
              dialog.current?.showModal();
            }}
          >
            <Maximize2 size={16} />
          </button>
        </div>
      ) : (
        <div className="gallery">
          {images.map((img, i) => (
            <button
              key={img}
              className="feature-img"
              aria-label={"Expand " + title + " image " + (i + 1)}
              onClick={() => {
                set(i);
                setOpened(true);
                dialog.current?.showModal();
              }}
            >
              <Image src={art[img]} alt="" width={700} height={430} />
              <Maximize2 />
            </button>
          ))}
        </div>
      )}
      <dialog
        onClose={() => {
          play(false);
          setOpened(false);
        }}
        data-lenis-prevent
        ref={dialog}
        aria-label={title}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          {opened && (
            <Image
              key={images[index]}
              src={art[images[index]]}
              alt={title + " preview " + (index + 1)}
              width={1200}
              height={800}
            />
          )}
          <div className="viewer">
            <button
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              onClick={() => play(!playing)}
            >
              {playing ? <Pause /> : <Play />}
            </button>
            <button aria-label="Previous image" onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
            <span aria-live="polite">
              {index + 1} / {images.length}
            </span>
            <button aria-label="Next image" onClick={() => move(1)}>
              <ChevronRight />
            </button>
            <button
              aria-label="Close preview"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
