import type { INotifier } from "../interfaces/INotifier.js";

export class EmailNotifier implements INotifier {
  send(to: string, message: string): void {
    if (!to.includes("@")) throw new Error("Formato de email inválido");
    console.log(`Enviando email a ${to}: ${message}`);
  }
}
