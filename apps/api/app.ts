import { Hono } from "hono";
import { cors } from "hono/cors";
import { errorHandler } from "./src/middleware/error.ts";
import { logger } from "./src/middleware/logger.ts";
import { healthRoutes } from "./src/routes/health.ts";
import { userRoutes } from "./src/modules/users/user.routes.ts";

export function createApp() {
  const app = new Hono();

  app.use("*", logger());
  app.use("*", cors());

  app.route("/health", healthRoutes);
  app.route("/users", userRoutes);

  app.onError(errorHandler);

  return app;
}

export const app = createApp();
export type App = typeof app;
