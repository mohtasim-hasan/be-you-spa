const contactForm = document.querySelector(".contact-form");

function initFormPlaceholder() {
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
  });
}

function initPageMotion() {
  if (!window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ duration: 0.56, ease: "power2.out" });

  const mm = gsap.matchMedia();

  mm.add(
    { reduceMotion: "(prefers-reduced-motion: reduce)" },
    (context) => {
      const { reduceMotion } = context.conditions;
      const heroItems = gsap.utils.toArray(".contact-hero .eyebrow, .contact-hero h1, .contact-hero p:not(.eyebrow)");
      const revealItems = gsap.utils.toArray(".contact-info, .contact-form, .contact-locations article");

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

initFormPlaceholder();
initPageMotion();
