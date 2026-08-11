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
      const heroItems = gsap.utils.toArray(".page-hero .eyebrow, .page-hero h1, .page-hero p:not(.eyebrow)");
      const revealItems = gsap.utils.toArray(".story-copy, .story-image, .about-pillar-grid article, .values-panel, .cta-panel");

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
        batchMax: 5,
        onEnter: (batch) => {
          gsap.to(batch, { autoAlpha: 1, y: 0, stagger: 0.07, overwrite: true });
        }
      });

      if (isDesktop) {
        gsap.fromTo(
          ".story-image img",
          { scale: 1.05 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".story-section",
              start: "top bottom",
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
