function initPageMotion() {
  if (!window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ duration: 0.56, ease: "power2.out" });

  const mm = gsap.matchMedia();

  mm.add(
    {
      reduceMotion: "(prefers-reduced-motion: reduce)",
      isDesktop: "(min-width: 800px)"
    },
    (context) => {
      const { reduceMotion, isDesktop } = context.conditions;
      const heroItems = gsap.utils.toArray(".detail-hero-copy .eyebrow, .detail-hero-copy h1, .detail-hero-copy p, .detail-actions a, .detail-hero-image");
      const revealItems = gsap.utils.toArray(".quick-card, .detail-content > section, .benefit-grid article, .aftercare-panel, .related-grid a");

      if (reduceMotion) {
        gsap.set([...heroItems, ...revealItems], { autoAlpha: 1, y: 0, clearProps: "transform" });
        return;
      }

      gsap.timeline({ defaults: { duration: 0.52, ease: "power2.out" } })
        .from(heroItems, { autoAlpha: 0, y: 22, stagger: 0.07 });

      gsap.set(revealItems, { autoAlpha: 0, y: 24 });

      ScrollTrigger.batch(revealItems, {
        start: "top 84%",
        once: true,
        batchMax: 5,
        onEnter: (batch) => {
          gsap.to(batch, { autoAlpha: 1, y: 0, stagger: 0.07, overwrite: true });
        }
      });

      if (isDesktop) {
        gsap.fromTo(
          ".detail-hero-image img",
          { scale: 1.05 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".detail-hero",
              start: "top top",
              end: "bottom top",
              scrub: 0.8
            }
          }
        );
      }

      window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    }
  );
}


initPageMotion();
