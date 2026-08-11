function initPageMotion() {
  if (!window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ duration: 0.56, ease: "power2.out" });

  const mm = gsap.matchMedia();

  mm.add(
    { reduceMotion: "(prefers-reduced-motion: reduce)" },
    (context) => {
      const { reduceMotion } = context.conditions;
      const heroItems = gsap.utils.toArray(".concerns-hero .eyebrow, .concerns-hero h1, .concerns-hero p:not(.eyebrow)");
      const rows = gsap.utils.toArray(".concern-row");
      const notePanel = gsap.utils.toArray(".note-panel");

      if (reduceMotion) {
        gsap.set([...heroItems, ...rows, ...notePanel], { autoAlpha: 1, y: 0, clearProps: "transform" });
        return;
      }

      /* Hero entrance */
      gsap.timeline({ defaults: { duration: 0.52, ease: "power2.out" } })
        .from(heroItems, { autoAlpha: 0, y: 22, stagger: 0.08 });

      /* Concern rows – slide in from left / right alternating */
      rows.forEach((row, i) => {
        const isFlipped = row.classList.contains("concern-row--flipped");
        const xStart = isFlipped ? 40 : -40;

        gsap.set(row, { autoAlpha: 0, x: xStart });

        ScrollTrigger.create({
          trigger: row,
          start: "top 85%",
          once: true,
          onEnter: () => {
            gsap.to(row, { autoAlpha: 1, x: 0, duration: 0.65, ease: "power2.out" });
          }
        });
      });

      /* Note panel */
      gsap.set(notePanel, { autoAlpha: 0, y: 24 });
      ScrollTrigger.batch(notePanel, {
        start: "top 84%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, { autoAlpha: 1, y: 0, stagger: 0.07, overwrite: true });
        }
      });

      window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    }
  );
}


initPageMotion();
