import { env } from "@bueno/shared/env";
import { app } from "./app.ts";

const server = Bun.serve({
  fetch: app.fetch,
  port: env.PORT,
});

console.log(`api ready on http://localhost:${server.port}`);
