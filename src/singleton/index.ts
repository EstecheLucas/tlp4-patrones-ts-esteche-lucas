import { ConexionDB } from "./clases/ConexionDB.js";

export function runSingleton() {
  const db1 = ConexionDB.getInstance("localhost", 3306, "Lucas");
  db1.conectar();

  const db2 = ConexionDB.getInstance();
  db2.conectar();

  console.log("¿Misma instancia?", db1 === db2);

  db1.desconectar();
}
