export function initializeProjectCards(): void {
  const projectCards = document.querySelectorAll<HTMLElement>(
    "#projects .project-card",
  );

  function detectTouchDevice(): boolean {
    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;

    if (isTouchDevice) {
      document.body.classList.add("touch-device");
    } else {
      document.body.classList.add("no-touch-device");
    }

    return isTouchDevice;
  }

  detectTouchDevice();

  projectCards.forEach((card) => {
    const tiltContainer = card.querySelector<HTMLElement>(
      ".project-tilt-container",
    );

    if (tiltContainer) {
      card.addEventListener("mousemove", (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const percentX = (x - centerX) / centerX;
        const percentY = (y - centerY) / centerY;

        tiltContainer.style.transform = `perspective(1200px) rotateX(${percentY * -16}deg) rotateY(${percentX * 16}deg) scale3d(1.035, 1.035, 1.035)`;
        tiltContainer.style.transition =
          "transform 0.5s cubic-bezier(0.23,1,0.32,1)";
      });

      card.addEventListener("mouseleave", () => {
        tiltContainer.style.transform =
          "perspective(1200px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
      });
    }
  });

  initializeProjectScroll();
}

function initializeProjectScroll(): void {
  const projectCards = document.querySelectorAll<HTMLElement>(
    "#projects .project-card",
  );
  const isTouchDevice = document.body.classList.contains("touch-device");

  if ("IntersectionObserver" in window) {
    const projectObserver = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");

            if (isTouchDevice) {
              const content =
                entry.target.querySelector<HTMLElement>(".project-content");
              const image =
                entry.target.querySelector<HTMLElement>(".project-image");
              const number =
                entry.target.querySelector<HTMLElement>(".project-number");
              const tiltContainer = entry.target.querySelector<HTMLElement>(
                ".project-tilt-container",
              );

              if (content) content.classList.add("animated");
              if (image) image.classList.add("animated");
              if (number) number.classList.add("animated");
              if (tiltContainer) tiltContainer.classList.add("animated");
            } else {
              const container = entry.target.querySelector<HTMLElement>(
                ".project-tilt-container",
              );
              const content =
                entry.target.querySelector<HTMLElement>(".project-content");
              const image =
                entry.target.querySelector<HTMLElement>(".project-image");
              const number =
                entry.target.querySelector<HTMLElement>(".project-number");
              const pattern =
                entry.target.querySelector<HTMLElement>(".project-pattern");

              if (container) container.classList.add("animated");
              if (content) content.classList.add("animated");
              if (image) image.classList.add("animated");
              if (number) number.classList.add("animated");
              if (pattern) pattern.classList.add("animated");
            }
          } else {
            entry.target.classList.remove("in-view");

            const elements = entry.target.querySelectorAll(".animated");
            elements.forEach((el) => {
              el.classList.remove("animated");
            });
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    projectCards.forEach((card) => {
      card.classList.add("scroll-animate");
      projectObserver.observe(card);
    });
  } else {
    projectCards.forEach((card) => {
      card.classList.add("in-view");
    });
  }
}
