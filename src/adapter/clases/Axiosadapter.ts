import axios from "axios";
import type { IHttpClient } from "../interfaces/IHttpClient.js";

export class AxiosAdapter implements IHttpClient {
  async get<T>(url: string): Promise<T> {
    const response = await axios.get<T>(url);
    return response.data;
  }
}
