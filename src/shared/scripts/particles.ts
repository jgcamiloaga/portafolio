export function createParticles(): void {
  const sections = document.querySelectorAll<HTMLElement>(".section");

  sections.forEach((section) => {
    if (!section.querySelector(".particles")) {
      const particles: HTMLDivElement = document.createElement("div");
      particles.className = "particles";
      section.appendChild(particles);

      for (let i = 0; i < 15; i++) {
        const particle: HTMLSpanElement = document.createElement("span");
        particle.className = "particle";

        const posX = Math.random() * 100;
        const posY = Math.random() * 100;

        const size = Math.random() * 10 + 5;

        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;

        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;

        particles.appendChild(particle);
      }
    }
  });
}
