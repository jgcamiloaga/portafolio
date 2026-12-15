import type { ContactGateway } from "../domain/ContactGateway.ts";
import { ContactMessage } from "../domain/ContactMessage.ts";
import { FormspreeContactGateway } from "../infrastructure/FormspreeContactGateway.ts";

export function initializeContactForm(
  gateway: ContactGateway = new FormspreeContactGateway(
    import.meta.env.PUBLIC_FORMSPREE_URL,
  ),
): void {
  const formElement = document.getElementById("contact-form");
  if (!(formElement instanceof HTMLFormElement)) return;
  const contactForm = formElement;

  contactForm.classList.add("scroll-animation", "from-bottom");

  const formGroups = contactForm.querySelectorAll<HTMLElement>(".form-group");

  formGroups.forEach((group, index) => {
    group.classList.add("scroll-animation", "from-left", `delay-${index + 1}`);

    const input = group.querySelector<HTMLInputElement | HTMLTextAreaElement>(
      "input, textarea",
    );
    const label = group.querySelector<HTMLLabelElement>("label");

    if (input && label) {
      if (input.value.trim() !== "") {
        label.classList.add("active");
      }

      input.addEventListener("focus", () => {
        label.classList.add("active");
        input.classList.add("active");
      });

      input.addEventListener("blur", () => {
        if (input.value.trim() === "") {
          label.classList.remove("active");
        }
        input.classList.remove("active");
      });

      if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
        input.addEventListener("touchstart", () => {
          setTimeout(() => {
            label.classList.add("active");
          }, 100);
        });
      }
    }
  });

  contactForm.addEventListener("submit", async (e: SubmitEvent) => {
    e.preventDefault();

    const nameField = contactForm.elements.namedItem("name");
    const emailField = contactForm.elements.namedItem("email");
    const messageField = contactForm.elements.namedItem("message");

    const name = nameField instanceof HTMLInputElement ? nameField.value : "";
    const email = emailField instanceof HTMLInputElement ? emailField.value : "";
    const message =
      messageField instanceof HTMLTextAreaElement ? messageField.value : "";

    const validationMessages = {
      nameRequired:
        contactForm.dataset.errorName ?? "Por favor, ingresa tu nombre.",
      emailInvalid:
        contactForm.dataset.errorEmail ??
        "Por favor, ingresa un correo electrónico válido.",
      messageRequired:
        contactForm.dataset.errorMessage ?? "Por favor, ingresa un mensaje.",
    };
    const invalidFormFallback =
      contactForm.dataset.errorInvalid ??
      "Por favor, verifica los campos del formulario.";
    const sendErrorMessage =
      contactForm.dataset.errorSend ??
      "Hubo un problema al enviar el formulario. Intenta nuevamente.";

    let contactMessage: ContactMessage;
    try {
      contactMessage = ContactMessage.create(
        { name, email, message },
        validationMessages,
      );
    } catch (error) {
      alert(error instanceof Error ? error.message : invalidFormFallback);
      return;
    }

    try {
      await gateway.send(contactMessage);
      contactForm.reset();
      formGroups.forEach((group) => {
        const label = group.querySelector<HTMLLabelElement>("label");
        if (label) label.classList.remove("active");
      });
      const modal = document.getElementById("modal-confirm");
      if (modal) {
        modal.style.display = "flex";
        document.body.style.overflow = "hidden";

        const closeBtn = document.getElementById("modal-close");
        if (closeBtn) closeBtn.focus();
      }
    } catch {
      alert(sendErrorMessage);
    }
  });

  initializeModalClose();
  window.dispatchEvent(new Event("scroll"));
}

function initializeModalClose(): void {
  const modal = document.getElementById("modal-confirm");
  const closeBtn = document.getElementById("modal-close");

  if (!modal || !closeBtn) return;

  function closeModal(): void {
    if (!modal) return;
    modal.style.display = "none";
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", closeModal);

  closeBtn.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
      e.preventDefault();
      closeModal();
    }
  });

  window.addEventListener("keydown", (e: KeyboardEvent) => {
    if (modal.style.display === "flex" && e.key === "Escape") {
      closeModal();
    }
  });

  modal.addEventListener("click", (e: MouseEvent) => {
    if (e.target === modal) {
      closeModal();
    }
  });
}
