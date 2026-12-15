import type { ContactGateway } from "../domain/ContactGateway.ts";
import type { ContactMessage } from "../domain/ContactMessage.ts";

interface FormspreeErrorItem {
  message?: string;
}

interface FormspreeErrorPayload {
  error?: string;
  errors?: FormspreeErrorItem[];
}

export class FormspreeContactGateway implements ContactGateway {
  private readonly endpointUrl: string;

  constructor(endpointUrl: string) {
    this.endpointUrl = endpointUrl;
  }

  async send(message: ContactMessage): Promise<void> {
    if (!this.endpointUrl) {
      throw new Error("El endpoint de contacto no está configurado.");
    }

    const response = await fetch(this.endpointUrl, {
      method: "POST",
      body: message.toFormData(),
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      return;
    }

    let errorMessage = "Error al enviar el formulario.";
    try {
      const data = (await response.json()) as FormspreeErrorPayload;
      if (typeof data.error === "string" && data.error.trim() !== "") {
        errorMessage = data.error;
      } else if (Array.isArray(data.errors) && data.errors.length > 0) {
        const messages = data.errors
          .map((item) => item.message?.trim())
          .filter((msg): msg is string => Boolean(msg));
        if (messages.length > 0) {
          errorMessage = messages.join(", ");
        }
      }
    } catch {
      // Preserve fallback message when error response is not JSON
    }

    throw new Error(errorMessage);
  }
}
