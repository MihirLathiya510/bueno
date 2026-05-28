import { env } from "@bueno/shared/env";
import { app } from "./app.ts";

// @ts-expect-error Deno globals are not in the default types
Deno.serve({ port: env.PORT }, app.fetch);

console.log(`api ready on http://localhost:${env.PORT}`);
