import type { IConexionDB } from "../interfaces/IConexionDB.js";

export class ConexionDB implements IConexionDB {
  private static instance: ConexionDB;
  private conectado: boolean = false;

  private constructor(
    private host: string,
    private puerto: number,
    private usuario: string
  ) {}

  static getInstance(host = "localhost", puerto = 5432, usuario = "admin"): ConexionDB {
    if (!ConexionDB.instance) {
      ConexionDB.instance = new ConexionDB(host, puerto, usuario);
    }
    return ConexionDB.instance;
  }

  conectar(): void {
    if (!this.conectado) {
      console.log(` Conectado a DB en ${this.host}:${this.puerto} como ${this.usuario}`);
      this.conectado = true;
    } else {
      console.log("Ya existe una conexión activa");
    }
  }

  desconectar(): void {
    if (this.conectado) {
      console.log("Conexión cerrada");
      this.conectado = false;
    }
  }
}
