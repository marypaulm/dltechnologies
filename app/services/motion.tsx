"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function ServicesMotion() {
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const scroll = new Lenis({ autoRaf: true, anchors: true });
      scroll.on("scroll", ScrollTrigger.update);
      gsap.from(".services-intro h1, .services-intro p", {
        x: -10,
        scale: 0.975,
        transformOrigin: "left center",
        duration: 0.85,
        stagger: 0.13,
        ease: "power3.out",
      });
      gsap.from(".constellation circle", {
        opacity: 0,
        stagger: 0.065,
        duration: 0.75,
      });
      gsap.to(".constellation", {
        yPercent: 12,
        scrollTrigger: {
          trigger: ".services-intro",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".trace", {
        strokeDashoffset: -1044,
        duration: 4.8,
        ease: "power1.inOut",
      });
      gsap.utils.toArray<HTMLElement>(".capability").forEach((section, i) => {
        const copy = section.querySelector(".capability-copy");
        const frame = section.querySelector(".capability-image");
        const art = section.querySelector("img");
        const side = i % 2 === 0 ? 1 : -1;
        gsap.from(copy, {
          x: () => side * (window.innerWidth > 850 ? -56 : -18),
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: copy,
            start: "top 94%",
            toggleActions: "restart none restart none",
          },
        });
        gsap.from(section.querySelectorAll("li"), {
          y: 10,
          opacity: 0,
          stagger: 0.055,
          duration: 0.45,
          scrollTrigger: {
            trigger: section.querySelector("ul"),
            start: "top 97%",
            toggleActions: "restart none restart none",
          },
        });
        gsap.from(frame, {
          clipPath: "inset(0 " + (side === 1 ? "100% 0 0" : "0 0 100%") + ")",
          duration: 1.05,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: frame,
            start: "top 95%",
            toggleActions: "restart none restart none",
          },
        });
        gsap.fromTo(
          art,
          { yPercent: -5, scale: 1.12 },
          {
            yPercent: 5,
            scale: 1.12,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.55,
            },
          },
        );
      });
      gsap.from(".services-end h2,.services-end p,.services-end .actions", {
        y: 32,
        stagger: 0.1,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-end",
          start: "top 90%",
          toggleActions: "restart none restart none",
        },
      });
      return () => scroll.destroy();
    });
    return () => media.revert();
  }, []);
  return null;
}
