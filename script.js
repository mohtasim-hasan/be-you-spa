const concerns = {
  wrinkles: {
    title: "Wrinkles and Fine Lines",
    description: "Focused treatments that support firmness, texture, and a smoother-looking skin surface.",
    treatments: ["Microneedling", "Chemical Peel", "Botox / Fillers"]
  },
  acne: {
    title: "Acne",
    description: "Clarifying options that target congestion, inflammation, and breakouts with a measured treatment plan.",
    treatments: ["Blue Light LED", "Chemical Peel", "Skincare Routine"]
  },
  "dark-circles": {
    title: "Dark Circles and Puffiness",
    description: "Refreshing treatments for tired-looking under-eyes, dull tone, and visible puffiness.",
    treatments: ["Red Light Therapy", "Vitamin C Facial", "Fillers"]
  },
  cellulite: {
    title: "Cellulite",
    description: "Body-focused support for texture, circulation, and a smoother-looking contour.",
    treatments: ["TRILIPO", "Red Light Therapy", "Body Sculpting"]
  },
  rosacea: {
    title: "Rosacea",
    description: "Gentler care paths for redness-prone skin, visible irritation, and compromised texture.",
    treatments: ["Silk Mask Facial", "EMS", "Skin Consultation"]
  }
};

const chips = document.querySelectorAll(".chip");
const matchTitle = document.querySelector("#match-title");
const matchDescription = document.querySelector("#match-description");
const matchTags = document.querySelector("#match-tags");
const matchPanel = document.querySelector(".match-panel");

function renderConcern(key) {
  const concern = concerns[key];
  if (!concern) return;

  matchTitle.textContent = concern.title;
  matchDescription.textContent = concern.description;
  matchTags.innerHTML = concern.treatments.map((treatment) => `<span>${treatment}</span>`).join("");

  if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.fromTo(
      matchPanel,
      { autoAlpha: 0.55, y: 10 },
      { autoAlpha: 1, y: 0, duration: 0.34, ease: "power2.out" }
    );
    // Enhanced tag pop-in with scale
    gsap.fromTo(
      "#match-tags span",
      { autoAlpha: 0, y: 8, scale: 0.85 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.32, stagger: 0.06, ease: "power2.out" }
    );
  }
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });

    chip.classList.add("active");
    chip.setAttribute("aria-selected", "true");
    renderConcern(chip.dataset.concern);

    // Chip press spring
    if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(chip,
        { scale: 0.94 },
        { scale: 1, duration: 0.3, ease: "back.out(1.7)" }
      );
    }
  });
});

