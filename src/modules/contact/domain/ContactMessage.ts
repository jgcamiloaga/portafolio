export interface ContactMessageProps {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationMessages {
  nameRequired: string;
  emailInvalid: string;
  messageRequired: string;
}

const DEFAULT_VALIDATION_MESSAGES: ContactValidationMessages = {
  nameRequired: "Por favor, ingresa tu nombre.",
  emailInvalid: "Por favor, ingresa un correo electrónico válido.",
  messageRequired: "Por favor, ingresa un mensaje.",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class ContactMessage {
  readonly name: string;
  readonly email: string;
  readonly message: string;

  private constructor(name: string, email: string, message: string) {
    this.name = name;
    this.email = email;
    this.message = message;
  }

  static create(
    props: ContactMessageProps,
    messages: ContactValidationMessages = DEFAULT_VALIDATION_MESSAGES,
  ): ContactMessage {
    const trimmedName = props.name.trim();
    if (!trimmedName) {
      throw new Error(messages.nameRequired);
    }

    const trimmedEmail = props.email.trim();
    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      throw new Error(messages.emailInvalid);
    }

    const trimmedMessage = props.message.trim();
    if (!trimmedMessage) {
      throw new Error(messages.messageRequired);
    }

    return new ContactMessage(trimmedName, trimmedEmail, trimmedMessage);
  }

  toFormData(): FormData {
    const formData = new FormData();
    formData.append("name", this.name);
    formData.append("email", this.email);
    formData.append("message", this.message);
    return formData;
  }
}
