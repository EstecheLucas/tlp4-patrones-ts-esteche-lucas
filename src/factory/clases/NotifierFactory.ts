import type { INotifier } from "../interfaces/INotifier.js";
import type { Channel } from "../interfaces/channel.js";
import { EmailNotifier } from "./EmailNotifier.js";
import { SmsNotifier } from "./SmsNotifier.js";
import { WhatsappNotifier } from "./WhatsappNotifier.js";

export class NotifierFactory {
  static create(channel: Channel): INotifier {
    switch (channel) {
      case "email":
        return new EmailNotifier();
      case "sms":
        return new SmsNotifier();
      case "whatsapp":
        return new WhatsappNotifier();
      default:
        throw new Error("Canal no soportado");
    }
  }
}
