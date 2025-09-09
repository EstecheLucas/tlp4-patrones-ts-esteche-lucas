import { Professor } from "./clases/Professor.js";
import { Student } from "./clases/Student.js";

export function runObserver() {
  const prof = new Professor();
  const s1 = new Student("Ana");
  const s2 = new Student("Lucas");

  prof.subscribe(s1);
  prof.subscribe(s2);

  prof.publish("Tarea 1: Leer capítulo 1");

  prof.unsubscribe(s2);

  prof.publish("Tarea 2: Resolver ejercicios 2 y 3");
}
