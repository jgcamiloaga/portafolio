const LANG_SCROLL_STORAGE_KEY = "portfolio_lang_scroll";

export function restoreLanguageSwitchScroll(): boolean {
  try {
    const rawValue = sessionStorage.getItem(LANG_SCROLL_STORAGE_KEY);
    if (rawValue === null) return false;
    sessionStorage.removeItem(LANG_SCROLL_STORAGE_KEY);

    const savedY = Number(rawValue);
    if (!Number.isFinite(savedY) || savedY < 0) return false;

    window.scrollTo({ top: savedY, behavior: "instant" });
    return true;
  } catch {
    return false;
  }
}

export function initializeNavigation(): void {
  const langLinks = document.querySelectorAll<HTMLAnchorElement>(".lang-link");
  langLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (link.classList.contains("active")) return;
      try {
        sessionStorage.setItem(LANG_SCROLL_STORAGE_KEY, String(window.scrollY));
      } catch {
        // Ignore storage errors in restricted contexts
      }
    });
  });

  const menuToggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
  const navLinks = document.querySelector<HTMLElement>(".nav-links");
  const navLinksItems =
    document.querySelectorAll<HTMLAnchorElement>(".nav-link");
  const body = document.body;

  if (!menuToggle || !navLinks) return;

  const navOverlay = document.createElement("div");
  navOverlay.className = "nav-overlay";
  navOverlay.style.position = "fixed";
  navOverlay.style.top = "0";
  navOverlay.style.left = "0";
  navOverlay.style.width = "100%";
  navOverlay.style.height = "100%";
  navOverlay.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
  navOverlay.style.zIndex = "999";
  navOverlay.style.opacity = "0";
  navOverlay.style.visibility = "hidden";
  navOverlay.style.transition = "all 0.3s ease";
  navOverlay.style.backdropFilter = "blur(3px)";
  body.appendChild(navOverlay);

  const openLabel =
    menuToggle.dataset.openLabel ?? "Abrir menú de navegación";
  const closeLabel =
    menuToggle.dataset.closeLabel ?? "Cerrar menú de navegación";

  function toggleMenu(): void {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.toggle("active");
    const isExpanded = menuToggle.classList.contains("active");

    if (isExpanded) {
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", closeLabel);

      navOverlay.style.visibility = "visible";
      setTimeout(() => {
        navOverlay.style.opacity = "1";
      }, 10);

      navLinks.classList.add("active");

      body.style.overflow = "hidden";

      navLinksItems.forEach((link, index) => {
        link.style.opacity = "0";
        link.style.transform = "translateY(-20px)";

        void link.offsetWidth;

        setTimeout(
          () => {
            link.style.opacity = "1";
            link.style.transform = "translateY(0)";
          },
          100 + index * 50,
        );
      });
    } else {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", openLabel);

      navOverlay.style.opacity = "0";
      setTimeout(() => {
        navOverlay.style.visibility = "hidden";
      }, 300);

      navLinks.classList.remove("active");

      body.style.overflow = "";

      navLinksItems.forEach((link, index) => {
        setTimeout(
          () => {
            link.style.opacity = "0";
            link.style.transform = "translateY(-10px)";
          },
          (navLinksItems.length - index - 1) * 30,
        );
      });

      setTimeout(() => {
        if (!menuToggle.classList.contains("active")) {
          navLinksItems.forEach((link) => {
            link.style.opacity = "";
            link.style.transform = "";
          });
        }
      }, 300);
    }
  }

  menuToggle.addEventListener("click", toggleMenu);

  navLinksItems.forEach((link) => {
    link.addEventListener("click", () => {
      if (menuToggle.classList.contains("active")) {
        toggleMenu();
      }
    });
  });

  navOverlay.addEventListener("click", toggleMenu);

  document.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Escape" && menuToggle.classList.contains("active")) {
      toggleMenu();
    }
  });

  initializeActiveSection(navLinksItems);
}

function initializeActiveSection(
  navLinks: NodeListOf<HTMLAnchorElement>,
): void {
  const sections = document.querySelectorAll<HTMLElement>("section");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - sectionHeight / 3) {
        current = section.getAttribute("id") ?? "";
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active-link");
      link.removeAttribute("aria-current");
      const href = link.getAttribute("href");
      if (href && href.slice(1) === current) {
        link.classList.add("active-link");
        link.setAttribute("aria-current", "page");
      }
    });
  });
}
