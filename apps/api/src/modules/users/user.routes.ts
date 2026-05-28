import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { db } from "@bueno/db";
import { createUserSchema, userParamsSchema } from "./user.schema.ts";
import { createUser, getUser, listUsers } from "./user.service.ts";

export const userRoutes = new Hono()
  .get("/", async (c) => {
    const rows = await listUsers(db);
    return c.json(rows);
  })
  .get("/:id", async (c) => {
    const { id } = userParamsSchema.parse(c.req.param());
    const user = await getUser(db, id);
    if (!user) throw new HTTPException(404, { message: "user_not_found" });
    return c.json(user);
  })
  .post("/", async (c) => {
    const input = createUserSchema.parse(await c.req.json());
    const user = await createUser(db, input);
    return c.json(user, 201);
  });
