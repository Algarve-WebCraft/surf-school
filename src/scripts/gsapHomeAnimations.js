"use strict";

import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(DrawSVGPlugin);

export function gsapOpeningHomeAnimations() {
  const body = document.body;
  const html = document.documentElement;

  if (!body.classList.contains("home")) return;

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.fromTo(
      ".hero__underline path",
      { drawSVG: "0%" },
      { drawSVG: "100%", duration: 0.7, delay: 0.6, stagger: 0.18, ease: "power2.inOut" },
    );
  }

  if (!html.classList.contains("home-intro-pending")) {
    gsap.set(body, { opacity: 1 });
    return;
  }

  gsap.fromTo(
    body,
    { opacity: 0 },
    {
      opacity: 1,
      duration: 2.25,
      delay: 0.35,
      ease: "power4.out",
      onComplete: () => {
        html.classList.remove("home-intro-pending");
        body.classList.add("home-intro-complete");
        sessionStorage.setItem("home-intro-complete", "true");
      },
    },
  );
}
