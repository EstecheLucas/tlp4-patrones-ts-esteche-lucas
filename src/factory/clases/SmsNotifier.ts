import type { INotifier } from "../interfaces/INotifier.js";

export class SmsNotifier implements INotifier {
  send(to: string, message: string): void {
    if (!/^[0-9]{10,15}$/.test(to)) throw new Error("Número SMS inválido");
    console.log(`Enviando SMS a ${to}: ${message}`);
  }
}
