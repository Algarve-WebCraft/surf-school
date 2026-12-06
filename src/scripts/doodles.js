"use strict";

let gsap;
let ScrollTrigger;
let doodlesContext;

document.addEventListener("astro:page-load", async () => {
  doodlesContext?.revert();
  doodlesContext = null;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!document.querySelector("[data-draw]")) return;

  if (!gsap) {
    let DrawSVGPlugin;
    [{ gsap }, { ScrollTrigger }, { DrawSVGPlugin }] = await Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("gsap/DrawSVGPlugin"),
    ]);
    gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
  }

  doodlesContext = gsap.context(() => {
    document.querySelectorAll("[data-draw]").forEach((svg) => {
      const strokes = svg.querySelectorAll("path:not(.doodle__fill)");
      const fills = svg.querySelectorAll(".doodle__fill");
      const timeline = gsap.timeline({ scrollTrigger: { trigger: svg, start: "top 85%", once: true } });

      timeline.fromTo(
        strokes,
        { drawSVG: "0%" },
        { drawSVG: "100%", duration: 0.8, stagger: 0.12, ease: "power2.inOut" },
      );
      if (fills.length) timeline.fromTo(fills, { opacity: 0 }, { opacity: 1, duration: 0.4 }, "-=0.3");
    });
  });
});
