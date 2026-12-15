interface EducationCardElements {
  title: HTMLElement | null;
  year: HTMLElement | null;
  school: HTMLElement | null;
  description: HTMLElement | null;
}

function getCardElements(card: HTMLElement): EducationCardElements {
  return {
    title: card.querySelector<HTMLElement>(".education-title"),
    year: card.querySelector<HTMLElement>(".education-year"),
    school: card.querySelector<HTMLElement>(".education-school"),
    description: card.querySelector<HTMLElement>(".education-description"),
  };
}

function applyActiveCardStyles(card: HTMLElement): void {
  const { title, year, school, description } = getCardElements(card);
  if (title) title.style.transform = "translateX(5px)";
  if (year) {
    year.style.backgroundColor = "black";
    year.style.color = "white";
  }
  if (school) school.style.transform = "translateX(-5px)";
  if (description) {
    description.style.transform = "translateY(-3px)";
    description.style.opacity = "1";
  }
}

function resetCardStyles(card: HTMLElement): void {
  const { title, year, school, description } = getCardElements(card);
  if (title) title.style.transform = "";
  if (year) {
    year.style.backgroundColor = "";
    year.style.color = "";
  }
  if (school) school.style.transform = "";
  if (description) {
    description.style.transform = "";
    description.style.opacity = "";
  }
}

export function initializeEducationCards(): void {
  const educationCards = document.querySelectorAll<HTMLElement>(
    "#education .education-card",
  );

  const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

  educationCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.05}s`;

    if (!isTouchDevice) {
      card.addEventListener("mouseenter", () => {
        card.style.zIndex = "10";
        applyActiveCardStyles(card);
      });

      card.addEventListener("mouseleave", () => {
        setTimeout(() => {
          card.style.zIndex = "";
        }, 300);
        resetCardStyles(card);
      });
    } else {
      card.addEventListener("click", () => {
        educationCards.forEach((otherCard) => {
          if (otherCard !== card) {
            otherCard.classList.remove("active-touch");
            resetCardStyles(otherCard);
          }
        });

        card.classList.toggle("active-touch");
        const isActive = card.classList.contains("active-touch");

        if (isActive) {
          card.style.transform = "translateY(-8px)";
          card.style.boxShadow = "12px 12px 0 rgba(0, 0, 0, 0.2)";
          card.style.zIndex = "10";
          applyActiveCardStyles(card);
        } else {
          card.style.transform = "";
          card.style.boxShadow = "";
          card.style.zIndex = "";
          resetCardStyles(card);
        }
      });

      card.addEventListener("touchstart", () => {
        card.style.transition = "transform 0.2s ease";
      });

      card.addEventListener("touchend", () => {
        card.style.transition =
          "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
      });
    }
  });

  initializeEducationScroll();
}

function initializeEducationScroll(): void {
  const educationCards = document.querySelectorAll<HTMLElement>(
    "#education .education-card",
  );

  if ("IntersectionObserver" in window) {
    const educationObserver = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          } else {
            entry.target.classList.remove("in-view");
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    );

    educationCards.forEach((card) => {
      card.classList.add("scroll-animate");
      educationObserver.observe(card);
    });
  } else {
    educationCards.forEach((card) => {
      card.classList.add("in-view");
    });
  }
}
