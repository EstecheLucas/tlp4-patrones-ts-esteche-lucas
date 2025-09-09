import type { IHttpClient } from "../interfaces/IHttpClient.js";

export class SimpleHttpClient {
  constructor(private adapter: IHttpClient) {}

  setAdapter(adapter: IHttpClient): void {
    this.adapter = adapter;
  }

  async get<T>(url: string): Promise<T> {
    return this.adapter.get<T>(url);
  }
}
