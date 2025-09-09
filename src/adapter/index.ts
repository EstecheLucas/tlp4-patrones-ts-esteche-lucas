import { SimpleHttpClient } from "./clases/SimpleHttpClient.js";
import { FetchAdapter } from "./clases/FetchAdapter.js";
import { AxiosAdapter } from "./clases/AxiosAdapter.js";

export async function runAdapter() {
  const client = new SimpleHttpClient(new FetchAdapter());

  const post = await client.get<any>("https://jsonplaceholder.typicode.com/posts/1");
  console.log("Con FetchAdapter:", post);

  client.setAdapter(new AxiosAdapter());
  const post2 = await client.get<any>("https://jsonplaceholder.typicode.com/posts/2");
  console.log("Con AxiosAdapter:", post2);
}
