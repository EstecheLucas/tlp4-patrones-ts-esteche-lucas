import { NotifierFactory } from "./clases/NotifierFactory.js";

export function runFactory() {
  const email = NotifierFactory.create("email");
  email.send("test@example.com", "Hola por Email!");

  const sms = NotifierFactory.create("sms");
  sms.send("1234567890", "Hola por SMS!");

  const whatsapp = NotifierFactory.create("whatsapp");
  whatsapp.send("0987654321", "Hola por WhatsApp!");
}
