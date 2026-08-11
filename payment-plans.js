function initPageMotion() {
  if (!window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ duration: 0.56, ease: "power2.out" });

  const mm = gsap.matchMedia();

  mm.add(
    { reduceMotion: "(prefers-reduced-motion: reduce)" },
    (context) => {
      const { reduceMotion } = context.conditions;
      const heroItems = gsap.utils.toArray(".payment-hero .eyebrow, .payment-hero h1, .payment-hero p:not(.eyebrow)");
      const revealItems = gsap.utils.toArray(".payment-copy, .calculator-shell, .steps-grid article");

      if (reduceMotion) {
        gsap.set([...heroItems, ...revealItems], { autoAlpha: 1, y: 0, clearProps: "transform" });
        return;
      }

      gsap.timeline({ defaults: { duration: 0.52, ease: "power2.out" } })
        .from(heroItems, { autoAlpha: 0, y: 22, stagger: 0.08 });

      gsap.set(revealItems, { autoAlpha: 0, y: 24 });

      ScrollTrigger.batch(revealItems, {
        start: "top 84%",
        once: true,
        batchMax: 4,
        onEnter: (batch) => {
          gsap.to(batch, { autoAlpha: 1, y: 0, stagger: 0.07, overwrite: true });
        }
      });

      window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    }
  );
}


initPageMotion();
