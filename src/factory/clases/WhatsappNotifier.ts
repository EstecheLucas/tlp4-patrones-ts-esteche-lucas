import type { INotifier } from "../interfaces/INotifier.js";

export class WhatsappNotifier implements INotifier {
  send(to: string, message: string): void {
    if (!/^[0-9]{10,15}$/.test(to)) throw new Error("Número WhatsApp inválido");
    console.log(`Enviando WhatsApp a ${to}: ${message}`);
  }
}
