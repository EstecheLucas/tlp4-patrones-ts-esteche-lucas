import type { ISubscriber } from "../interfaces/ISubscriber.js";

export class Student implements ISubscriber {
  constructor(private name: string) {}

  update(task: string): void {
    console.log(` ${this.name} recibió tarea: ${task}`);
  }
}
