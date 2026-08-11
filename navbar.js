(function () {
  const loaderScript = document.currentScript;
  const bookUrl = "https://app.acuityscheduling.com/schedule.php?owner=31871360&appointmentType=category:Service%C2%A0Treatment";
  const navItems = [
    { href: "index.html", label: "Home" },
    { href: "treatments.html", label: "Treatments" },
    { href: "concerns.html", label: "Concerns" },
    { href: "about.html", label: "About" },
    { href: "gallery.html", label: "Gallery" },
    { href: "locations.html", label: "Locations" },
    { href: "contact.html", label: "Contact" }
  ];
  const activePageMap = {
    "": "index.html",
    "treatment-detail.html": "treatments.html"
  };

  function getActivePage() {
    const page = window.location.pathname.split("/").pop() || "index.html";
    return activePageMap[page] || page;
  }

  function renderNavbar() {
    const activePage = getActivePage();
    const links = navItems
      .map((item) => {
        const current = item.href === activePage ? ' aria-current="page"' : "";
        return `<a href="${item.href}"${current}>${item.label}</a>`;
      })
      .join("");

    return `
  <header class="site-header" data-nav>
    <nav class="nav-shell" aria-label="Main navigation">
      <a class="brand" href="index.html" aria-label="Be You Spa home">
        <img src="https://beyou-spa.com/wp-content/uploads/2024/03/Be-You-Spa.png" alt="Be You Spa" class="brand-logo">
      </a>

      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-menu" aria-label="Open menu">
        <span></span>
        <span></span>
        <span></span>
        <span class="sr-only">Menu</span>
      </button>

      <div class="site-menu" id="site-menu">
        ${links}
      </div>

      <div class="nav-actions">
        <a class="phone-link" href="tel:12892790388">(289) 279-0388</a>
        <a class="button button-small" href="${bookUrl}">Book Now</a>
      </div>
    </nav>
  </header>`;
  }

  function mountNavbar() {
    const existingNav = document.querySelector("[data-nav]");
    if (existingNav) return existingNav;

    const mountPoint = document.querySelector("[data-navbar-mount]");
    if (mountPoint) {
      mountPoint.insertAdjacentHTML("afterbegin", renderNavbar());
    } else if (loaderScript && loaderScript.parentElement !== document.head) {
      loaderScript.insertAdjacentHTML("beforebegin", renderNavbar());
    } else {
      document.body.insertAdjacentHTML("afterbegin", renderNavbar());
    }

    return document.querySelector("[data-nav]");
  }

  function initNavbar() {
    const nav = mountNavbar();
    const menuToggle = nav?.querySelector(".menu-toggle");
    const siteMenu = nav?.querySelector("#site-menu");
    if (!nav || !menuToggle || !siteMenu) return;

    function setMenuOpen(isOpen) {
      siteMenu.classList.toggle("is-open", isOpen);
      menuToggle.classList.toggle("is-open", isOpen);
      document.body.classList.toggle("menu-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    }

    menuToggle.addEventListener("click", () => {
      setMenuOpen(!siteMenu.classList.contains("is-open"));
    });

    siteMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    });

    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 1081px)").matches) setMenuOpen(false);
    });
  }

  if (document.readyState === "loading" && (!loaderScript || loaderScript.parentElement === document.head)) {
    document.addEventListener("DOMContentLoaded", initNavbar, { once: true });
  } else {
    initNavbar();
  }
})();
