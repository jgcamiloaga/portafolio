interface ViewportState {
  isVisible: boolean;
  isCompletelyOutOfView: boolean;
}

export function initializeScrollAnimations(): void {
  const fadeInSections =
    document.querySelectorAll<HTMLElement>(".fade-in-section");

  const fadeObserver = new IntersectionObserver(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        } else {
          entry.target.classList.remove("visible");
        }
      });
    },
    { threshold: 0.05 },
  );

  fadeInSections.forEach((section) => {
    fadeObserver.observe(section);
  });

  handleScrollAnimations();

  window.addEventListener("scroll", () => {
    handleScrollAnimations();
  });

  window.addEventListener("resize", () => {
    handleScrollAnimations();
  });
}

function handleScrollAnimations(): void {
  const scrollAnimations =
    document.querySelectorAll<HTMLElement>(".scroll-animation");
  const sections = document.querySelectorAll<HTMLElement>(".section");
  const isAtBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 24;

  function isInViewport(element: HTMLElement): ViewportState {
    const rect = element.getBoundingClientRect();
    const windowHeight =
      window.innerHeight || document.documentElement.clientHeight;

    const isVisible =
      (rect.top <= windowHeight * 0.9 && rect.bottom >= windowHeight * 0.1) ||
      (isAtBottom && rect.top <= windowHeight);
    const isCompletelyOutOfView = rect.bottom <= 0 || rect.top >= windowHeight;

    return { isVisible, isCompletelyOutOfView };
  }

  scrollAnimations.forEach((animation) => {
    const { isVisible } = isInViewport(animation);

    if (isVisible) {
      animation.classList.add("active");
    } else {
      animation.classList.remove("active");
    }
  });

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const windowHeight =
      window.innerHeight || document.documentElement.clientHeight;

    if (rect.top <= windowHeight * 0.5 && rect.bottom >= windowHeight * 0.5) {
      section.classList.add("in-view");
    } else {
      section.classList.remove("in-view");
    }
  });
}
