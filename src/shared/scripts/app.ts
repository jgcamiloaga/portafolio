import { initializeNavigation } from "./navigation.ts";
import { initializeSmoothScrolling } from "./smoothScroll.ts";
import { initializeScrollAnimations } from "./scrollAnimations.ts";
import { initializeScrollTopButton } from "./scrollToTop.ts";
import { createParticles } from "./particles.ts";

function initApp(): void {
  initializeNavigation();
  initializeSmoothScrolling();
  initializeScrollAnimations();
  createParticles();
  initializeScrollTopButton();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