function initAnimations() {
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

      if (reduceMotion) {
        gsap.set("[data-hero-item], [data-reveal], .treatment-card, .trust-item, .about-copy, .pillar, .gallery-row figure, .cta-panel", { clearProps: "all" });
        return;
      }

      /* ─── HERO SECTION ─── */
      const heroTimeline = gsap.timeline({
        defaults: { duration: 0.58, ease: "power2.out" }
      });

      heroTimeline
        .from("[data-hero-item]", { autoAlpha: 0, y: 28, stagger: 0.12 })
        .fromTo(".avatar-group img",
          { scale: 1 },
          { scale: 1.06, duration: 0.25, stagger: 0.1, yoyo: true, repeat: 1, ease: "sine.inOut" },
          "-=0.2"
        );

      // Hero content parallax drift on scroll (desktop)
      if (isDesktop) {
        gsap.to(".hero-content", {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.6
          }
        });
      }

      /* ─── GENERAL DATA-REVEAL BATCH ─── */
      gsap.set("[data-reveal]", { autoAlpha: 0, y: 24 });

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 84%",
        once: true,
        batchMax: 6,
        onEnter: (batch) => {
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.08,
            overwrite: true
          });
        }
      });

      /* ─── TREATMENT CARDS (wave entrance) ─── */
      const treatmentCards = gsap.utils.toArray(".treatment-card");
      treatmentCards.forEach((card, i) => {
        gsap.set(card, { autoAlpha: 0, y: i % 2 === 0 ? 30 : 40 });
      });

      ScrollTrigger.batch(".treatment-card", {
        start: "top 84%",
        once: true,
        batchMax: 3,
        onEnter: (batch) => {
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            overwrite: true
          });
        }
      });

      /* ─── TRUST STRIP (entrance + counter pop + label stagger) ─── */
      const trustItems = gsap.utils.toArray(".trust-item");
      gsap.set(trustItems, { autoAlpha: 0, y: 20 });
      gsap.set(".trust-item span", { autoAlpha: 0, y: 8 });

      ScrollTrigger.batch(".trust-item", {
        start: "top 86%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.12,
            overwrite: true,
            onComplete: () => {
              // Labels fade in after numbers land
              gsap.to(".trust-item span", {
                autoAlpha: 1,
                y: 0,
                duration: 0.35,
                stagger: 0.15,
                ease: "power2.out"
              });
            }
          });
        }
      });

      // Counter animation with scale pop on complete
      const counters = document.querySelectorAll("[data-count]");
      counters.forEach((counter) => {
        const target = Number(counter.dataset.count);
        if (!Number.isFinite(target)) return;

        const hasPlus = counter.textContent.includes("+");
        const hasPercent = counter.textContent.includes("%");
        const state = { value: 0 };

        gsap.to(state, {
          value: target,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: counter,
            start: "top 86%",
            once: true
          },
          onUpdate: () => {
            counter.textContent = `${Math.round(state.value)}${hasPlus ? "+" : ""}${hasPercent ? "%" : ""}`;
          },
          onComplete: () => {
            // Scale pop when counter finishes
            gsap.fromTo(counter,
              { scale: 1.12 },
              { scale: 1, duration: 0.25, ease: "back.out(2)" }
            );
          }
        });
      });

      /* ─── ABOUT SECTION (copy from left + pillar cascade + icon float) ─── */
      const aboutCopy = document.querySelector(".about-copy");
      if (aboutCopy) {
        gsap.set(aboutCopy, { autoAlpha: 0, x: -30 });
        ScrollTrigger.create({
          trigger: aboutCopy,
          start: "top 84%",
          once: true,
          onEnter: () => {
            gsap.to(aboutCopy, {
              autoAlpha: 1,
              x: 0,
              duration: 0.6,
              ease: "power2.out"
            });
          }
        });
      }

      // Pillar cascade with random stagger
      const pillars = gsap.utils.toArray(".pillar");
      gsap.set(pillars, { autoAlpha: 0, y: 20, scale: 0.97 });

      ScrollTrigger.batch(".pillar", {
        start: "top 84%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: { amount: 0.4, from: "random" },
            overwrite: true,
            onComplete: () => {
              // Continuous icon float — staggered durations for organic feel
              gsap.utils.toArray(".pillar img").forEach((icon, i) => {
                gsap.to(icon, {
                  y: -4,
                  duration: 2.5 + i * 0.3,
                  ease: "sine.inOut",
                  yoyo: true,
                  repeat: -1,
                  delay: i * 0.2
                });
              });
            }
          });
        }
      });

      /* ─── TESTIMONIALS (horizontal scroll on desktop) ─── */
      if (isDesktop) {
        const track = document.querySelector("#testimonial-track");
        if (track) {
          gsap.to(track, {
            x: () => -(track.scrollWidth - track.parentElement.offsetWidth),
            ease: "none",
            scrollTrigger: {
              trigger: ".testimonials",
              start: "center center",
              end: () => `+=${track.scrollWidth - track.parentElement.offsetWidth}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true
            }
          });
        }
      }

      /* ─── GALLERY (clip-path reveal + parallax) ─── */
      const galleryFigures = gsap.utils.toArray(".gallery-row figure");
      gsap.set(galleryFigures, { clipPath: "inset(100% 0 0 0)" });

      ScrollTrigger.batch(".gallery-row figure", {
        start: "top 85%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            clipPath: "inset(0% 0 0 0)",
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.inOut",
            overwrite: true
          });
        }
      });

      // Gallery parallax (desktop)
      if (isDesktop) {
        galleryFigures.forEach((figure, index) => {
          gsap.to(figure, {
            y: index % 2 === 0 ? -24 : 24,
            ease: "none",
            scrollTrigger: {
              trigger: ".gallery-preview",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9
            }
          });
        });
      }

      /* ─── BOOKING CTA (scale entrance + shimmer + float) ─── */
      const ctaPanel = document.querySelector(".cta-panel");
      if (ctaPanel) {
        gsap.set(ctaPanel, { autoAlpha: 0, scale: 0.96 });
        ScrollTrigger.create({
          trigger: ctaPanel,
          start: "top 84%",
          once: true,
          onEnter: () => {
            gsap.to(ctaPanel, {
              autoAlpha: 1,
              scale: 1,
              duration: 0.55,
              ease: "power2.out",
              onComplete: () => {
                // Trigger CSS shimmer sweep
                ctaPanel.classList.add("shimmer-active");

                // Gentle button float — offset durations per button
                gsap.utils.toArray(".cta-panel .button").forEach((btn, i) => {
                  gsap.to(btn, {
                    y: -2,
                    duration: 2 + i * 0.4,
                    ease: "sine.inOut",
                    yoyo: true,
                    repeat: -1,
                    delay: 0.3 + i * 0.2
                  });
                });
              }
            });
          }
        });
      }

      return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    }
  );

  window.addEventListener("load", () => ScrollTrigger.refresh());
}

initAnimations();
