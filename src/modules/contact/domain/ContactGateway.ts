import type { ContactMessage } from "./ContactMessage.ts";

export interface ContactGateway {
  send(message: ContactMessage): Promise<void>;
}
