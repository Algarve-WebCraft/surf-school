"use strict";

let gsap;
let ScrollTrigger;
let beachCallContext;

const swellLines = { "nw-small": 1, "nw-medium": 2, "nw-big": 3, s: 3 };

document.addEventListener("astro:page-load", async () => {
  beachCallContext?.revert();
  beachCallContext = null;

  const map = document.querySelector(".coast-map");
  const steps = document.querySelectorAll("[data-call-step]");
  if (!map || !steps.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  if (!gsap) {
    let DrawSVGPlugin;
    [{ gsap }, { ScrollTrigger }, { DrawSVGPlugin }] = await Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("gsap/DrawSVGPlugin"),
    ]);
    gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
  }

  beachCallContext = gsap.context(() => {
    const beaches = map.querySelectorAll(".coast-map__beach");
    const winds = map.querySelectorAll(".coast-map__wind");
    const swells = map.querySelectorAll(".coast-map__swell");
    let currentSwell = "";

    gsap.set(map.querySelectorAll(".coast-map__loop"), { drawSVG: "0%", opacity: 1 });

    function setState(index) {
      const step = steps[index]?.dataset;
      const on = step ? step.beaches.split(" ") : [];
      const heavy = step?.heavy ? step.heavy.split(" ") : [];

      beaches.forEach((beach) => {
        const id = beach.dataset.beach;
        const isOn = on.includes(id);

        gsap.to(beach, { opacity: !step || isOn ? 1 : 0.35, duration: 0.6, overwrite: "auto" });
        gsap.to(beach.querySelector(".coast-map__loop"), {
          drawSVG: isOn ? "100%" : "0%",
          strokeWidth: heavy.includes(id) ? 9 : 5,
          duration: 0.6,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      });

      const wind = step?.wind ?? "";
      winds.forEach((group) => {
        const isOn = group.dataset.wind === wind;
        gsap.to(group, { opacity: isOn ? 1 : 0, duration: isOn ? 0.1 : 0.3, overwrite: "auto" });
        if (isOn) {
          gsap.fromTo(
            group.querySelectorAll("path"),
            { drawSVG: "0%" },
            { drawSVG: "100%", duration: 0.5, stagger: 0.2, ease: "power2.out", overwrite: "auto" },
          );
        }
      });

      const swell = step?.swell ?? "";
      if (swell !== currentSwell) {
        currentSwell = swell;
        swells.forEach((group) => {
          const isOn = group.dataset.swell === swell.split("-")[0];
          const from = group.dataset.swell === "nw" ? { x: -40, y: -40 } : { x: 0, y: 40 };
          gsap.to(group, { opacity: isOn ? 1 : 0, duration: 0.3, overwrite: "auto" });
          group.querySelectorAll(".coast-map__swell-line").forEach((line, i) => {
            const isShown = isOn && i < swellLines[swell];
            if (isShown) {
              gsap.fromTo(
                line,
                { ...from, opacity: 0 },
                { x: 0, y: 0, opacity: 1, duration: 0.6, delay: i * 0.1, ease: "power2.out", overwrite: "auto" },
              );
            } else {
              gsap.to(line, { opacity: 0, duration: 0.3, overwrite: "auto" });
            }
          });
        });
      }
    }

    steps.forEach((step, index) => {
      ScrollTrigger.create({
        trigger: step,
        start: "top 70%",
        onEnter: () => setState(index),
        onLeaveBack: () => setState(index - 1),
      });
    });
  });
});
