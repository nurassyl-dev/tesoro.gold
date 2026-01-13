function updateBadges() {
  const cart = Storage.getCart();
  const favs = Storage.getFavs();
  const cartCount = cart.reduce((sum, item) => sum + (item.qty || 1), 0);

  const cartEl = document.getElementById("cartCount");
  const favEl = document.getElementById("favCount");

  if (cartEl) {
    cartEl.textContent = cartCount;
    cartEl.classList.toggle("hidden", cartCount === 0);
  }

  if (favEl) {
    favEl.textContent = favs.length;
    favEl.classList.toggle("hidden", favs.length === 0);
  }
}

function updateFooterYear() {
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

function initHeaderScroll() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  const onScroll = () => {
    const isScrolled = window.scrollY > 50;
    header.classList.toggle("header-scrolled", isScrolled);
    header.classList.toggle("bg-transparent", !isScrolled);
    header.classList.toggle("py-5", !isScrolled);
    header.classList.toggle("py-3", isScrolled);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initScrollTop() {
  const button = document.getElementById("scrollTopBtn");
  if (!button) return;

  const onScroll = () => {
    button.classList.toggle("hidden", window.scrollY <= 500);
  };

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

let revealObserver = null;

function initReveal() {
  const autoSelectors = [
    "main section:not(.hero-section)",
    "main .card-luxury",
    "main .bg-card"
  ];

  document.querySelectorAll(autoSelectors.join(",")).forEach((el) => {
    if (!el.classList.contains("reveal")) {
      el.classList.add("reveal");
    }
  });

  const canRevealContainers = window.matchMedia("(min-width: 768px)").matches;
  if (canRevealContainers) {
    document.querySelectorAll("main .container").forEach((el) => {
      if (el.closest(".hero-section")) return;
      if (!el.classList.contains("reveal")) {
        el.classList.add("reveal");
      }
    });
  }

  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );
  }

  elements.forEach((el) => {
    if (el.dataset.revealObserved === "true") return;
    el.dataset.revealObserved = "true";
    revealObserver.observe(el);
  });

  const revealIfInView = () => {
    const viewHeight = window.innerHeight || document.documentElement.clientHeight;
    elements.forEach((el) => {
      if (el.classList.contains("visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= viewHeight) return;
      el.classList.add("visible");
      if (revealObserver) {
        revealObserver.unobserve(el);
      }
    });
  };

  requestAnimationFrame(revealIfInView);
  setTimeout(revealIfInView, 300);
}

function initMobileMenu() {
  const menu = document.getElementById("mobileMenu");
  const toggle = document.getElementById("mobileMenuToggle");
  if (!menu || !toggle) return;

  const closeButtons = menu.querySelectorAll("[data-mobile-close]");
  const links = menu.querySelectorAll("[data-mobile-link]");

  const openMenu = () => {
    menu.classList.add("is-open");
    document.body.classList.add("mobile-menu-open");
    toggle.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-hidden", "false");
  };

  const closeMenu = () => {
    menu.classList.remove("is-open");
    document.body.classList.remove("mobile-menu-open");
    toggle.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-hidden", "true");
  };

  toggle.addEventListener("click", () => {
    if (menu.classList.contains("is-open")) {
      closeMenu();
      return;
    }
    openMenu();
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeMenu);
  });

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || link.target === "_blank" || link.hasAttribute("download")) {
        closeMenu();
        return;
      }

      event.preventDefault();
      closeMenu();
      window.location.href = href;
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!menu.classList.contains("is-open")) return;
    closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth < 1024) return;
    if (!menu.classList.contains("is-open")) return;
    closeMenu();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateBadges();
  updateFooterYear();
  initHeaderScroll();
  initScrollTop();
  initReveal();
  initMobileMenu();
});
