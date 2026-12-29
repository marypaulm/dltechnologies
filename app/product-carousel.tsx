"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { art, ventures } from "./catalog";
import "./product-carousel.css";

const previews = [
  ["opsdesk", art.studio],
  ["learntrack", art.tablet],
  ["datapulse", art.city],
  ["nilipe", art.nilipe],
] as const;

export function ProductCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [last, setLast] = useState(previews.length - 1);

  useEffect(() => {
    const el = track.current!;
    function sync() {
      const stride =
        el.children[1].getBoundingClientRect().left -
        el.children[0].getBoundingClientRect().left;
      if (!stride) return;
      setLast(Math.round((el.scrollWidth - el.clientWidth) / stride));
      setPosition(Math.round(el.scrollLeft / stride));
    }
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    observer.observe(el.children[0]);
    el.addEventListener("scroll", sync);
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", sync);
    };
  }, []);

  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interacting, setInteracting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= 0.35),
      { threshold: 0.35 },
    );
    observer.observe(track.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || interacting || !last) return;
    const el = track.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (
        document.hidden ||
        reduced.matches ||
        el.matches(":focus-within") ||
        document.querySelector('.playback[data-paused="true"]')
      )
        return;
      const next = el.children[(position + 1) % (last + 1)] as HTMLElement;
      el.scrollTo({ left: next.offsetLeft });
    }, 2000);
    return () => window.clearInterval(timer);
  }, [visible, paused, interacting, position, last]);

  function go(index: number) {
    const el = track.current!;
    const target = el.children[(index + last + 1) % (last + 1)] as HTMLElement;
    el.scrollTo({ left: target.offsetLeft });
  }

  return (
    <div
      className="ventures"
      role="region"
      aria-label="Delesoft products"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        go(position + (e.key === "ArrowLeft" ? -1 : 1));
        track.current?.focus({ preventScroll: true });
      }}
    >
      <div className="venture-tools">
        <Link href="/products" className="btn">
          Explore products <ArrowRight />
        </Link>
        <div>
          <button
            className="venture-autoplay"
            aria-label={
              paused ? "Resume product carousel" : "Pause product carousel"
            }
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <button
            aria-label="Previous product"
            onClick={() => go(position - 1)}
          >
            <ChevronLeft size={19} />
          </button>
          <button aria-label="Next product" onClick={() => go(position + 1)}>
            <ChevronRight size={19} />
          </button>
        </div>
      </div>
      <div
        className="venture-track"
        ref={track}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setInteracting(true);
        }}
        onPointerLeave={() => setInteracting(false)}
        onPointerDown={() => setInteracting(true)}
        onPointerUp={(e) => {
          if (e.pointerType !== "mouse") setInteracting(false);
        }}
        onPointerCancel={() => setInteracting(false)}
        tabIndex={0}
        aria-label="Product cards"
        role="group"
      >
        {previews.map(([slug, src]) => {
          const v = ventures.find((item) => item.slug === slug)!;
          return (
            <article key={slug} data-product={slug}>
              <Link className="venture-main" href={"/products/" + slug}>
                <div className="venture-meta">
                  <span>Internal product · {v.category}</span>
                  <b>● {v.status}</b>
                </div>
                <div className="venture-stage">
                  <div className="venture-frame">
                    <div aria-hidden="true">
                      ● ● ● <span>{v.title} / Preview</span>
                    </div>
                    <Image
                      src={src}
                      alt=""
                      width={900}
                      height={550}
                      sizes="(max-width: 740px) 90vw, 510px"
                    />
                    <i>
                      <ArrowUpRight size={18} />
                    </i>
                  </div>
                </div>
                <h3>{v.title}</h3>
                <p>{v.summary}</p>
              </Link>
              <div className="venture-foot">
                <Link
                  className="btn"
                  href={"/contact?topic=" + encodeURIComponent(v.title)}
                  aria-label={"Request brief for " + v.title}
                >
                  Request brief <ArrowRight />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      <div className="venture-pages">
        {previews.slice(0, last + 1).map(([slug], i) => (
          <button
            key={slug}
            aria-label={"Show " + ventures.find((v) => v.slug === slug)?.title}
            aria-current={i === position}
            onClick={() => go(i)}
          />
        ))}
        <span className="sr-only" aria-live={paused ? "polite" : "off"}>
          Slide {position + 1} of {last + 1}
        </span>
      </div>
    </div>
  );
}
